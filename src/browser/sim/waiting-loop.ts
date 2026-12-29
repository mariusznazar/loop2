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
