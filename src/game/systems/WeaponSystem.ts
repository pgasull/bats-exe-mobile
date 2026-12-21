export type CrystalType = 'green' | 'red' | 'blue' | 'white' | 'purple';

interface TimedUpgrade {
  expiresAt: number;
}

const UPGRADE_DURATION_MS = 9000;
const EXTRA_LIFE_CRYSTALS = 3;

export class WeaponSystem {
  private readonly upgrades = new Map<Exclude<CrystalType, 'purple'>, TimedUpgrade>();
  private extraLifeCharge = 0;

  collect(type: CrystalType, now: number): boolean {
    if (type === 'purple') {
      this.extraLifeCharge += 1;
      if (this.extraLifeCharge >= EXTRA_LIFE_CRYSTALS) {
        this.extraLifeCharge -= EXTRA_LIFE_CRYSTALS;
        return true;
      }
      return false;
    }

    this.upgrades.set(type, { expiresAt: now + UPGRADE_DURATION_MS });
    return false;
  }

  update(now: number): void {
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

  get extraLifeProgress(): number {
    return this.extraLifeCharge;
  }

  get activeSummary(): string {
    const active = [...this.upgrades.keys()].map((type) => type.toUpperCase());
    return active.length ? active.join('  ') : '—';
  }

  reset(): void {
    this.upgrades.clear();
    this.extraLifeCharge = 0;
  }
}
