/**
 * The tiles of the chest, its share of the cap, and the facts of an item's details (D-503, D-475, D-474,
 * D-184, D-416, D-487): pure functions of the chest, its pieces and the data. Nothing here draws; the tab
 * „Skrzynka” and the shared part `item-details.tsx` do. Nothing runs when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { keptPieceByPiece, type Piece } from "../sim/pieces.js";
import { pieceCount } from "../sim/trip.js";
import type { Chest } from "../sim/types.js";
import { capitalized } from "./capitalized.js";
import { pieceWords } from "./gear-lines.js";
import { itemBaseValues, itemOrigins } from "./knowledge-facts.js";

/**
 * One tile of the chest: the item whose icon it carries, the count it shows in its corner (`null` for a
 * piece, which shows none), the piece itself for a kind kept piece by piece, the name the browser's hint
 * gives (`title`) and the name a reader of the screen reads (`label`). A counted item reads „{nazwa}: {n}”,
 * such as „patyk: 4”; a piece reads its words with its numbers.
 */
export type ChestTile = {
  item: ItemId;
  count: number | null;
  piece: Piece | null;
  title: string;
  label: string;
};

/** One fact of an item's details: the name before the first colon of a line the screen Wiedza writes, and the rest. */
export type ItemFact = { name: string; value: string };

/**
 * The tiles of the chest (D-503, D-475): one for each counted item the chest holds some of, with its count,
 * and one for each piece of a kind kept piece by piece, the pieces in the order they came into the chest
 * (`pieces`). Both in the order of the game's data. No tile for an empty chest. Pure.
 */
export function chestTiles(
  chest: Chest,
  pieces: readonly Piece[],
): ChestTile[] {
  return (Object.keys(ITEMS) as ItemId[]).flatMap((id): ChestTile[] => {
    if (keptPieceByPiece(id)) {
      return pieces
        .filter((piece) => piece.kind === id)
        .map((piece) => {
          const words = pieceWords(piece);
          return { item: id, count: null, piece, title: words, label: words };
        });
    }
    const count = chest.pieces[id] ?? 0;
    if (count <= 0) return [];
    const { name } = ITEMS[id];
    return [
      {
        item: id,
        count,
        piece: null,
        title: capitalized(name),
        label: `${name}: ${count}`,
      },
    ];
  });
}

/**
 * The share of the chest's cap the chest fills (D-184): the pieces of all items together over the chest's
 * capacity from the balance data. The counts of the chest hold the pieces of the kinds kept piece by piece
 * too, one for each piece, so their sum is that number, the one the counter under the name of the tab reads
 * (`pieceCount`), and the pieces are not added again. Pure.
 */
export function chestShare(chest: Chest): number {
  return pieceCount(chest.pieces) / BALANCE.chestCapacity;
}

/**
 * The facts of an item's details (D-503, D-416, D-487): each line the screen Wiedza writes for the item,
 * where it comes from and its base values, split at its first colon into the name and the rest, so that
 * „Skąd” and each origin, and „Bazowo, bez wprawy i umiejętności” with its parts, read as the screen reads
 * them. An item with neither line has no fact. Pure.
 */
export function itemFacts(item: ItemId): ItemFact[] {
  return [...itemOrigins(item), itemBaseValues(item)]
    .filter((line): line is string => line !== null)
    .map((line) => {
      const colon = line.indexOf(":");
      return {
        name: line.slice(0, colon),
        value: line.slice(colon + 1).trim(),
      };
    });
}
