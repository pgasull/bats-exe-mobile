export const BRUTE_MAX_HITS = 6;
export const BRUTE_SPEED = 42;
export const BRUTE_KNOCKBACK_PX = 28;
export const BRUTE_KNOCKBACK_DURATION_MS = 160;
export const BRUTE_SPLIT_COUNT = 4;
export const BRUTE_SPLIT_INVULNERABILITY_MS = 350;

export interface BruteState {
  x: number;
  y: number;
  hits: number;
  knockbackRemainingMs: number;
}

export interface BruteMotion {
  x: number;
  y: number;
  knockbackRemainingMs: number;
}

/** Applies a short upward impulse, then resumes direct pursuit of the ship. */
export function hitBrute(state: BruteState): BruteState {
  return {
    ...state,
    hits: state.hits + 1,
    knockbackRemainingMs: BRUTE_KNOCKBACK_DURATION_MS
  };
}

export function isBruteDefeated(state: BruteState): boolean {
  return state.hits >= BRUTE_MAX_HITS;
}

export function updateBruteMotion(
  state: BruteState,
  shipX: number,
  shipY: number,
  delta: number
): BruteMotion {
  const seconds = delta / 1000;
  const knockbackMs = Math.min(state.knockbackRemainingMs, delta);
  const normalMs = delta - knockbackMs;
  const dx = shipX - state.x;
  const dy = shipY - state.y;
  const distance = Math.hypot(dx, dy) || 1;
  const pursuitDistance = BRUTE_SPEED * normalMs / 1000;
  const knockbackDistance = BRUTE_KNOCKBACK_PX * knockbackMs / BRUTE_KNOCKBACK_DURATION_MS;
  return {
    x: state.x + dx / distance * pursuitDistance,
    y: state.y + dy / distance * pursuitDistance - knockbackDistance,
    knockbackRemainingMs: Math.max(0, state.knockbackRemainingMs - delta)
  };
}

export function splitBatOffsets(): readonly { x: number; y: number }[] {
  return [
    { x: -1, y: -1 },
    { x: 1, y: -1 },
    { x: -1, y: 1 },
    { x: 1, y: 1 }
  ];
}
