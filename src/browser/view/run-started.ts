import type { GameEvent } from "../sim/run.js";

/** Whether the events say that a map run or a journey has started, as „Restart” does too. */
export function startsRun(events: readonly GameEvent[]): boolean {
  return events.some(
    ({ kind }) => kind === "mapRunStarted" || kind === "journeyStarted",
  );
}
