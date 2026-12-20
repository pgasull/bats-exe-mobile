import Phaser from 'phaser';

/** Player spacecraft display object. Movement and combat rules stay in the scene for now. */
export class PlayerShip extends Phaser.GameObjects.Container {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y);
    this.setDepth(10);

    const body = scene.add.graphics();
    body.fillStyle(0x67e8f9, 1);
    body.lineStyle(2, 0xe0fbff, 1);
    body.beginPath();
    body.moveTo(0, -25);
    body.lineTo(19, 17);
    body.lineTo(7, 12);
    body.lineTo(0, 19);
    body.lineTo(-7, 12);
    body.lineTo(-19, 17);
    body.closePath();
    body.fillPath();
    body.strokePath();
    body.fillStyle(0xa78bfa, 1);
    body.fillEllipse(0, 2, 9, 18);
    body.fillStyle(0xf0abfc, 0.9);
    body.fillTriangle(-5, 18, 0, 31, 5, 18);

    this.add(body);
    this.add(scene.add.circle(0, -2, 3, 0xffffff));
    scene.add.existing(this);
  }
}
