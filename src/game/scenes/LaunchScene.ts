import Phaser from 'phaser';
import { ArcadeAudio } from '../systems/ArcadeAudio';

interface WarpStar {
  sprite: Phaser.GameObjects.Rectangle;
  angle: number;
  distance: number;
  speed: number;
}

export class LaunchScene extends Phaser.Scene {
  private stars: WarpStar[] = [];
  private elapsed = 0;
  private ship!: Phaser.GameObjects.Triangle;

  constructor() { super('LaunchScene'); }

  create(): void {
    this.elapsed = 0;
    this.stars = [];
    const { width, height } = this.scale;
    const centerX = width / 2;
    const centerY = height / 2;
    this.cameras.main.setBackgroundColor('#02030b');

    const nebula = this.add.graphics();
    nebula.fillGradientStyle(0x29104d, 0x120c35, 0x02030b, 0x02030b, 0.9);
    nebula.fillCircle(centerX, centerY, Math.max(width, height) * 0.58);

    // Layered elliptical rings create a stylised, original warp aperture.
    for (let i = 0; i < 7; i += 1) {
      const ring = this.add.ellipse(centerX, centerY, width * (0.28 + i * 0.095), height * (0.12 + i * 0.043));
      ring.setFillStyle(0x000000, 0);
      ring.setStrokeStyle(i % 2 === 0 ? 3 : 1, i % 2 === 0 ? 0x9d4edd : 0x38bdf8, 0.72 - i * 0.055);
      ring.setScale(0.08);
      this.tweens.add({
        targets: ring, scaleX: 1.12 + i * 0.12, scaleY: 1.12 + i * 0.12,
        alpha: 0, duration: 2300, delay: i * 95, ease: 'Cubic.easeOut'
      });
    }

    const core = this.add.circle(centerX, centerY, 18, 0xe9d5ff, 0.95);
    core.setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({ targets: core, scale: 7.5, alpha: 0, duration: 1900, ease: 'Cubic.easeIn' });
    const innerCore = this.add.circle(centerX, centerY, 9, 0xffffff, 0.9);
    innerCore.setBlendMode(Phaser.BlendModes.ADD);
    this.tweens.add({ targets: innerCore, scale: 3, alpha: 0, duration: 1500, ease: 'Cubic.easeIn' });

    for (let i = 0; i < 105; i += 1) {
      const angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const distance = Phaser.Math.FloatBetween(12, Math.max(width, height) * 0.52);
      const x = centerX + Math.cos(angle) * distance;
      const y = centerY + Math.sin(angle) * distance;
      const streak = this.add.rectangle(x, y, 1.5, Phaser.Math.FloatBetween(3, 10), i % 3 === 0 ? 0x67e8f9 : 0xd8b4fe, 0.8);
      streak.setRotation(angle + Math.PI / 2);
      streak.setBlendMode(Phaser.BlendModes.ADD);
      this.stars.push({ sprite: streak, angle, distance, speed: Phaser.Math.FloatBetween(110, 250) });
    }

    this.ship = this.add.triangle(centerX, height * 0.79, 0, 34, 17, -18, 34, 34, 0xe0f2fe, 1);
    this.ship.setStrokeStyle(2, 0x67e8f9, 1);
    this.ship.setScale(1.05);
    this.tweens.add({
      targets: this.ship, x: centerX, y: centerY + 10, scale: 0.08,
      angle: 720, duration: 2850, ease: 'Cubic.easeIn'
    });

    this.add.text(centerX, height * 0.12, 'WARP DRIVE  //  ENGAGED', {
      fontFamily: 'monospace', fontSize: '10px', color: '#c4b5fd', letterSpacing: 2
    }).setOrigin(0.5);
    this.add.text(centerX, height * 0.88, 'NAVIGATING THE DEEP', {
      fontFamily: 'monospace', fontSize: '9px', color: '#7dd3fc', letterSpacing: 2
    }).setOrigin(0.5);

    ArcadeAudio.tone(82, 1.8, 'sawtooth', 0.1, 520);
    ArcadeAudio.tone(440, 0.9, 'triangle', 0.055, 110);
    this.cameras.main.zoom = 1;
    this.tweens.add({ targets: this.cameras.main, zoom: 1.16, duration: 2900, ease: 'Cubic.easeIn' });

    this.time.delayedCall(3050, () => {
      this.cameras.main.flash(240, 205, 235, 255);
      this.cameras.main.fadeOut(360, 3, 5, 15);
      this.time.delayedCall(380, () => this.scene.start('GameScene'));
    });
  }

  update(_time: number, delta: number): void {
    this.elapsed += delta / 1000;
    const { width, height } = this.scale;
    const centerX = width / 2;
    const centerY = height / 2;
    const acceleration = 1 + this.elapsed * 2.4;

    for (const star of this.stars) {
      star.distance += star.speed * acceleration * delta / 1000;
      if (star.distance > Math.max(width, height) * 0.72) {
        star.distance = Phaser.Math.FloatBetween(4, 24);
        star.angle = Phaser.Math.FloatBetween(0, Math.PI * 2);
      }
      const x = centerX + Math.cos(star.angle) * star.distance;
      const y = centerY + Math.sin(star.angle) * star.distance;
      star.sprite.setPosition(x, y);
      star.sprite.setSize(1.5, Math.min(42, 4 + star.distance * 0.055 * acceleration));
      star.sprite.setRotation(star.angle + Math.PI / 2);
      star.sprite.setAlpha(Phaser.Math.Clamp(0.25 + star.distance / (Math.max(width, height) * 0.6), 0.2, 1));
    }
  }
}
