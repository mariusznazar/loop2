import type { MapId } from "./data/maps.js";
import type { EarningLoop, MapRun } from "./types.js";

/**
 * The map run of an earning loop, or null where the loop holds no run and waits (D-241). Every loop
 * the game holds today has its run, so the view reads the loop through this function alone and the
 * null case stays for the loops that wait. Pure.
 */
export function runOfLoop(loop: EarningLoop): MapRun | null {
  return loop.run;
}

/**
 * The map the earning loop goes to. Today the map stands only in the loop's run, so this reads the
 * run; a loop with no run has no other place for its map yet. Pure.
 */
export function mapOfLoop(loop: EarningLoop): MapId {
  return loop.run.mapId;
}
