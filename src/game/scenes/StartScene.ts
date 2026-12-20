import Phaser from 'phaser';
import { ArcadeAudio } from '../systems/ArcadeAudio';

export class StartScene extends Phaser.Scene {
  private starting = false;

  constructor() {
    super('StartScene');
  }

  create(): void {
    this.starting = false;
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#080a18');

    for (let index = 0; index < 85; index += 1) {
      const star = this.add.circle(
        Phaser.Math.Between(5, width - 5),
        Phaser.Math.Between(5, height - 5),
        Phaser.Math.FloatBetween(0.5, 1.6),
        0xded9ff,
        Phaser.Math.FloatBetween(0.2, 0.8)
      );
      this.tweens.add({
        targets: star,
        alpha: { from: 0.15, to: 0.9 },
        duration: Phaser.Math.Between(650, 1700),
        yoyo: true,
        repeat: -1,
        delay: Phaser.Math.Between(0, 900)
      });
    }

    this.add.text(width / 2, height * 0.25, 'BATS.EXE', {
      fontFamily: 'monospace',
      fontSize: Math.min(58, width * 0.14),
      color: '#f5f3ff',
      fontStyle: 'bold',
      stroke: '#a855f7',
      strokeThickness: 2
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.25 + 58, 'MUTANT SPACE BATS', {
      fontFamily: 'monospace',
      fontSize: '11px',
      color: '#a5b4fc',
      letterSpacing: 4
    }).setOrigin(0.5);

    this.add.text(width / 2, height * 0.43, 'THEY ARE COMING FOR YOU', {
      fontFamily: 'monospace',
      fontSize: '10px',
      color: '#777b9c',
      letterSpacing: 1.5
    }).setOrigin(0.5);

    const buttonY = height * 0.67;
    const button = this.add.container(width / 2, buttonY);
    const shadow = this.add.rectangle(0, 7, 238, 66, 0x581c87).setOrigin(0.5);
    const plate = this.add.rectangle(0, 0, 238, 66, 0x7e22ce)
      .setStrokeStyle(2, 0xe9d5ff);
    const label = this.add.text(0, -1, '▶  NEW GAME', {
      fontFamily: 'monospace',
      fontSize: '20px',
      color: '#ffffff',
      fontStyle: 'bold',
      letterSpacing: 1
    }).setOrigin(0.5);
    button.add([shadow, plate, label]);
    const hitArea = this.add.rectangle(width / 2, buttonY, 260, 82, 0xffffff, 0)
      .setInteractive({ useHandCursor: true });
    hitArea.on('pointerdown', () => this.beginGame(button, plate, label));

    this.tweens.add({
      targets: button,
      scale: { from: 1, to: 1.035 },
      duration: 850,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    this.add.text(width / 2, height * 0.82, 'INSERT COURAGE  •  PRESS START', {
      fontFamily: 'monospace',
      fontSize: '9px',
      color: '#626987',
      letterSpacing: 1
    }).setOrigin(0.5);

    this.input.keyboard?.on('keydown-SPACE', () => this.beginGame(button, plate, label));
    this.input.keyboard?.on('keydown-ENTER', () => this.beginGame(button, plate, label));

  }

  private beginGame(
    button: Phaser.GameObjects.Container,
    plate: Phaser.GameObjects.Rectangle,
    label: Phaser.GameObjects.Text
  ): void {
    if (this.starting) return;
    this.starting = true;
    ArcadeAudio.menu();
    this.time.addEvent({
      delay: 520,
      loop: true,
      callback: () => ArcadeAudio.musicNote([110, 165, 220, 165][Math.floor(this.time.now / 520) % 4])
    });
    this.tweens.killTweensOf(button);
    button.setScale(0.94);
    plate.setFillStyle(0xc084fc);
    label.setText('LOADING...');
    this.tweens.add({
      targets: button,
      scale: 1.08,
      duration: 130,
      yoyo: true,
      onComplete: () => {
        this.cameras.main.flash(180, 190, 120, 255);
        this.cameras.main.fadeOut(320, 5, 6, 18);
        this.time.delayedCall(340, () => this.scene.start('GameScene'));
      }
    });
  }
}
