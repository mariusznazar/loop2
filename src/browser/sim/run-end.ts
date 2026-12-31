import type { MapRun } from "./types.js";

/** Whether a run has ended: the character died, the map run completed or the journey reached the camp. */
export function mapRunEnded(
  run: Pick<MapRun, "death" | "completion">,
): boolean {
  return run.death !== null || run.completion !== null;
}
