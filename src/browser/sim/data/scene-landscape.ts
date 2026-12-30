/**
 * The landscapes of the scene: the types of their two tables, the forest, and the tables that join the
 * kinds of place and the layouts of the maps (D-314, D-622). No element holds a size.
 */
import { CLEARCUT, CLEARCUT_LAYOUTS } from "./landscape-clearcut.js";
import { DEAD_ZONE, DEAD_ZONE_LAYOUTS } from "./landscape-dead-zone.js";
import { DEEP_FOREST, DEEP_FOREST_LAYOUTS } from "./landscape-deep.js";
import { DEN, DEN_LAYOUTS } from "./landscape-den.js";
import { FOREST_EDGE, FOREST_EDGE_LAYOUTS } from "./landscape-edge.js";
import { LAIR, LAIR_LAYOUTS } from "./landscape-lair.js";
import { PACK_GROUND, PACK_GROUND_LAYOUTS } from "./landscape-pack.js";
import { RAVINE, RAVINE_LAYOUTS } from "./landscape-ravine.js";
import { RIDGE, RIDGE_LAYOUTS } from "./landscape-ridge.js";
import { SLOPE, SLOPE_LAYOUTS } from "./landscape-slope.js";
import { WASTELAND, WASTELAND_LAYOUTS } from "./landscape-wasteland.js";
import type { LandscapeKind, LandscapeLayout } from "./landscape-words.js";
import type { ScenePicture } from "./scene.js";

/** The six trees of the forest of D-314, each a still picture of its own. */
export const SCENE_TREE_PICTURES = {
  pineLow: { file: "forest-pine-low.png", width: 45, height: 47, frames: 1 },
  pineLow2: { file: "forest-pine-low2.png", width: 45, height: 47, frames: 1 },
  pineTall: { file: "forest-pine-tall.png", width: 37, height: 76, frames: 1 },
  pineTall2: {
    file: "forest-pine-tall2.png",
    width: 37,
    height: 76,
    frames: 1,
  },
  treeSnow: { file: "forest-tree-snow.png", width: 26, height: 46, frames: 1 },
  saplingSnow: {
    file: "forest-sapling-snow.png",
    width: 16,
    height: 34,
    frames: 1,
  },
} as const satisfies Record<string, ScenePicture>;

/** The tile of snow the ground of the forest repeats (D-314). */
export const SCENE_SNOW = {
  file: "forest-ground.png",
  width: 32,
  height: 32,
  frames: 1,
} as const satisfies ScenePicture;

/**
 * A thing that stands on the ground, such as a tree: its picture, the middle of its foot and the line
 * it stands on, in the scene's pixels, and whether it is drawn mirrored. It holds no size and no
 * scale: how large it is drawn follows from its line alone, in the view's one place of far scale.
 */
export type SceneThing = {
  picture: ScenePicture;
  x: number;
  y: number;
  mirrored: boolean;
};

/**
 * The forest behind the clearing, farthest line first: tall pines pale in the fog far behind, a wall
 * of tall pines and snowy trees in the middle, low pines and small trees behind the clearing and the
 * tallest pines at the two sides. They stand a little unevenly, not mirrored about the middle.
 */
export const SCENE_FOREST: readonly SceneThing[] = [
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 194, y: 102, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 99, y: 103, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 281, y: 103, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 51, y: 104, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 147, y: 104, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 232, y: 105, mirrored: true },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 106, y: 106, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 171, y: 107, mirrored: true },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 284, y: 108, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 76, y: 109, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 215, y: 109, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 125, y: 110, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 157, y: 110, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 234, y: 110, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 183, y: 111, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 89, y: 111, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 139, y: 112, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 205, y: 112, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 258, y: 112, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 60, y: 114, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 26, y: 117, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 309, y: 119, mirrored: true },
];

/**
 * The forest around a glade: tall trees stand close at the two sides, and between them, behind the open
 * snow, runs a low, pale line of pines, with one small tree standing alone before it. The haze of clear
 * weather hides whole what stands much farther than these pines.
 */
const FOREST_AROUND_GLADE: readonly SceneThing[] = [
  { picture: SCENE_TREE_PICTURES.pineLow, x: 206, y: 101, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 158, y: 102, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 226, y: 103, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 182, y: 103, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 138, y: 103, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 104, y: 100, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 240, y: 101, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 122, y: 102, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 56, y: 104, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 282, y: 104, mirrored: true },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 152, y: 110, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 84, y: 107, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 252, y: 107, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 268, y: 109, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 66, y: 113, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 300, y: 112, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 28, y: 118, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 288, y: 118, mirrored: true },
];

/**
 * The forest around a glade that is split in two: a stand of trees rises in the middle behind the clearing,
 * and on both sides of it the open snow runs back to a low, pale line of pines. The tallest pines stand at
 * the two edges.
 */
const FOREST_IN_GLADE: readonly SceneThing[] = [
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 226, y: 101, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 96, y: 101, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 250, y: 102, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 116, y: 102, mirrored: true },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 272, y: 103, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 76, y: 103, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 190, y: 105, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 288, y: 106, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 52, y: 106, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 150, y: 107, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 206, y: 109, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 174, y: 110, mirrored: true },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 238, y: 110, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 192, y: 111, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 106, y: 111, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 140, y: 112, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 30, y: 115, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 66, y: 117, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 306, y: 117, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 276, y: 119, mirrored: true },
];

/**
 * The forest at a crossroads: a wide way runs ahead to small pines at the horizon, and a narrower one
 * leaves it on each side between stands of trees. Behind those fed no tree stands but far ones (D-622).
 */
const FOREST_AT_CROSSROADS: readonly SceneThing[] = [
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 206, y: 88, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 186, y: 89, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 225, y: 90, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 94, y: 90, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 284, y: 91, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 169, y: 93, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 78, y: 94, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 240, y: 97, mirrored: true },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 150, y: 99, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 290, y: 99, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 141, y: 104, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 52, y: 108, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 264, y: 110, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 123, y: 111, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 107, y: 112, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 133, y: 113, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 260, y: 113, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 62, y: 116, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall2, x: 26, y: 119, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineTall, x: 313, y: 114, mirrored: true },
];

/**
 * Young trees, none of them tall: a dense, low row of pines runs behind the clearing from edge to edge,
 * a few stand nearer at the two sides, and the clearing between them is empty.
 */
const FOREST_OF_SAPLINGS: readonly SceneThing[] = [
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 24, y: 92, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 92, y: 92, mirrored: true },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 124, y: 92, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 141, y: 92, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 181, y: 92, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 201, y: 92, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 260, y: 92, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 45, y: 93, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 161, y: 93, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 221, y: 93, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 34, y: 99, mirrored: false },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 75, y: 99, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 117, y: 99, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 151, y: 99, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 190, y: 99, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 230, y: 99, mirrored: true },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 266, y: 99, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 311, y: 99, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 55, y: 100, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 97, y: 100, mirrored: true },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 134, y: 100, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 170, y: 100, mirrored: true },
  { picture: SCENE_TREE_PICTURES.treeSnow, x: 210, y: 100, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 248, y: 100, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 288, y: 100, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 110, y: 109, mirrored: true },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 240, y: 109, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 80, y: 110, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 264, y: 110, mirrored: true },
  { picture: SCENE_TREE_PICTURES.pineLow2, x: 308, y: 111, mirrored: false },
  { picture: SCENE_TREE_PICTURES.pineLow, x: 30, y: 112, mirrored: true },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 56, y: 112, mirrored: false },
  { picture: SCENE_TREE_PICTURES.saplingSnow, x: 288, y: 112, mirrored: true },
];

/** A distant strip: its middle and the line of its lower edge. */
export type SceneStrip = {
  picture: ScenePicture;
  x: number;
  y: number;
  mirrored: boolean;
};

/** A mark lying flat on the ground between two lines: its middle at the near one. */
export type SceneGroundMark = {
  picture: ScenePicture;
  x: number;
  near: number;
  far: number;
  mirrored: boolean;
};

/** A wall at one side of the frame and the line of its lower edge. */
export type SceneWall = {
  picture: ScenePicture;
  side: "left" | "right";
  y: number;
  mirrored: boolean;
};

/** An edge of the frame by which a picture may leave it; the lower edge is none of them. */
export type FrameEdge = "top" | "left" | "right";

/** A kind of place: what the maps of the kind share. */
export type SceneKind = {
  /** The name for the player. */
  name: string;
  pictures: Readonly<Record<string, ScenePicture>>;
  /** The tile the ground repeats. */
  ground: ScenePicture;
  /** The file in assets/sprites/ of the still picture of the kind. */
  still: string;
  /** By a key of `pictures`, the edges by which that picture may leave the frame; the others stay whole. */
  mayLeave: Readonly<Record<string, readonly FrameEdge[]>>;
};

/** The layout of one map: where the elements of its kind stand. */
export type SceneLayout = {
  kind: LandscapeKind;
  strips: readonly SceneStrip[];
  marks: readonly SceneGroundMark[];
  things: readonly SceneThing[];
  walls: readonly SceneWall[];
  /** The line where the ground stops; null where it runs to the horizon. */
  groundEnd: number | null;
  /**
   * The most of the colour of the sky, from 0 to 1, that the foot of its strips, the ground under them and
   * what stands before them take in any weather. Where not given, thick air takes all three whole, which
   * would leave the top of a strip as high as a wall hanging in the sky.
   */
  mostFootHaze?: number;
  /** The points the plaques of a discovery come out of, one on each side of the clearing. */
  plaques: Readonly<Record<"left" | "right", { x: number; y: number }>>;
};

/**
 * The rows of `SCENE_KINDS`, which keep the names of their still pictures as literals. A kind defined
 * in a file of its own keeps its name one too, with `as const satisfies SceneKind`.
 */
const DRAWN_KINDS = {
  forestEdge: FOREST_EDGE,
  forest: {
    name: "Las",
    pictures: SCENE_TREE_PICTURES,
    ground: SCENE_SNOW,
    still: "forest-scene.png",
    mayLeave: {},
  },
  deepForest: DEEP_FOREST,
  packGround: PACK_GROUND,
  clearcut: CLEARCUT,
  lair: LAIR,
  ravine: RAVINE,
  wasteland: WASTELAND,
  den: DEN,
  deadZone: DEAD_ZONE,
  slope: SLOPE,
  ridge: RIDGE,
} as const satisfies Record<LandscapeKind, SceneKind>;

type DrawnStill = (typeof DRAWN_KINDS)[keyof typeof DRAWN_KINDS]["still"];

/**
 * The names of the still pictures of the kinds of place, each of which the game's entry has to
 * import. Where a kind widens its name to any string, this is a name no picture has, so that the
 * entry stops compiling instead of letting a kind go without its picture.
 */
export type SceneStillFile = string extends DrawnStill
  ? "a kind widens the name of its still picture"
  : DrawnStill;

/** The kinds of place, by key; the type asks for all of them. */
export const SCENE_KINDS: Readonly<Record<LandscapeKind, SceneKind>> =
  DRAWN_KINDS;

/** The layouts of the maps, by key; a map names its own. */
export const SCENE_LAYOUTS: Readonly<Record<LandscapeLayout, SceneLayout>> = {
  forest1: {
    kind: "forest",
    strips: [],
    marks: [],
    things: SCENE_FOREST,
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 120, y: 50 }, right: { x: 265, y: 50 } },
  },
  forest2: {
    kind: "forest",
    strips: [],
    marks: [],
    things: FOREST_AROUND_GLADE,
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 30, y: 50 }, right: { x: 300, y: 50 } },
  },
  forest3: {
    kind: "forest",
    strips: [],
    marks: [],
    things: FOREST_IN_GLADE,
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 32, y: 50 }, right: { x: 306, y: 50 } },
  },
  forest4: {
    kind: "forest",
    strips: [],
    marks: [],
    things: FOREST_AT_CROSSROADS,
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 123, y: 55 }, right: { x: 264, y: 55 } },
  },
  forest5: {
    kind: "forest",
    strips: [],
    marks: [],
    things: FOREST_OF_SAPLINGS,
    walls: [],
    groundEnd: null,
    plaques: { left: { x: 30, y: 72 }, right: { x: 264, y: 72 } },
  },
  ...FOREST_EDGE_LAYOUTS,
  ...DEEP_FOREST_LAYOUTS,
  ...PACK_GROUND_LAYOUTS,
  ...CLEARCUT_LAYOUTS,
  ...LAIR_LAYOUTS,
  ...RAVINE_LAYOUTS,
  ...WASTELAND_LAYOUTS,
  ...DEN_LAYOUTS,
  ...DEAD_ZONE_LAYOUTS,
  ...SLOPE_LAYOUTS,
  ...RIDGE_LAYOUTS,
};
