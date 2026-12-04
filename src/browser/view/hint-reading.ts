/**
 * How a root of React reads the hints of the tutorial that stand (D-407, D-482, D-267): the screen
 * Mapy, the screen of a map run and the program panels, each a root of its own, read the one memory
 * of the page that is the tracker of the hints through `useStandingHints`, which is
 * `useSyncExternalStore` over the subscription of the tracker and its standing hints, so a change
 * of the tracker draws them anew, with a new game state or without one. Nothing runs when the
 * module is imported.
 */
import { useSyncExternalStore } from "react";
import type { HintFacts, HintTracker, StandingHint } from "./hint-tracker.js";

/** What a root reads of the tracker of the hints: the subscription and the standing hints. */
export type HintReading = Pick<HintTracker, "subscribe" | "standing">;

const NONE: readonly StandingHint[] = [];

/** The subscription of a root given no tracker, whose list never changes. */
const nothingToHear = () => () => undefined;

/**
 * The hints that stand now as `tracker` gives them for `facts`, what the root draws; none without a
 * tracker. The root is drawn again after each change of that list, and after no other change of the
 * tracker. Called at the top level of a component, as every Hook is.
 */
export function useStandingHints(
  tracker: HintReading | undefined,
  facts: HintFacts,
): readonly StandingHint[] {
  return useSyncExternalStore(tracker?.subscribe ?? nothingToHear, () =>
    tracker === undefined ? NONE : tracker.standing(facts),
  );
}
