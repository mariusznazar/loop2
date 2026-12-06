import { ITEMS } from "../../dist/browser/sim/data/items.js";

/**
 * Runs `body` with every row of the items that fits one of `places` laid with no place: data made for a
 * case about a place no item fits, since the data give every place of the gear an item that fits it. The
 * rows are as they were once `body` has ended.
 */
export async function withNoItemFitting(places, body) {
  const rows = Object.entries(ITEMS).filter(([, row]) =>
    places.includes(row.fits),
  );
  for (const [id, row] of rows) ITEMS[id] = { ...row, fits: undefined };
  try {
    return await body();
  } finally {
    for (const [id, row] of rows) ITEMS[id] = row;
  }
}

/**
 * The places of the gear for what a character has on, for its second hand and for its back (D-456,
 * D-459). The worn places, on which the tests lay data with no item fitting, hold the back too, so
 * that those data keep the main hand and the pocket alone.
 */
export const WORN_PLACES = ["secondHand", "head", "torso", "legs", "back"];
