/**
 * How each character draws the common parts of `figure-parts.ts` (D-711), and the form of a thing
 * a hand can hold. A figure made of finished frames is the same form with fewer parts: a cell with
 * the body whole stands in the place of the torso, and the parts painted into it are null.
 */
import type { ArchetypeId } from "./archetypes.js";
import type {
  FIGURE_PARTS,
  FigurePart,
  PART_KINDS,
  PartDrawing,
  PartKind,
} from "./figure-parts.js";
import type { ThingId } from "./movements.js";
import type { ScenePicture } from "./scene.js";
import { ARCHETYPE_LAYERS } from "./worn-things.js";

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
  torso: DrawingsOf<"torso">;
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
 * ways names one cell twice, and one never held aslant may show in the second another state of itself,
 * such as a belt worn.
 */
export type HeldThing = {
  picture: ScenePicture;
  /** Hangs straight down from the grip. */
  straight: ThingCell;
  /** Points half way between down and forward, or shows the other state. */
  slanted: ThingCell;
  /**
   * The thing whose own poses this one takes where it has none, and in whose place it is drawn where a
   * movement holds that thing, as one drawn alike is.
   */
  posedAs?: ThingId;
};

export type Things = Readonly<Partial<Record<ThingId, HeldThing>>>;

/**
 * Every drawing of every part of the mage's body, a cell for each: the parts picture of its body layer,
 * which the mage's script writes (D-539) from the materials, whose points stand below. A figure laid
 * without a dress is the body alone.
 */
const MAGE_PARTS = ARCHETYPE_LAYERS.elementalMage.body.parts;

/** The two arms of the mage differ in their points only where they hang. */
const MAGE_ARM_POINTS = {
  slanted: { pivot: { x: 24, y: 16 }, hand: { x: 30, y: 22 } },
  bent: { pivot: { x: 24, y: 16 }, hand: { x: 30, y: 21 } },
  folded: { pivot: { x: 24, y: 16 }, hand: { x: 29, y: 16 } },
} as const;

/** Both legs of the mage are drawn at the same pixels, the far one in darker tones. */
const MAGE_LEGS = {
  straight: {
    points: { pivot: { x: 24, y: 16 } },
    box: { left: 22, top: 14, right: 27, bottom: 28 },
  },
  ahead: {
    points: { pivot: { x: 24, y: 16 } },
    box: { left: 22, top: 14, right: 34, bottom: 27 },
  },
  behind: {
    points: { pivot: { x: 24, y: 16 } },
    box: { left: 14, top: 14, right: 26, bottom: 27 },
  },
  bent: {
    points: { pivot: { x: 24, y: 16 } },
    box: { left: 22, top: 14, right: 31, bottom: 24 },
  },
} as const;

/** Every drawing of every part of the cook's body, made as the mage's are and in the same cells. */
const COOK_PARTS = ARCHETYPE_LAYERS.cook.body.parts;

/** Both arms of the cook are drawn at the same pixels, the far one in darker tones. */
const COOK_ARM_POINTS = {
  straight: { pivot: { x: 24, y: 20 }, hand: { x: 24, y: 28 } },
  slanted: { pivot: { x: 24, y: 20 }, hand: { x: 30, y: 26 } },
  bent: { pivot: { x: 24, y: 20 }, hand: { x: 31, y: 24 } },
  folded: { pivot: { x: 24, y: 20 }, hand: { x: 30, y: 19 } },
} as const;

/** So are both legs of the cook. */
const COOK_LEGS = {
  straight: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 22, top: 18, right: 28, bottom: 31 },
  },
  ahead: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 22, top: 18, right: 33, bottom: 30 },
  },
  behind: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 15, top: 18, right: 26, bottom: 30 },
  },
  bent: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 22, top: 18, right: 31, bottom: 28 },
  },
} as const;

/** Every drawing of every part of the craftsman's body, made as the mage's are and in the same cells. */
const CRAFTSMAN_PARTS = ARCHETYPE_LAYERS.craftsman.body.parts;

/** Both arms of the craftsman are drawn at the same pixels, the far one in darker tones. */
const CRAFTSMAN_ARM_POINTS = {
  straight: { pivot: { x: 24, y: 20 }, hand: { x: 24, y: 28 } },
  slanted: { pivot: { x: 24, y: 20 }, hand: { x: 30, y: 26 } },
  bent: { pivot: { x: 24, y: 20 }, hand: { x: 30, y: 24 } },
  folded: { pivot: { x: 24, y: 20 }, hand: { x: 29, y: 19 } },
} as const;

/** So are both legs of the craftsman. */
const CRAFTSMAN_LEGS = {
  straight: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 22, top: 19, right: 27, bottom: 32 },
  },
  ahead: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 22, top: 18, right: 32, bottom: 31 },
  },
  behind: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 16, top: 18, right: 26, bottom: 30 },
  },
  bent: {
    points: { pivot: { x: 24, y: 20 } },
    box: { left: 22, top: 18, right: 30, bottom: 27 },
  },
} as const;

/** The characters, by their archetype. */
export const ARCHETYPE_FIGURES: Readonly<Record<ArchetypeId, Figure>> = {
  elementalMage: {
    drawnFacing: "right",
    frame: { width: 64, height: 64 },
    baseColumn: 32,
    sink: 0,
    torso: {
      upright: {
        picture: MAGE_PARTS,
        cell: 12,
        points: {
          base: { x: 24, y: 30 },
          neck: { x: 24, y: 22 },
          nearShoulder: { x: 21, y: 24 },
          farShoulder: { x: 27, y: 24 },
          nearHip: { x: 22, y: 29 },
          farHip: { x: 26, y: 29 },
        },
        box: { left: 15, top: 20, right: 28, bottom: 38 },
      },
      leaning: {
        picture: MAGE_PARTS,
        cell: 13,
        points: {
          base: { x: 24, y: 30 },
          neck: { x: 27, y: 22 },
          nearShoulder: { x: 23, y: 24 },
          farShoulder: { x: 29, y: 24 },
          nearHip: { x: 22, y: 29 },
          farHip: { x: 26, y: 29 },
        },
        box: { left: 10, top: 20, right: 31, bottom: 36 },
      },
      stooped: {
        picture: MAGE_PARTS,
        cell: 14,
        points: {
          base: { x: 24, y: 30 },
          neck: { x: 32, y: 25 },
          nearShoulder: { x: 29, y: 26 },
          farShoulder: { x: 32, y: 27 },
          nearHip: { x: 22, y: 29 },
          farHip: { x: 26, y: 29 },
        },
        box: { left: 12, top: 21, right: 34, bottom: 33 },
      },
    },
    parts: {
      farArm: {
        straight: {
          picture: MAGE_PARTS,
          cell: 0,
          points: { pivot: { x: 24, y: 16 }, hand: { x: 26, y: 25 } },
        },
        slanted: {
          picture: MAGE_PARTS,
          cell: 1,
          points: MAGE_ARM_POINTS.slanted,
        },
        bent: {
          picture: MAGE_PARTS,
          cell: 2,
          points: MAGE_ARM_POINTS.bent,
        },
        folded: {
          picture: MAGE_PARTS,
          cell: 3,
          points: MAGE_ARM_POINTS.folded,
        },
      },
      farLeg: {
        straight: { picture: MAGE_PARTS, cell: 4, ...MAGE_LEGS.straight },
        ahead: { picture: MAGE_PARTS, cell: 5, ...MAGE_LEGS.ahead },
        behind: { picture: MAGE_PARTS, cell: 6, ...MAGE_LEGS.behind },
        bent: { picture: MAGE_PARTS, cell: 7, ...MAGE_LEGS.bent },
      },
      nearLeg: {
        straight: { picture: MAGE_PARTS, cell: 8, ...MAGE_LEGS.straight },
        ahead: { picture: MAGE_PARTS, cell: 9, ...MAGE_LEGS.ahead },
        behind: { picture: MAGE_PARTS, cell: 10, ...MAGE_LEGS.behind },
        bent: { picture: MAGE_PARTS, cell: 11, ...MAGE_LEGS.bent },
      },
      head: {
        level: {
          picture: MAGE_PARTS,
          cell: 15,
          points: { neck: { x: 24, y: 30 } },
        },
        bowed: {
          picture: MAGE_PARTS,
          cell: 16,
          points: { neck: { x: 24, y: 30 } },
        },
        raised: {
          picture: MAGE_PARTS,
          cell: 17,
          points: { neck: { x: 24, y: 30 } },
        },
      },
      nearArm: {
        straight: {
          picture: MAGE_PARTS,
          cell: 18,
          points: { pivot: { x: 24, y: 16 }, hand: { x: 22, y: 25 } },
        },
        slanted: {
          picture: MAGE_PARTS,
          cell: 19,
          points: MAGE_ARM_POINTS.slanted,
        },
        bent: {
          picture: MAGE_PARTS,
          cell: 20,
          points: MAGE_ARM_POINTS.bent,
        },
        folded: {
          picture: MAGE_PARTS,
          cell: 21,
          points: MAGE_ARM_POINTS.folded,
        },
      },
    },
  },
  cook: {
    drawnFacing: "right",
    frame: { width: 64, height: 64 },
    baseColumn: 32,
    sink: 0,
    torso: {
      upright: {
        picture: COOK_PARTS,
        cell: 12,
        points: {
          base: { x: 22, y: 30 },
          neck: { x: 23, y: 19 },
          nearShoulder: { x: 18, y: 23 },
          farShoulder: { x: 29, y: 23 },
          nearHip: { x: 20, y: 29 },
          farHip: { x: 26, y: 29 },
        },
        box: { left: 15, top: 18, right: 30, bottom: 34 },
      },
      leaning: {
        picture: COOK_PARTS,
        cell: 13,
        points: {
          base: { x: 22, y: 30 },
          neck: { x: 25, y: 19 },
          nearShoulder: { x: 21, y: 23 },
          farShoulder: { x: 31, y: 23 },
          nearHip: { x: 20, y: 29 },
          farHip: { x: 25, y: 29 },
        },
        box: { left: 17, top: 18, right: 32, bottom: 34 },
      },
      stooped: {
        picture: COOK_PARTS,
        cell: 14,
        points: {
          base: { x: 22, y: 30 },
          neck: { x: 33, y: 24 },
          nearShoulder: { x: 28, y: 26 },
          farShoulder: { x: 32, y: 27 },
          nearHip: { x: 20, y: 29 },
          farHip: { x: 24, y: 29 },
        },
        box: { left: 14, top: 19, right: 35, bottom: 34 },
      },
    },
    parts: {
      farArm: {
        straight: {
          picture: COOK_PARTS,
          cell: 0,
          points: COOK_ARM_POINTS.straight,
        },
        slanted: {
          picture: COOK_PARTS,
          cell: 1,
          points: COOK_ARM_POINTS.slanted,
        },
        bent: {
          picture: COOK_PARTS,
          cell: 2,
          points: COOK_ARM_POINTS.bent,
        },
        folded: {
          picture: COOK_PARTS,
          cell: 3,
          points: COOK_ARM_POINTS.folded,
        },
      },
      farLeg: {
        straight: {
          picture: COOK_PARTS,
          cell: 4,
          ...COOK_LEGS.straight,
        },
        ahead: { picture: COOK_PARTS, cell: 5, ...COOK_LEGS.ahead },
        behind: { picture: COOK_PARTS, cell: 6, ...COOK_LEGS.behind },
        bent: { picture: COOK_PARTS, cell: 7, ...COOK_LEGS.bent },
      },
      nearLeg: {
        straight: {
          picture: COOK_PARTS,
          cell: 8,
          ...COOK_LEGS.straight,
        },
        ahead: { picture: COOK_PARTS, cell: 9, ...COOK_LEGS.ahead },
        behind: {
          picture: COOK_PARTS,
          cell: 10,
          ...COOK_LEGS.behind,
        },
        bent: { picture: COOK_PARTS, cell: 11, ...COOK_LEGS.bent },
      },
      head: {
        level: {
          picture: COOK_PARTS,
          cell: 15,
          points: { neck: { x: 24, y: 28 } },
        },
        bowed: {
          picture: COOK_PARTS,
          cell: 16,
          points: { neck: { x: 24, y: 28 } },
        },
        raised: {
          picture: COOK_PARTS,
          cell: 17,
          points: { neck: { x: 24, y: 28 } },
        },
      },
      nearArm: {
        straight: {
          picture: COOK_PARTS,
          cell: 18,
          points: COOK_ARM_POINTS.straight,
        },
        slanted: {
          picture: COOK_PARTS,
          cell: 19,
          points: COOK_ARM_POINTS.slanted,
        },
        bent: {
          picture: COOK_PARTS,
          cell: 20,
          points: COOK_ARM_POINTS.bent,
        },
        folded: {
          picture: COOK_PARTS,
          cell: 21,
          points: COOK_ARM_POINTS.folded,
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
      upright: {
        picture: CRAFTSMAN_PARTS,
        cell: 12,
        points: {
          base: { x: 20, y: 30 },
          neck: { x: 22, y: 21 },
          nearShoulder: { x: 18, y: 24 },
          farShoulder: { x: 25, y: 24 },
          nearHip: { x: 18, y: 29 },
          farHip: { x: 23, y: 29 },
        },
        box: { left: 14, top: 19, right: 25, bottom: 32 },
      },
      leaning: {
        picture: CRAFTSMAN_PARTS,
        cell: 13,
        points: {
          base: { x: 20, y: 30 },
          neck: { x: 25, y: 21 },
          nearShoulder: { x: 20, y: 24 },
          farShoulder: { x: 27, y: 24 },
          nearHip: { x: 19, y: 29 },
          farHip: { x: 21, y: 29 },
        },
        box: { left: 15, top: 19, right: 28, bottom: 32 },
      },
      stooped: {
        picture: CRAFTSMAN_PARTS,
        cell: 14,
        points: {
          base: { x: 20, y: 30 },
          neck: { x: 30, y: 25 },
          nearShoulder: { x: 26, y: 26 },
          farShoulder: { x: 29, y: 27 },
          nearHip: { x: 18, y: 29 },
          farHip: { x: 22, y: 29 },
        },
        box: { left: 15, top: 21, right: 30, bottom: 32 },
      },
    },
    parts: {
      farArm: {
        straight: {
          picture: CRAFTSMAN_PARTS,
          cell: 0,
          points: CRAFTSMAN_ARM_POINTS.straight,
        },
        slanted: {
          picture: CRAFTSMAN_PARTS,
          cell: 1,
          points: CRAFTSMAN_ARM_POINTS.slanted,
        },
        bent: {
          picture: CRAFTSMAN_PARTS,
          cell: 2,
          points: CRAFTSMAN_ARM_POINTS.bent,
        },
        folded: {
          picture: CRAFTSMAN_PARTS,
          cell: 3,
          points: CRAFTSMAN_ARM_POINTS.folded,
        },
      },
      farLeg: {
        straight: {
          picture: CRAFTSMAN_PARTS,
          cell: 4,
          ...CRAFTSMAN_LEGS.straight,
        },
        ahead: { picture: CRAFTSMAN_PARTS, cell: 5, ...CRAFTSMAN_LEGS.ahead },
        behind: { picture: CRAFTSMAN_PARTS, cell: 6, ...CRAFTSMAN_LEGS.behind },
        bent: { picture: CRAFTSMAN_PARTS, cell: 7, ...CRAFTSMAN_LEGS.bent },
      },
      nearLeg: {
        straight: {
          picture: CRAFTSMAN_PARTS,
          cell: 8,
          ...CRAFTSMAN_LEGS.straight,
        },
        ahead: { picture: CRAFTSMAN_PARTS, cell: 9, ...CRAFTSMAN_LEGS.ahead },
        behind: {
          picture: CRAFTSMAN_PARTS,
          cell: 10,
          ...CRAFTSMAN_LEGS.behind,
        },
        bent: { picture: CRAFTSMAN_PARTS, cell: 11, ...CRAFTSMAN_LEGS.bent },
      },
      head: {
        level: {
          picture: CRAFTSMAN_PARTS,
          cell: 15,
          points: { neck: { x: 24, y: 28 } },
        },
        bowed: {
          picture: CRAFTSMAN_PARTS,
          cell: 16,
          points: { neck: { x: 24, y: 28 } },
        },
        raised: {
          picture: CRAFTSMAN_PARTS,
          cell: 17,
          points: { neck: { x: 24, y: 28 } },
        },
      },
      nearArm: {
        straight: {
          picture: CRAFTSMAN_PARTS,
          cell: 18,
          points: CRAFTSMAN_ARM_POINTS.straight,
        },
        slanted: {
          picture: CRAFTSMAN_PARTS,
          cell: 19,
          points: CRAFTSMAN_ARM_POINTS.slanted,
        },
        bent: {
          picture: CRAFTSMAN_PARTS,
          cell: 20,
          points: CRAFTSMAN_ARM_POINTS.bent,
        },
        folded: {
          picture: CRAFTSMAN_PARTS,
          cell: 21,
          points: CRAFTSMAN_ARM_POINTS.folded,
        },
      },
    },
  },
};
