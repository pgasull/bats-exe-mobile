import Phaser from 'phaser';

/** Procedural mutant bat enemy visual. Its movement state is owned by GameScene. */
export class MutantBat extends Phaser.GameObjects.Container {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    this.setDepth(8);

    const wings = scene.add.graphics();
    wings.fillStyle(0xa855f7, 1);
    wings.lineStyle(2, 0xe9d5ff, 0.9);
    wings.beginPath();
    wings.moveTo(0, -7);
    wings.lineTo(-16, -18);
    wings.lineTo(-13, -2);
    wings.lineTo(-24, 10);
    wings.lineTo(-8, 8);
    wings.lineTo(0, 16);
    wings.lineTo(8, 8);
    wings.lineTo(24, 10);
    wings.lineTo(13, -2);
    wings.lineTo(16, -18);
    wings.closePath();
    wings.fillPath();
    wings.strokePath();

    this.add(wings);
    this.add(scene.add.ellipse(0, 0, 10, 15, 0xf0abfc));
    this.add(scene.add.circle(-3, -2, 1.7, 0xfff7ed));
    this.add(scene.add.circle(3, -2, 1.7, 0xfff7ed));
    scene.add.existing(this);
  }
}
