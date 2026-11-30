// The line of the gear under the backpack line on the screen of a map run (D-311, D-455): the main
// hand first, with the blows its weapon has left (D-467), then the pockets, each piece named with the
// words of its place and of its item. The same words of the wear serve the screen Postać (D-467).
import { GEAR_PLACES, GEAR_SLOTS, type GearSlot } from "../sim/data/gear.js";
import { ITEMS, type CountedWeaponId, type ItemId } from "../sim/data/items.js";
import { keptPieceByPiece, type Piece } from "../sim/pieces.js";
import type { Gear, GearPieces, Wear } from "../sim/types.js";
import { blowLimit, isCountedWeapon } from "../sim/wear.js";
import { capitalized } from "./capitalized.js";
import { countedName } from "./counted-name.js";

/**
 * The words of the wear of a weapon counted in pieces (D-467): „{Przedmiot} — {n} z {limit} ciosów”, as in
 * „Patyk — 6 z 8 ciosów”, {limit} being the blows its data give (`blowLimit`) and {n} those blows less the
 * blows `wear` says its kind has lost. Pure. A kind kept piece by piece has no count here: its words are
 * `pieceWords`, and an item that is no weapon has none (`mainHandWords`).
 */
export function wearWords(item: CountedWeaponId, wear: Wear): string {
  const limit = blowLimit(item);
  const left = limit - wear[item];
  return `${capitalized(ITEMS[item].name)} — ${left} z ${limit} ciosów`;
}

/**
 * The words of a piece kept piece by piece (D-467, D-471): „{Przedmiot} — {n} z {limit} ciosów, {d}
 * obrażeń”, as in „Tłuk — 16 z 22 ciosów, 14 obrażeń”, {n} the blows the piece has left out of its own
 * blows, {limit} those blows, and {d} its damage as one number, the noun declined by its count. Pure.
 */
export function pieceWords(piece: Piece): string {
  const { blows, damage } = piece.numbers;
  const left = blows - piece.wear;
  const noun = countedName(damage, {
    one: "obrażenie",
    few: "obrażenia",
    many: "obrażeń",
  });
  return `${capitalized(ITEMS[piece.kind].name)} — ${left} z ${blows} ciosów, ${damage} ${noun}`;
}

/**
 * The words of the weapon in the main hand: the piece's words for a kind kept piece by piece, which the
 * piece in the hand gives (D-471), the wear words of the count for a kind counted in pieces, and null for
 * an item that is no weapon, which wears none. Throws where a kind kept piece by piece is in the hand with
 * no piece of it: the load refuses such a document.
 */
export function mainHandWords(
  item: ItemId,
  piece: Piece | null,
  wear: Wear,
): string | null {
  if (isCountedWeapon(item)) return wearWords(item, wear);
  if (!keptPieceByPiece(item)) return null;
  if (piece === null || piece.kind !== item)
    throw new Error(`view: the main hand holds no piece of ${item}`);
  return pieceWords(piece);
}

/**
 * The line of the gear of a character of a map run: „Wyposażenie: ” and the main hand's piece with the
 * words of its place (for instance „patyk w ręku”) and, where the piece is a weapon, its words in
 * brackets right after (for instance „tłuk w ręku (Tłuk — 14 z 20 ciosów, 12 obrażeń)”), then each item
 * the pockets hold with its count, in the order the pockets first hold it (for instance „2 × opatrunek
 * pod ręką”, the count left out for one piece); „nic” where the character holds nothing. Pure: it reads
 * the character and changes nothing.
 */
export function gearLine(character: {
  gear: Gear;
  gearPieces: GearPieces;
  wear: Wear;
}): string {
  const { gear, gearPieces, wear } = character;
  const parts: string[] = [];
  if (gear.mainHand !== null) {
    const worn = mainHandWords(gear.mainHand, gearPieces.mainHand, wear);
    parts.push(
      `${ITEMS[gear.mainHand].name} ${GEAR_PLACES.mainHand.line}${worn === null ? "" : ` (${worn})`}`,
    );
  }
  const pockets = new Map<ItemId, number>();
  for (const slot of Object.keys(GEAR_SLOTS) as GearSlot[]) {
    const item = gear[slot];
    if (GEAR_SLOTS[slot] !== "pocket" || item === null) continue;
    pockets.set(item, (pockets.get(item) ?? 0) + 1);
  }
  for (const [item, count] of pockets) {
    const piece = count === 1 ? "" : `${count} × `;
    parts.push(`${piece}${ITEMS[item].name} ${GEAR_PLACES.pocket.line}`);
  }
  return parts.length === 0
    ? "Wyposażenie: nic"
    : `Wyposażenie: ${parts.join(", ")}`;
}
