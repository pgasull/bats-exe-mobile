import { describe, expect, it } from 'vitest';
import { findCollisionIndex, isWithinCollisionRadius } from '../src/game/systems/CombatResolver';

describe('CombatResolver', () => {
  it('detects positions strictly inside the collision radius', () => {
    expect(isWithinCollisionRadius({ x: 0, y: 0 }, { x: 3, y: 4 }, 6)).toBe(true);
  });

  it('does not count a position exactly on the collision boundary', () => {
    expect(isWithinCollisionRadius({ x: 0, y: 0 }, { x: 3, y: 4 }, 5)).toBe(false);
  });

  it('does not count positions outside the collision radius', () => {
    expect(isWithinCollisionRadius({ x: 0, y: 0 }, { x: 6, y: 0 }, 5)).toBe(false);
  });

  it('returns the last matching target to preserve reverse collision priority', () => {
    const targets = [
      { x: 10, y: 10 },
      { x: 11, y: 10 },
      { x: 12, y: 10 }
    ];
    expect(findCollisionIndex({ x: 10, y: 10 }, targets, 5)).toBe(2);
  });

  it('returns the matching index when only one target overlaps', () => {
    const targets = [
      { x: 100, y: 100 },
      { x: 20, y: 20 },
      { x: 200, y: 200 }
    ];
    expect(findCollisionIndex({ x: 21, y: 20 }, targets, 5)).toBe(1);
  });

  it('returns -1 when no target overlaps or the target list is empty', () => {
    expect(findCollisionIndex({ x: 0, y: 0 }, [{ x: 50, y: 50 }], 5)).toBe(-1);
    expect(findCollisionIndex({ x: 0, y: 0 }, [], 5)).toBe(-1);
  });
});
