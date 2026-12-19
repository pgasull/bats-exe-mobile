import Phaser from 'phaser';
import { VirtualJoystick } from '../../controls/VirtualJoystick';

export class GameScene extends Phaser.Scene {
  private joystick!: VirtualJoystick;
  private bat!: Phaser.GameObjects.Container;
  private orb!: Phaser.GameObjects.Arc;
  private scoreLabel!: Phaser.GameObjects.Text;
  private score = 0;
  private readonly speed = 230;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super('GameScene');
  }

  create(): void {
    const { width, height } = this.scale;
    this.createBackdrop(width, height);

    this.add.text(24, 34, 'BATS.EXE', {
      fontFamily: 'monospace',
      fontSize: '24px',
      color: '#f5f3ff',
      fontStyle: 'bold'
    }).setDepth(5);

    this.add.text(26, 65, 'NIGHT SHIFT // 001', {
      fontFamily: 'monospace',
      fontSize: '10px',
      color: '#8f8aa9',
      letterSpacing: 2
    }).setDepth(5);

    this.scoreLabel = this.add.text(width - 24, 38, '000', {
      fontFamily: 'monospace',
      fontSize: '22px',
      color: '#c4b5fd',
      align: 'right'
    }).setOrigin(1, 0).setDepth(5);

    this.bat = this.createBat(width / 2, height * 0.43);
    this.spawnOrb();
    this.joystick = new VirtualJoystick(this);
    this.cursors = this.input.keyboard!.createCursorKeys();

    this.scale.on('resize', this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.joystick.destroy();
      this.scale.off('resize', this.handleResize, this);
    });
  }

  update(_time: number, delta: number): void {
    const keyboardX = Number(this.cursors.right.isDown) - Number(this.cursors.left.isDown);
    const keyboardY = Number(this.cursors.down.isDown) - Number(this.cursors.up.isDown);
    const inputX = this.joystick.direction.x || keyboardX;
    const inputY = this.joystick.direction.y || keyboardY;
    const direction = new Phaser.Math.Vector2(inputX, inputY);
    if (direction.length() > 1) direction.normalize();

    this.bat.x += direction.x * this.speed * (delta / 1000);
    this.bat.y += direction.y * this.speed * (delta / 1000);

    const padding = 28;
    this.bat.x = Phaser.Math.Clamp(this.bat.x, padding, this.scale.width - padding);
    this.bat.y = Phaser.Math.Clamp(this.bat.y, 112, this.scale.height - 150);

    if (Phaser.Math.Distance.Between(this.bat.x, this.bat.y, this.orb.x, this.orb.y) < 34) {
      this.score += 1;
      this.scoreLabel.setText(this.score.toString().padStart(3, '0'));
      this.spawnOrb();
    }

    this.bat.rotation = Phaser.Math.Linear(this.bat.rotation, direction.x * 0.16, 0.08);
  }

  private createBackdrop(width: number, height: number): void {
    const background = this.add.graphics();
    background.fillGradientStyle(0x111329, 0x111329, 0x090b16, 0x090b16, 1);
    background.fillRect(0, 0, width, height);

    for (let index = 0; index < 70; index += 1) {
      const x = Phaser.Math.Between(8, width - 8);
      const y = Phaser.Math.Between(100, height - 90);
      const alpha = Phaser.Math.FloatBetween(0.18, 0.7);
      this.add.circle(x, y, Phaser.Math.FloatBetween(0.6, 1.7), 0xded9ff, alpha);
    }

    this.add.text(24, height - 42, 'DRAG THE STICK TO FLY', {
      fontFamily: 'monospace',
      fontSize: '10px',
      color: '#77738f',
      letterSpacing: 1
    }).setDepth(5);
  }

  private createBat(x: number, y: number): Phaser.GameObjects.Container {
    const bat = this.add.container(x, y).setDepth(10);
    const wings = this.add.graphics();
    wings.fillStyle(0xa78bfa, 1);
    wings.beginPath();
    wings.moveTo(0, -5);
    wings.lineTo(-34, -22);
    wings.lineTo(-25, 2);
    wings.lineTo(-38, 17);
    wings.lineTo(-12, 12);
    wings.lineTo(0, 22);
    wings.lineTo(12, 12);
    wings.lineTo(38, 17);
    wings.lineTo(25, 2);
    wings.lineTo(34, -22);
    wings.closePath();
    wings.fillPath();
    bat.add(wings);
    bat.add(this.add.circle(0, 0, 8, 0xf5d0fe));
    bat.add(this.add.circle(-3, -2, 1.5, 0x171329));
    bat.add(this.add.circle(3, -2, 1.5, 0x171329));
    return bat;
  }

  private spawnOrb(): void {
    this.orb?.destroy();
    const x = Phaser.Math.Between(42, Math.max(43, this.scale.width - 42));
    const y = Phaser.Math.Between(140, Math.max(141, this.scale.height - 170));
    this.orb = this.add.circle(x, y, 9, 0xf0abfc, 1).setDepth(8);
    this.add.circle(x, y, 17, 0xf0abfc, 0.12).setDepth(7);
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.joystick.layout();
    this.scoreLabel.setPosition(gameSize.width - 24, 38);
  }
}