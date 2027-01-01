/**
 * Which landscape the scene shows and how it passes into the next one at the border of two lands of a
 * journey (D-1490). A landscape is told by the map whose layout and light it has. The passage goes by
 * time and never by the number of calls (D-316), and one that another cuts short goes on from what is
 * seen. Pure: no page and no clock; nothing runs when the module is imported.
 */
import type { MapId } from "../sim/data/maps.js";
import { easedShare, goneAt, type Going } from "./scene-going.js";
import type { SceneTimes } from "./scene-memory.js";

/** How long one landscape takes to pass into another, in milliseconds of real time (D-1490). */
const PASSAGE_MS = 1500;

/** How much of the picture the landscape of a map makes, from 0 to 1. */
export type LandscapeShare = { map: MapId; share: number };

/** The landscape between two readings: where it passes to, and the picture it passes from. */
export type Passage = Going & {
  from: readonly LandscapeShare[];
  to: MapId;
};

/** What a reading of the game tells the passage. */
export type PassageReading = Omit<Going, "gone"> & { map: MapId };

/** The shares of the picture when so much of the passage has passed; together they make 1. */
function sharesAfter({ from, to }: Passage, gone: number): LandscapeShare[] {
  if (gone >= PASSAGE_MS) return [{ map: to, share: 1 }];
  const come = easedShare(gone, PASSAGE_MS);
  const before = from.find(({ map }) => map === to)?.share ?? 0;
  return [
    ...from
      .filter(({ map }) => map !== to)
      .map(({ map, share }) => ({ map, share: share * (1 - come) })),
    { map: to, share: before * (1 - come) + come },
  ];
}

/** The passage over: its landscape stands whole. */
export const passageOver = (passage: Passage): Passage => ({
  ...passage,
  from: [],
  gone: PASSAGE_MS,
});

/**
 * The passage after a reading. `before` is null where the landscape stands at once. A new landscape
 * starts to come from what is seen at the reading, so nothing jumps.
 */
export function passageRead(
  before: Passage | null,
  { map, standing, times }: PassageReading,
): Passage {
  if (before === null)
    return { from: [], to: map, gone: PASSAGE_MS, standing, times };
  const gone = goneAt(before, times, PASSAGE_MS);
  return map === before.to
    ? { ...before, gone, standing, times }
    : { from: sharesAfter(before, gone), to: map, gone: 0, standing, times };
}

/** The landscapes that make the picture at the times. */
export const landscapesAt = (
  passage: Passage,
  times: SceneTimes,
): readonly LandscapeShare[] =>
  sharesAfter(passage, goneAt(passage, times, PASSAGE_MS));

/** How many milliseconds of the passage are left at the times; 0 where none goes on or the pause holds it. */
export const passageLeft = (passage: Passage, times: SceneTimes): number =>
  passage.standing === "paused"
    ? 0
    : PASSAGE_MS - goneAt(passage, times, PASSAGE_MS);

/**
 * With what opacity the picture of each place is laid over those before it, so that each ends with its
 * share of the whole; null for a place that is not seen.
 */
export function opacitiesOf(shares: readonly number[]): (number | null)[] {
  let laid = 0;
  return shares.map((share) => {
    if (share === 0) return null;
    laid += share;
    return share / laid;
  });
}
