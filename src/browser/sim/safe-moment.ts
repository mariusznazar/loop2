/**
 * Refuses a real moment that is no safe integer with a RangeError, naming `name` first where given:
 * the load refuses such a moment in a game state (D-386), so the simulation takes none from the
 * browser's clock, the moments of the earning loops' clock included.
 */
export function requireSafeMoment(moment: number, name?: string): void {
  if (Number.isSafeInteger(moment)) return;
  const prefix = name === undefined ? "" : `${name}: `;
  throw new RangeError(
    `${prefix}${String(moment)} is not a safe integer moment`,
  );
}
