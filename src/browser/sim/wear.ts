import {
  ITEMS,
  type CountedWeaponId,
  type ItemId,
  type WeaponId,
} from "./data/items.js";
import { wearLimit, type Piece } from "./pieces.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import type { RunCharacter, Wear } from "./types.js";
import type { GearSlot } from "./data/gear.js";

/** Whether `item` is a kind of weapon: an item whose row of the data carries a weapon (D-144). */
export function isWeapon(item: ItemId): item is WeaponId {
  return ITEMS[item].weapon !== undefined;
}

/**
 * The kinds of weapon: the items of the data, in the data's order, whose row carries a weapon
 * (D-144). Read from the table at each call, so an item laid on the data is read too.
 */
export function weaponItems(): WeaponId[] {
  return (Object.keys(ITEMS) as ItemId[]).filter(isWeapon);
}

/**
 * Whether `item` is a kind of weapon counted in pieces: a weapon whose row does not mark it as kept
 * piece by piece (D-469). The character counts the blows such a kind has lost in one number for the
 * kind (D-145); a weapon kept piece by piece wears at each of its pieces (D-471).
 */
export function isCountedWeapon(item: ItemId): item is CountedWeaponId {
  return isWeapon(item) && !keptPieceByPiece(item);
}

/**
 * The kinds of weapon counted in pieces: the weapons of the data, in the data's order, that are not
 * kept piece by piece. Read from the table at each call, as `weaponItems` is.
 */
export function countedWeaponItems(): CountedWeaponId[] {
  return weaponItems().filter(isCountedWeapon);
}

/**
 * The counts of blows of a new character: 0 lost by every kind of weapon counted in pieces (D-145,
 * D-471).
 */
export function newWear(): Wear {
  return Object.fromEntries(countedWeaponItems().map((id) => [id, 0])) as Wear;
}

/**
 * The blows of wear the character has lost with `item` (D-145): the count of its kind of weapon, and 0
 * for an item that is no weapon, which wears none. A kind kept piece by piece has no count, so 0 is
 * not the wear of any piece (`blowsLostIn` reads the piece's).
 */
export function lostBlows(wear: Wear, item: ItemId): number {
  return isCountedWeapon(item) ? wear[item] : 0;
}

/**
 * The blows `item` has lost in `slot` of a character (D-145, D-471): the wear of the piece the slot
 * holds for a kind kept piece by piece, a slot that holds no piece of it being a fault of the caller;
 * the character's count of its kind for a kind counted in pieces.
 */
export function blowsLostIn(
  character: Pick<RunCharacter, "gearPieces" | "wear">,
  slot: GearSlot,
  item: ItemId,
): number {
  if (!keptPieceByPiece(item)) return lostBlows(character.wear, item);
  const piece = character.gearPieces[slot];
  if (piece === null || piece.kind !== item)
    throw new Error(`wear: ${slot} holds no piece of ${item}`);
  return piece.wear;
}

/**
 * The counts of blows after „Napraw — {rzecz}” repaired `item` (D-145): the count of its kind of weapon
 * lowered by the blows the mark of repair of its row gives back, to 0 at the lowest; the counts as they
 * were for an item that is no weapon or carries no mark. The counts passed are not changed. A kind kept
 * piece by piece is repaired in its piece (`repairedPiece`), not in its count.
 */
export function repairedWear(wear: Wear, item: ItemId): Wear {
  const repair = ITEMS[item].repair;
  if (repair === undefined || !isCountedWeapon(item)) return wear;
  return { ...wear, [item]: Math.max(0, wear[item] - repair.blows) };
}

/**
 * The piece with `blows` of its wear given back (D-145, D-471): its wear lowered by them, to 0 at the
 * lowest, its kind and numbers as they were. The repair with rope and the spells „Odnów” and „Wielka
 * odnowa” give back through it. The piece passed is not changed.
 */
export function lessWorn(piece: Piece, blows: number): Piece {
  return { ...piece, wear: Math.max(0, piece.wear - blows) };
}

/**
 * The piece after „Napraw — {rzecz}” repaired it (D-145, D-471): its wear lowered by the blows the mark
 * of repair of its kind's row gives back, to 0 at the lowest, its numbers as they were; the very piece
 * for a kind that carries no mark. The piece passed is not changed.
 */
export function repairedPiece(piece: Piece): Piece {
  const repair = ITEMS[piece.kind].repair;
  if (repair === undefined) return piece;
  return lessWorn(piece, repair.blows);
}

/** Whether two counts of blows hold the same number for every kind of weapon counted in pieces. */
export function sameWear(left: Wear, right: Wear): boolean {
  return countedWeaponItems().every((weapon) => left[weapon] === right[weapon]);
}

/**
 * The limit of blows of a weapon counted in pieces (D-145): the blows its data give, which the count of
 * its kind reaches at the blow that breaks it. The bought ranks of „Mocne wiązanie” add nothing to it:
 * they act at the making of a piece and change no count (D-473). `struck`, the load of a saved game and
 * the words of the wear all read this one limit. A weapon kept piece by piece has no count and so no
 * limit here: its piece breaks at the blows of its own, which its maker gave it at the making.
 */
export function blowLimit(weapon: CountedWeaponId): number {
  return ITEMS[weapon].weapon!.blows;
}

/**
 * The piece one unit more worn, a blow, a minute or a use (D-145, D-471), or null where that unit
 * reaches the limit of its kind (`wearLimit`) and the piece breaks. The piece passed is not changed.
 */
export function wornOnce(piece: Piece): Piece | null {
  return wornBy(piece, 1);
}

/**
 * The piece `units` more worn, or null where they reach the limit of its kind or pass it, so a piece
 * with fewer units left gives all it has. The piece passed is not changed.
 */
export function wornBy(piece: Piece, units: number): Piece | null {
  const wear = piece.wear + units;
  return wear < wearLimit(piece) ? { ...piece, wear } : null;
}

/**
 * The character after it struck with the `weapon` that `slot` holds (D-145, D-471). A weapon kept piece
 * by piece wears the piece the slot holds by one blow, and where that blow reaches the blows of the
 * piece, the piece breaks, leaving the slot and the game. A weapon counted in pieces has lost one blow
 * more in the count of its kind, and where that blow reaches the blows its data give, it breaks, the slot
 * is left empty and the count of its kind is 0. Only the strike wears a weapon, after the piece that it
 * took into an empty hand is there (D-457). A slot that holds no `weapon`, or no piece of it where it is
 * kept piece by piece, is a fault of the caller. The character passed is not changed.
 */
export function struck(
  character: RunCharacter,
  weapon: WeaponId,
  slot: GearSlot,
): { character: RunCharacter; broke: boolean } {
  if (character.gear[slot] !== weapon)
    throw new Error(`wear: ${slot} holds no ${weapon} to strike with`);
  if (keptPieceByPiece(weapon)) return struckPiece(character, slot);
  const lost = character.wear[weapon] + 1;
  if (lost < blowLimit(weapon))
    return {
      character: { ...character, wear: { ...character.wear, [weapon]: lost } },
      broke: false,
    };
  return {
    character: {
      ...character,
      gear: { ...character.gear, [slot]: null },
      wear: { ...character.wear, [weapon]: 0 },
    },
    broke: true,
  };
}

/** `struck` for the piece `slot` holds: the piece one blow more worn, or broken out of the slot. */
function struckPiece(
  character: RunCharacter,
  slot: GearSlot,
): { character: RunCharacter; broke: boolean } {
  const piece = character.gearPieces[slot];
  if (piece === null)
    throw new Error(`wear: ${slot} holds no piece to strike with`);
  const worn = wornOnce(piece);
  if (worn !== null)
    return {
      character: {
        ...character,
        gearPieces: { ...character.gearPieces, [slot]: worn },
      },
      broke: false,
    };
  return {
    character: {
      ...character,
      gear: { ...character.gear, [slot]: null },
      gearPieces: { ...character.gearPieces, [slot]: null },
    },
    broke: true,
  };
}
