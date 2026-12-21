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


/** Aimed enemy projectile. Direction is locked when the enemy fires. */
export class EnemyProjectile {
  readonly sprite: Phaser.GameObjects.Arc;
  private readonly velocity: Phaser.Math.Vector2;
  private readonly speed = 190;

  constructor(scene: Phaser.Scene, x: number, y: number, directionX: number, directionY: number) {
    this.velocity = new Phaser.Math.Vector2(directionX, directionY).normalize();
    this.sprite = scene.add.circle(x, y, 5, 0xfb7185).setDepth(10);
    this.sprite.setStrokeStyle(2, 0xfda4af, 0.9);
  }

  update(delta: number): void {
    this.sprite.x += this.velocity.x * this.speed * delta / 1000;
    this.sprite.y += this.velocity.y * this.speed * delta / 1000;
  }

  isOutsidePlayfield(width: number, height: number): boolean {
    return this.sprite.x < -20 || this.sprite.x > width + 20
      || this.sprite.y < -20 || this.sprite.y > height + 20;
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
