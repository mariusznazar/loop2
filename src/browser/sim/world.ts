import { CAMPFIRE } from "./data/campfire.js";
import { FURNACE } from "./data/furnace.js";
import { ITEMS } from "./data/items.js";
import type { MapDef } from "./data/map-defs.js";
import { sameHex } from "./hex.js";
import type { BurningItem, Campfire, Furnace, Hex, Tile } from "./types.js";

/** What of the map run changes as the world passes a game minute. */
export type World = {
  campfires: Campfire[];
  burningItems: BurningItem[];
  furnace: Furnace | null;
  tiles: Tile[];
};

/**
 * The warmth a minute on the tile `at`: each campfire burning there, each item burning there and
 * the furnace where it burns there, embers warming nothing (D-58), as they stand at the end of the previous minute.
 */
export function warmthAt(
  world: Pick<World, "campfires" | "burningItems" | "furnace">,
  at: Hex,
): number {
  let warmth = 0;
  for (const campfire of world.campfires) {
    if (campfire.minutesLeft > 0 && sameHex(campfire.at, at))
      warmth += CAMPFIRE.warmth;
  }
  for (const burning of world.burningItems) {
    if (burning.minutesLeft > 0 && sameHex(burning.at, at))
      warmth += ITEMS[burning.item].lightable?.warmth ?? 0;
  }
  const { furnace } = world;
  if (furnace && furnace.minutesLeft > 0 && sameHex(furnace.at, at))
    warmth += FURNACE.warmth;
  return warmth;
}

/**
 * The furnace after a game minute: a burning one loses a minute and, going out, leaves its embers,
 * which lose one in each later minute in which it does not burn (D-71).
 */
function furnaceMinute(furnace: Furnace): Furnace {
  if (furnace.minutesLeft === 0)
    return {
      ...furnace,
      emberMinutesLeft: Math.max(furnace.emberMinutesLeft - 1, 0),
    };
  const minutesLeft = furnace.minutesLeft - 1;
  return {
    ...furnace,
    minutesLeft,
    emberMinutesLeft: minutesLeft === 0 ? FURNACE.emberMinutes : 0,
  };
}

/**
 * The campfire after a game minute: a burning one loses a minute and, going out with its embers
 * unused, leaves them for CAMPFIRE.emberMinutes; a campfire that is out keeps its embers and loses
 * one of them. Embers a cooking has used stay used and last no minutes (D-1024).
 */
export function campfireMinute<
  T extends Pick<Campfire, "minutesLeft" | "emberMinutesLeft" | "embersUsed">,
>(campfire: T): T {
  if (campfire.minutesLeft === 0)
    return {
      ...campfire,
      emberMinutesLeft: Math.max(campfire.emberMinutesLeft - 1, 0),
    };
  const minutesLeft = campfire.minutesLeft - 1;
  return {
    ...campfire,
    minutesLeft,
    emberMinutesLeft:
      minutesLeft === 0 && !campfire.embersUsed ? CAMPFIRE.emberMinutes : 0,
  };
}

/**
 * The world in game minute `minute`, steps 3–4 of D-71. What burns loses a minute: a campfire at
 * 0 minutes is extinguished and stays on its tile (`campfireMinute`), an item at 0 minutes is gone,
 * and the furnace burns or its embers pass (`furnaceMinute`). Then, for each
 * resource of the map whose renewal time `minute` is a whole multiple of, every tile holding that
 * resource below the map's stock per tile gains one piece; a tile at 0 pieces keeps its resource.
 * A resource the map gives no renewal time does not renew.
 */
export function worldMinute(world: World, map: MapDef, minute: number): World {
  const campfires = world.campfires.map(campfireMinute);
  const burningItems = world.burningItems
    .map((burning) => ({ ...burning, minutesLeft: burning.minutesLeft - 1 }))
    .filter((burning) => burning.minutesLeft > 0);

  const renewing = map.resources.filter(
    (resource) =>
      resource.renewMinutes !== undefined &&
      minute % resource.renewMinutes === 0,
  );
  const tiles =
    renewing.length === 0
      ? world.tiles
      : world.tiles.map((tile) => {
          let stock = tile.stock;
          for (const resource of renewing) {
            const pieces = stock[resource.id];
            if (pieces !== undefined && pieces < resource.stock)
              stock = { ...stock, [resource.id]: pieces + 1 };
          }
          return stock === tile.stock ? tile : { ...tile, stock };
        });

  const furnace = world.furnace && furnaceMinute(world.furnace);

  return { campfires, burningItems, furnace, tiles };
}
