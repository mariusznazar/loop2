// The actions that take wear off a piece of the gear (D-561): „Naostrz — {narzędzie}” and „Załataj —
// {ubranie}”, and the repair „Napraw — {rzecz}”, which gives wear back (D-145). Each reads what it works
// on and what it uses from the marks of the items' rows, so the code names no item (D-443). It imports
// only the pieces, the wear, the gear and the backpack helpers, so the program can take its refusals and
// effects in without a cycle of imports.
import { fitsSlot, gearSlots, holds, itemName, lacking } from "./character.js";
import { WIELDING_SLOT, type GearSlot } from "./data/gear.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import type { RunCharacter } from "./types.js";
import {
  blowsLostIn,
  lessWorn,
  repairedPiece,
  repairedWear,
  wornOnce,
} from "./wear.js";

/**
 * The slot of the gear that holds the piece of `item` which „Naostrz” sharpens: the first slot, in the
 * order of the gear, of the place the item fits, a pocket of the belt or the main hand, that holds a
 * piece of that kind; null where none does. No piece of the backpack is one. For a tool of the pockets
 * this is the piece the gathering takes too, since a gathering takes the first tool of the pockets that
 * serves it (D-23).
 */
function slotHolding(
  character: Pick<RunCharacter, "gearPieces">,
  item: ItemId,
): GearSlot | null {
  return (
    gearSlots().find(
      (slot) =>
        fitsSlot(item, slot) && character.gearPieces[slot]?.kind === item,
    ) ?? null
  );
}

/** The reason that names what the main hand holds in place of the thing an action works on (D-380). */
export function handRefusal(character: Pick<RunCharacter, "gear">): string {
  const held = character.gear[WIELDING_SLOT];
  return `w ręku: ${held === null ? "nic" : itemName(held)}`;
}

/**
 * The place, in the pieces of the backpack, of the tool a sharpening takes a use from in place of
 * `item`: the one that came first to the backpack among those whose mark names `item` (D-955); -1
 * where the backpack holds none.
 */
function standInAt(
  character: Pick<RunCharacter, "backpackPieces">,
  item: ItemId,
): number {
  return character.backpackPieces.findIndex(
    (piece) => ITEMS[piece.kind].standsInFor === item,
  );
}

/**
 * The backpack after one use of its piece at `at` (D-561): the piece one use more worn, or gone from
 * the backpack where that use reaches its uses. The inputs are not changed.
 */
export function backpackPieceUsed(
  character: Pick<RunCharacter, "backpack" | "backpackPieces">,
  at: number,
): Pick<RunCharacter, "backpack" | "backpackPieces"> {
  const piece = character.backpackPieces[at];
  const worn = wornOnce(piece);
  return {
    backpack:
      worn === null
        ? {
            ...character.backpack,
            [piece.kind]: character.backpack[piece.kind] - 1,
          }
        : character.backpack,
    backpackPieces: character.backpackPieces.flatMap((each, index) => {
      if (index !== at) return [each];
      return worn === null ? [] : [worn];
    }),
  };
}

/**
 * Why „Naostrz — {rzecz}” cannot sharpen `item` now (D-561, D-380): null where it can. The reasons
 * come in this order: no piece of `item` in its place, „w kieszeni: nic” for a tool of the pockets and
 * what the hand holds, „w ręku: nic” or „w ręku: {rzecz}”, for a tool of the main hand; the piece has
 * borne fewer uses than the mark gives back, „za małe zużycie: {n} z {m} użyć”; then the lack of the
 * piece the sharpening uses up, where the backpack holds no tool that stands in for it either, which
 * the reason does not name. `item` is a target of the action, so its row carries the mark of
 * sharpening.
 */
export function sharpenRefusal(
  character: Pick<
    RunCharacter,
    "gear" | "gearPieces" | "backpack" | "backpackPieces"
  >,
  item: ItemId,
): string | null {
  const { uses, wear } = ITEMS[item].sharpen!;
  const slot = slotHolding(character, item);
  if (slot === null)
    return fitsSlot(item, WIELDING_SLOT)
      ? handRefusal(character)
      : "w kieszeni: nic";
  const borne = character.gearPieces[slot]!.wear;
  if (borne < wear) return `za małe zużycie: ${borne} z ${wear} użyć`;
  return holds(character.backpack, uses) || standInAt(character, uses.item) >= 0
    ? null
    : lacking(character.backpack, uses);
}

/**
 * The backpack and the pieces of the gear after „Naostrz — {rzecz}” sharpened `item` (D-561): the
 * piece the sharpening uses up taken out of the backpack or, only where it holds none, one use taken
 * from the tool that stands in for it (D-955), and the uses of the mark given back to the piece of
 * `item` the gear holds; null where it cannot be carried out, in the cases `sharpenRefusal` names. The
 * inputs are not changed.
 */
export function sharpened(
  character: Pick<
    RunCharacter,
    "gear" | "gearPieces" | "backpack" | "backpackPieces"
  >,
  item: ItemId,
): Pick<RunCharacter, "backpack" | "backpackPieces" | "gearPieces"> | null {
  if (sharpenRefusal(character, item) !== null) return null;
  const slot = slotHolding(character, item)!;
  const { uses, wear } = ITEMS[item].sharpen!;
  const paid = holds(character.backpack, uses)
    ? {
        backpack: {
          ...character.backpack,
          [uses.item]: character.backpack[uses.item] - uses.count,
        },
        backpackPieces: character.backpackPieces,
      }
    : backpackPieceUsed(character, standInAt(character, uses.item));
  return {
    ...paid,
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

/**
 * Why „Napraw — {rzecz}” cannot repair `item` now (D-380, D-145): null where it can. The hand comes
 * first: another item in the main hand, „w ręku: {rzecz}”, or none, „w ręku: nic”, since the repair
 * takes nothing into an empty hand; then the wear, „za małe zużycie: {n} z {m} ciosów”, {n} being the
 * blows the item in the hand has lost — those of the piece the hand holds, for a kind kept piece by
 * piece (D-471) — and {m} the blows the mark of repair of its row gives back, which it must have lost at
 * least; then the lack of the piece the repair uses up. A reason about the state of things stands
 * before the lack in the backpack. `item` is a target of the action, so its row carries the mark.
 */
export function repairRefusal(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack" | "wear">,
  item: ItemId,
): string | null {
  const repair = ITEMS[item].repair!;
  if (character.gear[WIELDING_SLOT] !== item) return handRefusal(character);
  const lost = blowsLostIn(character, WIELDING_SLOT, item);
  if (lost < repair.blows)
    return `za małe zużycie: ${lost} z ${repair.blows} ciosów`;
  return holds(character.backpack, repair.uses)
    ? null
    : lacking(character.backpack, repair.uses);
}

/**
 * The backpack, the pieces of the gear and the counts of blows after „Napraw — {rzecz}” repaired the
 * `item` in the main hand (D-145): the piece the repair uses up taken out of the backpack and the blows
 * its mark gives back taken off the wear of the item in the hand — of its piece, where the item is kept
 * piece by piece (D-471), and of the count of its kind otherwise; null where it cannot be carried out,
 * in the cases `repairRefusal` names. Inputs are not changed.
 */
export function repaired(
  character: Pick<RunCharacter, "gear" | "gearPieces" | "backpack" | "wear">,
  item: ItemId,
): Pick<RunCharacter, "backpack" | "gearPieces" | "wear"> | null {
  if (repairRefusal(character, item) !== null) return null;
  const { uses } = ITEMS[item].repair!;
  const backpack = {
    ...character.backpack,
    [uses.item]: character.backpack[uses.item] - uses.count,
  };
  if (!keptPieceByPiece(item))
    return {
      backpack,
      gearPieces: character.gearPieces,
      wear: repairedWear(character.wear, item),
    };
  return {
    backpack,
    gearPieces: {
      ...character.gearPieces,
      [WIELDING_SLOT]: repairedPiece(character.gearPieces[WIELDING_SLOT]!),
    },
    wear: character.wear,
  };
}
