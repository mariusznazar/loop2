// The actions that take wear off a piece of the gear (D-561): „Naostrz — {narzędzie}” now, and the
// patching of clothing after it. Each reads what it works on and what it uses from the marks of the
// items' rows, so the code names no item (D-443). It imports only the pieces, the wear and the
// backpack helpers, so the program can take its refusals and effects in without a cycle of imports.
import { fitsSlot, gearSlots, holds, itemName, lacking } from "./character.js";
import { POCKETS, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import type { RunCharacter } from "./types.js";
import { lessWorn } from "./wear.js";

/**
 * The pocket whose piece `item` names: the first pocket of the belt, in the order of the pockets
 * (D-458), that holds a piece of that kind; null where none does. For a tool of the pockets this is
 * the piece the gathering takes too, since a gathering takes the first tool of the pockets that serves
 * it (D-23).
 */
function pocketOf(
  character: Pick<RunCharacter, "gearPieces">,
  item: ItemId,
): GearSlot | null {
  for (let index = 1; index <= POCKETS; index += 1) {
    const slot: GearSlot = `pocket${index}`;
    const piece = character.gearPieces[slot];
    if (piece !== null && piece.kind === item) return slot;
  }
  return null;
}

/**
 * Why „Naostrz — {rzecz}” cannot sharpen `item` now (D-561, D-380): null where it can. The reasons
 * come in this order: no piece of `item` in a pocket, „w kieszeni: nic”; the piece has borne fewer
 * uses than the mark gives back, „za małe zużycie: {n} z {m} użyć”; then the lack of the piece the
 * sharpening uses up, which the backpack lacks. `item` is a target of the action, so its row carries
 * the mark of sharpening.
 */
export function sharpenRefusal(
  character: Pick<RunCharacter, "gearPieces" | "backpack">,
  item: ItemId,
): string | null {
  const { uses, wear } = ITEMS[item].sharpen!;
  const slot = pocketOf(character, item);
  if (slot === null) return "w kieszeni: nic";
  const borne = character.gearPieces[slot]!.wear;
  if (borne < wear) return `za małe zużycie: ${borne} z ${wear} użyć`;
  return holds(character.backpack, uses)
    ? null
    : lacking(character.backpack, uses);
}

/**
 * The backpack and the pieces of the gear after „Naostrz — {rzecz}” sharpened `item` (D-561): the
 * piece the sharpening uses up taken out of the backpack, and the uses of its mark given back to the
 * piece of the first pocket that holds `item`; null where it cannot be carried out, in the cases
 * `sharpenRefusal` names. The inputs are not changed.
 */
export function sharpened(
  character: Pick<RunCharacter, "gearPieces" | "backpack">,
  item: ItemId,
): Pick<RunCharacter, "backpack" | "gearPieces"> | null {
  if (sharpenRefusal(character, item) !== null) return null;
  const slot = pocketOf(character, item)!;
  const { uses, wear } = ITEMS[item].sharpen!;
  return {
    backpack: {
      ...character.backpack,
      [uses.item]: character.backpack[uses.item] - uses.count,
    },
    gearPieces: {
      ...character.gearPieces,
      [slot]: lessWorn(character.gearPieces[slot]!, wear),
    },
  };
}

/**
 * The slot of the gear the clothing `item` is worn in: the one slot whose place the item's row names
 * (D-456). Clothing always names one, since it is a target of „Załataj” only where its row carries the
 * mark of patching.
 */
function wornPlace(item: ItemId): GearSlot {
  return gearSlots().find((slot) => fitsSlot(item, slot))!;
}

/**
 * Why „Załataj — {ubranie}” cannot patch `item` now (D-561, D-380): null where it can. The reasons come
 * in this order: nothing worn in the item's place, „na sobie: nic”, or another piece of clothing there,
 * „na sobie: {rzecz}”; the piece has worn fewer minutes than the mark gives back, „za małe zużycie: {n} z
 * {m} min”; then the lack of the fibre the patching uses up, which the backpack lacks. `item` is a target
 * of the action, so its row carries the mark of patching.
 */
export function patchRefusal(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack">,
  item: ItemId,
): string | null {
  const { uses, minutes } = ITEMS[item].patch!;
  const slot = wornPlace(item);
  const worn = character.gear[slot];
  if (worn === null) return "na sobie: nic";
  if (worn !== item) return `na sobie: ${itemName(worn)}`;
  const borne = character.gearPieces[slot]!.wear;
  if (borne < minutes) return `za małe zużycie: ${borne} z ${minutes} min`;
  return holds(character.backpack, uses)
    ? null
    : lacking(character.backpack, uses);
}

/**
 * The backpack and the pieces of the gear after „Załataj — {ubranie}” patched `item` (D-561): the piece
 * the patching uses up taken out of the backpack, and the minutes of its mark given back to the piece the
 * character wears in the item's place; null where it cannot be carried out, in the cases `patchRefusal`
 * names. The inputs are not changed. A piece that broke in the minutes of the patching is no longer in
 * its place, so the patching has no effect then.
 */
export function patched(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack">,
  item: ItemId,
): Pick<RunCharacter, "backpack" | "gearPieces"> | null {
  if (patchRefusal(character, item) !== null) return null;
  const slot = wornPlace(item);
  const { uses, minutes } = ITEMS[item].patch!;
  return {
    backpack: {
      ...character.backpack,
      [uses.item]: character.backpack[uses.item] - uses.count,
    },
    gearPieces: {
      ...character.gearPieces,
      [slot]: lessWorn(character.gearPieces[slot]!, minutes),
    },
  };
}
