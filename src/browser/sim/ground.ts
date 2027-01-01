// The tiles a run goes over, read and changed in one way for both kinds of ground: a game map, whose
// tiles are a list, and the world of a journey, which has no bounds and no list (D-1160). A rule that
// holds on both asks here, so that it never tells the two apart itself. Among equally near tiles the
// earlier in the list wins on a map, and the smaller row, then the smaller column, on a journey.
import { JOURNEY } from "./data/lands.js";
import type { MapDef } from "./data/map-defs.js";
import type { ResourceId } from "./data/resources.js";
import { hexDistance, sameHex, tileAt } from "./hex.js";
import { comesBefore } from "./journey-paths.js";
import { journeyTile } from "./journey-tiles.js";
import {
  isRevealed,
  journeyWorldMinute,
  revealJourneyTile,
  revealedTile,
  takeJourneyPieces,
  type JourneyWorld,
} from "./journey-world.js";
import type { Hex, JourneyGround, MapGround, Tile } from "./types.js";

/** What the rules read of a tile, whichever ground it lies on. */
export type GroundTile = Pick<
  Tile,
  "at" | "revealed" | "stepMinutes" | "stock"
>;

/** The tiles of a ground without the name of their map: what a change of the ground gives back. */
export type GroundTiles = Pick<MapGround, "tiles"> | JourneyGround;

function journeyGroundTile(world: JourneyWorld, at: Hex): GroundTile {
  const known = revealedTile(world, at);
  const { resources } = known ?? journeyTile(world.seed, at);
  return {
    at: { q: at.q, r: at.r },
    revealed: known !== undefined,
    stepMinutes: JOURNEY.stepMinutes,
    stock: Object.fromEntries(resources.map(({ id, stock }) => [id, stock])),
  };
}

/** The tile at `at`; undefined where a map has none, while a journey has one everywhere. */
export function groundTile(
  ground: GroundTiles,
  at: Hex,
): GroundTile | undefined {
  return "world" in ground
    ? journeyGroundTile(ground.world, at)
    : tileAt(ground.tiles, at);
}

/** The places within `radius` steps of `at`, its own among them, by row and then by column. */
function hexesWithin(at: Hex, radius: number): Hex[] {
  const places: Hex[] = [];
  for (let r = -radius; r <= radius; r += 1)
    for (
      let q = Math.max(-radius, -r - radius);
      q <= Math.min(radius, -r + radius);
      q += 1
    )
      places.push({ q: at.q + q, r: at.r + r });
  return places;
}

/** The tiles within `radius` steps of `at`, its own among them, in the order that settles ties. */
export function tilesWithin(
  ground: GroundTiles,
  at: Hex,
  radius: number,
): GroundTile[] {
  if ("world" in ground)
    return hexesWithin(at, radius).map((each) =>
      journeyGroundTile(ground.world, each),
    );
  return ground.tiles.filter((tile) => hexDistance(tile.at, at) <= radius);
}

/** The tiles beside `at`, in the order that settles ties. */
export function tilesBeside(ground: GroundTiles, at: Hex): GroundTile[] {
  return tilesWithin(ground, at, 1).filter((tile) => !sameHex(tile.at, at));
}

/** Whether an unrevealed tile lies within `radius` steps of `at`, which counts as one of them. */
export function unrevealedWithin(
  ground: GroundTiles,
  at: Hex,
  radius: number,
): boolean {
  if ("world" in ground)
    return hexesWithin(at, radius).some(
      (each) => !isRevealed(ground.world, each),
    );
  return ground.tiles.some(
    (tile) => !tile.revealed && hexDistance(tile.at, at) <= radius,
  );
}

/** The revealed tile nearest to `at`, by steps of the grid, that `takes` accepts, with those steps. */
export function nearestRevealed(
  ground: GroundTiles,
  at: Hex,
  takes: (tile: GroundTile) => boolean,
): { tile: GroundTile; steps: number } | undefined {
  let nearest: { tile: GroundTile; steps: number } | undefined;
  if ("world" in ground) {
    for (const each of ground.world.revealed.values()) {
      const steps = hexDistance(each, at);
      const wins =
        nearest === undefined ||
        steps < nearest.steps ||
        (steps === nearest.steps && comesBefore(each, nearest.tile.at));
      if (!wins) continue;
      const tile = journeyGroundTile(ground.world, each);
      if (takes(tile)) nearest = { tile, steps };
    }
    return nearest;
  }
  for (const tile of ground.tiles) {
    if (!tile.revealed) continue;
    const steps = hexDistance(tile.at, at);
    if ((nearest === undefined || steps < nearest.steps) && takes(tile))
      nearest = { tile, steps };
  }
  return nearest;
}

/** The ground with the tiles at `places` revealed. The ground given is not changed. */
export function withRevealed(
  ground: GroundTiles,
  places: readonly Hex[],
): GroundTiles {
  if ("world" in ground)
    return { world: places.reduce(revealJourneyTile, ground.world) };
  return {
    tiles: ground.tiles.map((tile) =>
      places.some((at) => sameHex(at, tile.at))
        ? { ...tile, revealed: true }
        : tile,
    ),
  };
}

/**
 * The ground with `pieces` pieces of `resource` gone from the tile at `at`, which holds at least so
 * many; the tile keeps the resource at 0. The ground given is not changed.
 */
export function withPiecesTaken(
  ground: GroundTiles,
  at: Hex,
  resource: ResourceId,
  pieces: number,
): GroundTiles {
  if ("world" in ground)
    return {
      world: takeJourneyPieces(ground.world, at, resource, pieces).world,
    };
  if (pieces <= 0) return { tiles: ground.tiles };
  return {
    tiles: ground.tiles.map((tile) =>
      sameHex(tile.at, at)
        ? {
            ...tile,
            stock: {
              ...tile.stock,
              [resource]: (tile.stock[resource] ?? 0) - pieces,
            },
          }
        : tile,
    ),
  };
}

/**
 * The ground after its tiles renew in game minute `minute`. On a map, for each resource of the map whose
 * renewal time `minute` is a whole multiple of, every tile holding that resource below the map's stock
 * per tile gains one piece; a resource the map gives no renewal time does not renew. On a journey each
 * tile renews in its own time (D-1164), and `map` is null.
 */
export function groundMinute(
  ground: GroundTiles,
  map: MapDef | null,
  minute: number,
): GroundTiles {
  if ("world" in ground)
    return { world: journeyWorldMinute(ground.world, minute) };
  const renewing = (map?.resources ?? []).filter(
    (resource) =>
      resource.renewMinutes !== undefined &&
      minute % resource.renewMinutes === 0,
  );
  if (renewing.length === 0) return { tiles: ground.tiles };
  return {
    tiles: ground.tiles.map((tile) => {
      let stock = tile.stock;
      for (const resource of renewing) {
        const pieces = stock[resource.id];
        if (pieces !== undefined && pieces < resource.stock)
          stock = { ...stock, [resource.id]: pieces + 1 };
      }
      return stock === tile.stock ? tile : { ...tile, stock };
    }),
  };
}
