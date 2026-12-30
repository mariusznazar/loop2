import type { ResourceId } from "./data/resources.js";
import { fedTile } from "./fed.js";
import { nearestTile, sameHex } from "./hex.js";
import { actionMinutes } from "./skills.js";
import type { Hex, MapRun, Tile } from "./types.js";

/** The part of a map run a walk to a target reads: where the character is and what can be walked to. */
export type WalkView = Pick<
  MapRun,
  "tiles" | "character" | "campfires" | "furnace" | "fed" | "mapId"
>;

/**
 * Minutes of burning left to the nearest campfire by game minutes of walking, the one on the
 * character's tile included; 0 where there is none or it is extinguished.
 */
export function nearestCampfireMinutes(run: WalkView): number {
  const target = campfireTarget(run);
  if (!target) return 0;
  const campfire = run.campfires.find((each) =>
    sameHex(each.at, target.tile.at),
  );
  return campfire?.minutesLeft ?? 0;
}

/** The tile „Idź” heads for: the nearest revealed tile holding some of each of `resources` (D-1230). */
export function walkTarget(
  run: WalkView,
  resources: readonly ResourceId[],
): { tile: Tile; minutes: number; next: Hex } | null {
  return nearestByWalking(
    run,
    (tile) =>
      tile.revealed &&
      resources.every((resource) => (tile.stock[resource] ?? 0) > 0),
  );
}

/**
 * The tile a walk to a campfire heads for: the nearest by minutes of walking holding a campfire,
 * burning or not. Every campfire of the map run is known: the character made each one.
 */
export function campfireTarget(
  run: WalkView,
): { tile: Tile; minutes: number; next: Hex } | null {
  return nearestByWalking(run, (tile) =>
    run.campfires.some((campfire) => sameHex(campfire.at, tile.at)),
  );
}

/**
 * The tile a walk to the furnace heads for, revealed or not: the player sees the furnace from the
 * entry (D-993). Null on a map without one.
 */
export function furnaceTarget(
  run: WalkView,
): { tile: Tile; minutes: number; next: Hex } | null {
  return nearestByWalking(
    run,
    (tile) => run.furnace !== null && sameHex(run.furnace.at, tile.at),
  );
}

/**
 * The tile a walk to those fed heads for, revealed or not: the player sees them from the entry
 * (D-1090). Null on a map without them.
 */
export function fedTarget(
  run: WalkView,
): { tile: Tile; minutes: number; next: Hex } | null {
  const at = fedTile(run);
  return nearestByWalking(run, (tile) => at !== null && sameHex(at, tile.at));
}

/** The nearest tile of the map that `predicate` takes, by the minutes of walking to it. */
function nearestByWalking(
  run: WalkView,
  predicate: (tile: Tile) => boolean,
): { tile: Tile; minutes: number; next: Hex } | null {
  const tiles = run.tiles.map((tile) => ({
    ...tile,
    stepMinutes: actionMinutes(
      tile.stepMinutes,
      "walkTo",
      run.character.skills,
    ),
  }));
  return nearestTile(tiles, run.character.at, predicate);
}
