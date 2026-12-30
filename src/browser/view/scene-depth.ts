/**
 * The one place of far scale of the scene (D-349): the camera, the size and place of every element of a
 * landscape's layout and the pattern of the ground. Props, the furnace, those fed, the campfire and
 * figures do not pass through it. Pure; nothing runs when the module is imported.
 */
import { SCENE } from "../sim/data/scene.js";
import type { ScenePicture } from "../sim/data/scene.js";
import type {
  SceneGroundMark,
  SceneStrip,
  SceneThing,
  SceneWall,
} from "../sim/data/scene-landscape.js";

/** Whether what stands farther away is drawn smaller, or everything at the size of its picture. */
export type FarScale = "perspective" | "equal";

/** The setting of the scene. */
export const FAR_SCALE: FarScale = "perspective";

// The camera is the trial's: it looks straight ahead, not tilted, so upright pictures keep their
// shape. The plane of the ground line, where the characters stand, has the scale 1; the camera stands
// above the ground as far as that line lies under the horizon.

/** The line of the horizon, in the scene's pixels. */
export const HORIZON_LINE = 80;

/** How far in front of the plane of the ground line the camera stands. */
const CAMERA_DISTANCE = 240;

/**
 * A thing standing in the plane of the characters, such as a tree, has this many times the size of its
 * picture: things have to stand behind the berry bush and the clearing, where the plain perspective
 * would give them less than their picture, and the trees no tall wall.
 */
const THING_GROWTH = 2;

/** The scale of what stands on a line of the ground: 1 on the ground line, 0 on the horizon. */
function scaleOfLine(line: number): number {
  return (line - HORIZON_LINE) / (SCENE.groundLine - HORIZON_LINE);
}

/** The distance from the camera of a line of the ground below the horizon. */
export function depthOfLine(line: number): number {
  return CAMERA_DISTANCE / scaleOfLine(line);
}

/** The size a thing of that picture is drawn at when its foot stands on the line. */
export function thingSize(
  picture: ScenePicture,
  line: number,
  farScale: FarScale = FAR_SCALE,
): { width: number; height: number } {
  const scale = farScale === "equal" ? 1 : THING_GROWTH * scaleOfLine(line);
  return { width: picture.width * scale, height: picture.height * scale };
}

/** Where a whole picture lies in the frame, in the scene's pixels. */
export type PictureBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

/** The box of a standing thing: its foot in the middle of the lower edge, its size that of its line. */
export function thingBox(
  { picture, x, y }: SceneThing,
  farScale: FarScale = FAR_SCALE,
): PictureBox {
  const { width, height } = thingSize(picture, y, farScale);
  return { left: x - width / 2, top: y - height, width, height };
}

/**
 * The box of a far strip, one pixel of its picture to one of the scene at both far scales: the rule of
 * the things gives nothing at the horizon, so the distance of a strip is drawn into its picture.
 */
export function stripBox({ picture, x, y }: SceneStrip): PictureBox {
  const { width, height } = picture;
  return { left: x - width / 2, top: y - height, width, height };
}

/** The box of a side wall, sized as a strip is, its outer edge on the frame's. */
export function wallBox({ picture, side, y }: SceneWall): PictureBox {
  const { width, height } = picture;
  const left = side === "left" ? 0 : SCENE.width - width;
  return { left, top: y - height, width, height };
}

/**
 * How a mark lies on one line of the ground, between its far and its near one: the middle and the width
 * of its picture there, and which row shows, as the share of the picture's height from its upper edge.
 * In perspective a mark narrows, runs toward the middle column and packs its rows with the distance, as
 * the ground's pattern does; at equal scale its picture is only stretched between its two lines.
 */
export function markRow(
  { picture, x, near, far }: SceneGroundMark,
  line: number,
  farScale: FarScale = FAR_SCALE,
): { middle: number; width: number; down: number } {
  if (farScale === "equal")
    return {
      middle: x,
      width: picture.width,
      down: (line - far) / (near - far),
    };
  const middle = SCENE.width / 2;
  const scale = scaleOfLine(line);
  const farthest = depthOfLine(far);
  return {
    middle: middle + ((x - middle) * scale) / scaleOfLine(near),
    width: picture.width * scale,
    down: (farthest - depthOfLine(line)) / (farthest - depthOfLine(near)),
  };
}

/**
 * The point of the ground's pattern that shows at a place of the frame below the horizon, before the
 * pattern is repeated. On the ground line it is the place itself; farther away the pattern shrinks
 * toward the middle column.
 */
export function groundPoint(
  x: number,
  y: number,
  farScale: FarScale = FAR_SCALE,
): { x: number; y: number } {
  if (farScale === "equal") return { x, y };
  const middle = SCENE.width / 2;
  return {
    x: middle + (x - middle) / scaleOfLine(y),
    y: SCENE.groundLine - (depthOfLine(y) - CAMERA_DISTANCE),
  };
}
