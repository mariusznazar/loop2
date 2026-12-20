import type { MapRun } from "./types.js";

/** Whether the map run has ended: the character died or the map run completed. */
export function mapRunEnded(run: MapRun): boolean {
  return run.death !== null || run.completion !== null;
}
