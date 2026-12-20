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

  create(): void {
    this.starting = false;
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#050713');

    const background = this.add.graphics();
    background.fillGradientStyle(0x11152b, 0x080d20, 0x030611, 0x050713, 1);
    background.fillRect(0, 0, width, height);
    background.lineStyle(1, 0x26385c, 0.35);
    for (let y = 0; y < height; y += 34) background.lineBetween(0, y, width, y);

    for (let i = 0; i < 62; i += 1) {
      const star = this.add.circle(Phaser.Math.Between(4, width - 4), Phaser.Math.Between(4, height - 4),
        Phaser.Math.FloatBetween(0.45, 1.25), 0xb9d8ff, Phaser.Math.FloatBetween(0.18, 0.72));
      this.tweens.add({ targets: star, alpha: { from: 0.16, to: 0.8 },
        duration: Phaser.Math.Between(800, 1900), yoyo: true, repeat: -1,
        delay: Phaser.Math.Between(0, 1000) });
    }

    const frame = this.add.graphics();
    frame.lineStyle(2, 0x36557d, 0.9);
    frame.strokeRoundedRect(12, 14, width - 24, height - 28, 18);
    frame.lineStyle(1, 0x8b5cf6, 0.42);
    frame.strokeRoundedRect(19, 21, width - 38, height - 42, 14);
    frame.lineStyle(2, 0x38bdf8, 0.7);
    frame.lineBetween(28, 52, 72, 52);
    frame.lineBetween(width - 72, 52, width - 28, 52);

    this.add.text(width / 2, height * 0.105, 'BATS.EXE', {
      fontFamily: 'monospace', fontSize: Math.min(46, width * 0.125), color: '#f4f2ff',
      fontStyle: 'bold', stroke: '#8b5cf6', strokeThickness: 2,
      shadow: { color: '#8b5cf6', blur: 18, fill: true }
    }).setOrigin(0.5);
    this.add.text(width / 2, height * 0.105 + 38, 'DEEP SPACE DEFENCE SYSTEM', {
      fontFamily: 'monospace', fontSize: '9px', color: '#8ab9df', letterSpacing: 2
    }).setOrigin(0.5);

    this.addPanel(width * 0.08, height * 0.24, width * 0.38, height * 0.16, 'NAVIGATION', 'SECTOR 09 / UNKNOWN', 0x38bdf8);
    this.addPanel(width * 0.54, height * 0.24, width * 0.38, height * 0.16, 'REACTOR', 'CORE STABLE // 98%', 0xa78bfa);
    this.addRadar(width / 2, height * 0.535, Math.min(width * 0.235, height * 0.12));

    this.status = this.add.text(width / 2, height * 0.685, 'ALL SYSTEMS STANDBY', {
      fontFamily: 'monospace', fontSize: '9px', color: '#7dd3fc', letterSpacing: 1.5
    }).setOrigin(0.5);
    this.tweens.add({ targets: this.status, alpha: { from: 0.48, to: 1 }, duration: 1100, yoyo: true, repeat: -1 });

    const buttonY = height * 0.79;
    const buttonWidth = Math.min(250, width - 72);
    this.button = this.add.container(width / 2, buttonY);
    const shadow = this.add.rectangle(0, 8, buttonWidth, 62, 0x160b35).setStrokeStyle(2, 0x4c1d95);
    this.plate = this.add.rectangle(0, 0, buttonWidth, 62, 0x5b21b6).setStrokeStyle(2, 0xd8b4fe);
    const inner = this.add.rectangle(0, 0, buttonWidth - 12, 50, 0x7e22ce, 0.65).setStrokeStyle(1, 0xc4b5fd, 0.65);
    this.label = this.add.text(0, -1, '▶  NEW GAME', {
      fontFamily: 'monospace', fontSize: width < 360 ? '17px' : '19px',
      color: '#ffffff', fontStyle: 'bold', letterSpacing: 1
    }).setOrigin(0.5);
    this.button.add([shadow, this.plate, inner, this.label]);

    this.hitArea = this.add.rectangle(width / 2, buttonY, buttonWidth + 18, 84, 0xffffff, 0)
      .setInteractive({ useHandCursor: true });
    this.hitArea.on('pointerdown', this.beginGame, this);

    this.addReadout(width / 2, height * 0.89, 'FLIGHT COMPUTER  •  BUILD 01.0', '#596d91');
    this.addReadout(width / 2, height * 0.925, 'MOVE  ◈  FIRE  ◈  SURVIVE', '#53617f');
    this.tweens.add({ targets: this.button, scale: { from: 1, to: 1.025 },
      duration: 1050, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    this.input.keyboard?.on('keydown-SPACE', this.beginGame, this);
    this.input.keyboard?.on('keydown-ENTER', this.beginGame, this);
    this.scale.on('resize', this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
      this.input.keyboard?.off('keydown-SPACE', this.beginGame, this);
      this.input.keyboard?.off('keydown-ENTER', this.beginGame, this);
    });
  }

  private addPanel(x: number, y: number, w: number, h: number, heading: string, value: string, accent: number): void {
    const panel = this.add.container(x, y);
    panel.add(this.add.rectangle(0, 0, w, h, 0x0b1428, 0.88).setOrigin(0).setStrokeStyle(1, accent, 0.7));
    panel.add(this.add.text(10, 8, heading, { fontFamily: 'monospace', fontSize: '8px', color: '#8da5c7', letterSpacing: 1 }));
    panel.add(this.add.text(10, 27, value, { fontFamily: 'monospace', fontSize: '8px', color: '#dbeafe' }));
    const bars = this.add.graphics();
    bars.fillStyle(accent, 0.75);
    for (let i = 0; i < 5; i += 1) bars.fillRect(10 + i * (w - 28) / 5, h - 17, (w - 42) / 5, 4 + (i % 3) * 3);
    panel.add(bars);
  }

  private addRadar(x: number, y: number, radius: number): void {
    const radar = this.add.container(x, y);
    const graphics = this.add.graphics();
    graphics.fillStyle(0x071426, 0.86); graphics.fillCircle(0, 0, radius + 9);
    graphics.lineStyle(1, 0x38bdf8, 0.72);
    graphics.strokeCircle(0, 0, radius); graphics.strokeCircle(0, 0, radius * 0.66);
    graphics.lineBetween(-radius, 0, radius, 0); graphics.lineBetween(0, -radius, 0, radius);
    radar.add(graphics);
    const sweep = this.add.rectangle(0, -radius * 0.48, 2, radius * 0.96, 0x67e8f9, 0.72).setOrigin(0.5, 1);
    radar.add(sweep);
    this.tweens.add({ targets: sweep, angle: 360, duration: 4200, repeat: -1, ease: 'Linear' });
    const blip = this.add.circle(radius * 0.42, -radius * 0.22, 3, 0xc4b5fd, 0.95);
    radar.add(blip);
    this.tweens.add({ targets: blip, alpha: 0.15, duration: 750, yoyo: true, repeat: -1 });
  }

  private addReadout(x: number, y: number, value: string, color: string): void {
    this.add.text(x, y, value, { fontFamily: 'monospace', fontSize: '8px', color, letterSpacing: 1 }).setOrigin(0.5);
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
    this.plate.setFillStyle(0xc084fc);
    this.label.setText('ENGAGING WARP...');
    this.status.setText('WARP DRIVE  //  ONLINE').setColor('#c4b5fd');
    this.hitArea.disableInteractive();
    this.tweens.add({ targets: this.button, scale: 1.06, duration: 150, yoyo: true,
      onComplete: () => {
        this.cameras.main.flash(260, 145, 110, 255);
        this.cameras.main.fadeOut(420, 3, 5, 15);
        this.time.delayedCall(430, () => this.scene.start('LaunchScene'));
      }
    });
  }
}
