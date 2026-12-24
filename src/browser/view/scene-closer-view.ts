/**
 * Which rectangle of the scene is seen: the usual one, the whole frame, or a closer one in a fight,
 * and the moves between them (D-835, D-349). A move goes by time and never by the number of calls
 * (D-316). It knows no turns and no pace. Pure: no page and no clock; nothing runs when the module is
 * imported.
 */
import { SCENE } from "../sim/data/scene.js";
import type { SceneTimes } from "./scene-memory.js";
import type { ScenePoint, SceneStanding } from "./scene-sprite.js";

/** How many times the closer view enlarges what it shows (D-349). */
const CLOSER = 1.28;

/** How long every move of the view takes, in milliseconds of real time (D-349). */
const MOVE_MS = 400;

/** A rectangle of the scene: its left and top edges and its size, in the scene's pixels. */
export type ViewRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

/** The usual view: the whole frame. */
export const USUAL_VIEW: ViewRect = {
  x: 0,
  y: 0,
  width: SCENE.width,
  height: SCENE.height,
};

/** What a reading of the game tells the view. */
export type ViewReading = {
  /** The middle between the two sides of the fight under way, from the left edge of the scene; null without one. */
  middle: number | null;
  standing: SceneStanding;
  times: SceneTimes;
};

/** The view between two readings: its move, and how much of it had passed at the last one. */
export type CloserView = {
  from: ViewRect;
  to: ViewRect;
  /** The milliseconds of the move that had passed at `times`. */
  gone: number;
  standing: SceneStanding;
  times: SceneTimes;
};

/** The closer rectangle round a middle, inside the scene, its lower edge on the scene's. */
function closerAt(middle: number): ViewRect {
  const width = SCENE.width / CLOSER;
  const height = SCENE.height / CLOSER;
  const x = Math.min(Math.max(middle - width / 2, 0), SCENE.width - width);
  return { x, y: SCENE.height - height, width, height };
}

/**
 * How much of the move has passed at the times. It runs on the scene time while time goes, stands in
 * the player's pause and runs on the time of the moment at a stop, by the standing since the reading.
 */
function goneAt(view: CloserView, times: SceneTimes): number {
  if (view.standing === "paused") return view.gone;
  const clock = view.standing === "going" ? "scene" : "moment";
  return Math.min(view.gone + times[clock] - view.times[clock], MOVE_MS);
}

/** The rectangle the move shows when so much of it has passed, starting and ending slowly. */
function along({ from, to }: CloserView, gone: number): ViewRect {
  const share = gone / MOVE_MS;
  const eased = share * share * (3 - 2 * share);
  const between = (a: number, b: number) => a + (b - a) * eased;
  return {
    x: between(from.x, to.x),
    y: between(from.y, to.y),
    width: between(from.width, to.width),
    height: between(from.height, to.height),
  };
}

/**
 * The view after a reading. `before` is null after a load or a return to the screen, where the view
 * stands at once. A new aim starts a move from what is seen at the reading, so nothing jumps.
 */
export function viewRead(
  before: CloserView | null,
  { middle, standing, times }: ViewReading,
): CloserView {
  const close =
    middle !== null && (standing === "going" || standing === "paused");
  const to = close ? closerAt(middle) : USUAL_VIEW;
  if (before === null) return { from: to, to, gone: MOVE_MS, standing, times };
  const gone = goneAt(before, times);
  if (to.x === before.to.x && to.width === before.to.width)
    return { ...before, gone, standing, times };
  return { from: along(before, gone), to, gone: 0, standing, times };
}

/**
 * The time of the moment at which the camera, read at a stop, has finished its move; null where it has
 * none to make.
 */
export function moveEnds({ from, to, gone, times }: CloserView): number | null {
  return from.width === to.width ? null : times.moment + MOVE_MS - gone;
}

/** The rectangle seen at an instant; the usual one under reduced motion. */
export function viewSeen(
  view: CloserView,
  instant: SceneTimes & { reducedMotion: boolean },
): ViewRect {
  if (instant.reducedMotion) return USUAL_VIEW;
  return along(view, goneAt(view, instant));
}

/** Where a place of the scene lies in the frame that shows the rectangle. */
export function placeInFrame({ x, y }: ScenePoint, view: ViewRect): ScenePoint {
  return {
    x: ((x - view.x) * SCENE.width) / view.width,
    y: ((y - view.y) * SCENE.height) / view.height,
  };
}

/** The place of the scene that shows at a place of the frame. */
export function placeInScene({ x, y }: ScenePoint, view: ViewRect): ScenePoint {
  return {
    x: view.x + (x * view.width) / SCENE.width,
    y: view.y + (y * view.height) / SCENE.height,
  };
}
