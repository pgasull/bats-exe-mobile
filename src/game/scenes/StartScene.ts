import Phaser from 'phaser';
import { ArcadeAudio } from '../systems/ArcadeAudio';

export class StartScene extends Phaser.Scene {
  private starting = false;

  constructor() {
    super('StartScene');
  }

  preload(): void {
    this.load.image('cockpit-panorama', '/bats-exe-mobile/assets/cockpit-panorama-v2.png');
  }

  create(): void {
    this.starting = false;
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#050713');

    const cockpit = this.add.image(width / 2, height / 2, 'cockpit-panorama');
    const coverScale = Math.max(width / cockpit.width, height / cockpit.height);
    cockpit.setScale(coverScale);

    // Vintage sci-fi title treatment for the cockpit start screen.
    this.add.text(width / 2, height * 0.13, 'BATS.EXE', {
      fontFamily: 'Georgia, serif',
      fontSize: `${Math.max(30, Math.min(54, width * 0.105))}px`,
      fontStyle: 'bold',
      color: '#f5e8c8',
      stroke: '#321b43',
      strokeThickness: 6,
      shadow: { offsetX: 2, offsetY: 3, color: '#130b24', blur: 2, fill: true },
      letterSpacing: 2,
      align: 'center'
    }).setOrigin(0.5).setDepth(5);

    // Overlay live text on the cockpit's physical console panel.
    const buttonY = height * 0.795;
    const hint = this.add.text(width / 2, buttonY - height * 0.055, 'FLIGHT COMPUTER READY', {
      fontFamily: 'monospace',
      fontSize: `${Math.max(10, Math.min(15, width * 0.032))}px`,
      color: '#9adcf5',
      letterSpacing: 3,
      align: 'center'
    }).setOrigin(0.5).setAlpha(0.9);

    const buttonLabel = this.add.text(width / 2, buttonY, '▶  NEW GAME', {
      fontFamily: 'monospace',
      fontSize: `${Math.max(20, Math.min(30, width * 0.065))}px`,
      fontStyle: 'bold',
      color: '#ffffff',
      stroke: '#251044',
      strokeThickness: 4,
      shadow: { offsetX: 0, offsetY: 0, color: '#bd68ff', blur: 14, fill: true },
      align: 'center'
    }).setOrigin(0.5);

    const buttonHitTarget = this.add.rectangle(
      width / 2,
      buttonY,
      width * 0.72,
      height * 0.11,
      0xffffff,
      0.001
    ).setInteractive({ useHandCursor: true });

    buttonHitTarget.on('pointerover', () => {
      buttonLabel.setScale(1.06);
      buttonLabel.setColor('#e8d2ff');
      hint.setColor('#d6b7ff');
    });
    buttonHitTarget.on('pointerout', () => {
      buttonLabel.setScale(1);
      buttonLabel.setColor('#ffffff');
      hint.setColor('#9adcf5');
    });
    buttonHitTarget.on('pointerdown', this.beginGame, this);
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
    this.cameras.main.flash(260, 145, 110, 255);
    this.cameras.main.fadeOut(420, 3, 5, 15);
    this.time.delayedCall(430, () => this.scene.start('LaunchScene'));
  }
}
