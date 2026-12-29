/**
 * The words a screen says of the whole set „Czekaj na komplet” waits for (D-179, D-1021). Pure.
 */
import { backpackCap } from "../sim/character.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { tripMissing } from "../sim/trip.js";
import type { Chest, TripPlan } from "../sim/types.js";
import { itemList } from "./trip-lines.js";

/** What stands beside „Puść w pętlę” while the whole set is not ready (D-243). */
export const LOOP_STARTS_WAITING_TEXT =
  "Komplet nie jest gotowy: postać zacznie od czekania w obozie.";

/**
 * „krzesiwo 1, jagoda 6”, what `chest` is short of the whole set an entry to `mapId` by `plan` waits for, at
 * the backpack of `holder`, in the order of the list; null where the set is ready and for a plan without
 * „Czekaj na komplet”.
 */
function missingList(
  plan: TripPlan,
  chest: Chest,
  holder: Parameters<typeof backpackCap>[0],
  mapId: MapId,
): string | null {
  const missing = tripMissing(plan, chest, backpackCap(holder), MAPS[mapId]);
  return missing.length === 0 ? null : itemList(missing);
}

/**
 * „Brakuje do kompletu: krzesiwo 1, jagoda 6.”, what stands under an entry held off; null where the entry is
 * open (D-1021). The arguments are `missingList`'s.
 */
export function missingSetSentence(
  ...set: Parameters<typeof missingList>
): string | null {
  const list = missingList(...set);
  return list === null ? null : `Brakuje do kompletu: ${list}.`;
}

/**
 * „Dziś brakuje: krzesiwo 1.”, what stands after the words of a judging made with the whole set; null where the
 * chest holds it (D-1021). The arguments are `missingList`'s.
 */
export function missingTodaySentence(
  ...set: Parameters<typeof missingList>
): string | null {
  const list = missingList(...set);
  return list === null ? null : `Dziś brakuje: ${list}.`;
}
