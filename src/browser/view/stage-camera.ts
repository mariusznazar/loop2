/**
 * The camera of the scene and the places of the world it looks at. The world is measured in the scene's
 * pixels, with its zero on the ground, in the middle of the frame, in the plane of the ground line,
 * where the characters stand: x runs to the right, y up and z toward the camera. In that plane one unit
 * is one pixel of the scene; how much smaller a farther line is comes from `scene-depth.ts` alone.
 */
import { PerspectiveCamera, Vector3 } from "three";
import { SCENE } from "../sim/data/scene.js";
import { USUAL_VIEW, type ViewRect } from "./scene-closer-view.js";
import { HORIZON_LINE, depthOfLine } from "./scene-depth.js";

/** How far the plane of the characters is from the camera. */
const DISTANCE = depthOfLine(SCENE.groundLine);

/**
 * The farthest line of the ground that is drawn. The horizon itself is endlessly far; no density of a
 * screen gives the canvas a row of pixels whose middle lies between the two.
 */
export const FARTHEST_LINE = HORIZON_LINE + 1 / 64;

/** The place in the world of a column of the frame on a line of the ground. */
export type GroundPlace = {
  position: Vector3;
  /** How many units of the world one pixel of the scene takes there: a card so many times larger keeps its size on the screen. */
  perPixel: number;
};

export function groundPlace(x: number, line: number): GroundPlace {
  const depth = depthOfLine(line);
  const perPixel = depth / DISTANCE;
  return {
    position: new Vector3(
      (x - SCENE.width / 2) * perPixel,
      0,
      DISTANCE - depth,
    ),
    perPixel,
  };
}

/**
 * The camera looks straight ahead, so upright pictures keep their shape, and its middle is the horizon.
 * The frame reaches farther above the horizon than below it, so it is the upper part of a view that
 * reaches equally far both ways.
 */
/**
 * Makes the camera draw a rectangle of the scene on its whole canvas. The camera stays where it stands
 * and draws a smaller part of the same view, so near and far things grow by the same share (D-835).
 */
export function frameCamera(
  camera: PerspectiveCamera,
  { x, y, width, height }: ViewRect,
): void {
  camera.setViewOffset(SCENE.width, 2 * HORIZON_LINE, x, y, width, height);
}

export function createStageCamera(): PerspectiveCamera {
  const viewHeight = 2 * HORIZON_LINE;
  const opening = 2 * Math.atan(HORIZON_LINE / DISTANCE);
  const camera = new PerspectiveCamera(
    (opening * 180) / Math.PI,
    SCENE.width / viewHeight,
    DISTANCE / 2,
    2 * depthOfLine(FARTHEST_LINE),
  );
  frameCamera(camera, USUAL_VIEW);
  camera.position.set(0, SCENE.groundLine - HORIZON_LINE, DISTANCE);
  return camera;
}
