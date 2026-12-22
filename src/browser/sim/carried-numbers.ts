// The rules of the numbers the reader of saved game states (D-206) reckons with: a value may pass
// its own check and still not bear being added to.
import { identity, orNothing } from "./saved-game.js";

/** The greatest number that hands out the next one and is still read: every one above it is safe. */
const READABLE_NUMBER_BOUND = 2 ** 52;

/** A sum of counts or of practice, stopped at the largest safe integer. */
export function addedUpTo(held: number, more: number): number {
  return Math.min(held + more, Number.MAX_SAFE_INTEGER);
}

/** A number that hands out the next one, of a thing or a counter; nothing where it is unreadable. */
function handingNumber(value: unknown): number | undefined {
  const number = orNothing(() => identity(value));
  return number !== undefined && number <= READABLE_NUMBER_BOUND
    ? number
    : undefined;
}

/**
 * The numbers of the things of one list, in its order, and their counter: a readable number stays
 * with the first thing that holds it, every other thing takes the next free one, and the counter is
 * the larger of the document's and one above the greatest number in use. The document's size bounds
 * how many numbers are given, so the next one is always safe. `stayed` holds the numbers that are
 * the document's own.
 */
export function carriedNumbers(
  values: readonly unknown[],
  counter: unknown,
): { numbers: number[]; stayed: ReadonlySet<number>; next: number } {
  const used = new Set<number>();
  const kept = values.map((value) => {
    const number = handingNumber(value);
    if (number === undefined || used.has(number)) return undefined;
    used.add(number);
    return number;
  });
  let next = handingNumber(counter) ?? 1;
  for (const number of used) next = Math.max(next, number + 1);
  const numbers = kept.map((number) => number ?? next++);
  return { numbers, stayed: used, next };
}
