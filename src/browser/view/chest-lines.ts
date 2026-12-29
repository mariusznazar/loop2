/**
 * The tiles of the chest and its share of the cap (D-503, D-475, D-474, D-184): pure functions of the chest, its pieces and the data. Nothing here draws; the tab
 * „Skrzynka” and the shared part `item-details.tsx` do. Nothing runs when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { type Piece } from "../sim/pieces.js";
import { keptPieceByPiece } from "../sim/piece-keeping.js";
import { pieceCount } from "../sim/trip.js";
import type { Chest } from "../sim/types.js";
import { capitalized } from "./capitalized.js";
import { pieceWords } from "./gear-lines.js";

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
 * (`pieceCount`), and the pieces are not added again. A chest above its capacity, which a loaded document
 * may hold (D-386), reads as full: the share stops at 1. Pure.
 */
export function chestShare(chest: Chest): number {
  return Math.min(pieceCount(chest.pieces) / BALANCE.chestCapacity, 1);
}
