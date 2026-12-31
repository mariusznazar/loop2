/**
 * The food a map keeps out of the chest, worked out from the data of the things, so that no map names
 * it by hand and a food added later is kept out too (D-1092, D-1290). `maps.ts` calls it as it composes
 * the maps.
 */
import type { MapDef } from "./map-defs.js";
import { ITEMS, type ItemId } from "./items.js";

/**
 * The map with its `keepsOut` completed where it has the mark `foodFromChest`: its own list, then in
 * the order of the items every food, a dish left out under `dishesOnly`, every ingredient of the
 * recipe of a food that is no dish, since it gives that food on the spot, and every carcass, since it
 * gives the meat of such a recipe (D-1092, D-1290).
 */
export function withFoodKeptOut(map: MapDef): MapDef {
  const { foodFromChest } = map;
  if (foodFromChest === undefined) return map;
  const items = Object.entries(ITEMS) as [ItemId, (typeof ITEMS)[ItemId]][];
  const ingredients = new Set(
    items
      .filter(([, { food, dish }]) => food !== undefined && dish === undefined)
      .flatMap(([, { recipe }]) => recipe?.uses.map(({ item }) => item) ?? []),
  );
  const fromData = items
    .filter(([id, { food, dish, dressing }]) => {
      const eaten =
        food !== undefined && (foodFromChest === "none" || dish === undefined);
      return eaten || ingredients.has(id) || dressing !== undefined;
    })
    .map(([id]) => id);
  const keepsOut = [...new Set([...(map.keepsOut ?? []), ...fromData])];
  return { ...map, keepsOut: keepsOut as [ItemId, ...ItemId[]] };
}
