// The badges of the gear on the screen of a map run (D-930, D-455): the main hand first, with the blows
// its weapon has left (D-467), then the pockets, a tool with the uses it has left (D-467), and then what is
// worn, each named with the words of its item and of its place. The same words of the wear of the weapon
// serve the screen Postać (D-467), and the words of a piece, which follow its kind, serve its other
// slots and the tiles of the chest of Siedziba (D-461, D-475).
import type { EnchantmentKind } from "../sim/data/enchanting.js";
import { GEAR_PLACES, GEAR_SLOTS, type GearSlot } from "../sim/data/gear.js";
import { ITEMS, type CountedWeaponId, type ItemId } from "../sim/data/items.js";
import type { MapId } from "../sim/data/maps.js";
import { powerOf } from "../sim/enchanting.js";
import { wearLimit, type Piece } from "../sim/pieces.js";
import { keptPieceByPiece } from "../sim/piece-keeping.js";
import type { Gear, GearPieces, Wear } from "../sim/types.js";
import { blowLimit, isCountedWeapon } from "../sim/wear.js";
import { capitalized } from "./capitalized.js";
import { countedName } from "./counted-name.js";
import type { ItemBadge } from "./controls/react-item-badge.js";

/**
 * The words of the wear of a weapon counted in pieces (D-467): „{Przedmiot} — {n}/{limit} ciosów”, as in
 * „Patyk — 6/8 ciosów”, {limit} being the blows its data give (`blowLimit`) and {n} those blows less the
 * blows `wear` says its kind has lost. A weapon worn past its limit, which a loaded document may hold (D-386),
 * reads with no blow left, 0. Pure. A kind kept piece by piece has no count here: its words are
 * `pieceWords`, and a counted item that is no weapon has none (`mainHandWords`).
 */
export function wearWords(item: CountedWeaponId, wear: Wear): string {
  const limit = blowLimit(item);
  const left = Math.max(limit - wear[item], 0);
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

/**
 * What a piece has left: its limit less its wear, held at 0, since a piece worn past its limit, which a
 * loaded document may hold (D-386), has nothing left and no negative count.
 */
function leftOf(piece: Piece): number {
  return Math.max(wearLimit(piece) - piece.wear, 0);
}

/** „{Przedmiot} — {n}/{limit}”, the start of the words of a piece: {limit} its own limit (`wearLimit`) and {n} what it has left (`leftOf`). */
function nameAndLeft(piece: Piece): string {
  return `${capitalized(ITEMS[piece.kind].name)} — ${leftOf(piece)}/${wearLimit(piece)}`;
}

/**
 * The words of the wear of a tool (D-467): „{Przedmiot} — {n}/{limit} użyć”, as in „Toporek — 24/30
 * użyć”. The badge of a tool in the gear of a map run gives these alone, and `pieceWords` the
 * shortening after them. Pure.
 */
function usesWords(piece: Piece): string {
  return `${nameAndLeft(piece)} użyć`;
}

/**
 * The words of each power in a piece (D-467), with the number the piece keeps: „szron” says none, its
 * number being the turns of the slowing.
 */
const ENCHANTMENT_WORDS: Record<EnchantmentKind, (value: number) => string> = {
  flame: (value) => `płomyk ${value}`,
  ember: (value) => `żar ${value} na turę`,
  frost: () => "szron",
  warmth: (value) => `ciepło ${value} min`,
};

/** „, {zaklęcie}”, which follows the numbers of an enchanted piece, and nothing for a piece with none. */
function enchantmentWords({ enchantment }: Piece): string {
  if (enchantment === undefined) return "";
  return `, ${ENCHANTMENT_WORDS[enchantment.kind](enchantment.value)}`;
}

/**
 * The numbers of a piece kept piece by piece in the words of its kind, without its name (D-467, D-471): of a
 * weapon „16/22 ciosów, 14 obrażeń”, {d} its damage; of a piece of clothing „{n}/{limit} min, −{p} % chłodu”,
 * {p} its insulation; of a shield „{n}/{limit} ciosów, zdejmuje {r} obrażeń”, {r} the damage it takes off a
 * blow; of armour, which does both, the words of a shield and then „, −{p} % chłodu”; of a tool „24/30 użyć, 4 min szybciej”, {m} the minutes by which it shortens, and of a tool that
 * shortens nothing „24/30 użyć”, with no minutes (D-467). {limit} is the piece's own blows, minutes or
 * uses (`wearLimit`) and {n} that limit less its wear. Pure.
 */
function kindNumbers(piece: Piece): string {
  const row = ITEMS[piece.kind];
  const left = `${leftOf(piece)}/${wearLimit(piece)}`;
  if (row.tool !== undefined) {
    // A piece whose numbers leave the shortening out reads as one that shortens nothing (D-467).
    const shortening = piece.numbers.shortening ?? 0;
    return shortening > 0
      ? `${left} użyć, ${shortening} min szybciej`
      : `${left} użyć`;
  }
  // A lantern burns its minutes and has no other number to read (D-1016).
  if (row.lamp !== undefined) return `${left} min`;
  const cooling = `−${piece.numbers.insulation!} % chłodu`;
  if (row.clothing !== undefined) return `${left} min, ${cooling}`;
  if (row.shield !== undefined || row.armour !== undefined) {
    const guard = `${left} ciosów, zdejmuje ${damageCount(piece.numbers.reduction!)}`;
    return row.armour === undefined ? guard : `${guard}, ${cooling}`;
  }
  return `${left} ciosów, ${damageCount(piece.numbers.damage!)}`;
}

/**
 * The numbers of a piece and after them its enchantment (D-467), as in „16/22 ciosów, 14 obrażeń,
 * płomyk 4”. The details of an item write these alone, under its name. Pure.
 */
export function pieceNumbers(piece: Piece): string {
  return `${kindNumbers(piece)}${enchantmentWords(piece)}`;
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

/** What one badge of the gear says of one piece or kind, and which item's icon it carries. */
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
 * „ tu nie działa” after the words of an enchanted piece whose power the map `mapId` silences (D-467,
 * D-120), and nothing for a piece with no enchantment or with one that acts there.
 */
function silentWords(piece: Piece | null, mapId: MapId): string {
  const silent =
    piece?.enchantment !== undefined && powerOf(piece, mapId) === undefined;
  return silent ? " tu nie działa" : "";
}

/**
 * The entries of the gear for the other hand and what is worn on the body, in the order of the slots:
 * the name and the place alone, as in „kaftan z włókna na tułowiu” (D-930).
 */
function wornEntries(gear: Gear): GearEntry[] {
  return (Object.keys(GEAR_SLOTS) as GearSlot[]).flatMap((slot) => {
    const place = GEAR_SLOTS[slot];
    const item = gear[slot];
    if (place === "mainHand" || place === "pocket" || item === null) return [];
    return [{ item, text: `${ITEMS[item].name} ${GEAR_PLACES[place].line}` }];
  });
}

/**
 * The entries of the gear of a character of a map run on the map `mapId`: the main hand's piece with the
 * words of its place (for instance „patyk w ręku”) and, where the piece is a weapon, its words in
 * brackets right after (for instance „tłuk w ręku (Tłuk — 14/20 ciosów, 12 obrażeń)”), with
 * `silentWords` closing them, then what the pockets hold (`pocketEntries`) and what is worn
 * (`wornEntries`); none where the character has nothing on its gear.
 */
function gearEntries(
  character: { gear: Gear; gearPieces: GearPieces; wear: Wear },
  mapId: MapId,
): GearEntry[] {
  const { gear, gearPieces, wear } = character;
  const entries: GearEntry[] = [];
  if (gear.mainHand !== null) {
    const worn = mainHandWords(gear.mainHand, gearPieces.mainHand, wear);
    const words =
      worn === null
        ? ""
        : ` (${worn}${silentWords(gearPieces.mainHand, mapId)})`;
    entries.push({
      item: gear.mainHand,
      text: `${ITEMS[gear.mainHand].name} ${GEAR_PLACES.mainHand.line}${words}`,
    });
  }
  entries.push(...pocketEntries(gear, gearPieces), ...wornEntries(gear));
  return entries;
}

/**
 * The badges of the gear of a character of a map run on the map `mapId` (D-930, D-467): one for each
 * entry of the line of the gear, in its order, with the icon of its item; none where the character has
 * nothing on its gear, the „nic” under the heading being the screen's. Pure: it reads the character and changes
 * nothing.
 */
export function gearBadges(
  character: { gear: Gear; gearPieces: GearPieces; wear: Wear },
  mapId: MapId,
): ItemBadge[] {
  return gearEntries(character, mapId).map(({ item, text }) => ({
    icon: ITEMS[item].icon,
    text,
  }));
}
