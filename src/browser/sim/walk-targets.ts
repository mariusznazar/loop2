import type { ResourceId } from "./data/resources.js";
import { fedTile } from "./fed.js";
import { nearestTile, sameHex } from "./hex.js";
import {
  wayToCampfire,
  wayToResources,
  type JourneyWay,
} from "./journey-paths.js";
import { actionMinutes } from "./skills.js";
import type { Ground, Hex, MapGround, RunBody, Tile } from "./types.js";

/** The part of a run a walk to a target reads: where the character is and what can be walked to. */
export type WalkView = Ground &
  Pick<RunBody, "character" | "campfires" | "furnace" | "fed">;

/** The tile a walk heads for, the game minutes to it and the first step towards it. */
export type WalkTarget = { tile: { at: Hex }; minutes: number; next: Hex };

/** The way of a journey as the walks of every ground read it. */
const targetOf = (way: JourneyWay | null): WalkTarget | null =>
  way && { tile: { at: way.tile }, minutes: way.minutes, next: way.next };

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
): WalkTarget | null {
  if ("world" in run)
    return targetOf(wayToResources(run.world, run.character.at, resources));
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
export function campfireTarget(run: WalkView): WalkTarget | null {
  if ("world" in run)
    return targetOf(wayToCampfire(run.character.at, run.campfires));
  return nearestByWalking(run, (tile) =>
    run.campfires.some((campfire) => sameHex(campfire.at, tile.at)),
  );
}

/**
 * The tile a walk to the furnace heads for, revealed or not: the player sees the furnace from the
 * entry (D-993). Null on a map without one and on a journey.
 */
export function furnaceTarget(run: WalkView): WalkTarget | null {
  if ("world" in run) return null;
  return nearestByWalking(
    run,
    (tile) => run.furnace !== null && sameHex(run.furnace.at, tile.at),
  );
}

/**
 * The tile a walk to those fed heads for, revealed or not: the player sees them from the entry
 * (D-1090). Null on a map without them.
 */
export function fedTarget(run: WalkView): WalkTarget | null {
  if ("world" in run) return null;
  const at = fedTile(run);
  return nearestByWalking(run, (tile) => at !== null && sameHex(at, tile.at));
}

/** The nearest tile of the map that `predicate` takes, by the minutes of walking to it. */
function nearestByWalking(
  run: MapGround & Pick<RunBody, "character">,
  predicate: (tile: Tile) => boolean,
): WalkTarget | null {
  // The paths over the whole map are counted only where the answer needs them: a walk is asked about
  // in almost every game minute.
  const { at } = run.character;
  let some = false;
  for (const tile of run.tiles) {
    if (!predicate(tile)) continue;
    // Every step takes a minute at least, so no other tile is as near as the one stood on.
    if (sameHex(tile.at, at)) return { tile, minutes: 0, next: at };
    some = true;
  }
  if (!some) return null;
  const tiles = run.tiles.map((tile) => ({
    ...tile,
    stepMinutes: actionMinutes(
      tile.stepMinutes,
      "walkTo",
      run.character.skills,
    ),
  }));
  return nearestTile(tiles, at, predicate);
}
