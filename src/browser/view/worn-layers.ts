/**
 * What a character shows of its gear: the layers of its dress, in the order of the data, the weapon in its
 * hand and how a ready frame is laid of them. Which things there are, and where each is drawn, stands in
 * the data. Pure; nothing runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { FIGURE_PARTS, type FigurePart } from "../sim/data/figure-parts.js";
import type { HeldThing } from "../sim/data/figures.js";
import { WIELDING_SLOT } from "../sim/data/gear.js";
import { WEAPON_THINGS } from "../sim/data/held-things.js";
import type { ThingId } from "../sim/data/movements.js";
import { READY_HANDS, type ReadyHand } from "../sim/data/ready-hands.js";
import {
  ARCHETYPE_LAYERS,
  type ArchetypeLayers,
  DEPTHS,
  LAYER_ORDER,
  type LayerPictures,
  WORN_PLACES,
  type WornPlace,
} from "../sim/data/worn-things.js";
import type { Gear } from "../sim/types.js";
import {
  aroundHeld,
  type FigureLayer,
  ownPose,
  thingLayer,
} from "./scene-figure.js";

/** One layer a character shows: its pictures and where they are drawn. */
export type DressLayer = {
  /** The entry of `LAYER_ORDER` it stands at: the body or the place it is worn on. */
  entry: WornPlace | "body";
  pictures: LayerPictures;
  parts: readonly FigurePart[];
  depths: readonly number[];
};

/** The weapon a character wields, with the hand of each ready frame of its archetype. */
export type WieldedWeapon = {
  id: ThingId;
  thing: HeldThing;
  hands: readonly ReadyHand[];
};

/** What a character shows now: its layers, from back to front, and its weapon, null with none. */
export type Dress = {
  layers: readonly DressLayer[];
  weapon: WieldedWeapon | null;
};

/** The places of the gear a character shows: those worn on the body and the hand that strikes. */
export type ShownPlace = WornPlace | typeof WIELDING_SLOT;

const EVERY_DEPTH = Array.from({ length: DEPTHS }, (_, depth) => depth);

const BODY = {
  parts: Object.keys(FIGURE_PARTS) as FigurePart[],
  depths: EVERY_DEPTH,
};

/**
 * The dress of a character of an archetype with the gear given, or in its starting clothes with none.
 * An item takes the place of the starting clothes of its own place; the pockets are not read. An item
 * with no layers for the archetype counts as not worn, so that nothing is half drawn. Of the hand that
 * strikes, the things of `WEAPON_THINGS` show: the weapons and the pickaxes, which are none (D-540).
 */
export function dressOf(
  archetype: ArchetypeId,
  gear: Readonly<Partial<Pick<Gear, ShownPlace>>> | null,
  layers: Readonly<
    Partial<Record<ArchetypeId, ArchetypeLayers>>
  > = ARCHETYPE_LAYERS,
): Dress {
  const { body, start, worn } = layers[archetype]!;
  const starting: Readonly<Partial<Record<WornPlace, LayerPictures>>> = start;
  const shown = LAYER_ORDER.flatMap((entry): DressLayer[] => {
    if (entry === "held") return [];
    if (entry === "body") return [{ entry, pictures: body, ...BODY }];
    const item = gear?.[entry];
    const pictures = (item ? worn[item] : undefined) ?? starting[entry];
    return pictures ? [{ entry, pictures, ...WORN_PLACES[entry] }] : [];
  });
  const wielded = gear?.[WIELDING_SLOT];
  const thing = wielded ? WEAPON_THINGS[wielded] : undefined;
  return {
    layers: shown,
    weapon:
      wielded && thing
        ? { id: wielded, thing, hands: READY_HANDS[archetype] }
        : null,
  };
}

/**
 * One frame of the ready sheets, by its column in the layers' frames pictures, as cells from the back
 * to the front: for each depth every layer that can fill it, whole in the figure's frame, and at the
 * depth of the near arm the weapon in its hand; a weapon whose pose lies behind the head stands under
 * every layer of the depth before that one.
 */
export function readyFrame(
  { layers, weapon }: Dress,
  column: number,
  mirrored: boolean,
): FigureLayer[] {
  const hand = weapon?.hands[column];
  return EVERY_DEPTH.flatMap((depth) => {
    const worn = layers
      .filter(({ depths }) => depths.includes(depth))
      .map(({ entry, pictures: { frames } }) => ({
        entry,
        layer: {
          picture: frames,
          cell: depth * frames.frames + column,
          x: 0,
          y: 0,
          turns: 0,
          mirrored,
        } satisfies FigureLayer,
      }));
    const pose = weapon && (ownPose(hand?.own, weapon) ?? hand?.weapon);
    const behind = pose !== undefined && pose !== null && "behindHead" in pose;
    if (!weapon || !hand || !pose || depth !== hand.depth - (behind ? 1 : 0))
      return aroundHeld(worn, null);
    const faces = mirrored ? "left" : "right";
    const { width } = worn[0].layer.picture;
    const thing = thingLayer(weapon.thing, pose, hand, faces, width);
    // Behind the head the thing lies under every layer of that depth, over all below it.
    return behind
      ? [thing, ...aroundHeld(worn, null)]
      : aroundHeld<FigureLayer>(worn, thing);
  });
}
