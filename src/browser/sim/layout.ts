import { hexDistance, offsetToAxial, sameHex } from "./hex.js";
import { nextRandom, streamState } from "./random.js";
import type { MapDef, MapResourceDef } from "./data/map-defs.js";
import type { Hex, Tile } from "./types.js";

/**
 * Draws the tiles of a map from a seed. The draw order is a contract (D-22):
 * 1. tiles row-major; 2. per tile, per resource in the map's array order, one draw
 * (`u < density` puts the resource's full stock, unless the tile is nearer the map's
 * furnace than the resource may lie, or is the tile of those fed and the resource is kept
 * off it); 3. per resource in array order with density > 0
 * that no tile has, one draw picks the tile among those it may lie on; 4. a fixed
 * entrance, no draw, or one row-major tile for a random entrance.
 */
export function drawLayout(
  map: MapDef,
  seed: number,
): { tiles: Tile[]; entrance: Hex } {
  let state = streamState(seed, "layout");
  const draw = (): number => {
    const step = nextRandom(state);
    state = step.state;
    return step.value;
  };

  const tiles: Tile[] = [];
  for (let row = 0; row < map.height; row += 1) {
    for (let col = 0; col < map.width; col += 1) {
      tiles.push({
        col,
        row,
        at: offsetToAxial(col, row),
        revealed: false,
        stepMinutes: map.stepMinutes,
        stock: {},
      });
    }
  }

  const furnace =
    map.furnace && offsetToAxial(map.furnace.col, map.furnace.row);
  const fedAt = map.fed && offsetToAxial(map.fed.at.col, map.fed.at.row);
  const mayLie = (resource: MapResourceDef, tile: Tile): boolean =>
    !(resource.offFedTile && fedAt && sameHex(tile.at, fedAt)) &&
    (!furnace ||
      hexDistance(tile.at, furnace) >= (resource.minFurnaceDistance ?? 0));

  for (const tile of tiles) {
    for (const resource of map.resources) {
      // The draw comes first: a tile the resource may not lie on takes it too (D-22).
      if (draw() < resource.density && mayLie(resource, tile))
        tile.stock[resource.id] = resource.stock;
    }
  }

  for (const resource of map.resources) {
    if (
      resource.density > 0 &&
      !tiles.some((tile) => resource.id in tile.stock)
    ) {
      const allowed = tiles.filter((tile) => mayLie(resource, tile));
      allowed[Math.floor(draw() * allowed.length)].stock[resource.id] =
        resource.stock;
    }
  }

  const entrance =
    map.entrance === null
      ? tiles[Math.floor(draw() * tiles.length)].at
      : offsetToAxial(map.entrance.col, map.entrance.row);
  return { tiles, entrance: { ...entrance } };
}
