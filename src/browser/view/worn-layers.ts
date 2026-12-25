/**
 * What a character shows of its gear: the layers of its dress, in the order of the data, and how a
 * ready frame is laid of them. Which things there are, and where each is drawn, stands in the data.
 * Pure; nothing runs when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { FIGURE_PARTS, type FigurePart } from "../sim/data/figure-parts.js";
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
import type { FigureLayer } from "./scene-figure.js";

/** One layer a character shows: its pictures and where they are drawn. */
export type DressLayer = {
  /** The entry of `LAYER_ORDER` it stands at: the body or the place it is worn on. */
  entry: WornPlace | "body";
  pictures: LayerPictures;
  parts: readonly FigurePart[];
  depths: readonly number[];
};

/** The layers a character shows now, from back to front. */
export type Dress = readonly DressLayer[];

const EVERY_DEPTH = Array.from({ length: DEPTHS }, (_, depth) => depth);

const BODY = {
  parts: Object.keys(FIGURE_PARTS) as FigurePart[],
  depths: EVERY_DEPTH,
};

/**
 * The dress of a character of an archetype with the gear given, or in its starting clothes with none.
 * An item takes the place of the starting clothes of its own place; the main hand and the pockets are
 * not read. An item with no layers for the archetype counts as not worn, so that nothing is half
 * drawn.
 */
export function dressOf(
  archetype: ArchetypeId,
  gear: Readonly<Partial<Pick<Gear, WornPlace>>> | null,
  layers: Readonly<
    Partial<Record<ArchetypeId, ArchetypeLayers>>
  > = ARCHETYPE_LAYERS,
): Dress {
  const { body, start, worn } = layers[archetype]!;
  const starting: Readonly<Partial<Record<WornPlace, LayerPictures>>> = start;
  return LAYER_ORDER.flatMap((entry): DressLayer[] => {
    if (entry === "held") return [];
    if (entry === "body") return [{ entry, pictures: body, ...BODY }];
    const item = gear?.[entry];
    const pictures = (item ? worn[item] : undefined) ?? starting[entry];
    return pictures ? [{ entry, pictures, ...WORN_PLACES[entry] }] : [];
  });
}

/**
 * One frame of the ready sheets, by its column in the layers' frames pictures, as cells from the back
 * to the front: for each depth every layer that can fill it, whole in the figure's frame.
 */
export function readyFrame(
  dress: Dress,
  column: number,
  mirrored: boolean,
): FigureLayer[] {
  return EVERY_DEPTH.flatMap((depth) =>
    dress
      .filter(({ depths }) => depths.includes(depth))
      .map(({ pictures: { frames } }) => ({
        picture: frames,
        cell: depth * frames.frames + column,
        x: 0,
        y: 0,
        turns: 0,
        mirrored,
      })),
  );
}
