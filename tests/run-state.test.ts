import { describe, expect, it } from 'vitest';
import { RunState } from '../src/game/systems/RunState';

describe('RunState', () => {
  it('starts each run with zero score and three lives', () => {
    const state = new RunState();
    expect(state.score).toBe(0);
    expect(state.lives).toBe(3);
  });

  it('accumulates positive whole-number score awards', () => {
    const state = new RunState();
    state.addScore(100);
    state.addScore(25.8);
    expect(state.score).toBe(125);
  });

  it('ignores non-positive and non-finite score awards', () => {
    const state = new RunState();
    state.addScore(0);
    state.addScore(-50);
    state.addScore(Number.NaN);
    state.addScore(Number.POSITIVE_INFINITY);
    expect(state.score).toBe(0);
  });

  it('adds lives from pickups', () => {
    const state = new RunState();
    state.addLife();
    expect(state.lives).toBe(4);
  });

  it('removes one life per hit and never drops below zero', () => {
    const state = new RunState();
    expect(state.loseLife()).toBe(2);
    expect(state.loseLife()).toBe(1);
    expect(state.loseLife()).toBe(0);
    expect(state.loseLife()).toBe(0);
  });

  it('resets score and lives for a restarted run', () => {
    const state = new RunState();
    state.addScore(500);
    state.addLife();
    state.loseLife();
    state.reset();
    expect(state.score).toBe(0);
    expect(state.lives).toBe(3);
  });
});
