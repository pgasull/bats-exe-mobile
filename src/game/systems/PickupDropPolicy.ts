import type { CrystalType } from './WeaponSystem';

export interface PickupDropResult {
  heart: boolean;
  crystal: CrystalType | null;
}

export type RandomInteger = (min: number, max: number) => number;

/**
 * Deterministic pickup-drop policy. Rendering and Phaser random-number
 * generation stay outside this class so the policy can be unit tested.
 */
export class PickupDropPolicy {
  private lastCrystalDropAt = -2000;
  private lastHeartDropAt = -10000;
  private killsSinceHeartDrop = 0;

  roll(now: number, randomInt: RandomInteger): PickupDropResult {
    this.killsSinceHeartDrop += 1;

    const heartCooldownElapsed = now - this.lastHeartDropAt >= 10000;
    const heartIsDue = this.killsSinceHeartDrop >= 35;
    const heart = heartCooldownElapsed
      && (heartIsDue || randomInt(1, 1000) <= 25);

    if (heart) {
      this.lastHeartDropAt = now;
      this.killsSinceHeartDrop = 0;
    }

    if (now - this.lastCrystalDropAt < 2000 || randomInt(1, 1000) > 75) {
      return { heart, crystal: null };
    }

    const roll = randomInt(1, 7);
    const crystal: CrystalType = roll === 1 ? 'blue'
      : roll <= 3 ? 'green'
      : roll <= 5 ? 'red'
      : 'white';

    this.lastCrystalDropAt = now;
    return { heart, crystal };
  }

  reset(): void {
    this.lastCrystalDropAt = -2000;
    this.lastHeartDropAt = -10000;
    this.killsSinceHeartDrop = 0;
  }
}
