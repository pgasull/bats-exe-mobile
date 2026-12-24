export interface Position {
  x: number;
  y: number;
}

/**
 * Returns whether two points are strictly closer than the collision radius.
 * The strict comparison preserves the original Phaser collision thresholds.
 */
export function isWithinCollisionRadius(
  first: Position,
  second: Position,
  radius: number
): boolean {
  return Math.hypot(first.x - second.x, first.y - second.y) < radius;
}

/**
 * Finds the last matching target, preserving GameScene's reverse iteration
 * and collision priority without depending on Phaser display objects.
 */
export function findCollisionIndex(
  source: Position,
  targets: readonly Position[],
  radius: number
): number {
  for (let index = targets.length - 1; index >= 0; index -= 1) {
    if (isWithinCollisionRadius(source, targets[index], radius)) return index;
  }
  return -1;
}
