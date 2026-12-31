// The whole set a program waits for (D-179): whether a map run is short of it, and the wait of an earning
// loop for it.
import { backpackCap } from "./character.js";
import { MAPS, type MapId } from "./data/maps.js";
import { tripMissing } from "./trip.js";
import { suppressedOn } from "./surroundings.js";
import type {
  Character,
  Chest,
  EarningLoop,
  LoopWaited,
  Program,
  TripEntry,
} from "./types.js";

/** What `chest` lacks of the whole set of a map run on `mapId`, at the backpack the character has now. */
function missingOfSet(
  program: Program,
  chest: Chest,
  character: Pick<Character, "traits" | "gear" | "skills">,
  mapId: MapId,
): TripEntry[] {
  const height = backpackCap(character, suppressedOn(mapId));
  return tripMissing(program.tripPlan, chest, height, MAPS[mapId]);
}

/**
 * Whether a map run of `character` on `mapId` by `program` is short of its whole set (D-179): the
 * program waits for it, and `chest` lacks a part of it at the backpack the character has now. An
 * earning loop then waits, and a manual entry does not happen.
 */
export function waitsForWholeSet(
  program: Program,
  chest: Chest,
  character: Pick<Character, "traits" | "gear" | "skills">,
  mapId: MapId,
): boolean {
  return missingOfSet(program, chest, character, mapId).length > 0;
}

/** Whether the whole set a loop waits for is there, asked of the chest and the character of a minute. */
export type WholeSetCheck = (chest: Chest, character: Character) => boolean;

/**
 * The check of the whole set of one wait on `mapId`, for the many minutes of a pass. It counts the
 * set anew only where the chest or the character is another than when it was last short, so that a
 * long wait costs little.
 */
export function wholeSetCheck(program: Program, mapId: MapId): WholeSetCheck {
  let short: { chest: Chest; character: Character } | null = null;
  return (chest, character) => {
    if (short?.chest === chest && short.character === character) return false;
    short = waitsForWholeSet(program, chest, character, mapId)
      ? { chest, character }
      : null;
    return short === null;
  };
}

/**
 * What the report says of a loop's waiting after `minutes` more game minutes waited, `before` being
 * what it said until now: undefined where the loop has not waited a minute yet. What is missing is
 * read from `loop`, the loop at the end of those minutes, undefined for one that stopped in them.
 */
export function waitedInReport(
  before: LoopWaited | undefined,
  minutes: number,
  loop: EarningLoop | undefined,
  chest: Chest,
  character: Character,
): LoopWaited | undefined {
  const all = (before?.minutes ?? 0) + minutes;
  if (all === 0) return undefined;
  const missing =
    loop?.run === null
      ? missingOfSet(loop.program, chest, character, loop.waiting.mapId)
      : null;
  return { minutes: all, missing };
}
