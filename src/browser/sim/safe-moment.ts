/**
 * Refuses a real moment that is no safe integer with a RangeError, naming `name` first where given,
 * since the load would refuse a game state that holds such a moment (D-386).
 */
export function requireSafeMoment(moment: number, name?: string): void {
  if (Number.isSafeInteger(moment)) return;
  const prefix = name === undefined ? "" : `${name}: `;
  throw new RangeError(
    `${prefix}${String(moment)} is not a safe integer moment`,
  );
}
