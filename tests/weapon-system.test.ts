import { describe, expect, it } from 'vitest';
import { WeaponSystem } from '../src/game/systems/WeaponSystem';

describe('WeaponSystem', () => {
  it('activates and expires a timed upgrade', () => {
    const weapons = new WeaponSystem();
    weapons.collect('green', 1000);
    weapons.update(1000);
    expect(weapons.fireInterval).toBe(105);
    expect(weapons.remainingFractions.green).toBe(1);

    weapons.update(10000);
    expect(weapons.fireInterval).toBe(190);
    expect(weapons.remainingFractions.green).toBe(0);
  });

  it('preserves the exact remaining duration across a pause', () => {
    const weapons = new WeaponSystem();
    weapons.collect('blue', 1000);
    weapons.update(4000);
    const beforePause = weapons.remainingFractions.blue;

    weapons.pause(4000);
    weapons.update(12000);
    expect(weapons.remainingFractions.blue).toBe(beforePause);
    expect(weapons.enemySpeedMultiplier).toBe(0.55);

    weapons.resume(12000);
    weapons.update(17000);
    expect(weapons.remainingFractions.blue).toBeCloseTo(4 / 9);
    weapons.update(21000);
    expect(weapons.enemySpeedMultiplier).toBe(1);
  });

  it('refreshes an upgrade when the same crystal is collected again', () => {
    const weapons = new WeaponSystem();
    weapons.collect('red', 0);
    weapons.collect('red', 5000);
    weapons.update(5000);
    expect(weapons.remainingFractions.red).toBe(1);
  });

  it('clears all active upgrades and pause state on reset', () => {
    const weapons = new WeaponSystem();
    weapons.collect('white', 0);
    weapons.pause(1000);
    weapons.reset();
    weapons.update(5000);
    expect(weapons.remainingFractions.white).toBe(0);
  });
});
