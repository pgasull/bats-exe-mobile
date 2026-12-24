import Phaser from 'phaser';
import { nextPickupY } from '../systems/PickupBehavior';

/** A rare extra-life pickup. */
export class HeartPickup {
  readonly sprite: Phaser.GameObjects.Container;
  readonly speed = 82;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    this.sprite = scene.add.container(x, y).setDepth(12);
    const glow = scene.add.circle(0, 0, 15, 0xfb7185, 0.2);
    const heart = scene.add.text(0, 0, '♥', {
      fontFamily: 'monospace',
      fontSize: '24px',
      color: '#fb7185',
      stroke: '#ffffff',
      strokeThickness: 1
    }).setOrigin(0.5);
    this.sprite.add([glow, heart]);
    scene.tweens.add({ targets: this.sprite, scale: { from: 0.92, to: 1.08 }, duration: 650, yoyo: true, repeat: -1 });
  }

  update(delta: number): void {
    this.sprite.y = nextPickupY(this.sprite.y, delta, this.speed);
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
