/**
 * How each character and animal draws the common parts of `figure-parts.ts` (D-711), and the things
 * a hand can hold. A figure made of finished frames is the same form with fewer parts: a cell with
 * the body whole stands in the place of the torso, and the parts painted into it are null.
 */
import type { ArchetypeId } from "./archetypes.js";
import type { CreatureId } from "./creatures.js";
import type {
  FIGURE_PARTS,
  FigurePart,
  PART_KINDS,
  PartDrawing,
  PartKind,
} from "./figure-parts.js";
import type { PartPose, ThingId } from "./movements.js";
import { SCENE_CREATURES, SCENE_FIGHT, type ScenePicture } from "./scene.js";

/** A pixel of a cell, from its left and top edges. */
export type CellPixel = { x: number; y: number };

/** The columns and rows the filled pixels of a cell reach, the last ones included. */
export type FilledBox = {
  left: number;
  top: number;
  right: number;
  bottom: number;
};

/** One frame of a picture, counted from 0 at its left edge. */
export type PictureCell = { picture: ScenePicture; cell: number };

type PointsOf<Kind extends PartKind> = Readonly<
  Record<
    | (typeof PART_KINDS)[Kind]["placedBy"]
    | (typeof PART_KINDS)[Kind]["carries"][number],
    CellPixel
  >
>;

/** The drawing of a part of a figure; only the torso and the legs say how low they reach. */
export type PartCell<Kind extends PartKind> = PictureCell & {
  points: PointsOf<Kind>;
} & (Kind extends "torso" | "leg" ? { box: FilledBox } : unknown);

/** A posture of the legs, their quarter turns counted from the torso's own turn. */
export type LegsPosture = {
  near: PartPose<"nearLeg">;
  far: PartPose<"farLeg">;
};

/** A cell with `legs` shows for that posture of the legs alone, one without them for any other. */
export type TorsoCell = PartCell<"torso"> & { legs?: LegsPosture };

type DrawingsOf<Kind extends PartKind> = Readonly<
  Partial<Record<PartDrawing<Kind>, PartCell<Kind>>>
>;

export type Figure = {
  /** The way all its cells are drawn facing; points and boxes are pixels of the cell as drawn. */
  drawnFacing: "right" | "left";
  /** The figure's frame, whose middle it is mirrored about. */
  frame: { width: number; height: number };
  /** The column of the frame the base of the torso stands over when the figure faces right. */
  baseColumn: number;
  /** How many rows of the frame lie below the line the figure stands on. */
  sink: number;
  torso: Readonly<
    Partial<Record<PartDrawing<"torso">, readonly [TorsoCell, ...TorsoCell[]]>>
  >;
  /** The drawings of the other parts; null for a part the figure does not draw apart. */
  parts: {
    readonly [Part in Exclude<FigurePart, "torso">]: DrawingsOf<
      (typeof FIGURE_PARTS)[Part]["kind"]
    > | null;
  };
};

/** One drawing of a held thing: its cell and its grip, the pixel it is held by. */
export type ThingCell = { cell: number; grip: CellPixel };

/**
 * A thing a hand can hold, drawn as a figure facing right holds it. A thing that looks the same both
 * ways names one cell twice.
 */
export type HeldThing = {
  picture: ScenePicture;
  /** Hangs straight down from the grip. */
  straight: ThingCell;
  /** Points half way between down and forward. */
  slanted: ThingCell;
};

export type Things = Readonly<Partial<Record<ThingId, HeldThing>>>;

export const THINGS: Things = {};

const MAGE_BODIES = {
  file: "mage-bodies.png",
  width: 64,
  height: 64,
  frames: 7,
} as const satisfies ScenePicture;

const MAGE_ARMS = {
  file: "mage-arms.png",
  width: 64,
  height: 64,
  frames: 8,
} as const satisfies ScenePicture;

/** Both arms of the mage are drawn alike, the far one in darker tones, so their points are the same. */
const MAGE_ARM_POINTS = {
  straight: { pivot: { x: 30, y: 28 }, hand: { x: 30, y: 37 } },
  slanted: { pivot: { x: 30, y: 28 }, hand: { x: 37, y: 35 } },
  bent: { pivot: { x: 30, y: 28 }, hand: { x: 37, y: 33 } },
  folded: { pivot: { x: 30, y: 28 }, hand: { x: 36, y: 29 } },
} as const;

const CRAFTSMAN_BODIES = {
  file: "craftsman-bodies.png",
  width: 64,
  height: 64,
  frames: 7,
} as const satisfies ScenePicture;

const CRAFTSMAN_ARMS = {
  file: "craftsman-arms.png",
  width: 64,
  height: 64,
  frames: 8,
} as const satisfies ScenePicture;

/** Both arms of the craftsman are drawn at the same pixels, the far one in darker tones. */
const CRAFTSMAN_ARM_POINTS = {
  straight: { pivot: { x: 30, y: 28 }, hand: { x: 30, y: 35 } },
  slanted: { pivot: { x: 30, y: 28 }, hand: { x: 35, y: 33 } },
  bent: { pivot: { x: 30, y: 28 }, hand: { x: 36, y: 32 } },
  folded: { pivot: { x: 30, y: 28 }, hand: { x: 35, y: 28 } },
} as const;

/** The characters, by their archetype. */
export const ARCHETYPE_FIGURES: Readonly<Record<ArchetypeId, Figure>> = {
  // Its robe hides the legs, so only the walk has bodies of its own for a posture of them.
  elementalMage: {
    drawnFacing: "right",
    frame: { width: 64, height: 64 },
    baseColumn: 33,
    sink: 0,
    torso: {
      upright: [
        {
          picture: MAGE_BODIES,
          cell: 0,
          points: {
            base: { x: 33, y: 56 },
            neck: { x: 33, y: 47 },
            nearShoulder: { x: 30, y: 49 },
            farShoulder: { x: 39, y: 49 },
            nearHip: { x: 31, y: 56 },
            farHip: { x: 35, y: 56 },
          },
          box: { left: 20, top: 32, right: 44, bottom: 63 },
        },
      ],
      leaning: [
        {
          picture: MAGE_BODIES,
          cell: 1,
          points: {
            base: { x: 33, y: 56 },
            neck: { x: 36, y: 47 },
            nearShoulder: { x: 33, y: 49 },
            farShoulder: { x: 42, y: 49 },
            nearHip: { x: 31, y: 56 },
            farHip: { x: 35, y: 56 },
          },
          box: { left: 23, top: 32, right: 47, bottom: 63 },
        },
        {
          picture: MAGE_BODIES,
          cell: 3,
          legs: { near: { drawing: "ahead" }, far: { drawing: "behind" } },
          points: {
            base: { x: 32, y: 54 },
            neck: { x: 35, y: 45 },
            nearShoulder: { x: 32, y: 47 },
            farShoulder: { x: 41, y: 47 },
            nearHip: { x: 30, y: 54 },
            farHip: { x: 34, y: 54 },
          },
          box: { left: 21, top: 30, right: 46, bottom: 63 },
        },
        {
          picture: MAGE_BODIES,
          cell: 4,
          legs: { near: { drawing: "straight" }, far: { drawing: "bent" } },
          points: {
            base: { x: 32, y: 53 },
            neck: { x: 35, y: 44 },
            nearShoulder: { x: 32, y: 46 },
            farShoulder: { x: 41, y: 46 },
            nearHip: { x: 30, y: 53 },
            farHip: { x: 34, y: 53 },
          },
          box: { left: 22, top: 29, right: 46, bottom: 63 },
        },
        {
          picture: MAGE_BODIES,
          cell: 5,
          legs: { near: { drawing: "behind" }, far: { drawing: "ahead" } },
          points: {
            base: { x: 32, y: 54 },
            neck: { x: 35, y: 45 },
            nearShoulder: { x: 32, y: 47 },
            farShoulder: { x: 41, y: 47 },
            nearHip: { x: 30, y: 54 },
            farHip: { x: 34, y: 54 },
          },
          box: { left: 21, top: 30, right: 46, bottom: 63 },
        },
        {
          picture: MAGE_BODIES,
          cell: 6,
          legs: { near: { drawing: "bent" }, far: { drawing: "straight" } },
          points: {
            base: { x: 32, y: 53 },
            neck: { x: 35, y: 44 },
            nearShoulder: { x: 32, y: 46 },
            farShoulder: { x: 41, y: 46 },
            nearHip: { x: 30, y: 53 },
            farHip: { x: 34, y: 53 },
          },
          box: { left: 22, top: 29, right: 46, bottom: 63 },
        },
      ],
      stooped: [
        {
          picture: MAGE_BODIES,
          cell: 2,
          points: {
            base: { x: 33, y: 57 },
            neck: { x: 43, y: 49 },
            nearShoulder: { x: 39, y: 52 },
            farShoulder: { x: 46, y: 52 },
            nearHip: { x: 31, y: 57 },
            farHip: { x: 35, y: 57 },
          },
          box: { left: 21, top: 34, right: 54, bottom: 63 },
        },
      ],
    },
    parts: {
      farArm: {
        straight: {
          picture: MAGE_ARMS,
          cell: 4,
          // A pixel nearer the back than the near arm's, so that the hand shows past the wide robe.
          points: { ...MAGE_ARM_POINTS.straight, pivot: { x: 29, y: 28 } },
        },
        slanted: {
          picture: MAGE_ARMS,
          cell: 5,
          points: MAGE_ARM_POINTS.slanted,
        },
        bent: {
          picture: MAGE_ARMS,
          cell: 6,
          points: MAGE_ARM_POINTS.bent,
        },
        folded: {
          picture: MAGE_ARMS,
          cell: 7,
          points: MAGE_ARM_POINTS.folded,
        },
      },
      farLeg: null,
      nearLeg: null,
      head: null,
      nearArm: {
        straight: {
          picture: MAGE_ARMS,
          cell: 0,
          points: MAGE_ARM_POINTS.straight,
        },
        slanted: {
          picture: MAGE_ARMS,
          cell: 1,
          points: MAGE_ARM_POINTS.slanted,
        },
        bent: {
          picture: MAGE_ARMS,
          cell: 2,
          points: MAGE_ARM_POINTS.bent,
        },
        folded: {
          picture: MAGE_ARMS,
          cell: 3,
          points: MAGE_ARM_POINTS.folded,
        },
      },
    },
  },
  craftsman: {
    drawnFacing: "right",
    frame: { width: 64, height: 64 },
    baseColumn: 32,
    sink: 0,
    torso: {
      upright: [
        {
          picture: CRAFTSMAN_BODIES,
          cell: 0,
          points: {
            base: { x: 32, y: 56 },
            neck: { x: 32, y: 47 },
            nearShoulder: { x: 29, y: 49 },
            farShoulder: { x: 37, y: 49 },
            nearHip: { x: 30, y: 56 },
            farHip: { x: 34, y: 56 },
          },
          box: { left: 25, top: 34, right: 37, bottom: 63 },
        },
      ],
      leaning: [
        {
          picture: CRAFTSMAN_BODIES,
          cell: 1,
          points: {
            base: { x: 32, y: 56 },
            neck: { x: 35, y: 47 },
            nearShoulder: { x: 32, y: 49 },
            farShoulder: { x: 39, y: 49 },
            nearHip: { x: 30, y: 56 },
            farHip: { x: 34, y: 56 },
          },
          box: { left: 26, top: 34, right: 40, bottom: 63 },
        },
        {
          picture: CRAFTSMAN_BODIES,
          cell: 3,
          legs: { near: { drawing: "ahead" }, far: { drawing: "behind" } },
          points: {
            base: { x: 32, y: 56 },
            neck: { x: 35, y: 47 },
            nearShoulder: { x: 32, y: 49 },
            farShoulder: { x: 39, y: 49 },
            nearHip: { x: 30, y: 56 },
            farHip: { x: 34, y: 56 },
          },
          box: { left: 27, top: 34, right: 40, bottom: 63 },
        },
        {
          picture: CRAFTSMAN_BODIES,
          cell: 4,
          legs: { near: { drawing: "straight" }, far: { drawing: "bent" } },
          points: {
            base: { x: 32, y: 56 },
            neck: { x: 35, y: 47 },
            nearShoulder: { x: 32, y: 49 },
            farShoulder: { x: 39, y: 49 },
            nearHip: { x: 30, y: 56 },
            farHip: { x: 34, y: 56 },
          },
          box: { left: 28, top: 34, right: 40, bottom: 63 },
        },
        {
          picture: CRAFTSMAN_BODIES,
          cell: 5,
          legs: { near: { drawing: "behind" }, far: { drawing: "ahead" } },
          points: {
            base: { x: 32, y: 56 },
            neck: { x: 35, y: 47 },
            nearShoulder: { x: 32, y: 49 },
            farShoulder: { x: 39, y: 49 },
            nearHip: { x: 30, y: 56 },
            farHip: { x: 34, y: 56 },
          },
          box: { left: 25, top: 34, right: 40, bottom: 63 },
        },
        {
          picture: CRAFTSMAN_BODIES,
          cell: 6,
          legs: { near: { drawing: "bent" }, far: { drawing: "straight" } },
          points: {
            base: { x: 32, y: 56 },
            neck: { x: 35, y: 47 },
            nearShoulder: { x: 32, y: 49 },
            farShoulder: { x: 39, y: 49 },
            nearHip: { x: 30, y: 56 },
            farHip: { x: 34, y: 56 },
          },
          box: { left: 28, top: 34, right: 40, bottom: 63 },
        },
      ],
      stooped: [
        {
          picture: CRAFTSMAN_BODIES,
          cell: 2,
          points: {
            base: { x: 32, y: 57 },
            neck: { x: 42, y: 55 },
            nearShoulder: { x: 36, y: 54 },
            farShoulder: { x: 39, y: 54 },
            nearHip: { x: 30, y: 57 },
            farHip: { x: 34, y: 57 },
          },
          box: { left: 27, top: 42, right: 47, bottom: 63 },
        },
      ],
    },
    parts: {
      farArm: {
        straight: {
          picture: CRAFTSMAN_ARMS,
          cell: 4,
          points: CRAFTSMAN_ARM_POINTS.straight,
        },
        slanted: {
          picture: CRAFTSMAN_ARMS,
          cell: 5,
          points: CRAFTSMAN_ARM_POINTS.slanted,
        },
        bent: {
          picture: CRAFTSMAN_ARMS,
          cell: 6,
          points: CRAFTSMAN_ARM_POINTS.bent,
        },
        folded: {
          picture: CRAFTSMAN_ARMS,
          cell: 7,
          points: CRAFTSMAN_ARM_POINTS.folded,
        },
      },
      farLeg: null,
      nearLeg: null,
      head: null,
      nearArm: {
        straight: {
          picture: CRAFTSMAN_ARMS,
          cell: 0,
          points: CRAFTSMAN_ARM_POINTS.straight,
        },
        slanted: {
          picture: CRAFTSMAN_ARMS,
          cell: 1,
          points: CRAFTSMAN_ARM_POINTS.slanted,
        },
        bent: {
          picture: CRAFTSMAN_ARMS,
          cell: 2,
          points: CRAFTSMAN_ARM_POINTS.bent,
        },
        folded: {
          picture: CRAFTSMAN_ARMS,
          cell: 3,
          points: CRAFTSMAN_ARM_POINTS.folded,
        },
      },
    },
  },
};

const WOLF = SCENE_CREATURES.wolf;

/** The animals that take from a description what their own frames allow. */
export const CREATURE_FIGURES = {
  // Its hips stand over one column in both cells, so that facing left it is drawn as its sheets are.
  wolf: {
    drawnFacing: "left",
    frame: { width: WOLF.idle.width, height: WOLF.idle.height },
    baseColumn: 18,
    sink: SCENE_FIGHT.sink.wolf,
    torso: {
      upright: [
        {
          picture: WOLF.idle,
          cell: 0,
          points: {
            base: { x: 45, y: 15 },
            neck: { x: 19, y: 11 },
            nearShoulder: { x: 22, y: 15 },
            farShoulder: { x: 26, y: 15 },
            nearHip: { x: 47, y: 15 },
            farHip: { x: 43, y: 15 },
          },
          box: { left: 1, top: 0, right: 62, bottom: 31 },
        },
      ],
      // The lunge of the bite, the head low and the mouth open.
      leaning: [
        {
          picture: WOLF.bite,
          cell: 2,
          points: {
            base: { x: 45, y: 13 },
            neck: { x: 18, y: 11 },
            nearShoulder: { x: 18, y: 15 },
            farShoulder: { x: 22, y: 15 },
            nearHip: { x: 47, y: 13 },
            farHip: { x: 43, y: 13 },
          },
          box: { left: 0, top: 2, right: 62, bottom: 31 },
        },
      ],
    },
    parts: {
      farArm: null,
      farLeg: null,
      nearLeg: null,
      head: null,
      nearArm: null,
    },
  },
} as const satisfies Partial<Record<CreatureId, Figure>>;
