import Phaser from 'phaser';
import { ArcadeAudio } from '../systems/ArcadeAudio';

export class StartScene extends Phaser.Scene {
  private starting = false;

  constructor() {
    super('StartScene');
  }

  preload(): void {
    this.load.image('cockpit-panorama', '/bats-exe-mobile/assets/cockpit-panorama.webp');
  }

  create(): void {
    this.starting = false;
    const { width, height } = this.scale;
    this.cameras.main.setBackgroundColor('#050713');

    const cockpit = this.add.image(width / 2, height / 2, 'cockpit-panorama');
    const coverScale = Math.max(width / cockpit.width, height / cockpit.height);
    cockpit.setScale(coverScale);

    // The NEW GAME artwork is part of the background image. This invisible
    // hit target keeps the control tactile without drawing a second button.
    const buttonHitTarget = this.add.rectangle(
      width / 2,
      height * 0.795,
      width * 0.62,
      height * 0.105,
      0xffffff,
      0.001
    ).setInteractive({ useHandCursor: true });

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
