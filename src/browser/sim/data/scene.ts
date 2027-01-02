import type { ArchetypeId } from "./archetypes.js";
import { BALANCE } from "./balance.js";
import type { CreatureId } from "./creatures.js";
import type { FedGroupId, FedPersonId } from "./fed-people.js";
import type { ResourceId } from "./resources.js";

/** A picture in assets/sprites/: its file, the size of one frame and the frames it holds. */
export type ScenePicture = {
  /** File name in assets/sprites/, with the extension. */
  file: string;
  /** Size of one frame, in the scene's pixels. */
  width: number;
  height: number;
  /** Frames the file holds in a row from its left edge; a still picture holds one. */
  frames: number;
  /**
   * Lines of such rows the file holds from its top edge, one where not given. A frame is counted
   * along a line and then down.
   */
  rows?: number;
};

/**
 * A picture that stands in the scene, and the place the mage stands at it. The place is the
 * picture's left edge and the line it stands on, its bottom edge, in the scene's pixels.
 */
export type SceneSpot = {
  picture: ScenePicture;
  place: { x: number; y: number };
  /** Left edge of the mage's frame when the mage stands at the picture. */
  mageAt: number;
};

/** A picture of those fed and its place: its left edge and the line it stands on. */
export type SceneFedPlace = Pick<SceneSpot, "picture" | "place">;

/**
 * A background picture of a group of those fed. One with two states names its frame for no one of the
 * group hungry and its frame for any of them hungry; one without them has the first frame alone.
 */
export type SceneFedBackground = SceneFedPlace & {
  frames?: { fed: number; hungry: number };
};

/**
 * A prop and the way the gathering mage faces at it: the side of the mage on which the prop lies, as
 * the mage stands at its place. The places are given by the envelope of columns 20 to 44 of the frame,
 * 25 pixels wide, which holds the mage and the craftsman standing: at the sticks (frame 42) it spans 62
 * to 86 and the sticks 80 to 101, at the bush (frame 224) 244 to 268 and the bush 252 to 280, and at the
 * moss (frame 32) 52 to 76 and the moss 39 to 52, which lies to its left. The cook is wider than the
 * envelope: it stands within columns 16 to 46.
 */
export type ScenePropSpot = SceneSpot &
  ScenePropPlace & {
    /**
     * The place on the prop's other side, where a character that walks across repeats its movement. The
     * character may stand there over another prop or the campfire.
     */
    across: ScenePropPlace;
  };

/**
 * A place of the mage at a prop or at the campfire: the left edge of its frame and the side on which
 * what it stands at lies.
 */
export type ScenePropPlace = { mageAt: number; mageFaces: "right" | "left" };

/**
 * The size of one pixel of a picture of the game on the screen, in CSS pixels, at the size the picture is
 * given: twice its size, the scene's 336 × 152 frame as 672 × 304 and the picture band's 672 × 48 clearing
 * as 1344 × 96, so that every pixel stays equal in size and nothing shakes in motion (D-349). The scene has
 * a second size, its frame once, 336 × 152, which the stylesheet draws in a phone layout too narrow for
 * 672 px; that is a whole multiple too, and no picture is drawn at a fraction of its size (D-349).
 */
export const PICTURE_PIXEL = 2;

/** The scene's frame and the lines and edges its places are given by, in its pixels. */
export const SCENE = {
  /** The size of the frame. */
  width: 336,
  height: 152,
  /** The line the mage's feet and the things standing on the ground stand on. */
  groundLine: 136,
  /**
   * The middle of the mage's figure, from the left edge of its frame: column 32 of the frame's 64, the
   * middle of the envelope of columns 20 to 44. The effects stand on it.
   */
  mageMiddle: 32,
  /** Left edge of the mage's frame where it waits, in the middle of the clearing. */
  clearingX: 144,
  /**
   * Left edge of the mage's frame at the right edge of the frame, always the same place. The standing
   * mage in its starting clothes takes columns 21 to 42 and rows 30 to 63 of its frame, so at 275
   * its last column is 317, inside the frame of 336; the envelope of columns 20 to 44 ends at 319, with 16 pixels to spare.
   */
  rightEdgeX: 275,
  /** The way the mage faces where it stands there: off the frame, where its way leads. */
  rightEdgeFaces: "right",
} as const;

/** The columns of a layer's frames picture one motion takes: the first and how many. */
export type SceneLayerColumns = { first: number; frames: number };

/**
 * What each motion of an archetype is drawn from: standing, running and dying by the columns their
 * frames take in the frames picture of each of its layers (worn-things.ts), a column for each frame,
 * the motions side by side in this order.
 */
export type SceneMageMotions = {
  idle: SceneLayerColumns;
  run: SceneLayerColumns;
  death: SceneLayerColumns;
};

/**
 * The motions of each archetype, by the archetype of the character. The characters' pictures are the
 * game's own drawings, joined from their parts by `scripts/mage-sprites.mjs`, `scripts/cook-sprites.mjs`
 * and `scripts/craftsman-sprites.mjs` (D-539), which write for each layer a picture of its frames of
 * standing, running and dying. The mage's frames of dying are six, in which it falls and lies, the last
 * one the mage lying down, which is where the scene stands once they have played and wherever it shows
 * the last image of a death at once (D-322). The cook's and the craftsman's frames of dying have their
 * own count, eight, as the data below gives it.
 */
export const SCENE_MAGES = {
  elementalMage: {
    idle: { first: 0, frames: 4 },
    run: { first: 4, frames: 6 },
    death: { first: 10, frames: 6 },
  },
  cook: {
    idle: { first: 0, frames: 4 },
    run: { first: 4, frames: 6 },
    death: { first: 10, frames: 8 },
  },
  craftsman: {
    idle: { first: 0, frames: 4 },
    run: { first: 4, frames: 6 },
    death: { first: 10, frames: 8 },
  },
} as const satisfies Record<ArchetypeId, SceneMageMotions>;

/**
 * A box of the glow of Otulina in a character's frame: how many columns from the frame's left edge it
 * begins, for a character facing right and left, how far under the line the character stands on it
 * ends, and its size.
 */
export type SceneGlowBox = {
  right: number;
  left: number;
  under: number;
  width: number;
  height: number;
};

/** The boxes of the glow round one character, standing and lying dead. */
export type SceneGlowBoxes = { standing: SceneGlowBox; lying: SceneGlowBox };

/**
 * The boxes of the glow of Otulina by the archetype of the character. The mage's standing box reaches 13
 * pixels beyond the sides of its standing figure and 12 over and under it, and its lying box the same
 * round the last of its frames of dying, where it lies. The craftsman's and the cook's boxes are centred
 * on their figures in the same two places; the craftsman's reach about 18 pixels beyond its sides and
 * the cook's about 13.
 */
export const SCENE_GLOWS = {
  elementalMage: {
    standing: { right: 8, left: 8, under: 12, width: 48, height: 58 },
    lying: { right: 2, left: -4, under: 12, width: 66, height: 46 },
  },
  cook: {
    standing: { right: 4, left: 5, under: 12, width: 55, height: 58 },
    lying: { right: -3, left: -4, under: 12, width: 71, height: 42 },
  },
  craftsman: {
    standing: { right: 8, left: 6, under: 12, width: 50, height: 55 },
    lying: { right: -3, left: 0, under: 12, width: 67, height: 36 },
  },
} as const satisfies Record<ArchetypeId, SceneGlowBoxes>;

/**
 * The sheets of a creature that attacks, by its id: standing, running, biting and dying, each in its
 * frame size, which is common to all four of them. The scene places a creature by its frame's bottom
 * edge; the wolf's feet stand on that edge, the bear's and the fox's stand above it in their own sheets, by the
 * rows `SCENE_FIGHT.sink` gives for each. Their pictures are the game's own drawings (D-271), all side
 * views in the frames of the scene, facing left: the idle sheet is the creature standing, the run sheet
 * serves the creature that runs in and runs off, the bite sheet holds the images of its bite, starting
 * on the frame the idle sheet is, and the death sheet is the four frames in which it falls and lies, the
 * last frame the creature lying down. A creature stands on the right of the mage, so the sheets face left
 * and are mirrored where it stands on the left.
 */
export type SceneCreatureSheets = {
  idle: ScenePicture;
  run: ScenePicture;
  bite: ScenePicture;
  death: ScenePicture;
};

/** The creatures' sheets, by the creature's id. */
export const SCENE_CREATURES = {
  wolf: {
    idle: { file: "wolf-idle.png", width: 64, height: 32, frames: 1 },
    run: { file: "wolf-run.png", width: 64, height: 32, frames: 5 },
    bite: { file: "wolf-bite.png", width: 64, height: 32, frames: 5 },
    death: { file: "wolf-death.png", width: 64, height: 32, frames: 4 },
  },
  bear: {
    idle: { file: "bear-idle.png", width: 64, height: 64, frames: 1 },
    run: { file: "bear-run.png", width: 64, height: 64, frames: 5 },
    bite: { file: "bear-bite.png", width: 64, height: 64, frames: 3 },
    death: { file: "bear-death.png", width: 64, height: 64, frames: 4 },
  },
  fox: {
    idle: { file: "fox-idle.png", width: 64, height: 64, frames: 1 },
    run: { file: "fox-run.png", width: 64, height: 64, frames: 4 },
    bite: { file: "fox-bite.png", width: 64, height: 64, frames: 4 },
    death: { file: "fox-death.png", width: 64, height: 64, frames: 4 },
  },
} as const satisfies Record<CreatureId, SceneCreatureSheets>;

/**
 * Where a creature stands at the mage, in the scene's pixels. `mageFigure` is the envelope of columns of
 * the frame that holds the mage and the craftsman standing, 20 to 44 where the figure faces right and,
 * mirrored about the frame's middle, 19 to 43 where it faces left; the cook reaches past it, to columns
 * 16 and 46 facing right. The character faces the creature, and the creature's
 * frame starts `gap` pixels from the envelope on the creature's side. The gap keeps the muzzle of the
 * creature off the hat of a mage lying dead, which reaches column 54 of its frame, and the fox off the
 * mushroom in a fight at the herb; a blow bridges it by a shift in its own movement. A creature stands on
 * the right of the mage where its frame then lies inside the scene, the character's frame beginning at
 * 213 px or less, and on the left where it does not: at the right edge, at both places of the berry bush
 * and at the far place of the mushroom. `metGap` is the gap of the figure of an archetype met on a map
 * (D-316), which is no fight, so it stands close. `sink` is how many rows below the ground line the
 * bottom edge of a creature's frame stands, so that its feet stand on the line: the wolf's feet are on
 * the bottom row of its frame, the bear's 4 rows above it and the fox's 16 rows above it in their own
 * sheets.
 */
export const SCENE_FIGHT = {
  mageFigure: { left: 20, right: 44 },
  gap: 14,
  metGap: 2,
  sink: { wolf: 0, bear: 4, fox: 16 },
} as const satisfies {
  mageFigure: { left: number; right: number };
  gap: number;
  metGap: number;
  sink: Record<CreatureId, number>;
};

/**
 * The cloud of dust of a missed gathering, the game's own drawing: puffs flung up and apart, with clods of
 * soil that fall back, in a light beige body and a dark brown rim, so that one of the two stands out on
 * light ground and on dark (D-271). A miss plays it once, from the whole cloud to its last scraps, within
 * the 300 ms of an effect of an ordinary event.
 */
export const SCENE_DUST = {
  file: "dust.png",
  width: 16,
  height: 16,
  frames: 7,
} as const satisfies ScenePicture;

/**
 * Where the effects of a gathering's end stand, in the scene's pixels. Relative to the left edge of
 * the mage's frame is the point on the mage's body, above the line it stands on, where the icon of a
 * gathered resource lands (`body`). The cloud of dust stands on the line of the prop with its picture's
 * lowest row `dustSink` pixels below it, so that it lies over the foot of the prop.
 */
export const SCENE_EFFECTS = {
  body: { x: SCENE.mageMiddle, up: 18 },
  dustSink: 2,
  /** How far above the higher of its two ends the flying icon's arc rises. */
  arc: 6,
} as const;

/**
 * The smaller flame of a burning campfire in its last minutes: its own sheet, the same four frames of
 * the same stones and logs as the full flame's, with pixels of the flame alone taken away (D-373), and the
 * minutes of burning left at or below which the fire shows it. A stick added to a burning fire gives
 * 20 minutes (the data of items), so the smaller flame says to feed the fire before it dies.
 */
export type SceneLowFlame = {
  picture: ScenePicture;
  lastMinutes: number;
};

/**
 * The campfire's sheet: burning with its frames, extinguished as the same picture without colour. A
 * burning fire shows the full flame, and `low` while it has `low.lastMinutes` minutes of burning left
 * or fewer; the extinguished fire is always the full sheet's first frame, grey.
 */
export const SCENE_FIRE = {
  picture: { file: "fire.png", width: 32, height: 32, frames: 4 },
  place: { x: 124, y: 132 },
  mageAt: 80,
  mageFaces: "right",
  low: {
    picture: { file: "fire-small.png", width: 32, height: 32, frames: 4 },
    lastMinutes: 20,
  },
} as const satisfies SceneSpot & ScenePropPlace & { low: SceneLowFlame };

/**
 * The furnace, the game's own drawing: its frames are the cold one and the burning one. A map holds one
 * furnace on one tile, where a campfire may stand with it, so its place lies over no prop and not over
 * the campfire (D-622), and the layout of a map with a furnace keeps it clear. It stands behind the line
 * of the figures, so that a character works in front of it, and `mageAt` is where it works.
 */
export const SCENE_FURNACE = {
  picture: { file: "furnace.png", width: 34, height: 36, frames: 2 },
  place: { x: 283, y: 132 },
  mageAt: 240,
  mageFaces: "right",
} as const satisfies SceneSpot & ScenePropPlace;

/** The log the wanderers sit on. */
const FED_LOG = {
  picture: { file: "fed-log.png", width: 45, height: 10, frames: 1 },
  place: { x: 192, y: SCENE.groundLine },
} as const satisfies SceneFedBackground;

/** The hut of the residents, whose window goes dark when any of them is hungry (D-1097). */
const FED_HUT = {
  picture: { file: "fed-hut.png", width: 101, height: 95, frames: 2 },
  place: { x: 194, y: 130 },
  frames: { fed: 0, hungry: 1 },
} as const satisfies SceneFedBackground;

/** The wrecked wagon of the traders, with its wheel, crate and bundle lying before it. */
const FED_WAGON = {
  picture: { file: "fed-wagon.png", width: 84, height: 73, frames: 1 },
  place: { x: 236, y: 148 },
} as const satisfies SceneFedBackground;

/**
 * Those fed on a map (D-1090), the game's own drawings: each of those fed, a picture of two frames, one
 * for fed and one for hungry, which `frames` numbers, and the background pictures of each group, which
 * stand behind it in the order of its list. A map holds one group, so the groups take the same columns.
 * The feet of the people stand on the ground line, and the transparent rows under the log and the old
 * man are part of that. Three pictures end on a line of their own: the hut farther away, behind the
 * residents; the crate under the sitting trader one row lower; and the wagon lower still, by the wheel
 * and the crate that lie before it. A campfire and the props of the resources that may lie on their tile
 * stand there with them, so they take columns that none of those takes (D-1097). They lie over the places
 * of the herb, the mushroom and, for the hut and the wagon, the berry bush, so a map of those fed holds
 * none of these it would hide or keeps it off their tile. The character stands to their left and faces them.
 */
export const SCENE_FED = {
  backgrounds: {
    wanderers: [FED_LOG],
    lynxes: [],
    residents: [FED_HUT],
    traders: [FED_WAGON],
  },
  people: {
    oldMan: {
      picture: { file: "fed-old-man.png", width: 21, height: 34, frames: 2 },
      place: { x: 196, y: SCENE.groundLine },
    },
    girl: {
      picture: { file: "fed-girl.png", width: 21, height: 28, frames: 2 },
      place: { x: 220, y: SCENE.groundLine },
    },
    lynx: {
      picture: { file: "fed-lynx.png", width: 27, height: 28, frames: 2 },
      place: { x: 210, y: SCENE.groundLine },
    },
    lynxKitten: {
      picture: {
        file: "fed-lynx-kitten.png",
        width: 16,
        height: 17,
        frames: 2,
      },
      place: { x: 192, y: SCENE.groundLine },
    },
    grandfather: {
      picture: {
        file: "fed-grandfather.png",
        width: 17,
        height: 30,
        frames: 2,
      },
      place: { x: 197, y: SCENE.groundLine },
    },
    mother: {
      picture: { file: "fed-mother.png", width: 15, height: 25, frames: 2 },
      place: { x: 220, y: SCENE.groundLine },
    },
    daughter: {
      picture: { file: "fed-daughter.png", width: 17, height: 24, frames: 2 },
      place: { x: 244, y: SCENE.groundLine },
    },
    standingTrader: {
      picture: {
        file: "fed-standing-trader.png",
        width: 17,
        height: 29,
        frames: 2,
      },
      place: { x: 195, y: SCENE.groundLine },
    },
    sittingTrader: {
      picture: {
        file: "fed-sitting-trader.png",
        width: 17,
        height: 29,
        frames: 2,
      },
      place: { x: 217, y: SCENE.groundLine + 1 },
    },
  },
  frames: { fed: 0, hungry: 1 },
  mageAt: 144,
  mageFaces: "right",
} as const satisfies ScenePropPlace & {
  backgrounds: Record<FedGroupId, readonly SceneFedBackground[]>;
  people: Record<FedPersonId, SceneFedPlace>;
  frames: { fed: number; hungry: number };
};

/**
 * The frost on the edges of the scene's frame follows the body's temperature (D-316): none at the
 * temperature the body starts with and the greatest at the chill, below which the body is chilled, and
 * for that long as the body stays chilled. `thickness` is the frost's greatest thickness, in the
 * scene's pixels, and `first` the thickness it starts at: one pixel would be its outline alone, which
 * is not seen on a dark ground (D-372).
 */
export const SCENE_FROST = {
  none: BALANCE.body.startTemperature,
  full: BALANCE.body.chilledBelow,
  first: 2,
  thickness: 16,
} as const;

/**
 * A speck of light after a completion (D-322): a square of one pixel of the scene that starts at `x`
 * and `y`, its place on the scene's grid, rises `rise` pixels in as many steps and goes out where it
 * ends, `delay` milliseconds after the effect begins.
 */
export type SceneSpeck = {
  x: number;
  y: number;
  rise: number;
  delay: number;
};

/**
 * Where the three moments in which time stands still stand in the scene, in the scene's pixels (D-322).
 * At a discovery the icons of what was discovered stand each on a plaque in a row over the clearing,
 * the middle of the first row at `centreX` and the middle of its plaques on the line `y`, `perRow` to a
 * row, the next row `rowStep` higher; a plaque is 18 pixels wide, so `step` leaves 4 between two. The
 * points a plaque comes out of belong to the layout of the map. After a completion the specks of light
 * rise over the open ground of the clearing, where every layout leaves the ground alone so that a speck
 * stands out from it (D-622): columns 104 to 248, from line 113 to the ground line.
 * They are placed on a fixed pattern, the same at every completion, so that the effect is one picture.
 */
export const SCENE_MOMENTS = {
  discovery: {
    centreX: SCENE.clearingX + SCENE.mageMiddle,
    y: 56,
    step: 22,
    perRow: 8,
    rowStep: 22,
  },
  specks: [
    { x: 104, y: 127, rise: 12, delay: 0 },
    { x: 110, y: 131, rise: 17, delay: 700 },
    { x: 116, y: 135, rise: 20, delay: 400 },
    { x: 122, y: 130, rise: 15, delay: 100 },
    { x: 128, y: 134, rise: 13, delay: 800 },
    { x: 134, y: 129, rise: 14, delay: 500 },
    { x: 140, y: 133, rise: 18, delay: 200 },
    { x: 146, y: 128, rise: 13, delay: 900 },
    { x: 152, y: 132, rise: 14, delay: 600 },
    { x: 158, y: 127, rise: 12, delay: 300 },
    { x: 164, y: 135, rise: 22, delay: 0 },
    { x: 170, y: 130, rise: 16, delay: 700 },
    { x: 176, y: 134, rise: 15, delay: 400 },
    { x: 182, y: 129, rise: 14, delay: 100 },
    { x: 188, y: 133, rise: 19, delay: 800 },
    { x: 194, y: 128, rise: 13, delay: 500 },
    { x: 200, y: 132, rise: 16, delay: 200 },
    { x: 206, y: 127, rise: 12, delay: 900 },
    { x: 212, y: 135, rise: 21, delay: 600 },
    { x: 218, y: 130, rise: 12, delay: 300 },
    { x: 224, y: 134, rise: 17, delay: 0 },
    { x: 230, y: 128, rise: 13, delay: 700 },
    { x: 236, y: 133, rise: 18, delay: 400 },
    { x: 242, y: 127, rise: 14, delay: 100 },
  ],
} as const satisfies {
  discovery: {
    centreX: number;
    y: number;
    step: number;
    perRow: number;
    rowStep: number;
  };
  specks: readonly SceneSpeck[];
};

/**
 * The prop of each resource, one of its own (D-720). The scene shows those of the resources that lie on
 * the character's tile (D-316), and every one has a place that no other takes, also of resources no map
 * holds together today, so that a new map is a change of data alone (D-18). From the left they are the fibre, the moss, the ore, the
 * sticks and the stone, then the fire, the waiting mage, the herb, the mushroom and the berry bush: the stone
 * stands where the mage at the fire covers it, since few maps hold it, and the mage gathering the
 * mushroom or the herb stands between the two and hides neither whole. Across the prop the mage stands
 * where a part of the prop stays seen in every image of its movement, and at the fibre far enough to the
 * right for the whole character in its starting clothes to stand, gather and run across inside the frame;
 * a thing carried on the run, or a fall there, may put a few pixels past the frame's edge. The place across
 * the fibre is set by the cook, the widest of the characters, which further right covers more than two
 * thirds of it.
 */
export const SCENE_PROPS = {
  stick: {
    picture: { file: "sticks.png", width: 22, height: 14, frames: 1 },
    place: { x: 80, y: 132 },
    mageAt: 42,
    mageFaces: "right",
    across: { mageAt: 77, mageFaces: "left" },
  },
  berry: {
    picture: { file: "berry-bush.png", width: 29, height: 27, frames: 1 },
    place: { x: 252, y: 122 },
    mageAt: 224,
    mageFaces: "right",
    across: { mageAt: 256, mageFaces: "left" },
  },
  moss: {
    picture: { file: "moss.png", width: 14, height: 12, frames: 1 },
    place: { x: 39, y: 128 },
    mageAt: 32,
    mageFaces: "left",
    across: { mageAt: -5, mageFaces: "right" },
  },
  fiber: {
    picture: { file: "dry-grass.png", width: 18, height: 24, frames: 1 },
    place: { x: 17, y: 126 },
    mageAt: 14,
    mageFaces: "left",
    across: { mageAt: -14, mageFaces: "right" },
  },
  stone: {
    picture: { file: "stones.png", width: 17, height: 13, frames: 1 },
    place: { x: 104, y: 130 },
    mageAt: 63,
    mageFaces: "right",
    across: { mageAt: 99, mageFaces: "left" },
  },
  mushroom: {
    picture: { file: "mushrooms.png", width: 16, height: 16, frames: 1 },
    place: { x: 233, y: 132 },
    mageAt: 191,
    mageFaces: "right",
    across: { mageAt: 225, mageFaces: "left" },
  },
  herb: {
    picture: { file: "herb.png", width: 18, height: 21, frames: 1 },
    place: { x: 192, y: 130 },
    mageAt: 187,
    mageFaces: "left",
    across: { mageAt: 150, mageFaces: "right" },
  },
  // A stand-in until the human chooses one of the variants of this drawing (D-601).
  ore: {
    picture: { file: "ore.png", width: 17, height: 13, frames: 1 },
    place: { x: 59, y: 132 },
    mageAt: 21,
    mageFaces: "right",
    across: { mageAt: 50, mageFaces: "left" },
  },
} as const satisfies Record<ResourceId, ScenePropSpot>;

/**
 * The picture band of the tutorial's windows (D-389), in the pixels of its picture: one picture, the snow
 * clearing, with the campfire in the middle of it, the chest to the right of the fire and, to its left,
 * the characters at the camp, standing in a row away from the fire in the order of creation
 * (D-54). The clearing is the pack Pixel Crawler's snow ground composed with its pines and saplings,
 * as the forest of the scene is (D-314), in full light, since the light and the warmth of a map fall
 * on the scene alone (D-315), and as wide as the widest content, 1344 px at twice its pixels: a narrower band shows its middle. The chest is one still
 * picture, the rectangle 26 × 21 at 179, 75 of the pack's sheet of interior props with every pixel moved
 * unchanged, the same at every count of what it holds (D-271). The fire is
 * the burning fire of the scene (`SCENE_FIRE`), always burning, and a character stands in its standing
 * frames (`SCENE_MAGES`), so the picture band names no archetype of its own.
 *
 * A character takes `cell` pixels of the row, its frame reaching beyond the cell on both sides, where the
 * frame is transparent. The row, the fire and the chest are `gap` pixels apart. `lift` is how far above
 * the bottom edge of the band each kind of picture stands, its bottom edge: the fire and the chest a little
 * higher than the characters, as the fire of the scene stands above the mage's line (`SCENE_FIRE.place`).
 */
export const CAMP = {
  background: { file: "camp-clearing.png", width: 672, height: 48, frames: 1 },
  chest: { file: "chest.png", width: 26, height: 21, frames: 1 },
  cell: 32,
  gap: 6,
  lift: { character: 3, fire: 6, chest: 5 },
} as const satisfies {
  background: ScenePicture;
  chest: ScenePicture;
  cell: number;
  gap: number;
  lift: { character: number; fire: number; chest: number };
};

/**
 * The figure of a character in the tab „Wyposażenie” of the screen Postać (D-445), in the pixels of its
 * picture: the character's standing frames of `SCENE_MAGES`, laid of the layers of its dress, the picture a
 * character of the picture band stands in, in a box that shows the figure and leaves out the frame's empty
 * rows. In every standing frame, in any dress and with any weapon in the hand, every character stands within
 * columns 16 to 46 and rows 30 to 63 of their frame of 64 × 64, so a box of 32 × 34 with the frame centred
 * across it and its bottom edge on the box's bottom edge holds each whole, the mage reaching the top row of
 * the box.
 */
export const CHARACTER_FIGURE = { width: 32, height: 34 } as const satisfies {
  width: number;
  height: number;
};

/**
 * How many times the size the picture band draws a character at the figure of the screen Postać is
 * drawn at (D-445): twice, so a pixel of the figure is `PICTURE_PIXEL` times this, 4 px, a whole
 * multiple as every picture of the game's is (D-349).
 */
export const CHARACTER_FIGURE_SCALE = 2;
