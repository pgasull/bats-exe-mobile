import { describe, expect, it } from 'vitest';
import {
  initialEnemyShotAt,
  nextEnemyShotAt,
  updateEnemyMotion,
  type EnemyMotionState
} from '../src/game/systems/EnemyBehavior';

describe('EnemyBehavior', () => {
  const formationEnemy: EnemyMotionState = {
    age: 0,
    baseX: 200,
    baseY: -28,
    speed: 80,
    phase: 0,
    movement: 'formation'
  };

  it('preserves formation movement and advances age using delta and speed multiplier', () => {
    const motion = updateEnemyMotion(formationEnemy, 1000, 1.5, 250);
    const age = 1.5;
    const sway = Math.sin(age * 1.55);

    expect(motion.age).toBe(age);
    expect(motion.x).toBeCloseTo(200 + sway * 64);
    expect(motion.y).toBe(92);
    expect(motion.rotation).toBeCloseTo(sway * 0.16);
  });

  it('preserves diver tracking, acceleration curve and rotation clamp', () => {
    const diver: EnemyMotionState = {
      ...formationEnemy,
      age: 2,
      movement: 'diver',
      phase: 0.4,
      speed: 100
    };
    const motion = updateEnemyMotion(diver, 1000, 1, 500);
    const age = 3;
    const sway = Math.sin(age * 1.55 + 0.4);
    const tracking = Math.min(age * 0.55, 0.7);

    expect(motion.age).toBe(age);
    expect(motion.x).toBeCloseTo(200 + sway * 42 + (500 - 200) * tracking);
    expect(motion.y).toBeCloseTo(-28 + age * 100 + age * age * 48);
    expect(motion.rotation).toBeCloseTo(Math.max(-0.3, Math.min(0.3, sway * 0.2)));
  });

  it('does not mutate the source enemy state', () => {
    const source = { ...formationEnemy };
    updateEnemyMotion(source, 250, 1, 300);
    expect(source).toEqual(formationEnemy);
  });

  it('keeps the initial enemy shot delay between 1.8 and 2.7 seconds', () => {
    expect(initialEnemyShotAt(1000, () => 0)).toBe(2800);
    expect(initialEnemyShotAt(1000, () => 900)).toBe(3700);
  });

  it('keeps subsequent enemy shot intervals between 2.6 and 3.5 seconds', () => {
    expect(nextEnemyShotAt(5000, () => 0)).toBe(7600);
    expect(nextEnemyShotAt(5000, () => 900)).toBe(8500);
  });
});
