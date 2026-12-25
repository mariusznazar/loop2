/**
 * The strip a standing figure of the pages is drawn as (D-389, D-445, D-550): the four standing
 * frames of an archetype side by side, each laid of the layers of a dress on one canvas, and the
 * store of the pictures of those layers, one for the page. The layers are joined at their own pixels,
 * before any scaling, so no seam shows between them. Which frames stand, and which files the layers
 * are, stands in the game's data. Nothing is asked for and nothing drawn when the module is imported.
 */
import type { ArchetypeId } from "../sim/data/archetypes.js";
import { SCENE_MAGES } from "../sim/data/scene.js";
import { ARCHETYPE_LAYERS } from "../sim/data/worn-things.js";
import { errorWords } from "./last-resort.js";
import { loadPicture } from "./scene-pictures.js";
import { spriteOf } from "./scene-sprite.js";
import { type Dress, readyFrame } from "./worn-layers.js";

/** The size of the strip of an archetype: its frames side by side, one pixel for one pixel. */
export function standingStrip(archetypeId: ArchetypeId) {
  const { width, height } = ARCHETYPE_LAYERS[archetypeId].body.frames;
  const { frames } = SCENE_MAGES[archetypeId].idle;
  return { width: width * frames, height, frameWidth: width, frames };
}

/**
 * Draws the standing frames in a dress on a canvas of the strip's size, clearing it first. `pictures`
 * holds the picture of every layer of the dress under its URL.
 */
export function drawStanding(
  pen: CanvasRenderingContext2D,
  archetypeId: ArchetypeId,
  dress: Dress,
  pictures: ReadonlyMap<string, CanvasImageSource>,
): void {
  const { width, height, frameWidth, frames } = standingStrip(archetypeId);
  const { first } = SCENE_MAGES[archetypeId].idle;
  pen.clearRect(0, 0, width, height);
  pen.imageSmoothingEnabled = false;
  for (let frame = 0; frame < frames; frame += 1)
    for (const { picture, cell } of readyFrame(dress, first + frame, false))
      pen.drawImage(
        pictures.get(spriteOf(picture).href)!,
        (cell % picture.frames) * picture.width,
        Math.floor(cell / picture.frames) * picture.height,
        picture.width,
        picture.height,
        frame * frameWidth,
        0,
        picture.width,
        picture.height,
      );
}

/** The frames pictures of every layer of an archetype, worn now or not. */
function standingHrefs(archetypeId: ArchetypeId): string[] {
  const { body, start, worn } = ARCHETYPE_LAYERS[archetypeId];
  return [body, ...Object.values(start), ...Object.values(worn)].map(
    ({ frames }) => spriteOf(frames).href,
  );
}

export type StandingPictures = {
  /**
   * Asks for the pictures of the archetype that are not here yet. Does nothing while they are on
   * their way. A try in which one fails writes one line, and the next call asks for what is missing.
   */
  ask: (archetypeId: ArchetypeId) => void;
  /** The pictures by their URLs once all of the archetype have come, and null until then. */
  of: (
    archetypeId: ArchetypeId,
  ) => ReadonlyMap<string, CanvasImageSource> | null;
  /** Calls `told` when the pictures of an archetype have all come; returns the end of the watching. */
  watch: (told: () => void) => () => void;
};

export function createStandingPictures(deps: {
  /** Loads one picture by its URL, ready to be drawn; rejects where it cannot. */
  loadPicture: (href: string) => Promise<CanvasImageSource>;
}): StandingPictures {
  const loaded = new Map<string, CanvasImageSource>();
  const asking = new Set<ArchetypeId>();
  const watchers = new Set<() => void>();
  const missing = (archetypeId: ArchetypeId) =>
    standingHrefs(archetypeId).filter((href) => !loaded.has(href));
  const load = async (href: string) => {
    loaded.set(href, await deps.loadPicture(href));
  };
  const tryFor = async (archetypeId: ArchetypeId, hrefs: string[]) => {
    const ends = await Promise.allSettled(hrefs.map(load));
    asking.delete(archetypeId);
    const failed = ends.find((end) => end.status === "rejected");
    if (failed === undefined) {
      for (const told of watchers) told();
      return;
    }
    const { kind } = errorWords(failed.reason);
    console.error(
      `standing-not-drawn kind=${kind} code=pictures-missing place=view/standing-strip.createStandingPictures`,
    );
  };
  return {
    ask(archetypeId) {
      const hrefs = missing(archetypeId);
      if (asking.has(archetypeId) || hrefs.length === 0) return;
      asking.add(archetypeId);
      void tryFor(archetypeId, hrefs);
    },
    of: (archetypeId) => (missing(archetypeId).length === 0 ? loaded : null),
    watch(told) {
      watchers.add(told);
      return () => void watchers.delete(told);
    },
  };
}

/** The store of the game's pages, so that a picture is fetched once. */
export const STANDING_PICTURES = createStandingPictures({ loadPicture });
