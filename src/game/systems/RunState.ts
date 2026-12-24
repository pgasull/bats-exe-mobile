/** Pure run-level scoring and life rules, independent of Phaser presentation. */
export class RunState {
  private currentScore = 0;
  private currentLives = 3;

  get score(): number {
    return this.currentScore;
  }

  get lives(): number {
    return this.currentLives;
  }

  addScore(points: number): void {
    if (!Number.isFinite(points) || points <= 0) return;
    this.currentScore += Math.floor(points);
  }

  addLife(): void {
    this.currentLives += 1;
  }

  loseLife(): number {
    this.currentLives = Math.max(0, this.currentLives - 1);
    return this.currentLives;
  }

  reset(): void {
    this.currentScore = 0;
    this.currentLives = 3;
  }
}
