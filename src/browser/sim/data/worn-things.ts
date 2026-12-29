/**
 * What a character shows on its body, as layers of pictures: the places worn there with the parts and
 * the depths their things are drawn at, the one order the layers are laid in and the pictures of each
 * archetype's layers. A depth is the rank of a part in one frame of a ready sheet, 0 the farthest.
 */
import type { ArchetypeId } from "./archetypes.js";
import { FIGURE_PARTS, type FigurePart } from "./figure-parts.js";
import type { GearPlace } from "./gear.js";
import type { ItemId } from "./items.js";
import {
  SCENE_MAGES,
  type SceneLayerColumns,
  type ScenePicture,
} from "./scene.js";

type WornPlaceRow = {
  /** The parts a thing of the place is drawn on. */
  parts: readonly FigurePart[];
  /** The depths it can fill in a ready frame. */
  depths: readonly number[];
};

/**
 * The places of the gear worn on the body. The head reaches the depths of the near arm too, since in
 * the cook's and the craftsman's last two frames of dying the head lies before the near arm.
 */
export const WORN_PLACES = {
  head: { parts: ["head"], depths: [4, 5] },
  torso: { parts: ["farArm", "torso", "nearArm"], depths: [0, 3, 4, 5] },
  legs: { parts: ["farLeg", "nearLeg"], depths: [1, 2] },
  secondHand: { parts: ["farArm"], depths: [0] },
  back: { parts: ["torso"], depths: [3] },
} as const satisfies Partial<Record<GearPlace, WornPlaceRow>>;

export type WornPlace = keyof typeof WORN_PLACES;

/** The places the starting clothes of an archetype cover; the others have none. */
export type ClothedPlace = "head" | "torso" | "legs";

/**
 * The order of the layers within a part or a depth, from back to front. A place stands for its item
 * or, with none, for its starting clothes; "held" is the thing in the hand and "body" the body
 * without clothes.
 */
export const LAYER_ORDER = [
  "secondHand",
  "held",
  "body",
  "legs",
  "torso",
  "head",
  "back",
] as const satisfies readonly (WornPlace | "held" | "body")[];

/** The two pictures of a layer: of the frames of the ready sheets and of the drawings of the parts. */
export type LayerPictures = { frames: ScenePicture; parts: ScenePicture };

/** The layers of one archetype; an item may lack its own, and is then not shown as worn. */
export type ArchetypeLayers = {
  body: LayerPictures;
  start: Readonly<Record<ClothedPlace, LayerPictures>>;
  worn: Readonly<Partial<Record<ItemId, LayerPictures>>>;
};

/** How many depths a ready frame has: one for each part. */
export const DEPTHS = Object.keys(FIGURE_PARTS).length;

function layersOf(
  character: string,
  { death }: { death: SceneLayerColumns },
): ArchetypeLayers {
  const layer = (name: string): LayerPictures => ({
    frames: {
      file: `${character}-${name}.png`,
      width: 64,
      height: 64,
      frames: death.first + death.frames,
      rows: DEPTHS,
    },
    parts: {
      file: `${character}-${name}-parts.png`,
      width: 48,
      height: 48,
      frames: 22,
    },
  });
  return {
    body: layer("body"),
    start: {
      head: layer("start-head"),
      torso: layer("start-torso"),
      legs: layer("start-legs"),
    },
    worn: {
      fiberCap: layer("fiber-cap"),
      fiberTunic: layer("fiber-tunic"),
      leatherTunic: layer("leather-tunic"),
      furTunic: layer("fur-tunic"),
      fiberLeggings: layer("fiber-leggings"),
      hideShield: layer("hide-shield"),
      hideCarrier: layer("hide-carrier"),
      breastplate: layer("breastplate"),
    },
  };
}

export const ARCHETYPE_LAYERS: Readonly<Record<ArchetypeId, ArchetypeLayers>> =
  {
    elementalMage: layersOf("mage", SCENE_MAGES.elementalMage),
    cook: layersOf("cook", SCENE_MAGES.cook),
    craftsman: layersOf("craftsman", SCENE_MAGES.craftsman),
  };
