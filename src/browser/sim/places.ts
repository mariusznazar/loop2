// The room things take (D-64): the backpack and the chest count places, not pieces, and a thing takes
// the places its row of the data gives, 1 where the row gives none. A thing fits whole or does not go
// in. It imports only the items of the data, so every file that asks of room can call it without a
// cycle of imports.
import { ITEMS, type ItemId } from "./data/items.js";

/** The places one piece of `item` takes. */
export function placesOf(item: ItemId): number {
  return ITEMS[item].places ?? 1;
}

/** The places the counts take together; absent entries take none. */
export function placesTaken(counts: Partial<Record<ItemId, number>>): number {
  return (Object.entries(counts) as [ItemId, number][]).reduce(
    (sum, [item, count]) => sum + count * placesOf(item),
    0,
  );
}

/** How many whole pieces of `item` fit into `room` places, `room` being 0 or more. */
export function piecesFitting(item: ItemId, room: number): number {
  return Math.floor(room / placesOf(item));
}
