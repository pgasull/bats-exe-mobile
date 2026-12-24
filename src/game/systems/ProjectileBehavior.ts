export interface ProjectileBounds {
  width: number;
  height: number;
}

const PLAYER_PROJECTILE_SPEED = 560;
const ENEMY_PROJECTILE_SPEED = 190;
const PLAYER_PROJECTILE_MARGIN = 20;
const ENEMY_PROJECTILE_MARGIN = 20;

export function nextPlayerProjectileY(y: number, delta: number): number {
  return y - PLAYER_PROJECTILE_SPEED * delta / 1000;
}

export function isPlayerProjectileOutsidePlayfield(y: number): boolean {
  return y < -PLAYER_PROJECTILE_MARGIN;
}

export function nextEnemyProjectileY(y: number, delta: number): number {
  return y + ENEMY_PROJECTILE_SPEED * delta / 1000;
}

export function isEnemyProjectileOutsidePlayfield(
  x: number,
  y: number,
  bounds: ProjectileBounds
): boolean {
  return y > bounds.height + ENEMY_PROJECTILE_MARGIN
    || x < -ENEMY_PROJECTILE_MARGIN
    || x > bounds.width + ENEMY_PROJECTILE_MARGIN;
}
