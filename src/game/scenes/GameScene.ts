import Phaser from 'phaser';
import { VirtualJoystick } from '../../controls/VirtualJoystick';

interface Enemy {
  sprite: Phaser.GameObjects.Container;
  age: number;
  baseX: number;
  baseY: number;
  speed: number;
  phase: number;
}

interface Projectile {
  sprite: Phaser.GameObjects.Arc;
  speed: number;
}

export class GameScene extends Phaser.Scene {
  private joystick!: VirtualJoystick;
  private ship!: Phaser.GameObjects.Container;
  private scoreLabel!: Phaser.GameObjects.Text;
  private livesLabel!: Phaser.GameObjects.Text;
  private fireButton!: Phaser.GameObjects.Graphics;
  private fireLabel!: Phaser.GameObjects.Text;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: Record<string, Phaser.Input.Keyboard.Key>;
  private fireKey!: Phaser.Input.Keyboard.Key;
  private enemies: Enemy[] = [];
  private projectiles: Projectile[] = [];
  private score = 0;
  private lives = 3;
  private firePointerId: number | null = null;
  private firing = false;
  private gameOver = false;
  private invulnerableUntil = 0;
  private lastShotAt = 0;
  private nextEnemyAt = 0;
  private readonly shipSpeed = 260;
  private readonly fireInterval = 190;

  constructor() {
    super('GameScene');
  }

  create(): void {
    const { width, height } = this.scale;
    this.createBackdrop(width, height);
    this.createHud(width);
    this.ship = this.createShip(width / 2, height - 190);
    this.joystick = new VirtualJoystick(this);
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys('W,A,S,D') as Record<string, Phaser.Input.Keyboard.Key>;
    this.fireKey = this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.createFireButton();
    this.input.on('pointerdown', this.handlePointerDown, this);
    this.input.on('pointerup', this.handlePointerUp, this);
    this.input.on('gameout', this.resetFire, this);
    this.scale.on('resize', this.handleResize, this);
    this.nextEnemyAt = this.time.now + 900;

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
      this.scale.height - 155
    );
    this.ship.rotation = Phaser.Math.Linear(this.ship.rotation, direction.x * 0.18, 0.12);

    this.firing = this.fireKey.isDown || this.firePointerId !== null;
    if (this.firing && time - this.lastShotAt >= this.fireInterval) {
      this.fireShot(time);
    }
    this.updateProjectiles(delta);
    this.updateEnemies(delta);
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

    this.add.text(24, 82, 'SECTOR 01  //  DEEP SPACE', {
      fontFamily: 'monospace',
      fontSize: '9px',
      color: '#777b9c',
      letterSpacing: 1.5
    }).setDepth(5);
  }

  private createHud(width: number): void {
    this.add.text(22, 24, 'BATS.EXE', {
      fontFamily: 'monospace',
      fontSize: '23px',
      color: '#f5f3ff',
      fontStyle: 'bold'
    }).setDepth(5);

    this.scoreLabel = this.add.text(width - 22, 27, 'SCORE 00000', {
      fontFamily: 'monospace',
      fontSize: '13px',
      color: '#c4b5fd',
      align: 'right'
    }).setOrigin(1, 0).setDepth(5);

    this.livesLabel = this.add.text(24, 49, 'HULL  ♥ ♥ ♥', {
      fontFamily: 'monospace',
      fontSize: '11px',
      color: '#fb7185'
    }).setDepth(5);
  }

  private createShip(x: number, y: number): Phaser.GameObjects.Container {
    const ship = this.add.container(x, y).setDepth(10);
    const body = this.add.graphics();
    body.fillStyle(0x67e8f9, 1);
    body.lineStyle(2, 0xe0fbff, 1);
    body.beginPath();
    body.moveTo(0, -25);
    body.lineTo(19, 17);
    body.lineTo(7, 12);
    body.lineTo(0, 19);
    body.lineTo(-7, 12);
    body.lineTo(-19, 17);
    body.closePath();
    body.fillPath();
    body.strokePath();
    body.fillStyle(0xa78bfa, 1);
    body.fillEllipse(0, 2, 9, 18);
    body.fillStyle(0xf0abfc, 0.9);
    body.fillTriangle(-5, 18, 0, 31, 5, 18);
    ship.add(body);
    ship.add(this.add.circle(0, -2, 3, 0xffffff));
    return ship;
  }

  private createBatEnemy(x: number, y: number): Phaser.GameObjects.Container {
    const enemy = this.add.container(x, y).setDepth(8);
    const wings = this.add.graphics();
    wings.fillStyle(0xa855f7, 1);
    wings.lineStyle(2, 0xe9d5ff, 0.9);
    wings.beginPath();
    wings.moveTo(0, -7);
    wings.lineTo(-16, -18);
    wings.lineTo(-13, -2);
    wings.lineTo(-24, 10);
    wings.lineTo(-8, 8);
    wings.lineTo(0, 16);
    wings.lineTo(8, 8);
    wings.lineTo(24, 10);
    wings.lineTo(13, -2);
    wings.lineTo(16, -18);
    wings.closePath();
    wings.fillPath();
    wings.strokePath();
    enemy.add(wings);
    enemy.add(this.add.ellipse(0, 0, 10, 15, 0xf0abfc));
    enemy.add(this.add.circle(-3, -2, 1.7, 0xfff7ed));
    enemy.add(this.add.circle(3, -2, 1.7, 0xfff7ed));
    return enemy;
  }

  private spawnEnemies(time: number): void {
    if (time < this.nextEnemyAt) return;

    const width = this.scale.width;
    const formationSize = this.score >= 900 ? 5 : 3;
    const centerX = Phaser.Math.Between(
      Math.min(110, width / 2),
      Math.max(width - 110, width / 2)
    );
    const phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
    const speed = Phaser.Math.Between(82, 102) + Math.min(this.score * 0.08, 32);
    const spacing = Math.min(43, (width - 72) / Math.max(formationSize - 1, 1));
    const isVFormation = Math.floor(this.score / 500) % 2 === 0;

    // Spawn a complete unit at once so the bats keep their formation while weaving.
    for (let slot = 0; slot < formationSize; slot += 1) {
      const column = slot - (formationSize - 1) / 2;
      const x = Phaser.Math.Clamp(centerX + column * spacing, 30, width - 30);
      const rowOffset = isVFormation
        ? Math.abs(column) * 28
        : (slot % 2) * 5;
      const y = -28 - rowOffset;
      const enemy = this.createBatEnemy(x, y);
      this.enemies.push({
        sprite: enemy,
        age: 0,
        baseX: x,
        baseY: y,
        speed: speed + Phaser.Math.Between(-5, 5),
        phase
      });
    }

    this.nextEnemyAt = time + Math.max(1500, 2850 - this.score * 1.4);
  }

  private fireShot(time: number): void {
    this.lastShotAt = time;
    const shot = this.add.circle(this.ship.x, this.ship.y - 27, 4, 0x67e8f9)
      .setDepth(9);
    this.projectiles.push({ sprite: shot, speed: 560 });
  }

  private updateProjectiles(delta: number): void {
    for (let index = this.projectiles.length - 1; index >= 0; index -= 1) {
      const projectile = this.projectiles[index];
      projectile.sprite.y -= projectile.speed * delta / 1000;

      if (projectile.sprite.y < -20) {
        projectile.sprite.destroy();
        this.projectiles.splice(index, 1);
        continue;
      }

      let hit = false;
      for (let enemyIndex = this.enemies.length - 1; enemyIndex >= 0; enemyIndex -= 1) {
        const enemy = this.enemies[enemyIndex];
        if (Phaser.Math.Distance.Between(
          projectile.sprite.x,
          projectile.sprite.y,
          enemy.sprite.x,
          enemy.sprite.y
        ) < 23) {
          enemy.sprite.destroy();
          this.enemies.splice(enemyIndex, 1);
          this.score += 100;
          this.scoreLabel.setText(`SCORE ${this.score.toString().padStart(5, '0')}`);
          projectile.sprite.destroy();
          this.projectiles.splice(index, 1);
          hit = true;
          break;
        }
      }
      if (hit) continue;
    }
  }

  private updateEnemies(delta: number): void {
    for (let index = this.enemies.length - 1; index >= 0; index -= 1) {
      const enemy = this.enemies[index];
      enemy.age += delta / 1000;
      const formationSway = Math.sin(enemy.age * 1.55 + enemy.phase);
      enemy.sprite.y = enemy.baseY + enemy.age * enemy.speed;
      enemy.sprite.x = enemy.baseX + formationSway * 64;
      enemy.sprite.rotation = formationSway * 0.16;
      const distance = Phaser.Math.Distance.Between(
        this.ship.x, this.ship.y, enemy.sprite.x, enemy.sprite.y
      );

      if (distance < 31) {
        enemy.sprite.destroy();
        this.enemies.splice(index, 1);
        this.damageShip();
      } else if (enemy.sprite.y > this.scale.height + 35) {
        enemy.sprite.destroy();
        this.enemies.splice(index, 1);
      }
    }
  }

  private damageShip(): void {
    if (this.time.now < this.invulnerableUntil) return;
    this.lives -= 1;
    this.invulnerableUntil = this.time.now + 1250;
    this.livesLabel.setText(`HULL  ${'♥ '.repeat(this.lives).trim() || '—'}`);
    if (this.lives <= 0) this.showGameOver();
  }

  private createFireButton(): void {
    this.fireButton = this.add.graphics().setDepth(20).setScrollFactor(0);
    const x = this.scale.width - 82;
    const y = this.scale.height - 104;
    this.fireLabel = this.add.text(x, y + 51, 'FIRE', {
      fontFamily: 'monospace',
      fontSize: '9px',
      color: '#f9a8d4',
      letterSpacing: 1
    }).setOrigin(0.5).setDepth(20);
    this.drawFireButton(false);
  }

  private drawFireButton(active: boolean): void {
    const x = this.scale.width - 82;
    const y = this.scale.height - 104;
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
    if (this.gameOver) {
      this.scene.restart();
      return;
    }
    const x = this.scale.width - 82;
    const y = this.scale.height - 104;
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
      `FINAL SCORE  ${this.score.toString().padStart(5, '0')}\nTAP TO RESTART`, {
        fontFamily: 'monospace',
        fontSize: '12px',
        color: '#e9d5ff',
        align: 'center',
        lineSpacing: 10
      }).setOrigin(0.5).setDepth(31);
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.joystick.layout();
    this.scoreLabel.setPosition(gameSize.width - 22, 27);
    this.fireLabel.setPosition(gameSize.width - 82, gameSize.height - 53);
    this.drawFireButton(this.firing);
  }
}