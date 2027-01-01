import type { MapDef } from "./map-defs.js";
import { revelationsOf } from "./conditions.js";
import { FED_PEOPLE } from "./fed-people.js";
import { ITEMS } from "./items.js";

/** Whether the tile at `col` and `row` lies on a map of `width` and `height`. */
function liesOn(
  { col, row }: { col: number; row: number },
  { width, height }: MapDef,
): boolean {
  const within = (place: number, size: number) =>
    Number.isInteger(place) && place >= 0 && place < size;
  return within(col, width) && within(row, height);
}

/** Refuses a map of the data that breaks one of the rules its data must keep. */
export function checkMap(id: string, map: MapDef): void {
  checkAsked(id, map);
  checkFurnace(id, map);
  checkFed(id, map);
  checkRecipe(id, map);
}

/**
 * Refuses a map whose solving condition holds both made and extracted pieces, or asks for extracted
 * pieces of an item that no extraction takes (D-136).
 */
function checkAsked(id: string, { solving }: MapDef): void {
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
function checkFurnace(id: string, map: MapDef): void {
  if (map.furnace !== undefined && !liesOn(map.furnace, map))
    throw new Error(`the furnace of the map ${id} does not lie on it`);
}

/**
 * Refuses those fed of an empty list, of two groups or on a tile outside the map, a resource kept off
 * their tile on a map with none of them, and a count of the minutes they stay fed that is asked
 * without them or is no whole number above zero (D-136), or on a map that lets all food come from the
 * chest (D-1092).
 */
function checkFed(id: string, map: MapDef): void {
  const { fed, solving } = map;
  const { fedStreak } = solving;
  if (fed !== undefined) {
    if (fed.people.length === 0)
      throw new Error(`the map ${id} holds an empty list of those fed`);
    if (new Set(fed.people.map((each) => FED_PEOPLE[each].group)).size > 1)
      throw new Error(`the map ${id} names those fed of two groups`);
    if (!liesOn(fed.at, map))
      throw new Error(
        `the tile of those fed of the map ${id} does not lie on it`,
      );
  } else if (map.resources.some((resource) => resource.offFedTile)) {
    throw new Error(
      `the map ${id} keeps a resource off the tile of those fed and has none to feed`,
    );
  }
  if (fedStreak === undefined) return;
  if (fed === undefined)
    throw new Error(`the map ${id} asks for those fed and has none to feed`);
  if (!Number.isInteger(fedStreak) || fedStreak <= 0)
    throw new Error(
      `the map ${id} asks for those fed for ${fedStreak} minutes, no whole number above 0`,
    );
  if (map.foodFromChest === undefined)
    throw new Error(
      `the map ${id} asks for those fed and lets all food come from the chest`,
    );
}

/**
 * Refuses a recipe of an item that is no dish, or of a dish that something other than a map that
 * gives it reveals already (D-1006).
 */
function checkRecipe(id: string, { teaches }: MapDef): void {
  if (teaches === undefined) return;
  const item = ITEMS[teaches];
  if (item.dish === undefined)
    throw new Error(`the map ${id} gives the recipe of ${teaches}, no dish`);
  const revealedElsewhere = revelationsOf(item.revealedBy).some(
    (revelation) =>
      revelation.kind !== "recipeGiven" || revelation.item !== teaches,
  );
  if (revealedElsewhere)
    throw new Error(
      `the map ${id} gives the recipe of ${teaches}, which something else reveals`,
    );
}
