export type CrystalType = 'green' | 'red' | 'blue' | 'white';

interface TimedUpgrade {
  expiresAt: number;
}

const UPGRADE_DURATION_MS = 9000;

export class WeaponSystem {
  private readonly upgrades = new Map<Exclude<CrystalType, 'purple'>, TimedUpgrade>();

  collect(type: CrystalType, now: number): boolean {
    this.upgrades.set(type, { expiresAt: now + UPGRADE_DURATION_MS });
    return false;
  }

  update(now: number): void {
    this.lastUpdatedAt = now;
    for (const [type, upgrade] of this.upgrades) {
      if (now >= upgrade.expiresAt) this.upgrades.delete(type);
    }
  }

  get fireInterval(): number {
    return this.upgrades.has('green') ? 105 : 190;
  }

  get shotOffsets(): number[] {
    return this.upgrades.has('red') ? [-13, 0, 13] : [0];
  }

  get shotRadius(): number {
    return this.upgrades.has('white') ? 7 : 4;
  }

  get shotSpeed(): number {
    return this.upgrades.has('white') ? 720 : 560;
  }

  get enemySpeedMultiplier(): number {
    return this.upgrades.has('blue') ? 0.55 : 1;
  }

  get remainingFractions(): Record<CrystalType, number> {
    const now = this.lastUpdatedAt;
    return {
      green: this.remainingFraction('green', now),
      red: this.remainingFraction('red', now),
      blue: this.remainingFraction('blue', now),
      white: this.remainingFraction('white', now)
    };
  }

  private lastUpdatedAt = 0;

  private remainingFraction(type: Exclude<CrystalType, 'purple'>, now: number): number {
    const upgrade = this.upgrades.get(type);
    return upgrade ? Math.max(0, Math.min(1, (upgrade.expiresAt - now) / UPGRADE_DURATION_MS)) : 0;
  }

  reset(): void {
    this.upgrades.clear();
  }
}
