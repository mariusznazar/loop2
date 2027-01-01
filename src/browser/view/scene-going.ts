/**
 * A change of the scene that goes by real time between two readings, the same at every pace, such as a
 * move of the camera (D-835) or the passing of one landscape into another (D-1490). Pure: no page and no
 * clock; nothing runs when the module is imported.
 */
import type { SceneTimes } from "./scene-memory.js";
import type { SceneStanding } from "./scene-sprite.js";

/** A change as the last reading left it. */
export type Going = {
  /** The milliseconds of the change that had passed at `times`. */
  gone: number;
  standing: SceneStanding;
  times: SceneTimes;
};

/**
 * How much of a change `length` milliseconds long has passed at the times. It runs on the scene time
 * while time goes, stands in the player's pause and runs on the time of the moment at a stop, by the
 * standing since the reading.
 */
export function goneAt(
  { gone, standing, times: since }: Going,
  times: SceneTimes,
  length: number,
): number {
  if (standing === "paused") return gone;
  const clock = standing === "going" ? "scene" : "moment";
  return Math.min(gone + times[clock] - since[clock], length);
}

/** The share of a change done when so much of it has passed, starting and ending slowly. */
export function easedShare(gone: number, length: number): number {
  const share = gone / length;
  return share * share * (3 - 2 * share);
}
