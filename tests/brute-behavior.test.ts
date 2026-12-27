import { describe, expect, it } from 'vitest';
import {
  BRUTE_KNOCKBACK_DURATION_MS,
  BRUTE_MAX_HITS,
  BRUTE_SPLIT_COUNT,
  BRUTE_SPEED,
  hitBrute,
  isBruteDefeated,
  splitBatOffsets,
  updateBruteMotion,
  type BruteState
} from '../src/game/systems/BruteBehavior';

describe('BruteBehavior', () => {
  const brute: BruteState = {
    x: 100,
    y: 100,
    hits: 0,
    knockbackRemainingMs: 0
  };

  it('requires exactly BRUTE_MAX_HITS impacts to defeat the Brute', () => {
    let state = brute;
    for (let hit = 0; hit < BRUTE_MAX_HITS - 1; hit += 1) state = hitBrute(state);
    expect(isBruteDefeated(state)).toBe(false);
    expect(isBruteDefeated(hitBrute(state))).toBe(true);
  });

  it('resets the short knockback window on every hit', () => {
    const hit = hitBrute({ ...brute, knockbackRemainingMs: 40 });
    expect(hit.hits).toBe(1);
    expect(hit.knockbackRemainingMs).toBe(BRUTE_KNOCKBACK_DURATION_MS);
  });

  it('uses the increased pursuit speed while remaining below standard stage speeds', () => {
    expect(BRUTE_SPEED).toBe(94.5);
    expect(BRUTE_SPEED).toBeLessThan(99);
  });

  it('moves toward the ship when not in knockback', () => {
    const motion = updateBruteMotion(brute, 100, 200, 1000);
    expect(motion.x).toBeCloseTo(100);
    expect(motion.y).toBeGreaterThan(100);
    expect(motion.knockbackRemainingMs).toBe(0);
  });

  it('applies an upward impulse after a hit while preserving pursuit', () => {
    const hit = hitBrute(brute);
    const motion = updateBruteMotion(hit, 100, 200, 80);
    expect(motion.y).toBeLessThan(brute.y);
    expect(motion.knockbackRemainingMs).toBe(80);
  });

  it('resumes pursuit after the knockback window expires', () => {
    const hit = hitBrute(brute);
    const afterImpulse = updateBruteMotion(hit, 100, 200, 200);
    const resumed = updateBruteMotion({
      ...hit,
      x: afterImpulse.x,
      y: afterImpulse.y,
      knockbackRemainingMs: afterImpulse.knockbackRemainingMs
    }, 100, 200, 100);
    expect(afterImpulse.knockbackRemainingMs).toBe(0);
    expect(resumed.y).toBeGreaterThan(afterImpulse.y);
  });

  it('creates exactly four split directions', () => {
    const offsets = splitBatOffsets();
    expect(offsets).toHaveLength(BRUTE_SPLIT_COUNT);
    expect(new Set(offsets.map(({ x, y }) => `${x},${y}`)).size).toBe(4);
  });
});
