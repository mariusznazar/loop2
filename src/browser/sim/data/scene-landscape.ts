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
 * A tree of the forest: its picture, the middle of its foot and the line it stands on, in the
 * scene's pixels, and whether it is drawn mirrored. It holds no size and no scale: how large a tree
 * is drawn follows from its line alone, in the view's one place of far scale.
 */
export type SceneTree = {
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
export const SCENE_FOREST: readonly SceneTree[] = [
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

/** A landscape of the scene: its name for the player, its trees and the tile of snow of its ground. */
export type SceneLandscape = {
  name: string;
  /** The pictures of the trees the landscape draws, by the key its trees name them with. */
  treePictures: Readonly<Record<string, ScenePicture>>;
  trees: readonly SceneTree[];
  snow: ScenePicture;
};

/**
 * The landscapes of the scene by key. For now there is one, the forest of D-314; the stage is given
 * the landscape it draws, so a map's landscape joins this list when the maps get theirs.
 */
export const SCENE_LANDSCAPES = {
  forest: {
    name: "Las",
    treePictures: SCENE_TREE_PICTURES,
    trees: SCENE_FOREST,
    snow: SCENE_SNOW,
  },
} as const satisfies Record<string, SceneLandscape>;
