import { ITEMS, type ItemId, type PieceKind } from "./data/items.js";

/** Whether an item is kept piece by piece: its row carries the mark (D-469), read from nothing else. */
export function keptPieceByPiece(item: ItemId): item is PieceKind {
  return ITEMS[item].keeping === "piece-by-piece";
}
