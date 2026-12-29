import type { MapDef } from "./map-defs.js";
import { ITEMS } from "./items.js";

/**
 * Refuses a map whose solving condition holds both made and extracted pieces, or asks for extracted
 * pieces of an item that no extraction takes (D-136).
 */
export function checkAsked(id: string, { solving }: MapDef): void {
  const { madeHere, extractedHere } = solving;
  if (extractedHere === undefined) return;
  if (madeHere !== undefined)
    throw new Error(`the map ${id} asks for both made and extracted pieces`);
  if (ITEMS[extractedHere.item].extraction === undefined)
    throw new Error(
      `the map ${id} asks to extract ${extractedHere.item}, which no extraction takes`,
    );
}

/** Refuses a map whose furnace stands on no tile of it (D-993). */
export function checkFurnace(
  id: string,
  { furnace, width, height }: MapDef,
): void {
  if (furnace === undefined) return;
  const within = (place: number, size: number) =>
    Number.isInteger(place) && place >= 0 && place < size;
  if (!within(furnace.col, width) || !within(furnace.row, height))
    throw new Error(`the furnace of the map ${id} does not lie on it`);
}
