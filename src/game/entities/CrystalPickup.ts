import Phaser from 'phaser';
import { nextPickupY } from '../systems/PickupBehavior';
import type { CrystalType } from '../systems/WeaponSystem';

const CRYSTAL_COLORS: Record<CrystalType, number> = {
  green: 0x4ade80,
  red: 0xfb7185,
  blue: 0x60a5fa,
  white: 0xf8fafc,
};

/** A falling crystal pickup. Lifetime and collection are managed by GameScene. */
export class CrystalPickup {
  readonly sprite: Phaser.GameObjects.Container;
  readonly type: CrystalType;
  readonly speed = 92;

  constructor(scene: Phaser.Scene, x: number, y: number, type: CrystalType) {
    this.type = type;
    this.sprite = scene.add.container(x, y).setDepth(11);
    const color = CRYSTAL_COLORS[type];
    const glow = scene.add.circle(0, 0, 13, color, 0.16);
    const crystal = scene.add.graphics();
    const points = [
      new Phaser.Geom.Point(0, -10),
      new Phaser.Geom.Point(8, -2),
      new Phaser.Geom.Point(5, 9),
      new Phaser.Geom.Point(-5, 9),
      new Phaser.Geom.Point(-8, -2)
    ];
    crystal.fillStyle(color, 1);
    crystal.lineStyle(2, 0xffffff, 0.9);
    crystal.fillPoints(points, true);
    crystal.strokePoints(points, true);
    this.sprite.add([glow, crystal]);
    scene.tweens.add({ targets: this.sprite, angle: 360, duration: 2400, repeat: -1 });
  }

  update(delta: number): void {
    this.sprite.y = nextPickupY(this.sprite.y, delta, this.speed);
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
