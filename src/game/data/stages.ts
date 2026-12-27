/**
 * Authored campaign content.
 *
 * This file is intentionally data-only: scene orchestration and wave execution
 * belong to CampaignDirector and WaveDirector, not to the stage definitions.
 */

export type FormationPattern = 'v' | 'staggered';

export interface WaveDefinition {
  /** Stable identifier within its stage. */
  id: string;
  formation: FormationPattern;
  enemyCount: number;
  baseSpeed: number;
  /** Zero-based formation slots that use the diving movement pattern. */
  diverSlots: readonly number[];
  /** Zero-based slots spawned as Brutes instead of standard bats. */
  bruteSlots?: readonly number[];
  /** Delay before this wave is allowed to enter the playfield. */
  spawnDelayMs: number;
  /** Minimum delay after this wave is cleared before the next wave begins. */
  clearDelayMs: number;
}

export interface StageDefinition {
  id: number;
  title: string;
  waves: readonly WaveDefinition[];
  /** Stage five hands control to the final-boss encounter when cleared. */
  leadsToFinalBoss: boolean;
}

const wave = (
  id: string,
  formation: FormationPattern,
  enemyCount: number,
  baseSpeed: number,
  diverSlots: readonly number[],
  spawnDelayMs: number,
  clearDelayMs: number
): WaveDefinition => ({
  id,
  formation,
  enemyCount,
  baseSpeed,
  diverSlots,
  spawnDelayMs,
  clearDelayMs
});

/**
 * Five-stage authored campaign.
 *
 * Values are initial balance settings and remain subject to full-run
 * playtesting. CampaignDirector owns progression and wave-clear tracking.
 */
export const STAGES = [
  {
    id: 1,
    title: 'FIRST CONTACT',
    leadsToFinalBoss: false,
    waves: [
      wave('1-1', 'v', 3, 82, [], 900, 1200),
      wave('1-2', 'staggered', 3, 86, [], 900, 1400),
      wave('1-3', 'v', 5, 88, [2], 1100, 1500),
      wave('1-4', 'staggered', 5, 92, [1, 3], 1100, 1800)
    ]
  },
  {
    id: 2,
    title: 'HOSTILE SWARM',
    leadsToFinalBoss: false,
    waves: [
      wave('2-1', 'staggered', 5, 94, [2], 900, 1300),
      wave('2-2', 'v', 5, 96, [1, 3], 1000, 1400),
      { ...wave('2-3', 'staggered', 7, 99, [2, 4], 1100, 1600), bruteSlots: [3] },
      { ...wave('2-4', 'v', 7, 102, [1, 5], 1200, 1900), bruteSlots: [3] }
    ]
  },
  {
    id: 3,
    title: 'DEEP SPACE',
    leadsToFinalBoss: false,
    waves: [
      wave('3-1', 'v', 5, 104, [2], 900, 1300),
      wave('3-2', 'staggered', 7, 106, [1, 5], 1000, 1500),
      { ...wave('3-3', 'v', 7, 109, [2, 4], 1100, 1700), bruteSlots: [3] },
      { ...wave('3-4', 'staggered', 9, 112, [2, 6], 1200, 2000), bruteSlots: [4] }
    ]
  },
  {
    id: 4,
    title: 'MUTATION ZONE',
    leadsToFinalBoss: false,
    waves: [
      wave('4-1', 'staggered', 7, 114, [1, 5], 900, 1300),
      { ...wave('4-2', 'v', 7, 117, [2, 4], 1000, 1500), bruteSlots: [3] },
      wave('4-3', 'staggered', 9, 120, [1, 4, 7], 1100, 1700),
      { ...wave('4-4', 'v', 9, 123, [2, 6], 1200, 2100), bruteSlots: [4] }
    ]
  },
  {
    id: 5,
    title: 'THE LAST FRONTIER',
    leadsToFinalBoss: true,
    waves: [
      wave('5-1', 'v', 7, 125, [2, 4], 900, 1300),
      { ...wave('5-2', 'staggered', 9, 128, [1, 4, 7], 1000, 1500), bruteSlots: [4] },
      wave('5-3', 'v', 9, 131, [2, 6], 1100, 1700),
      { ...wave('5-4', 'staggered', 9, 134, [1, 4, 7], 1200, 1900), bruteSlots: [4] },
      { ...wave('5-5', 'v', 11, 138, [2, 5, 8], 1300, 2300), bruteSlots: [4, 7] }
    ]
  }
] as const satisfies readonly StageDefinition[];
