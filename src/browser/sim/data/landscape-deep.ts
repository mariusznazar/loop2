/**
 * The deeper forest: thick trunks cut by the upper edge of the frame before a dark wall of spruces, on snow,
 * and the layouts of its five maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

/**
 * The trunks are 128 pixels high, so that at both far scales they reach the upper edge from every line from
 * 103 to 121. No picture here is mirrored: all are lit from the right, as the scene is.
 */
const PICTURES = {
  trunkBroad: {
    file: "deep-trunk-broad.png",
    width: 54,
    height: 128,
    frames: 1,
  },
  trunkBoughs: {
    file: "deep-trunk-boughs.png",
    width: 66,
    height: 128,
    frames: 1,
  },
  trunkSlender: {
    file: "deep-trunk-slender.png",
    width: 34,
    height: 128,
    frames: 1,
  },
  spruceWide: {
    file: "deep-spruce-wide.png",
    width: 46,
    height: 62,
    frames: 1,
  },
  spruceNarrow: {
    file: "deep-spruce-narrow.png",
    width: 34,
    height: 54,
    frames: 1,
  },
  wall: { file: "deep-wall.png", width: 336, height: 80, frames: 1 },
} as const satisfies Record<string, ScenePicture>;

export const DEEP_FOREST = {
  name: "Głębszy las",
  pictures: PICTURES,
  ground: { file: "deep-ground.png", width: 32, height: 32, frames: 1 },
  still: "deep-scene.png",
  mayLeave: {
    trunkBroad: ["top"],
    trunkBoughs: ["top"],
    trunkSlender: ["top"],
  },
} as const satisfies SceneKind;

export const DEEP_FOREST_LAYOUTS = {
  /** The broadest trunk near on the left, the others far apart and the wall of spruces open in the middle. */
  deepForest1: {
    kind: "deepForest",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [],
    things: [
      { picture: PICTURES.trunkBroad, x: 246, y: 108, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 130, y: 109, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 166, y: 109, mirrored: false },
      { picture: PICTURES.spruceWide, x: 94, y: 110, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 278, y: 110, mirrored: false },
      { picture: PICTURES.trunkBoughs, x: 206, y: 112, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 22, y: 112, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 308, y: 120, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 56, y: 121, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 56, y: 30 }, right: { x: 206, y: 30 } },
  },
  /** The heavy trunks close together on the right, a slender one near on the left. */
  deepForest2: {
    kind: "deepForest",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [],
    things: [
      { picture: PICTURES.trunkSlender, x: 190, y: 108, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 264, y: 109, mirrored: false },
      { picture: PICTURES.spruceWide, x: 146, y: 110, mirrored: false },
      { picture: PICTURES.spruceWide, x: 26, y: 110, mirrored: false },
      { picture: PICTURES.trunkBoughs, x: 96, y: 111, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 230, y: 112, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 302, y: 114, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 56, y: 119, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 96, y: 30 }, right: { x: 230, y: 30 } },
  },
  /** A thicket of trunks on the left and spruces standing in the open on the right. */
  deepForest3: {
    kind: "deepForest",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [],
    things: [
      { picture: PICTURES.spruceWide, x: 226, y: 109, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 116, y: 109, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 186, y: 109, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 148, y: 110, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 288, y: 110, mirrored: false },
      { picture: PICTURES.spruceWide, x: 206, y: 112, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 246, y: 112, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 97, y: 112, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 308, y: 117, mirrored: false },
      { picture: PICTURES.trunkBoughs, x: 62, y: 118, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 62, y: 30 }, right: { x: 290, y: 30 } },
  },
  /** Two broad trunks in the middle, on both sides of the fire, and thinner ones toward the edges. */
  deepForest4: {
    kind: "deepForest",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [],
    things: [
      { picture: PICTURES.trunkSlender, x: 184, y: 109, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 156, y: 109, mirrored: false },
      { picture: PICTURES.spruceWide, x: 256, y: 110, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 22, y: 111, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 78, y: 111, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 216, y: 112, mirrored: false },
      { picture: PICTURES.trunkBoughs, x: 294, y: 112, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 120, y: 112, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 46, y: 121, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 120, y: 30 }, right: { x: 216, y: 30 } },
  },
  /** The hunting ground: the trunks stand toward both sides, a broad one near on the left and one on the right, and a row of small spruces closes the open middle. */
  deepForest5: {
    kind: "deepForest",
    strips: [{ picture: PICTURES.wall, x: 168, y: 80, mirrored: false }],
    marks: [],
    things: [
      { picture: PICTURES.spruceNarrow, x: 150, y: 108, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 264, y: 108, mirrored: false },
      { picture: PICTURES.spruceWide, x: 176, y: 109, mirrored: false },
      { picture: PICTURES.trunkSlender, x: 122, y: 110, mirrored: false },
      { picture: PICTURES.spruceNarrow, x: 204, y: 110, mirrored: false },
      { picture: PICTURES.spruceWide, x: 236, y: 111, mirrored: false },
      { picture: PICTURES.trunkBoughs, x: 82, y: 111, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 290, y: 113, mirrored: false },
      { picture: PICTURES.trunkBroad, x: 44, y: 119, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 82, y: 30 }, right: { x: 290, y: 30 } },
  },
} as const satisfies Record<string, SceneLayout>;
