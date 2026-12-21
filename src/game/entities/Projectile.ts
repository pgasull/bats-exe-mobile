import Phaser from 'phaser';

/** Player projectile display object and its movement speed. */
export class PlayerProjectile {
  readonly sprite: Phaser.GameObjects.Arc;
  readonly speed = 560;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.sprite = scene.add.circle(x, y, 4, 0x67e8f9).setDepth(9);
  }

  update(delta: number): void {
    this.sprite.y -= this.speed * delta / 1000;
  }

  isOutsidePlayfield(): boolean {
    return this.sprite.y < -20;
  }

  destroy(): void {
    this.sprite.destroy();
  }
}

/** Standard enemy projectile that travels straight down the playfield. */
export class EnemyProjectile {
  readonly sprite: Phaser.GameObjects.Arc;
  private readonly speed = 190;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.sprite = scene.add.circle(x, y, 5, 0xfb7185).setDepth(10);
    this.sprite.setStrokeStyle(2, 0xfda4af, 0.9);
  }

  update(delta: number): void {
    this.sprite.y += this.speed * delta / 1000;
  }

  isOutsidePlayfield(_width: number, height: number): boolean {
    return this.sprite.y > height + 20;
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
