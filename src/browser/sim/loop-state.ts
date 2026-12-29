import type { MapId } from "./data/maps.js";
import type { EarningLoop, MapRun } from "./types.js";

/** The map run of an earning loop, or null while the loop waits before its next one (D-241). Pure. */
export function runOfLoop(loop: EarningLoop): MapRun | null {
  return loop.run;
}

/** The map the earning loop goes to, on it now or once its wait ends. Pure. */
export function mapOfLoop(loop: EarningLoop): MapId {
  return loop.run === null ? loop.waiting.mapId : loop.run.mapId;
}
