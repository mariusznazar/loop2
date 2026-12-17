// The line of the gear under the backpack line on the screen of a map run (D-311, D-455): the main
// hand first, with the blows its weapon has left (D-467), then the pockets, each named with the words
// of its place and of its item, and a tool of a pocket with the uses it has left (D-467). The same
// words of the wear of the weapon serve the screen Postać (D-467), and the words of a piece, which
// follow its kind, serve its other slots and the tiles of the chest of Siedziba (D-461, D-475).
import { GEAR_PLACES, GEAR_SLOTS, type GearSlot } from "../sim/data/gear.js";
import { ITEMS, type CountedWeaponId, type ItemId } from "../sim/data/items.js";
import { keptPieceByPiece, wearLimit, type Piece } from "../sim/pieces.js";
import type { Gear, GearPieces, Wear } from "../sim/types.js";
import { blowLimit, isCountedWeapon } from "../sim/wear.js";
import { capitalized } from "./capitalized.js";
import { countedName } from "./counted-name.js";

/**
 * The words of the wear of a weapon counted in pieces (D-467): „{Przedmiot} — {n}/{limit} ciosów”, as in
 * „Patyk — 6/8 ciosów”, {limit} being the blows its data give (`blowLimit`) and {n} those blows less the
 * blows `wear` says its kind has lost. Pure. A kind kept piece by piece has no count here: its words are
 * `pieceWords`, and a counted item that is no weapon has none (`mainHandWords`).
 */
export function wearWords(item: CountedWeaponId, wear: Wear): string {
  const limit = blowLimit(item);
  const left = limit - wear[item];
  return `${capitalized(ITEMS[item].name)} — ${left}/${limit} ciosów`;
}

/** A number of damage with its noun declined by it: „1 obrażenie”, „2 obrażenia”, „14 obrażeń”. */
function damageCount(damage: number): string {
  const noun = countedName(damage, {
    one: "obrażenie",
    few: "obrażenia",
    many: "obrażeń",
  });
  return `${damage} ${noun}`;
}

/** „{Przedmiot} — {n}/{limit}”, the start of the words of a piece: {limit} its own limit (`wearLimit`) and {n} that limit less its wear. */
function nameAndLeft(piece: Piece): string {
  const limit = wearLimit(piece);
  return `${capitalized(ITEMS[piece.kind].name)} — ${limit - piece.wear}/${limit}`;
}

/**
 * The words of the wear of a tool (D-467): „{Przedmiot} — {n}/{limit} użyć”, as in „Toporek — 24/30
 * użyć”. The line of the gear of a map run gives these alone, and `pieceWords` the shortening after
 * them. Pure.
 */
function usesWords(piece: Piece): string {
  return `${nameAndLeft(piece)} użyć`;
}

/**
 * The numbers of a piece kept piece by piece in the words of its kind, without its name (D-467, D-471): of a
 * weapon „16/22 ciosów, 14 obrażeń”, {d} its damage; of a piece of clothing „{n}/{limit} min, −{p} % chłodu”,
 * {p} its insulation; of a shield „{n}/{limit} ciosów, zdejmuje {r} obrażeń”, {r} the damage it takes off a
 * blow; of a tool „24/30 użyć, 4 min szybciej”, {m} the minutes by which it shortens. {limit} is the piece's
 * own blows, minutes or uses (`wearLimit`) and {n} that limit less its wear. The details of an item write
 * these alone, under its name. Pure.
 */
export function pieceNumbers(piece: Piece): string {
  const row = ITEMS[piece.kind];
  const left = `${wearLimit(piece) - piece.wear}/${wearLimit(piece)}`;
  if (row.tool !== undefined)
    return `${left} użyć, ${piece.numbers.shortening!} min szybciej`;
  if (row.clothing !== undefined)
    return `${left} min, −${piece.numbers.insulation!} % chłodu`;
  if (row.shield !== undefined)
    return `${left} ciosów, zdejmuje ${damageCount(piece.numbers.reduction!)}`;
  return `${left} ciosów, ${damageCount(piece.numbers.damage!)}`;
}

/**
 * The words of a piece kept piece by piece, which follow its kind (D-467, D-471): its name capitalised, a
 * dash and its `pieceNumbers`, as in „Tłuk — 16/22 ciosów, 14 obrażeń” or „Toporek — 24/30 użyć, 4 min
 * szybciej”. Every place that writes a piece's words takes them from here. Pure.
 */
export function pieceWords(piece: Piece): string {
  return `${capitalized(ITEMS[piece.kind].name)} — ${pieceNumbers(piece)}`;
}

/**
 * The words of the weapon in the main hand: the piece's words for a kind kept piece by piece, which the
 * piece in the hand gives (D-471), the wear words of the count for a weapon counted in pieces, and null for
 * a counted item that is no weapon, which wears none. Throws where a kind kept piece by piece is in the hand
 * with no piece of it: the load refuses such a document.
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

/** What one badge of the gear says and which item's icon it carries: the part of the line of the gear of one piece or kind. */
type GearEntry = { item: ItemId; text: string };

/**
 * The entries of the gear for the pockets, in the order of the pockets (D-467): each tool on its own
 * with the uses it has left, as in „toporek pod ręką (Toporek — 24/30 użyć)”, and each item counted
 * in pieces once, with its count, where a pocket first holds it, as in „2 × opatrunek pod ręką”, the
 * count left out for one. Of the kinds kept piece by piece the data fit tools alone into a pocket.
 */
function pocketEntries(gear: Gear, gearPieces: GearPieces): GearEntry[] {
  const held: { item: ItemId; piece: Piece | null; count: number }[] = [];
  for (const slot of Object.keys(GEAR_SLOTS) as GearSlot[]) {
    const item = gear[slot];
    if (GEAR_SLOTS[slot] !== "pocket" || item === null) continue;
    const piece = gearPieces[slot];
    const counted =
      piece === null ? held.find((other) => other.item === item) : undefined;
    if (counted === undefined) held.push({ item, piece, count: 1 });
    else counted.count += 1;
  }
  return held.map(({ item, piece, count }) => {
    const many = count === 1 ? "" : `${count} × `;
    const worn = piece === null ? "" : ` (${usesWords(piece)})`;
    return {
      item,
      text: `${many}${ITEMS[item].name} ${GEAR_PLACES.pocket.line}${worn}`,
    };
  });
}

/**
 * The entries of the gear of a character of a map run: the main hand's piece with the words of its
 * place (for instance „patyk w ręku”) and, where the piece is a weapon, its words in brackets right
 * after (for instance „tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)”), then what the pockets hold
 * (`pocketEntries`); none where the character holds nothing.
 */
function gearEntries(character: {
  gear: Gear;
  gearPieces: GearPieces;
  wear: Wear;
}): GearEntry[] {
  const { gear, gearPieces, wear } = character;
  const entries: GearEntry[] = [];
  if (gear.mainHand !== null) {
    const worn = mainHandWords(gear.mainHand, gearPieces.mainHand, wear);
    entries.push({
      item: gear.mainHand,
      text: `${ITEMS[gear.mainHand].name} ${GEAR_PLACES.mainHand.line}${worn === null ? "" : ` (${worn})`}`,
    });
  }
  entries.push(...pocketEntries(gear, gearPieces));
  return entries;
}

/**
 * The line of the gear of a character of a map run: „Wyposażenie: ” and the text of each entry of the
 * gear, joined by commas; „nic” where the character holds nothing. Pure: it reads the character and
 * changes nothing.
 */
export function gearLine(character: {
  gear: Gear;
  gearPieces: GearPieces;
  wear: Wear;
}): string {
  const parts = gearEntries(character).map((entry) => entry.text);
  return parts.length === 0
    ? "Wyposażenie: nic"
    : `Wyposażenie: ${parts.join(", ")}`;
}

/** The icon and the words of one badge of an item on the screen of a map run, in the backpack and in the gear (D-311). */
export type ItemBadge = { icon: string; text: string };

/**
 * The badges of the gear of a character of a map run (D-311, D-467): one for each entry of the line of
 * the gear, in its order, with the icon of its item; none where the character holds nothing, the „nic”
 * under the heading being the screen's. Pure: it reads the character and changes nothing.
 */
export function gearBadges(character: {
  gear: Gear;
  gearPieces: GearPieces;
  wear: Wear;
}): ItemBadge[] {
  return gearEntries(character).map(({ item, text }) => ({
    icon: ITEMS[item].icon,
    text,
  }));
}
