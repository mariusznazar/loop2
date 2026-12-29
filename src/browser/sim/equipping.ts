import { fitsSlot, gearSlots, itemName, shortOfOne } from "./character.js";
import type { GearSlot } from "./data/gear.js";
import type { ItemId } from "./data/items.js";
import { type Carried, putOn } from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import type { Gear, RunCharacter } from "./types.js";

/**
 * The slot „Załóż — {rzecz}” puts `item` into (D-458): the first empty slot of the item's place, so
 * the first empty pocket for an item of a pocket; where none is empty, the one slot of a place that
 * has only one, whatever it holds. Null where the place has several slots and every one is taken, and
 * where the item fits no place, which the program check never lets be a target.
 */
export function equipSlot(gear: Gear, item: ItemId): GearSlot | null {
  const slots = gearSlots().filter((slot) => fitsSlot(item, slot));
  return (
    slots.find((slot) => gear[slot] === null) ??
    (slots.length === 1 ? slots[0] : null)
  );
}

/**
 * Why „Załóż — {rzecz}” cannot put a piece of `item` on (D-380, D-458), in the player's words: null
 * where it can. A reason about the state of a slot stands before the lack in the backpack. An item kept
 * piece by piece that a slot it fits already holds is refused „już założone” in any case, also with
 * every pocket taken; a counted item of a pocket fills the pockets one by one.
 */
export function equipRefusal(
  character: Pick<RunCharacter, "gear" | "backpack">,
  item: ItemId,
): string | null {
  const held =
    keptPieceByPiece(item) &&
    gearSlots().some(
      (slot) => fitsSlot(item, slot) && character.gear[slot] === item,
    );
  if (held) return `już założone: ${itemName(item)}`;
  const slot = equipSlot(character.gear, item);
  if (slot === null) return "kieszenie pełne";
  if (character.gear[slot] === item) return `już założone: ${itemName(item)}`;
  return shortOfOne(character.backpack, item);
}

/**
 * The gear, the backpack and their pieces after „Załóż — {rzecz}” puts one piece of `item` from the
 * backpack into its slot and the piece that slot held, if any, into the backpack (D-458), so the count
 * of the backpack never rises; of a kind kept piece by piece it takes the first piece of the backpack
 * and puts the piece of the slot back as the last (D-474). Null where it cannot, in the cases
 * `equipRefusal` names. Inputs are not changed.
 */
export function equipped(character: Carried, item: ItemId): Carried | null {
  const slot = equipSlot(character.gear, item);
  if (slot === null || equipRefusal(character, item) !== null) return null;
  return putOn(character, slot, item);
}
