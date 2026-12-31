// „Idź — obóz”: the walk back to the camp a journey set off from. No game map has a camp, so there it
// has nowhere to go.
import { sameHex } from "./hex.js";
import { wayToCamp } from "./journey-paths.js";
import { CAMP } from "./journey-tiles.js";
import type { Ground, Hex, RunBody } from "./types.js";

/** Why „Idź — obóz” cannot start, in the words of the player; null where it can. */
export function walkToCampRefusal(
  run: Ground & Pick<RunBody, "character">,
): string | null {
  if (!("world" in run)) return "nie ma tu obozu";
  return sameHex(run.character.at, CAMP) ? "już w obozie" : null;
}

/** The first step to the camp from `at`, a tile of a journey, over revealed and unrevealed tiles alike. */
export function stepToCamp(at: Hex): Hex {
  return wayToCamp(at).next;
}
