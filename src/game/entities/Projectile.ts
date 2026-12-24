import Phaser from 'phaser';
import {
  isEnemyProjectileOutsidePlayfield,
  isPlayerProjectileOutsidePlayfield,
  nextEnemyProjectileY,
  nextPlayerProjectileY
} from '../systems/ProjectileBehavior';

/** Player projectile display object and its movement speed. */
export class PlayerProjectile {
  readonly sprite: Phaser.GameObjects.Arc;
  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    radius = 4,
    private readonly speed = 560
  ) {
    this.sprite = scene.add.circle(x, y, radius, 0x67e8f9).setDepth(9);
    if (radius > 4) this.sprite.setStrokeStyle(2, 0xffffff, 0.95);
  }

  update(delta: number): void {
    this.sprite.y = nextPlayerProjectileY(this.sprite.y, delta, this.speed);
  }

  isOutsidePlayfield(): boolean {
    return isPlayerProjectileOutsidePlayfield(this.sprite.y);
  }

  destroy(): void {
    this.sprite.destroy();
  }
}

/** Standard enemy projectile that travels straight down the playfield. */
export class EnemyProjectile {
  readonly sprite: Phaser.GameObjects.Arc;
  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.sprite = scene.add.circle(x, y, 5, 0xfb7185).setDepth(10);
    this.sprite.setStrokeStyle(2, 0xfda4af, 0.9);
  }

  update(delta: number): void {
    this.sprite.y = nextEnemyProjectileY(this.sprite.y, delta);
  }

  isOutsidePlayfield(_width: number, height: number): boolean {
    return isEnemyProjectileOutsidePlayfield(this.sprite.y, height);
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
