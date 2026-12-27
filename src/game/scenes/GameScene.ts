import Phaser from 'phaser';
import { VirtualJoystick } from '../../controls/VirtualJoystick';
import { PlayerShip } from '../entities/PlayerShip';
import { MutantBat } from '../entities/MutantBat';
import { MutantBatBrute } from '../entities/MutantBatBrute';
import { EnemyProjectile, PlayerProjectile } from '../entities/Projectile';
import { WaveDirector, type EnemyMovement } from '../systems/WaveDirector';
import { ArcadeAudio } from '../systems/ArcadeAudio';
import { CrystalPickup } from '../entities/CrystalPickup';
import { HeartPickup } from '../entities/HeartPickup';
import { WeaponSystem, type CrystalType } from '../systems/WeaponSystem';
import { CampaignDirector } from '../systems/CampaignDirector';
import { PickupDropPolicy } from '../systems/PickupDropPolicy';
import { RunState } from '../systems/RunState';
import { findCollisionIndex, isWithinCollisionRadius } from '../systems/CombatResolver';
import { initialEnemyShotAt, nextEnemyShotAt, updateEnemyMotion } from '../systems/EnemyBehavior';
import { isPickupCollected, isPickupExpired } from '../systems/PickupBehavior';
import { hitBrute, isBruteDefeated, splitBatOffsets, updateBruteMotion } from '../systems/BruteBehavior';
import type { EnemyKind } from '../systems/WaveDirector';

interface Enemy {
  sprite: Phaser.GameObjects.Container;
  age: number;
  baseX: number;
  baseY: number;
  speed: number;
  phase: number;
  movement: EnemyMovement;
  nextShotAt: number;
  kind: EnemyKind;
  hits: number;
  knockbackRemainingMs: number;
}

export class GameScene extends Phaser.Scene {
  private joystick!: VirtualJoystick;
  private ship!: Phaser.GameObjects.Container;
  private scoreLabel!: Phaser.GameObjects.Text;
  private livesLabel!: Phaser.GameObjects.Text;
  private footer!: Phaser.GameObjects.Graphics;
  private levelLabel!: Phaser.GameObjects.Text;
  private fireButton!: Phaser.GameObjects.Graphics;
  private fireLabel!: Phaser.GameObjects.Text;
  private touchControlsEnabled = false;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: Record<string, Phaser.Input.Keyboard.Key>;
  private fireKey!: Phaser.Input.Keyboard.Key;
  private enemies: Enemy[] = [];
  private readonly waveDirector = new WaveDirector();
  private readonly campaignDirector = new CampaignDirector();
  private campaignProgressBar!: Phaser.GameObjects.Graphics;
  private nextWaveAt = 0;
  private stageTransitionPending = false;
  private projectiles: PlayerProjectile[] = [];
  private enemyProjectiles: EnemyProjectile[] = [];
  private crystalPickups: Array<{ pickup: CrystalPickup; age: number }> = [];
  private heartPickups: Array<{ pickup: HeartPickup; age: number }> = [];
  private readonly weaponSystem = new WeaponSystem();
  private upgradeIcons!: Phaser.GameObjects.Text[];
  private upgradeBars!: Phaser.GameObjects.Graphics[];
  private readonly pickupDropPolicy = new PickupDropPolicy();
  private readonly runState = new RunState();
  private firePointerId: number | null = null;
  private firing = false;
  private gameOver = false;
  private invulnerableUntil = 0;
  private lastShotAt = 0;
  private readonly shipSpeed = 260;

  constructor() {
    super('GameScene');
  }

  create(): void {
    // A scene restart reuses this instance, so reset every piece of run state.
    this.enemies = [];
    this.projectiles = [];
    this.enemyProjectiles = [];
    this.crystalPickups = [];
    this.heartPickups = [];
    this.pickupDropPolicy.reset();
    this.weaponSystem.reset();
    this.runState.reset();
    this.firePointerId = null;
    this.firing = false;
    this.gameOver = false;
    this.invulnerableUntil = 0;
    this.lastShotAt = 0;
    this.campaignDirector.start();
    this.nextWaveAt = 0;
    this.stageTransitionPending = false;

    const { width, height } = this.scale;
    this.touchControlsEnabled = this.sys.game.device.input.touch;
    this.createBackdrop(width, height);
    this.createHud(width);
    const footerHeight = this.touchControlsEnabled ? 54 : 72;
    const initialShipY = this.touchControlsEnabled ? height - footerHeight - 66 : height - 190;
    this.ship = new PlayerShip(this, width / 2, initialShipY);
    this.joystick = new VirtualJoystick(this, this.touchControlsEnabled);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys('W,A,S,D') as Record<string, Phaser.Input.Keyboard.Key>;
    this.fireKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.createFireButton();
    this.input.on('pointerdown', this.handlePointerDown, this);
    this.input.on('pointerup', this.handlePointerUp, this);
    this.input.on('gameout', this.resetFire, this);
    this.scale.on('resize', this.handleResize, this);
    this.showStageIntro();
    this.time.addEvent({
      delay: 780,
      loop: true,
      callback: () => ArcadeAudio.musicNote([110, 165, 220, 165, 130, 196][Math.floor(this.time.now / 780) % 6])
    });

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.joystick.destroy();
      this.input.off('pointerdown', this.handlePointerDown, this);
      this.input.off('pointerup', this.handlePointerUp, this);
      this.input.off('gameout', this.resetFire, this);
      this.scale.off('resize', this.handleResize, this);
    });
  }

  update(time: number, delta: number): void {
    if (this.gameOver) return;

    const keyboardX = Number(this.cursors.right.isDown || this.wasd.D.isDown)
      - Number(this.cursors.left.isDown || this.wasd.A.isDown);
    const keyboardY = Number(this.cursors.down.isDown || this.wasd.S.isDown)
      - Number(this.cursors.up.isDown || this.wasd.W.isDown);
    const inputX = this.joystick.direction.x || keyboardX;
    const inputY = this.joystick.direction.y || keyboardY;
    const direction = new Phaser.Math.Vector2(inputX, inputY);
    if (direction.length() > 1) direction.normalize();

    this.ship.x = Phaser.Math.Clamp(
      this.ship.x + direction.x * this.shipSpeed * delta / 1000,
      26,
      this.scale.width - 26
    );
    this.ship.y = Phaser.Math.Clamp(
      this.ship.y + direction.y * this.shipSpeed * delta / 1000,
      112,
      this.scale.height - (this.touchControlsEnabled ? 86 : 230)
    );
    this.ship.rotation = Phaser.Math.Linear(this.ship.rotation, direction.x * 0.18, 0.12);

    this.firing = this.fireKey.isDown || this.firePointerId !== null;
    if (this.firing && time - this.lastShotAt >= this.weaponSystem.fireInterval) {
      this.fireShot(time);
    }
    this.weaponSystem.update(time);
    this.updateProjectiles(time, delta);
    this.updateEnemyProjectiles(delta);
    this.updateCrystalPickups(delta, time);
    this.refreshUpgradeHud();
    this.updateHeartPickups(delta);
    this.updateEnemies(delta, time);
    this.updateCampaign(time);
    this.spawnEnemies(time);
    this.updateFireButton();

    if (time >= this.invulnerableUntil) this.ship.setAlpha(1);
    else this.ship.setAlpha(Math.floor(time / 100) % 2 === 0 ? 0.35 : 1);
  }

  private createBackdrop(width: number, height: number): void {
    const background = this.add.graphics();
    background.fillGradientStyle(0x111329, 0x111329, 0x070914, 0x070914, 1);
    background.fillRect(0, 0, width, height);

    for (let index = 0; index < 95; index += 1) {
      const x = Phaser.Math.Between(6, width - 6);
      const y = Phaser.Math.Between(8, height - 8);
      const radius = Phaser.Math.FloatBetween(0.5, 1.5);
      this.add.circle(x, y, radius, 0xded9ff, Phaser.Math.FloatBetween(0.2, 0.75));
    }

  }

  private createHud(width: number): void {
    this.add.text(22, 27, 'BATS.EXE', {
      fontFamily: 'monospace',
      fontSize: '13px',
      color: '#c4b5fd',
      fontStyle: 'bold'
    }).setDepth(5);

    this.scoreLabel = this.add.text(width - 22, 27, 'SCORE 00000', {
      fontFamily: 'monospace',
      fontSize: '13px',
      color: '#c4b5fd',
      align: 'right'
    }).setOrigin(1, 0).setDepth(5);

    this.footer = this.add.graphics().setDepth(15).setScrollFactor(0);
    this.livesLabel = this.add.text(16, 0, 'LIVES  ♥ ♥ ♥', {
      fontFamily: 'monospace', fontSize: '12px', color: '#fb7185', fontStyle: 'bold'
    }).setOrigin(0, 0.5).setDepth(16).setScrollFactor(0);
    this.levelLabel = this.add.text(width / 2, 0, 'STAGE 01', {
      fontFamily: 'monospace', fontSize: '11px', color: '#e5e7eb', fontStyle: 'bold',
      letterSpacing: 1
    }).setOrigin(0.5).setDepth(16).setScrollFactor(0);
    this.campaignProgressBar = this.add.graphics().setDepth(16).setScrollFactor(0);
    const powerUps: Array<{ type: CrystalType; icon: string }> = [
      { type: 'green', icon: '»' },
      { type: 'red', icon: '✣' },
      { type: 'blue', icon: '❄' },
      { type: 'white', icon: '✦' }
    ];
    this.upgradeIcons = powerUps.map(({ type, icon }) => this.add.text(0, 0, icon, {
      fontFamily: 'monospace', fontSize: '10px', color: this.powerUpColor(type), align: 'center'
    }).setOrigin(0.5).setDepth(16).setScrollFactor(0));
    this.upgradeBars = powerUps.map(({ type }) => {
      const bar = this.add.graphics().setDepth(16).setScrollFactor(0);
      bar.setData('type', type);
      return bar;
    });
    this.layoutFooter(width, this.scale.height);
    this.refreshCampaignHud();
  }

  private spawnEnemies(time: number): void {
    if (this.campaignDirector.currentStatus !== 'wave-ready' || time < this.nextWaveAt) return;

    const wave = this.campaignDirector.beginWave();
    const formation = this.waveDirector.createFormation(wave, this.scale.width);
    for (const spawn of formation) {
      const enemy = spawn.kind === 'brute'
        ? new MutantBatBrute(this, spawn.x, spawn.y)
        : new MutantBat(this, spawn.x, spawn.y);
      this.enemies.push({
        sprite: enemy,
        age: 0,
        baseX: spawn.x,
        baseY: spawn.y,
        speed: spawn.speed,
        phase: spawn.phase,
        movement: spawn.movement,
        nextShotAt: initialEnemyShotAt(time, (min, max) => Phaser.Math.Between(min, max)),
        kind: spawn.kind,
        hits: 0,
        knockbackRemainingMs: 0,
      });
    }
    this.refreshCampaignHud();
  }

  private updateCampaign(time: number): void {
    if (this.campaignDirector.currentStatus === 'wave-active' && this.enemies.length === 0) {
      const completedStatus = this.campaignDirector.completeWave();
      const stage = this.campaignDirector.currentStage;
      const previousWave = stage.waves[this.campaignDirector.progress.completedWaves - 1];
      this.nextWaveAt = time + (previousWave?.clearDelayMs ?? 1200);
      this.refreshCampaignHud();

      if (completedStatus === 'stage-complete') {
        this.stageTransitionPending = true;
        this.weaponSystem.pause(time);
        this.time.delayedCall(previousWave?.clearDelayMs ?? 1500, () => {
          if (this.gameOver || !this.stageTransitionPending) return;
          this.stageTransitionPending = false;
          const status = this.campaignDirector.advanceStage();
          if (status === 'stage-intro') this.showStageIntro();
          else this.showFinalBossPlaceholder();
        });
      }
    }
  }

  private showStageIntro(): void {
    const progress = this.campaignDirector.progress;
    const overlay = this.add.rectangle(
      this.scale.width / 2, this.scale.height / 2,
      this.scale.width, this.scale.height, 0x050611, 0.84
    ).setDepth(40);
    const title = this.add.text(this.scale.width / 2, this.scale.height / 2 - 20,
      `STAGE ${progress.stageNumber}  /  ${progress.stageTitle}`, {
        fontFamily: 'monospace', fontSize: '15px', color: '#c4b5fd',
        fontStyle: 'bold', align: 'center', wordWrap: { width: this.scale.width - 40 }
      }).setOrigin(0.5).setDepth(41);
    const cue = this.add.text(this.scale.width / 2, this.scale.height / 2 + 24, 'READY?', {
      fontFamily: 'monospace', fontSize: '22px', color: '#ffffff', fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(41);

    this.time.delayedCall(850, () => cue.setText('GO!'));
    this.time.delayedCall(1450, () => {
      overlay.destroy();
      title.destroy();
      cue.destroy();
      if (this.gameOver) return;
      this.campaignDirector.beginStage();
      this.weaponSystem.resume(this.time.now);
      const firstWave = this.campaignDirector.currentWave;
      this.nextWaveAt = this.time.now + (firstWave?.spawnDelayMs ?? 900);
      this.refreshCampaignHud();
    });
  }

  private showFinalBossPlaceholder(): void {
    this.gameOver = true;
    this.add.rectangle(
      this.scale.width / 2, this.scale.height / 2,
      this.scale.width, this.scale.height, 0x050611, 0.86
    ).setDepth(40);
    this.add.text(this.scale.width / 2, this.scale.height / 2 - 24, 'FINAL BOSS DETECTED', {
      fontFamily: 'monospace', fontSize: '20px', color: '#fda4af',
      fontStyle: 'bold', align: 'center', wordWrap: { width: this.scale.width - 36 }
    }).setOrigin(0.5).setDepth(41);
    this.add.text(this.scale.width / 2, this.scale.height / 2 + 24,
      'CAMPAIGN ROUTE COMPLETE\\nFINAL ENCOUNTER COMING NEXT', {
        fontFamily: 'monospace', fontSize: '11px', color: '#e9d5ff',
        align: 'center', lineSpacing: 8
      }).setOrigin(0.5).setDepth(41);
  }

  private refreshCampaignHud(): void {
    const progress = this.campaignDirector.progress;
    this.levelLabel.setText(`STAGE ${String(progress.stageNumber).padStart(2, '0')}  WAVE ${progress.waveNumber}/${progress.waveCount}`);
    if (!this.campaignProgressBar) return;
    this.campaignProgressBar.clear();
    const x = this.scale.width * 0.365;
    const y = this.scale.height - (this.touchControlsEnabled ? 54 : 72) + 43;
    const width = this.scale.width * 0.24;
    this.campaignProgressBar.fillStyle(0x303030, 1);
    this.campaignProgressBar.fillRect(x, y, width, 4);
    this.campaignProgressBar.fillStyle(0x9b8cff, 1);
    this.campaignProgressBar.fillRect(x, y, width * progress.progress, 4);
  }

  private fireShot(time: number): void {
    this.lastShotAt = time;
    ArcadeAudio.shot();
    for (const offset of this.weaponSystem.shotOffsets) {
      this.projectiles.push(new PlayerProjectile(
        this, this.ship.x + offset, this.ship.y - 27,
        this.weaponSystem.shotRadius, this.weaponSystem.shotSpeed
      ));
    }
  }

  private updateProjectiles(time: number, delta: number): void {
    for (let index = this.projectiles.length - 1; index >= 0; index -= 1) {
      const projectile = this.projectiles[index];
      projectile.update(delta);

      if (projectile.isOutsidePlayfield()) {
        projectile.destroy();
        this.projectiles.splice(index, 1);
        continue;
      }

      let enemyIndex = -1;
      for (let targetIndex = this.enemies.length - 1; targetIndex >= 0; targetIndex -= 1) {
        const target = this.enemies[targetIndex];
        const radius = target.kind === 'brute' ? 36 : 23;
        if (isWithinCollisionRadius(
          { x: projectile.sprite.x, y: projectile.sprite.y },
          { x: target.sprite.x, y: target.sprite.y },
          radius
        )) {
          enemyIndex = targetIndex;
          break;
        }
      }
      if (enemyIndex === -1) continue;

      const enemy = this.enemies[enemyIndex];
      if (enemy.kind === 'brute') {
        enemy.hits += 1;
        const state = hitBrute({
          x: enemy.sprite.x,
          y: enemy.sprite.y,
          hits: enemy.hits - 1,
          knockbackRemainingMs: enemy.knockbackRemainingMs
        });
        enemy.hits = state.hits;
        enemy.knockbackRemainingMs = state.knockbackRemainingMs;
        enemy.sprite.setTint(0xffffff);
        this.time.delayedCall(90, () => {
          if (enemy.sprite.active) enemy.sprite.clearTint();
        });
        this.tweens.add({ targets: enemy.sprite, scaleX: 1.08, scaleY: 0.92, duration: 70, yoyo: true });
        if (isBruteDefeated(state)) {
          const x = enemy.sprite.x;
          const y = enemy.sprite.y;
          enemy.sprite.destroy();
          this.enemies.splice(enemyIndex, 1);
          this.spawnBruteFragments(x, y, time);
          this.tryDropCrystal(x, y);
          this.runState.addScore(250);
        }
      } else {
        const x = enemy.sprite.x;
        const y = enemy.sprite.y;
        enemy.sprite.destroy();
        this.enemies.splice(enemyIndex, 1);
        this.tryDropCrystal(x, y);
        this.runState.addScore(100);
      }
      this.scoreLabel.setText(`SCORE ${this.runState.score.toString().padStart(5, '0')}`);
      projectile.destroy();
      this.projectiles.splice(index, 1);
    }
  }

  private updateEnemies(delta: number, time: number): void {
    for (let index = this.enemies.length - 1; index >= 0; index -= 1) {
      const enemy = this.enemies[index];
      if (enemy.kind === 'brute') {
        const motion = updateBruteMotion({
          x: enemy.sprite.x,
          y: enemy.sprite.y,
          hits: enemy.hits,
          knockbackRemainingMs: enemy.knockbackRemainingMs
        }, this.ship.x, this.ship.y, delta * this.weaponSystem.enemySpeedMultiplier);
        enemy.knockbackRemainingMs = motion.knockbackRemainingMs;
        enemy.sprite.setPosition(motion.x, motion.y);
        enemy.sprite.rotation = Phaser.Math.Clamp((this.ship.x - enemy.sprite.x) / 180, -0.22, 0.22);
      } else {
        const motion = updateEnemyMotion(
          enemy,
          delta,
          this.weaponSystem.enemySpeedMultiplier,
          this.ship.x
        );
        enemy.age = motion.age;
        enemy.sprite.setPosition(motion.x, motion.y);
        enemy.sprite.rotation = motion.rotation;
      }

      if (enemy.kind === 'standard' && time >= enemy.nextShotAt) {
        this.fireEnemyAttack(enemy);
        enemy.nextShotAt = nextEnemyShotAt(
          time,
          (min, max) => Phaser.Math.Between(min, max)
        );
      }

      const shipCollidesWithEnemy = isWithinCollisionRadius(
        { x: this.ship.x, y: this.ship.y },
        { x: enemy.sprite.x, y: enemy.sprite.y },
        enemy.kind === 'brute' ? 39 : 31
      );

      if (shipCollidesWithEnemy) {
        enemy.sprite.destroy();
        this.enemies.splice(index, 1);
        this.damageShip();
      } else if (enemy.sprite.y > this.scale.height + 35) {
        enemy.sprite.destroy();
        this.enemies.splice(index, 1);
      }
    }
  }

  private spawnBruteFragments(x: number, y: number, time: number): void {
    ArcadeAudio.explosion();
    const flash = this.add.circle(x, y, 12, 0xf5d0fe, 0.95).setDepth(18);
    this.tweens.add({
      targets: flash,
      radius: 48,
      alpha: 0,
      duration: 280,
      onComplete: () => flash.destroy()
    });
    for (let index = 0; index < 12; index += 1) {
      const angle = index / 12 * Math.PI * 2;
      const particle = this.add.circle(x, y, Phaser.Math.Between(2, 4), 0xc084fc, 1).setDepth(19);
      this.tweens.add({
        targets: particle,
        x: x + Math.cos(angle) * Phaser.Math.Between(24, 48),
        y: y + Math.sin(angle) * Phaser.Math.Between(24, 48),
        alpha: 0,
        scale: 0.2,
        duration: 300,
        onComplete: () => particle.destroy()
      });
    }
    for (const offset of splitBatOffsets()) {
        const fragment = new MutantBat(this, x + offset.x * 18, y + offset.y * 18);
        fragment.setScale(0.68);
        this.enemies.push({
          sprite: fragment,
          age: 0,
          baseX: x + offset.x * 18,
          baseY: y + offset.y * 18,
          speed: 150,
          phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
          movement: 'diver',
          nextShotAt: time + 900,
          kind: 'standard',
          hits: 0,
          knockbackRemainingMs: 0
        });
    }
  }

  private fireEnemyAttack(enemy: Enemy): void {
    // Regular enemy fire is always vertical; aimed homing rockets are a future boss attack.
    this.enemyProjectiles.push(
      new EnemyProjectile(this, enemy.sprite.x, enemy.sprite.y)
    );
  }

  private updateEnemyProjectiles(delta: number): void {
    for (let index = this.enemyProjectiles.length - 1; index >= 0; index -= 1) {
      const projectile = this.enemyProjectiles[index];
      projectile.update(delta);
      if (projectile.isOutsidePlayfield(this.scale.height)) {
        projectile.destroy();
        this.enemyProjectiles.splice(index, 1);
        continue;
      }
      if (isWithinCollisionRadius(
        { x: this.ship.x, y: this.ship.y },
        { x: projectile.sprite.x, y: projectile.sprite.y },
        19
      )) {
        projectile.destroy();
        this.enemyProjectiles.splice(index, 1);
        this.damageShip();
      }
    }
  }


  private tryDropCrystal(x: number, y: number): void {
    const drops = this.pickupDropPolicy.roll(
      this.time.now,
      (min, max) => Phaser.Math.Between(min, max)
    );

    if (drops.heart) {
      this.heartPickups.push({ pickup: new HeartPickup(this, x, y - 12), age: 0 });
    }
    if (drops.crystal) {
      this.crystalPickups.push({ pickup: new CrystalPickup(this, x, y, drops.crystal), age: 0 });
    }
  }

  private updateCrystalPickups(delta: number, time: number): void {
    for (let index = this.crystalPickups.length - 1; index >= 0; index -= 1) {
      const entry = this.crystalPickups[index];
      entry.age += delta;
      entry.pickup.update(delta);

      if (isPickupExpired(entry.age, entry.pickup.sprite.y, this.scale.height)) {
        entry.pickup.destroy();
        this.crystalPickups.splice(index, 1);
        continue;
      }

      if (isPickupCollected(
        entry.pickup.sprite.x, entry.pickup.sprite.y, this.ship.x, this.ship.y, 28
      )) {
        const gainedLife = this.weaponSystem.collect(entry.pickup.type, time);
        entry.pickup.destroy();
        this.crystalPickups.splice(index, 1);
        ArcadeAudio.menu();
        if (gainedLife) this.runState.addLife();
        this.livesLabel.setText(`LIVES  ${'♥ '.repeat(this.runState.lives).trim() || '—'}`);
        this.refreshUpgradeHud();
      }
    }
  }

  private refreshUpgradeHud(): void {
    const fractions = this.weaponSystem.remainingFractions;
    const types: CrystalType[] = ['green', 'red', 'blue', 'white'];
    const width = this.scale.width;
    const right = width - 12;
    const gap = 7;
    const itemWidth = Math.min(34, (width * 0.32 - 24 - gap * 3) / 4);
    const totalWidth = itemWidth * 4 + gap * 3;
    const startX = right - totalWidth;
    const top = this.scale.height - (this.touchControlsEnabled ? 54 : 72) + 15;
    types.forEach((type, index) => {
      const x = startX + index * (itemWidth + gap);
      const fraction = fractions[type];
      this.upgradeIcons[index].setPosition(x + itemWidth / 2, top - 4);
      this.upgradeIcons[index].setAlpha(fraction > 0 ? 1 : 0.35);
      const bar = this.upgradeBars[index];
      bar.clear();
      bar.lineStyle(1, 0xffffff, 0.95);
      bar.strokeRect(x, top + 5, itemWidth, 7);
      if (fraction > 0) {
        bar.fillStyle(this.powerUpColorNumber(type), 1);
        bar.fillRect(x + 1, top + 6, Math.max(0, (itemWidth - 2) * fraction), 5);
      }
    });
  }

  private powerUpColor(type: CrystalType): string {
    return ({ green: '#4ade80', red: '#fb7185', blue: '#60a5fa', white: '#f8fafc' })[type];
  }

  private powerUpColorNumber(type: CrystalType): number {
    return ({ green: 0x4ade80, red: 0xfb7185, blue: 0x60a5fa, white: 0xf8fafc })[type];
  }

  private updateHeartPickups(delta: number): void {
    for (let index = this.heartPickups.length - 1; index >= 0; index -= 1) {
      const entry = this.heartPickups[index];
      entry.age += delta;
      entry.pickup.update(delta);
      if (isPickupExpired(entry.age, entry.pickup.sprite.y, this.scale.height)) {
        entry.pickup.destroy();
        this.heartPickups.splice(index, 1);
        continue;
      }
      if (isPickupCollected(
        entry.pickup.sprite.x, entry.pickup.sprite.y, this.ship.x, this.ship.y, 30
      )) {
        entry.pickup.destroy();
        this.heartPickups.splice(index, 1);
        this.runState.addLife();
        this.livesLabel.setText(`LIVES  ${'♥ '.repeat(this.runState.lives).trim()}`);
        ArcadeAudio.menu();
      }
    }
  }

  private damageShip(): void {
    if (this.time.now < this.invulnerableUntil) return;
    ArcadeAudio.hit();
    const remainingLives = this.runState.loseLife();
    this.invulnerableUntil = this.time.now + 1250;
    this.livesLabel.setText(`${'♥ '.repeat(remainingLives).trim() || '—'}`);
    if (remainingLives <= 0) {
      ArcadeAudio.explosion();
      this.showGameOver();
    }
  }

  private createFireButton(): void {
    this.fireButton = this.add.graphics().setDepth(20).setScrollFactor(0);
    const x = this.scale.width - 82;
    const y = this.scale.height - 158;
    this.fireLabel = this.add.text(x, y + 51, 'FIRE', {
      fontFamily: 'monospace',
      fontSize: '9px',
      color: '#f9a8d4',
      letterSpacing: 1
    }).setOrigin(0.5).setDepth(20);
    this.fireButton.setVisible(this.touchControlsEnabled);
    this.fireLabel.setVisible(this.touchControlsEnabled);
    this.drawFireButton(false);
  }

  private drawFireButton(active: boolean): void {
    if (!this.touchControlsEnabled) return;
    const x = this.scale.width - 82;
    const y = this.scale.height - 158;
    this.fireButton.clear();
    this.fireButton.fillStyle(0xf472b6, active ? 0.32 : 0.16);
    this.fireButton.fillCircle(x, y, 42);
    this.fireButton.lineStyle(2, 0xf9a8d4, active ? 0.95 : 0.55);
    this.fireButton.strokeCircle(x, y, 34);
    this.fireButton.fillStyle(0xfce7f3, active ? 1 : 0.82);
    this.fireButton.fillTriangle(x, y - 15, x - 11, y + 10, x + 11, y + 10);
  }

  private updateFireButton(): void {
    this.drawFireButton(this.firing);
  }

  private handlePointerDown(pointer: Phaser.Input.Pointer): void {
    ArcadeAudio.unlock();
    if (this.gameOver) {
      this.scene.restart();
      return;
    }
    if (!this.touchControlsEnabled) return;
    const x = this.scale.width - 82;
    const y = this.scale.height - 158;
    if (Phaser.Math.Distance.Between(pointer.x, pointer.y, x, y) <= 48) {
      this.firePointerId = pointer.id;
      this.firing = true;
      this.drawFireButton(true);
    }
  }

  private handlePointerUp(pointer: Phaser.Input.Pointer): void {
    if (pointer.id === this.firePointerId) this.resetFire();
  }

  private resetFire(): void {
    this.firePointerId = null;
    this.firing = false;
    if (this.fireButton) this.drawFireButton(false);
  }

  private showGameOver(): void {
    this.gameOver = true;
    this.joystick.layout();
    this.add.rectangle(
      this.scale.width / 2, this.scale.height / 2,
      this.scale.width, this.scale.height, 0x050611, 0.82
    ).setDepth(30);
    this.add.text(this.scale.width / 2, this.scale.height / 2 - 35, 'SHIP DESTROYED', {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: '#fda4af',
      fontStyle: 'bold'
    }).setOrigin(0.5).setDepth(31);
    this.add.text(this.scale.width / 2, this.scale.height / 2 + 5,
      `FINAL SCORE  ${this.runState.score.toString().padStart(5, '0')}\nTAP TO RESTART`, {
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#e9d5ff',
        align: 'center',
        lineSpacing: 10
      }).setOrigin(0.5).setDepth(31);
  }

  private layoutFooter(width: number, height: number): void {
    const footerHeight = this.touchControlsEnabled ? 54 : 72;
    const top = height - footerHeight;
    this.footer.clear();

    // Bio Menace-inspired grey bevel: one solid status panel, not stacked HUD bars.
    this.footer.fillStyle(0x242424, 1);
    this.footer.fillRect(0, top, width, footerHeight);
    this.footer.fillStyle(0x777777, 1);
    this.footer.fillRect(2, top + 2, width - 4, footerHeight - 4);

    // Classic raised-panel highlights and inset lower/right edges.
    this.footer.lineStyle(2, 0xb8b8b8, 1);
    this.footer.lineBetween(2, top + 2, width - 3, top + 2);
    this.footer.lineBetween(2, top + 2, 2, height - 3);
    this.footer.lineStyle(2, 0x3b3b3b, 1);
    this.footer.lineBetween(2, height - 2, width - 2, height - 2);
    this.footer.lineBetween(width - 2, top + 2, width - 2, height - 2);

    // Keep the existing three-column information hierarchy.
    this.footer.lineStyle(1, 0x4a4a4a, 1);
    this.footer.lineBetween(width * 0.31, top + 13, width * 0.31, height - 13);
    this.footer.lineBetween(width * 0.66, top + 13, width * 0.66, height - 13);
    this.footer.lineStyle(1, 0x999999, 0.9);
    this.footer.lineBetween(width * 0.31 + 1, top + 13, width * 0.31 + 1, height - 13);
    this.footer.lineBetween(width * 0.66 + 1, top + 13, width * 0.66 + 1, height - 13);

    const centerY = top + footerHeight / 2;
    this.livesLabel.setPosition(16, centerY);
    this.levelLabel.setPosition(width * 0.485, centerY - 5);
    this.refreshCampaignHud();
    this.refreshUpgradeHud();
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.joystick.layout();
    this.scoreLabel.setPosition(gameSize.width - 22, 27);
    this.fireLabel.setPosition(gameSize.width - 82, gameSize.height - 107);
    this.layoutFooter(gameSize.width, gameSize.height);
    this.drawFireButton(this.firing);
  }
}