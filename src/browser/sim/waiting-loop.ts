// The wait of an earning loop for the whole set its program takes (D-179).
import { backpackCap } from "./character.js";
import { MAPS, type MapId } from "./data/maps.js";
import { tripMissing } from "./trip.js";
import type { Character, Chest, Program } from "./types.js";

/**
 * Whether an earning loop of `character` on `mapId` waits before its next map run: its program waits
 * for its whole set, and `chest` lacks a part of it at the backpack the character has now.
 */
export function waitsForWholeSet(
  program: Program,
  chest: Chest,
  character: Character,
  mapId: MapId,
): boolean {
  const height = backpackCap(character);
  const missing = tripMissing(program.tripPlan, chest, height, MAPS[mapId]);
  return missing.length > 0;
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
