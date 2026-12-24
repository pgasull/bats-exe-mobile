import { describe, expect, it } from 'vitest';
import {
  isEnemyProjectileOutsidePlayfield,
  isPlayerProjectileOutsidePlayfield,
  nextEnemyProjectileY,
  nextPlayerProjectileY
} from '../src/game/systems/ProjectileBehavior';

describe('ProjectileBehavior', () => {
  it('moves player projectiles upward at the configured default speed', () => {
    expect(nextPlayerProjectileY(100, 100)).toBe(44);
  });

  it('preserves weapon-specific player projectile speeds', () => {
    expect(nextPlayerProjectileY(100, 100, 800)).toBe(20);
  });

  it('removes player projectiles only after crossing the upper margin', () => {
    expect(isPlayerProjectileOutsidePlayfield(-20)).toBe(false);
    expect(isPlayerProjectileOutsidePlayfield(-20.01)).toBe(true);
  });

  it('moves enemy projectiles downward at the standard speed', () => {
    expect(nextEnemyProjectileY(100, 100)).toBe(119);
  });

  it('removes enemy projectiles only after crossing the lower margin', () => {
    expect(isEnemyProjectileOutsidePlayfield(520, 500)).toBe(false);
    expect(isEnemyProjectileOutsidePlayfield(520.01, 500)).toBe(true);
  });

  it('does not remove enemy projectiles based on horizontal position', () => {
    expect(isEnemyProjectileOutsidePlayfield(-100, 500)).toBe(false);
    expect(isEnemyProjectileOutsidePlayfield(1000, 500)).toBe(false);
  });
});
