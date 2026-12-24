import { describe, expect, it } from 'vitest';
import {
  isPickupCollected,
  isPickupExpired,
  nextPickupY,
  PICKUP_DESPAWN_MARGIN,
  PICKUP_LIFETIME_MS
} from '../src/game/systems/PickupBehavior';

describe('PickupBehavior', () => {
  it('moves pickups downward using their individual fall speed', () => {
    expect(nextPickupY(100, 100, 92)).toBe(109.2);
    expect(nextPickupY(100, 100, 82)).toBe(108.2);
  });

  it('does not expire a pickup before its lifetime is reached', () => {
    expect(isPickupExpired(PICKUP_LIFETIME_MS - 1, 100, 500)).toBe(false);
  });

  it('expires a pickup at its exact lifetime boundary', () => {
    expect(isPickupExpired(PICKUP_LIFETIME_MS, 100, 500)).toBe(true);
  });

  it('expires a pickup only after it crosses the lower playfield margin', () => {
    expect(isPickupExpired(0, 500 + PICKUP_DESPAWN_MARGIN, 500)).toBe(false);
    expect(isPickupExpired(0, 500 + PICKUP_DESPAWN_MARGIN + 0.01, 500)).toBe(true);
  });

  it('collects a pickup strictly inside its collection radius', () => {
    expect(isPickupCollected(0, 0, 3, 4, 6)).toBe(true);
  });

  it('does not collect a pickup exactly on or outside the radius', () => {
    expect(isPickupCollected(0, 0, 3, 4, 5)).toBe(false);
    expect(isPickupCollected(0, 0, 6, 0, 5)).toBe(false);
  });
});
