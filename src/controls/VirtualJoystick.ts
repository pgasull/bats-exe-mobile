import Phaser from 'phaser';

export interface JoystickVector {
  x: number;
  y: number;
}

export class VirtualJoystick {
  private readonly graphics: Phaser.GameObjects.Graphics;
  private pointerId: number | null = null;
  private vector: JoystickVector = { x: 0, y: 0 };
  private readonly radius = 54;
  private readonly knobRadius = 22;
  private centerX = 0;
  private centerY = 0;

  constructor(
    private readonly scene: Phaser.Scene,
    private readonly enabled = true
  ) {
    this.graphics = scene.add.graphics().setDepth(20).setScrollFactor(0);
    this.graphics.setVisible(enabled);

    if (enabled) {
      scene.input.on('pointerdown', this.handlePointerDown, this);
      scene.input.on('pointermove', this.handlePointerMove, this);
      scene.input.on('pointerup', this.handlePointerUp, this);
      scene.input.on('gameout', this.reset, this);
    }

    this.layout();
  }

  get direction(): JoystickVector {
    return this.vector;
  }

  layout(): void {
    const { width, height } = this.scene.scale;
    this.centerX = Math.max(76, Math.min(92, width * 0.22));
    this.centerY = height - Math.max(166, Math.min(180, height * 0.21));
    if (this.enabled) this.draw();
  }

  destroy(): void {
    this.scene.input.off('pointerdown', this.handlePointerDown, this);
    this.scene.input.off('pointermove', this.handlePointerMove, this);
    this.scene.input.off('pointerup', this.handlePointerUp, this);
    this.scene.input.off('gameout', this.reset, this);
    this.graphics.destroy();
  }

  private handlePointerDown(pointer: Phaser.Input.Pointer): void {
    if (this.pointerId !== null) return;
    const distance = Phaser.Math.Distance.Between(
      pointer.x,
      pointer.y,
      this.centerX,
      this.centerY
    );
    if (distance > this.radius * 1.65) return;
    this.pointerId = pointer.id;
    this.updateVector(pointer);
  }

  private handlePointerMove(pointer: Phaser.Input.Pointer): void {
    if (pointer.id !== this.pointerId) return;
    this.updateVector(pointer);
  }

  private handlePointerUp(pointer: Phaser.Input.Pointer): void {
    if (pointer.id === this.pointerId) this.reset();
  }

  private updateVector(pointer: Phaser.Input.Pointer): void {
    const dx = pointer.x - this.centerX;
    const dy = pointer.y - this.centerY;
    const distance = Math.max(1, Math.hypot(dx, dy));
    const magnitude = Math.min(distance, this.radius) / this.radius;
    this.vector = {
      x: (dx / distance) * magnitude,
      y: (dy / distance) * magnitude
    };
    this.draw();
  }

  private reset(): void {
    this.pointerId = null;
    this.vector = { x: 0, y: 0 };
    this.draw();
  }

  private draw(): void {
    if (!this.enabled) return;
    this.graphics.clear();
    this.graphics.fillStyle(0x9b8cff, 0.13);
    this.graphics.fillCircle(this.centerX, this.centerY, this.radius + 13);
    this.graphics.lineStyle(2, 0xc4b5fd, 0.45);
    this.graphics.strokeCircle(this.centerX, this.centerY, this.radius);
    this.graphics.fillStyle(0xc4b5fd, 0.28);
    this.graphics.fillCircle(
      this.centerX + this.vector.x * this.radius,
      this.centerY + this.vector.y * this.radius,
      this.knobRadius
    );
    this.graphics.lineStyle(2, 0xe9d5ff, 0.8);
    this.graphics.strokeCircle(
      this.centerX + this.vector.x * this.radius,
      this.centerY + this.vector.y * this.radius,
      this.knobRadius
    );
  }
}