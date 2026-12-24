export const PICKUP_LIFETIME_MS = 8000;
export const PICKUP_DESPAWN_MARGIN = 24;

export function nextPickupY(y: number, delta: number, speed: number): number {
  return y + speed * delta / 1000;
}

export function isPickupExpired(
  age: number,
  y: number,
  playfieldHeight: number
): boolean {
  return age >= PICKUP_LIFETIME_MS || y > playfieldHeight + PICKUP_DESPAWN_MARGIN;
}

export function isPickupCollected(
  pickupX: number,
  pickupY: number,
  playerX: number,
  playerY: number,
  radius: number
): boolean {
  return Math.hypot(playerX - pickupX, playerY - pickupY) < radius;
}
