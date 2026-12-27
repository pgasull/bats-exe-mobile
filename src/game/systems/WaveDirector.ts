import Phaser from 'phaser';
import type { WaveDefinition } from '../data/stages';

export type EnemyMovement = 'formation' | 'diver';
export type EnemyKind = 'standard' | 'brute';

export interface EnemySpawn {
  x: number;
  y: number;
  speed: number;
  phase: number;
  movement: EnemyMovement;
  kind: EnemyKind;
}

/** Turns authored wave data into spawn positions; campaign timing stays elsewhere. */
export class WaveDirector {
  createFormation(wave: WaveDefinition, width: number): EnemySpawn[] {
    const centerX = Phaser.Math.Between(
      Math.min(110, width / 2),
      Math.max(width - 110, width / 2)
    );
    const phase = Phaser.Math.FloatBetween(0, Math.PI * 2);
    const spacing = Math.min(43, (width - 72) / Math.max(wave.enemyCount - 1, 1));

    return Array.from({ length: wave.enemyCount }, (_, slot): EnemySpawn => {
      const column = slot - (wave.enemyCount - 1) / 2;
      const rowOffset = wave.formation === 'v' ? Math.abs(column) * 28 : (slot % 2) * 5;
      return {
        x: Phaser.Math.Clamp(centerX + column * spacing, 30, width - 30),
        y: -28 - rowOffset,
        speed: wave.baseSpeed + Phaser.Math.Between(-5, 5),
        phase,
        movement: wave.diverSlots.includes(slot) ? 'diver' : 'formation',
        kind: wave.bruteSlots?.includes(slot) ? 'brute' : 'standard'
      };
    });
  }
}
