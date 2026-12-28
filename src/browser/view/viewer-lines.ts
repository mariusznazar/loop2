// What the screen Mapy says of one character whose solving the player looks at (D-1013, D-1014), as pure
// functions. The module names no map or archetype; the game's data and `send-lines.ts` give them.
import type { MapId } from "../sim/data/maps.js";
import type { Character } from "../sim/types.js";
import { cannotMakeSentence } from "./send-lines.js";

/** The character picked over the maps; where the whole team is picked there is none, written null. */
export type Viewer = Pick<
  Character,
  "id" | "name" | "archetypeId" | "completedMaps"
>;

/** The words beside a map that would still pay the picked character practice (D-489). */
export const PRACTICE_WORDS = "da wprawę";

/** What a reader of the screen hears at a map somebody else solved and the picked character did not. */
export const SOLVED_BY_OTHER_WORDS = "Rozwiązana przez kogoś innego";

/** Whether a solved map is one the picked character did not complete itself (D-1014). */
export function solvedByOther(
  viewer: Viewer | null,
  solved: boolean,
  mapId: MapId,
): boolean {
  return solved && viewer !== null && !viewer.completedMaps.includes(mapId);
}

/**
 * Whether the character could never solve the map, read where the card of the page of a map reads its
 * sentence, so the two screens say the same (D-327).
 */
export function neverSolves(viewer: Viewer, mapId: MapId): boolean {
  return cannotMakeSentence(viewer.archetypeId, mapId) !== null;
}
