// From where a combat action takes its item: the item it uses, the slot of the gear it takes the
// piece from, and why it finds none. These change with the gear and the items, apart from the pick of
// the program in `program.ts`.
import { fitsSlot, gearSlots, itemName, shortOfOne } from "./character.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { GEAR_SLOTS, WIELDING_SLOT, type GearSlot } from "./data/gear.js";
import type { ItemId } from "./data/items.js";
import { targetItem } from "./skills.js";
import type { Action, RunCharacter } from "./types.js";

/**
 * The item a combat action uses: the target of an action that strikes, throws or heals by its target,
 * as „Uderz — {rzecz}”, „Rzuć — {broń}” and „Ucisk — {rzecz}” do; null for one that uses none.
 */
export function combatItem(action: Action): ItemId | null {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (!effect) return null;
  if ("heals" in effect || "strikes" in effect || "throws" in effect)
    return targetItem(action) ?? null;
  return null;
}

/**
 * The slots a combat action that uses an item takes its piece from, in their order: those of the place
 * its data name, the pockets for „Ucisk”, and otherwise the main hand, the one slot „Uderz — {rzecz}”
 * and „Rzuć — {broń}” take their weapon from (D-456, D-774).
 */
function pieceSlots(kind: Action["kind"]): GearSlot[] {
  const effect = (ACTIONS[kind] as ActionDef).combat;
  if (effect && "place" in effect)
    return gearSlots().filter((slot) => GEAR_SLOTS[slot] === effect.place);
  return [WIELDING_SLOT];
}

/**
 * Where a combat action that uses an item takes its piece from (D-144, D-456, D-457): the first of its
 * slots that holds the item, with `refill` false; where none does, the first of them that is empty and
 * that the item fits (D-456), with `refill` true, where the backpack holds a piece of the item, which
 * the action takes into that slot before it acts, in the same turn; and null where neither is so, or
 * the action uses no item: no other slot gives the piece, and an item that fits none of its slots is
 * never taken into one.
 */
export function combatPiece(
  character: Pick<RunCharacter, "gear" | "backpack">,
  action: Action,
): { slot: GearSlot; refill: boolean } | null {
  const item = combatItem(action);
  if (item === null) return null;
  const slots = pieceSlots(action.kind);
  const held = slots.find((slot) => character.gear[slot] === item);
  if (held !== undefined) return { slot: held, refill: false };
  const empty = slots.find(
    (slot) => character.gear[slot] === null && fitsSlot(item, slot),
  );
  if (empty !== undefined && character.backpack[item] > 0)
    return { slot: empty, refill: true };
  return null;
}

/** Whether an action of combat heals by its target, as „Ucisk — {rzecz}” does. */
export function healsInCombat(kind: Action["kind"]): boolean {
  const effect = (ACTIONS[kind] as ActionDef).combat;
  return effect !== undefined && "heals" in effect;
}

/**
 * The reason a combat action that uses `item` finds no piece of it in its slots, beside the one of a
 * strike or a throw with another weapon in the hand: „kieszenie pełne” for a healing action from the pockets, of an
 * item that fits a pocket, where the backpack holds the item, since no pocket is empty or holds it
 * (D-380); „brakuje 1 × {rzecz}” otherwise, the item lacking in the backpack as well.
 */
export function missingInCombat(
  character: Pick<RunCharacter, "backpack">,
  action: Action,
  item: ItemId,
): string {
  const fitsPocket = pieceSlots(action.kind).some((slot) =>
    fitsSlot(item, slot),
  );
  if (
    healsInCombat(action.kind) &&
    fitsPocket &&
    shortOfOne(character.backpack, item) === null
  )
    return "kieszenie pełne";
  return `brakuje 1 × ${itemName(item)}`;
}

/**
 * Why a strike or a throw cannot start for what its slot holds: „w ręku: {rzecz}”, {rzecz} being the
 * item of that slot where it is not the weapon the action names, which it never swaps (D-144, D-774); null for
 * an action that neither strikes nor throws and for a slot that is empty. A state of the hand comes before the
 * lack of the weapon (D-380).
 */
export function otherInHand(
  character: Pick<RunCharacter, "gear">,
  action: Action,
): string | null {
  const effect = (ACTIONS[action.kind] as ActionDef).combat;
  if (!effect || !("strikes" in effect || "throws" in effect)) return null;
  const item = combatItem(action);
  const held = pieceSlots(action.kind)
    .map((slot) => character.gear[slot])
    .find((piece): piece is ItemId => piece !== null && piece !== item);
  return held === undefined ? null : `w ręku: ${itemName(held)}`;
}
