/**
 * The words a screen says of the whole set „Czekaj na komplet” waits for (D-179, D-1021). Pure.
 */
import { backpackCap } from "../sim/character.js";
import { MAPS, type MapId } from "../sim/data/maps.js";
import { tripMissing } from "../sim/trip.js";
import type { Chest, TripPlan } from "../sim/types.js";
import { itemList } from "./trip-lines.js";

/**
 * „Brakuje do kompletu: krzesiwo 1, jagoda 6.”, what `chest` is short of the whole set a manual entry to
 * `mapId` by `plan` waits for, at the backpack of `holder`, in the order of the list; null where the set is
 * ready and for a plan without „Czekaj na komplet”, so that the entry is open (D-1021).
 */
export function missingSetSentence(
  plan: TripPlan,
  chest: Chest,
  holder: Parameters<typeof backpackCap>[0],
  mapId: MapId,
): string | null {
  const missing = tripMissing(plan, chest, backpackCap(holder), MAPS[mapId]);
  return missing.length === 0
    ? null
    : `Brakuje do kompletu: ${itemList(missing)}.`;
}
