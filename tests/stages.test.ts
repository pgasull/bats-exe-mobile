import { describe, expect, it } from 'vitest';
import { STAGES } from '../src/game/data/stages';

describe('authored campaign enemy counts', () => {
  it('doubles the original enemy totals in every stage', () => {
    const totals = STAGES.map((stage) =>
      stage.waves.reduce((total, wave) => total + wave.enemyCount, 0)
    );

    expect(totals).toEqual([32, 48, 56, 64, 90]);
  });

  it('keeps every authored Brute slot inside its wave formation', () => {
    for (const stage of STAGES) {
      for (const wave of stage.waves) {
        for (const slot of wave.bruteSlots ?? []) {
          expect(slot).toBeGreaterThanOrEqual(0);
          expect(slot).toBeLessThan(wave.enemyCount);
        }
      }
    }
  });
});
