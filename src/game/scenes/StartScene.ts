import Phaser from 'phaser';
import { ArcadeAudio } from '../systems/ArcadeAudio';

export class StartScene extends Phaser.Scene {
  private starting = false;
  private button!: Phaser.GameObjects.Container;
  private plate!: Phaser.GameObjects.Rectangle;
  private label!: Phaser.GameObjects.Text;
  private status!: Phaser.GameObjects.Text;
  private hitArea!: Phaser.GameObjects.Rectangle;

  constructor() { super('StartScene'); }

  preload(): void {
    this.load.image('cockpit-panorama', `${import.meta.env.BASE_URL}assets/cockpit-panorama.webp`);
  }

  create(): void {
    this.starting = false;
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#050713');

    // Fill the portrait viewport while preserving the original cockpit artwork.
    const cockpit = this.add.image(width / 2, height / 2, 'cockpit-panorama').setDepth(-10);
    const scale = Math.max(width / cockpit.width, height / cockpit.height);
    cockpit.setScale(scale);

    // Keep the game identity in the open space above the instrument console.
    const title = this.add.text(width / 2, height * 0.115, 'BATS.EXE', {
      fontFamily: 'monospace',
      fontSize: ` ${Math.min(43, width * 0.112)}px`.trim(),
      color: '#f7f3ff',
      fontStyle: 'bold',
      stroke: '#8b5cf6',
      strokeThickness: 2,
      shadow: { color: '#a855f7', blur: 20, fill: true }
    }).setOrigin(0.5);
    this.tweens.add({ targets: title, alpha: { from: 0.88, to: 1 }, duration: 1500, yoyo: true, repeat: -1 });

    this.add.text(width / 2, height * 0.115 + 31, 'DEEP SPACE DEFENCE SYSTEM', {
      fontFamily: 'monospace', fontSize: '8px', color: '#a5c7e8', letterSpacing: 2
    }).setOrigin(0.5);

    // A restrained animated sweep reinforces the radar already built into the artwork.
    const radarX = width / 2;
    const radarY = height * 0.505;
    const radarRadius = Math.min(width * 0.115, 48);
    const radarSweep = this.add.graphics().setDepth(2);
    const drawSweep = (angle: number): void => {
      radarSweep.clear();
      radarSweep.lineStyle(2, 0x67e8f9, 0.78);
      radarSweep.lineBetween(radarX, radarY, radarX + Math.cos(angle) * radarRadius, radarY + Math.sin(angle) * radarRadius);
      radarSweep.fillStyle(0x67e8f9, 0.8);
      radarSweep.fillCircle(radarX + Math.cos(angle) * radarRadius * 0.72, radarY + Math.sin(angle) * radarRadius * 0.72, 2);
    };
    const sweepState = { angle: 0 };
    this.tweens.add({
      targets: sweepState, angle: Math.PI * 2, duration: 4200, repeat: -1, ease: 'Linear',
      onUpdate: () => drawSweep(sweepState.angle)
    });
    drawSweep(0);

    this.status = this.add.text(width / 2, height * 0.655, 'FLIGHT SYSTEMS ONLINE', {
      fontFamily: 'monospace', fontSize: '8px', color: '#9beaff', letterSpacing: 1.5,
      shadow: { color: '#22d3ee', blur: 8, fill: true }
    }).setOrigin(0.5);
    this.tweens.add({ targets: this.status, alpha: { from: 0.58, to: 1 }, duration: 1100, yoyo: true, repeat: -1 });

    // The control is a real Phaser object, positioned over the empty console plate.
    const buttonY = height * 0.72;
    const buttonWidth = Math.min(248, width - 84);
    this.button = this.add.container(width / 2, buttonY).setDepth(5);
    const shadow = this.add.rectangle(0, 7, buttonWidth, 58, 0x100b27, 0.92)
      .setStrokeStyle(2, 0x6d28d9, 0.95);
    this.plate = this.add.rectangle(0, 0, buttonWidth, 56, 0x581cba, 0.94)
      .setStrokeStyle(2, 0xe9d5ff, 0.95);
    const inner = this.add.rectangle(0, 0, buttonWidth - 10, 46, 0x7e22ce, 0.74)
      .setStrokeStyle(1, 0xc4b5fd, 0.85);
    this.label = this.add.text(0, -1, '▶  NEW GAME', {
      fontFamily: 'monospace',
      fontSize: width < 360 ? '16px' : '18px',
      color: '#ffffff',
      fontStyle: 'bold',
      letterSpacing: 1,
      shadow: { color: '#ffffff', blur: 8, fill: true }
    }).setOrigin(0.5);
    this.button.add([shadow, this.plate, inner, this.label]);

    this.hitArea = this.add.rectangle(width / 2, buttonY, buttonWidth + 24, 82, 0xffffff, 0)
      .setDepth(6).setInteractive({ useHandCursor: true });
    this.hitArea.on('pointerdown', this.beginGame, this);

    this.add.text(width / 2, height * 0.805, 'FLIGHT COMPUTER  •  BUILD 01.0', {
      fontFamily: 'monospace', fontSize: '7px', color: '#a4b2d0', letterSpacing: 1
    }).setOrigin(0.5);

    this.tweens.add({
      targets: this.button, scale: { from: 1, to: 1.025 },
      duration: 1050, yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
    });

    this.input.keyboard?.on('keydown-SPACE', this.beginGame, this);
    this.input.keyboard?.on('keydown-ENTER', this.beginGame, this);
    this.scale.on('resize', this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
      this.input.keyboard?.off('keydown-SPACE', this.beginGame, this);
      this.input.keyboard?.off('keydown-ENTER', this.beginGame, this);
    });
  }

  private handleResize(): void {
    if (!this.starting) this.scene.restart();
  }

  private beginGame(): void {
    if (this.starting) return;
    this.starting = true;
    ArcadeAudio.menu();
    ArcadeAudio.tone(145, 0.65, 'sawtooth', 0.12, 42);
    this.tweens.killTweensOf(this.button);
    this.button.setScale(0.94);
    this.plate.setFillStyle(0xc084fc, 0.98);
    this.label.setText('ENGAGING WARP...');
    this.status.setText('WARP DRIVE  //  ONLINE').setColor('#e9d5ff');
    this.hitArea.disableInteractive();
    this.tweens.add({
      targets: this.button, scale: 1.06, duration: 150, yoyo: true,
      onComplete: () => {
        this.cameras.main.flash(260, 145, 110, 255);
        this.cameras.main.fadeOut(420, 3, 5, 15);
        this.time.delayedCall(430, () => this.scene.start('LaunchScene'));
      }
    });
  }
}
