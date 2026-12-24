import type { EnemyMovement } from './WaveDirector';

export interface EnemyMotionState {
  age: number;
  baseX: number;
  baseY: number;
  speed: number;
  phase: number;
  movement: EnemyMovement;
}

export interface EnemyMotion {
  age: number;
  x: number;
  y: number;
  rotation: number;
}

export type RandomInteger = (min: number, max: number) => number;

/**
 * Calculates the next enemy position without depending on Phaser display
 * objects. The equations intentionally preserve the existing GameScene
 * movement curves and frame-delta handling.
 */
export function updateEnemyMotion(
  enemy: EnemyMotionState,
  delta: number,
  speedMultiplier: number,
  shipX: number
): EnemyMotion {
  const age = enemy.age + delta / 1000 * speedMultiplier;
  const formationSway = Math.sin(age * 1.55 + enemy.phase);

  if (enemy.movement === 'diver') {
    const tracking = Math.min(age * 0.55, 0.7);
    return {
      age,
      x: enemy.baseX + formationSway * 42 + (shipX - enemy.baseX) * tracking,
      y: enemy.baseY + age * enemy.speed + age * age * 48,
      rotation: clamp(formationSway * 0.2, -0.3, 0.3)
    };
  }

  return {
    age,
    x: enemy.baseX + formationSway * 64,
    y: enemy.baseY + age * enemy.speed,
    rotation: formationSway * 0.16
  };
}

/** Preserves the initial 1.8–2.7 second enemy firing delay. */
export function initialEnemyShotAt(time: number, randomInt: RandomInteger): number {
  return time + 1800 + randomInt(0, 900);
}

/** Preserves the 2.6–3.5 second interval between regular enemy shots. */
export function nextEnemyShotAt(time: number, randomInt: RandomInteger): number {
  return time + 2600 + randomInt(0, 900);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
