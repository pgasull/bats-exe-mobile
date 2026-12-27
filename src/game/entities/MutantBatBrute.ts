import Phaser from 'phaser';

/** Larger procedural enemy visual for the six-hit Brute archetype. */
export class MutantBatBrute extends Phaser.GameObjects.Container {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    this.setDepth(8);

    const wings = scene.add.graphics();
    wings.fillStyle(0x7e22ce, 1);
    wings.lineStyle(3, 0xe9d5ff, 0.95);
    wings.beginPath();
    wings.moveTo(0, -12);
    wings.lineTo(-27, -32);
    wings.lineTo(-24, -5);
    wings.lineTo(-39, 18);
    wings.lineTo(-15, 15);
    wings.lineTo(0, 27);
    wings.lineTo(15, 15);
    wings.lineTo(39, 18);
    wings.lineTo(24, -5);
    wings.lineTo(27, -32);
    wings.closePath();
    wings.fillPath();
    wings.strokePath();

    this.add(wings);
    this.add(scene.add.ellipse(0, 1, 23, 31, 0xc084fc));
    this.add(scene.add.circle(-7, -4, 3, 0xfef08a));
    this.add(scene.add.circle(7, -4, 3, 0xfef08a));
    this.add(scene.add.circle(-7, -4, 1, 0x581c87));
    this.add(scene.add.circle(7, -4, 1, 0x581c87));
    scene.add.existing(this);
  }
}
