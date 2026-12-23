import { describe, expect, it } from 'vitest';
import { PickupDropPolicy } from '../src/game/systems/PickupDropPolicy';

describe('PickupDropPolicy', () => {
  it('uses the 7.5% crystal drop threshold', () => {
    const policy = new PickupDropPolicy();
    const noDrop = policy.roll(0, () => 76);
    expect(noDrop.crystal).toBeNull();

    const dropPolicy = new PickupDropPolicy();
    const drop = dropPolicy.roll(0, (min, max) => min === 1 && max === 1000 ? 75 : 4);
    expect(drop.crystal).toBe('red');
  });

  it('weights blue at half the frequency of each other crystal', () => {
    const expected: Array<[number, string]> = [
      [1, 'blue'], [2, 'green'], [3, 'green'],
      [4, 'red'], [5, 'red'], [6, 'white'], [7, 'white']
    ];

    for (const [roll, type] of expected) {
      const policy = new PickupDropPolicy();
      const result = policy.roll(0, (min, max) => {
        if (min === 1 && max === 1000) return 1;
        return roll;
      });
      expect(result.crystal).toBe(type);
    }
  });

  it('guarantees a heart by the 35th kill when the cooldown has elapsed', () => {
    const policy = new PickupDropPolicy();
    let result = { heart: false, crystal: null as null | 'green' | 'red' | 'blue' | 'white' };
    for (let kill = 1; kill <= 35; kill += 1) {
      result = policy.roll(kill * 100, () => 1000);
    }
    expect(result.heart).toBe(true);
  });

  it('respects the heart cooldown after a drop', () => {
    const policy = new PickupDropPolicy();
    let heartDropped = false;
    for (let kill = 1; kill <= 35; kill += 1) {
      heartDropped = policy.roll(kill * 100, () => 1000).heart;
    }
    expect(heartDropped).toBe(true);
    expect(policy.roll(4000, () => 1).heart).toBe(false);
  });

  it('resets its deterministic run state', () => {
    const policy = new PickupDropPolicy();
    for (let kill = 1; kill <= 35; kill += 1) policy.roll(kill * 100, () => 1000);
    policy.reset();
    expect(policy.roll(0, () => 1000).heart).toBe(false);
  });
});
