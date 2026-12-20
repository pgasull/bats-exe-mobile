import Phaser from 'phaser';

export type EnemyMovement = 'formation' | 'diver';

export interface EnemySpawn {
  x: number;
  y: number;
  speed: number;
  phase: number;
  movement: EnemyMovement;
}

/** Owns wave timing and formation composition; GameScene remains responsible for creating sprites. */
export class WaveDirector {
  private nextSpawnAt = 0;
  private waveIndex = 0;

  start(time: number): void {
    this.waveIndex = 0;
    this.nextSpawnAt = time + 900;
  }

  shouldSpawn(time: number): boolean {
    return time >= this.nextSpawnAt;
  }

  createFormation(score: number, width: number): EnemySpawn[] {
    const size = score >= 900 ? 5 : 3;
    const centerX = Phaser.Math.Between(
      Math.min(110, width / 2),
      Math.max(width - 110, width / 2)
    );
    const phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
    const baseSpeed = Phaser.Math.Between(82, 102) + Math.min(score * 0.08, 32);
    const spacing = Math.min(43, (width - 72) / Math.max(size - 1, 1));
    const isVFormation = Math.floor(score / 500) % 2 === 0;
    const hasDiver = this.waveIndex > 0 && this.waveIndex % 2 === 1;
    const diverSlot = Math.floor(size / 2);

    const formation = Array.from({ length: size }, (_, slot): EnemySpawn => {
      const column = slot - (size - 1) / 2;
      const rowOffset = isVFormation ? Math.abs(column) * 28 : (slot % 2) * 5;
      return {
        x: Phaser.Math.Clamp(centerX + column * spacing, 30, width - 30),
        y: -28 - rowOffset,
        speed: baseSpeed + Phaser.Math.Between(-5, 5),
        phase,
        movement: hasDiver && slot === diverSlot ? 'diver' : 'formation'
      };
    });

    this.waveIndex += 1;
    return formation;
  }

  scheduleNext(time: number, score: number): void {
    this.nextSpawnAt = time + Math.max(1500, 2850 - score * 1.4);
  }
}
