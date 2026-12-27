/**
 * The places of the gear as the condition of a program rule reads them (D-459): which places the
 * condition may name, and whether one holds nothing.
 */
import {
  GEAR_PLACES,
  GEAR_SLOTS,
  type GearPlace,
  type GearSlot,
} from "./data/gear.js";
import { ITEMS } from "./data/items.js";
import type { Gear } from "./types.js";

/**
 * The places of the gear that some item of the data fits, in the order of the places (D-459): the
 * targets of the condition „Miejsce wyposażenia”, read from the items' rows at each call, so a place
 * gains its target when an item starts to fit it.
 */
export function fittedPlaces(): GearPlace[] {
  const fitted = new Set(Object.values(ITEMS).map((item) => item.fits));
  return (Object.keys(GEAR_PLACES) as GearPlace[]).filter((place) =>
    fitted.has(place),
  );
}

/**
 * Whether a place of the gear holds nothing (D-459): one of its slots is empty, so „Kieszeń” holds
 * while one of the three pockets is empty. A place no slot has is never empty; the program check
 * refuses such a place before it is ever read.
 */
export function placeHasEmptySlot(gear: Gear, place: GearPlace): boolean {
  return (Object.keys(GEAR_SLOTS) as GearSlot[]).some(
    (slot) => GEAR_SLOTS[slot] === place && gear[slot] === null,
  );
}
