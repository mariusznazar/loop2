/**
 * Zbocze: rocks and dwarf pines on snow with rock standing out of it, before a slope that rises behind,
 * and the layouts of its maps (D-314, D-622).
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
  tor: { file: "slope-tor.png", width: 118, height: 78, frames: 1 },
  tooth: { file: "slope-tooth.png", width: 58, height: 86, frames: 1 },
  ledges: { file: "slope-ledges.png", width: 96, height: 46, frames: 1 },
  pine: { file: "slope-pine.png", width: 72, height: 66, frames: 1 },
  creeping: { file: "slope-creeping.png", width: 88, height: 40, frames: 1 },
  riseRight: {
    file: "slope-rise-right.png",
    width: 336,
    height: 92,
    frames: 1,
  },
  riseLeft: { file: "slope-rise-left.png", width: 336, height: 92, frames: 1 },
  riseHead: { file: "slope-rise-head.png", width: 336, height: 92, frames: 1 },
  rockBroad: {
    file: "slope-rock-broad.png",
    width: 150,
    height: 110,
    frames: 1,
  },
  rockSmall: { file: "slope-rock-small.png", width: 84, height: 70, frames: 1 },
} as const satisfies Record<string, ScenePicture>;

export const SLOPE = {
  name: "Zbocze",
  pictures: PICTURES,
  ground: { file: "slope-ground.png", width: 32, height: 32, frames: 1 },
  still: "slope-scene.png",
  mayLeave: {},
} as const satisfies SceneKind;

/** Nothing is mirrored: every drawing is lit from the right, as the scene is. The slope reaches a little
 * below the line where the ground ends, so that no gap shows between them. */
export const SLOPE_LAYOUTS = {
  /** The slope climbs to the right; the great rock on the left, a bent pine on the right. */
  slope1: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseRight, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 222,
        near: 112,
        far: 103,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 212,
        near: 136,
        far: 118,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 56,
        near: 147,
        far: 133,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.creeping, x: 190, y: 109, mirrored: false },
      { picture: PICTURES.tor, x: 74, y: 113, mirrored: false },
      { picture: PICTURES.pine, x: 284, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 70, y: 50 }, right: { x: 276, y: 40 } },
  },
  /** The slope climbs to the left; a bent pine near on the left, a tall rock on the right. */
  slope2: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseLeft, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 196,
        near: 122,
        far: 112,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 106,
        near: 149,
        far: 133,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 262,
        near: 145,
        far: 132,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.ledges, x: 152, y: 107, mirrored: false },
      { picture: PICTURES.creeping, x: 228, y: 110, mirrored: false },
      { picture: PICTURES.tooth, x: 298, y: 114, mirrored: false },
      { picture: PICTURES.pine, x: 51, y: 117, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 46, y: 50 }, right: { x: 294, y: 36 } },
  },
  /** The slope rounds into a summit; the great rock on the right, a tall one and creeping pine on the left, a bent pine between. */
  slope3: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseHead, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 176,
        near: 122,
        far: 112,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 224,
        near: 151,
        far: 133,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 44,
        near: 126,
        far: 116,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.pine, x: 190, y: 111, mirrored: false },
      { picture: PICTURES.tooth, x: 124, y: 110, mirrored: false },
      { picture: PICTURES.creeping, x: 58, y: 112, mirrored: false },
      { picture: PICTURES.tor, x: 266, y: 113, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 122, y: 50 }, right: { x: 262, y: 50 } },
  },
  /** Rocks fallen from the slope lie close together with no pine among them: two tall ones at the sides, a great one behind the clearing and low ledges between. */
  slope4: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseLeft, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 214,
        near: 114,
        far: 105,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 110,
        near: 124,
        far: 115,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 236,
        near: 138,
        far: 122,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 160,
        near: 150,
        far: 138,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 52,
        near: 143,
        far: 131,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 272,
        near: 150,
        far: 139,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.ledges, x: 134, y: 104, mirrored: false },
      { picture: PICTURES.tor, x: 220, y: 106, mirrored: false },
      { picture: PICTURES.ledges, x: 92, y: 112, mirrored: false },
      { picture: PICTURES.tooth, x: 300, y: 112, mirrored: false },
      { picture: PICTURES.tooth, x: 38, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 40, y: 40 }, right: { x: 302, y: 40 } },
  },
  /** Farther up the rubble: the slope climbs to the right behind the great rock, low ledges lie heaped on the left and one tall rock stands alone behind the clearing. */
  slope5: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseRight, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 186,
        near: 117,
        far: 108,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 108,
        near: 132,
        far: 116,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 268,
        near: 128,
        far: 118,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 60,
        near: 150,
        far: 138,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 206,
        near: 151,
        far: 136,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 282,
        near: 146,
        far: 134,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.ledges, x: 50, y: 109, mirrored: false },
      { picture: PICTURES.tooth, x: 168, y: 111, mirrored: false },
      { picture: PICTURES.tor, x: 262, y: 112, mirrored: false },
      { picture: PICTURES.ledges, x: 84, y: 113, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 84, y: 82 }, right: { x: 262, y: 50 } },
  },
  /** A gully: the slope climbs to both sides and leaves a narrow gap in the middle, tall rocks close it in and ledges and creeping pine cling to its foot. */
  slope6: {
    kind: "slope",
    strips: [
      { picture: PICTURES.riseLeft, x: 168, y: 104, mirrored: false },
      { picture: PICTURES.riseRight, x: 168, y: 104, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 150,
        near: 115,
        far: 106,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 94,
        near: 137,
        far: 121,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 236,
        near: 143,
        far: 130,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.ledges, x: 106, y: 108, mirrored: false },
      { picture: PICTURES.tor, x: 262, y: 113, mirrored: false },
      { picture: PICTURES.creeping, x: 150, y: 108, mirrored: false },
      { picture: PICTURES.tooth, x: 42, y: 116, mirrored: false },
      { picture: PICTURES.tooth, x: 298, y: 114, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 42, y: 50 }, right: { x: 298, y: 44 } },
  },
  /** Higher in the gully: the summit closes it behind, the great rock stands on the left, tall rocks crowd the right with one pine clinging among them. */
  slope7: {
    kind: "slope",
    strips: [
      { picture: PICTURES.riseHead, x: 168, y: 104, mirrored: false },
      { picture: PICTURES.riseLeft, x: 168, y: 104, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 206,
        near: 116,
        far: 107,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 232,
        near: 139,
        far: 123,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 88,
        near: 146,
        far: 134,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.tooth, x: 116, y: 106, mirrored: false },
      { picture: PICTURES.ledges, x: 206, y: 108, mirrored: false },
      { picture: PICTURES.pine, x: 252, y: 110, mirrored: false },
      { picture: PICTURES.tor, x: 72, y: 112, mirrored: false },
      { picture: PICTURES.tooth, x: 296, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 68, y: 50 }, right: { x: 296, y: 44 } },
  },
  /** The old furnace: the slope climbs to the right behind a summit and stays bare there, so that the furnace stands alone before it (D-622); a bent pine marks the clearing's edge, rocks crowd the left. */
  slope8: {
    kind: "slope",
    strips: [
      { picture: PICTURES.riseHead, x: 168, y: 104, mirrored: false },
      { picture: PICTURES.riseRight, x: 168, y: 104, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 172,
        near: 116,
        far: 107,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 112,
        near: 138,
        far: 121,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 226,
        near: 147,
        far: 134,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.creeping, x: 186, y: 107, mirrored: false },
      { picture: PICTURES.tooth, x: 106, y: 109, mirrored: false },
      { picture: PICTURES.pine, x: 246, y: 112, mirrored: false },
      { picture: PICTURES.ledges, x: 60, y: 112, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 106, y: 54 }, right: { x: 246, y: 74 } },
  },
  /** The long slope: it climbs to the right and rounds into a summit behind, ledges step up it from the left and one tall rock stands far off. */
  slope9: {
    kind: "slope",
    strips: [
      { picture: PICTURES.riseRight, x: 168, y: 104, mirrored: false },
      { picture: PICTURES.riseHead, x: 168, y: 104, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 204,
        near: 115,
        far: 106,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 140,
        near: 128,
        far: 117,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 100,
        near: 146,
        far: 130,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 232,
        near: 150,
        far: 138,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.tor, x: 92, y: 106, mirrored: false },
      { picture: PICTURES.tooth, x: 214, y: 107, mirrored: false },
      { picture: PICTURES.ledges, x: 150, y: 109, mirrored: false },
      { picture: PICTURES.creeping, x: 232, y: 112, mirrored: false },
      { picture: PICTURES.tooth, x: 40, y: 114, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 40, y: 50 }, right: { x: 214, y: 50 } },
  },
  /** The forge under the ridge: the summit fills the sky with a second rise before it, a great rock on the right and a bent pine on the left. */
  slope10: {
    kind: "slope",
    strips: [
      { picture: PICTURES.riseHead, x: 168, y: 104, mirrored: false },
      { picture: PICTURES.riseLeft, x: 168, y: 104, mirrored: false },
    ],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 132,
        near: 117,
        far: 108,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 238,
        near: 134,
        far: 118,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 92,
        near: 149,
        far: 136,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.tooth, x: 168, y: 108, mirrored: false },
      { picture: PICTURES.creeping, x: 130, y: 110, mirrored: false },
      { picture: PICTURES.tor, x: 212, y: 113, mirrored: false },
      { picture: PICTURES.pine, x: 56, y: 116, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 56, y: 50 }, right: { x: 212, y: 50 } },
  },
  /** The alp: a high, open meadow under snow before the summit, dwarf pine low at both sides, one bent pine by the right edge, a flat slab on the snow and nothing in the middle. */
  slope11: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseHead, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 250,
        near: 116,
        far: 107,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.creeping, x: 102, y: 107, mirrored: false },
      { picture: PICTURES.creeping, x: 236, y: 108, mirrored: false },
      { picture: PICTURES.pine, x: 291, y: 114, mirrored: false },
      { picture: PICTURES.creeping, x: 55, y: 112, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 55, y: 88 }, right: { x: 284, y: 50 } },
  },
  /** The blizzard: the slope climbs to the left, dwarf pine and one bent pine crouch in the lee of the great rock on the right, and one tall rock stands alone at the left edge. */
  slope12: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseLeft, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 142,
        near: 117,
        far: 108,
        mirrored: false,
      },
      {
        picture: PICTURES.rockBroad,
        x: 250,
        near: 143,
        far: 126,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 86,
        near: 148,
        far: 135,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.creeping, x: 126, y: 107, mirrored: false },
      { picture: PICTURES.tor, x: 266, y: 111, mirrored: false },
      { picture: PICTURES.pine, x: 212, y: 110, mirrored: false },
      { picture: PICTURES.creeping, x: 82, y: 111, mirrored: false },
      { picture: PICTURES.tooth, x: 40, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 40, y: 50 }, right: { x: 272, y: 50 } },
  },
  /** The hut: the slope climbs to the right and stays bare there, so that the hut stands alone before it (D-622); a bent pine and creeping pine crowd the left, with a flat slab before them. */
  slope13: {
    kind: "slope",
    strips: [{ picture: PICTURES.riseRight, x: 168, y: 104, mirrored: false }],
    marks: [
      {
        picture: PICTURES.rockSmall,
        x: 126,
        near: 119,
        far: 110,
        mirrored: false,
      },
      {
        picture: PICTURES.rockSmall,
        x: 62,
        near: 148,
        far: 136,
        mirrored: false,
      },
    ],
    things: [
      { picture: PICTURES.creeping, x: 108, y: 108, mirrored: false },
      { picture: PICTURES.pine, x: 48, y: 115, mirrored: false },
    ],
    walls: [],
    groundEnd: 102,
    plaques: { left: { x: 44, y: 60 }, right: { x: 300, y: 50 } },
  },
} as const satisfies Record<string, SceneLayout>;
