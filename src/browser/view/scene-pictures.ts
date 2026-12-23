/**
 * The one set of pictures of the scene and the loading of it (D-552). The set does not depend on
 * the map, so a picture is never missing in the middle of a map run. The still picture of the forest
 * comes with the code of the game and is not one of it.
 */
import {
  SCENE_CREATURES,
  SCENE_DUST,
  SCENE_FIRE,
  SCENE_MAGES,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import { ARCHETYPE_FIGURES } from "../sim/data/figures.js";
import type { Figure, PictureCell } from "../sim/data/figures.js";
import type { ScenePicture } from "../sim/data/scene.js";
import {
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../sim/data/scene-landscape.js";
import { GAME_MOVEMENTS, playedMovements } from "./scene-movement.js";
import type { MovementData } from "./scene-movement.js";
import { spriteOf } from "./scene-sprite.js";

const RETRY_WAIT_MS = 3000;

/** The pictures of everything the scene draws from finished frames or a still drawing. */
const SHEET_PICTURES: readonly ScenePicture[] = [
  ...Object.values(SCENE_MAGES).flatMap((sheets) =>
    Object.values<ScenePicture>(sheets),
  ),
  ...Object.values(SCENE_CREATURES).flatMap((sheets) =>
    Object.values<ScenePicture>(sheets),
  ),
  ...Object.values(SCENE_PROPS).map((prop) => prop.picture),
  SCENE_FIRE.picture,
  SCENE_FIRE.low.picture,
  SCENE_DUST,
  ...Object.values(SCENE_TREE_PICTURES),
  SCENE_SNOW,
];

/** The pictures of every drawing of every part the figures draw apart, the torso's among them. */
export const partPictures = (figures: readonly Figure[]) =>
  figures.flatMap(({ torso, parts }) =>
    [
      ...Object.values<readonly PictureCell[]>(torso).flat(),
      ...Object.values(parts).flatMap((drawings) =>
        drawings === null ? [] : Object.values<PictureCell>(drawings),
      ),
    ].map(({ picture }) => picture),
  );

/** The pictures with each file once. */
export const onceByFile = (
  pictures: readonly ScenePicture[],
): ScenePicture[] => [
  ...new Map(pictures.map((picture) => [picture.file, picture])).values(),
];

/**
 * The pictures of the scene for these data, each file once. While a play names a described movement,
 * they hold the parts of these figures and the things that end up in a hand; otherwise neither is
 * asked for, so that no picture nothing shows can stop the scene (D-711, D-552).
 */
export function picturesOfScene(
  { movements, plays, things }: MovementData,
  figures: Readonly<Record<string, Figure>>,
): ScenePicture[] {
  const played = playedMovements(movements, plays);
  const described =
    played.length === 0
      ? []
      : [
          ...partPictures(Object.values(figures)),
          ...played.flatMap(({ held }) =>
            Object.values(held).flatMap((id) => things[id]?.picture ?? []),
          ),
        ];
  return onceByFile([...SHEET_PICTURES, ...described]);
}

/** Every picture the scene loads; the drawings page is held to show each of them (D-600). */
export const SCENE_PICTURES: readonly ScenePicture[] = picturesOfScene(
  GAME_MOVEMENTS,
  ARCHETYPE_FIGURES,
);

const HREFS = SCENE_PICTURES.map((picture) => spriteOf(picture).href);

/** Loads one picture in the page by its URL, decoded and so ready to be drawn; rejects where it cannot. */
export async function loadPicture(href: string): Promise<HTMLImageElement> {
  const picture = document.createElement("img");
  picture.src = href;
  await picture.decode();
  return picture;
}

export type ScenePicturesDeps<Picture> = {
  /** Loads one picture by its URL; rejects where it cannot. */
  loadPicture: (href: string) => Promise<Picture>;
  later: (run: () => void, ms: number) => void;
  /** The whole set, each picture under its URL, the `href` of a sprite of the scene. */
  onLoaded: (pictures: ReadonlyMap<string, Picture>) => void;
  onFailed: () => void;
};

export type ScenePictures = {
  /**
   * Starts a try for the pictures not loaded yet, which ends in `onLoaded` or, after one retry, in
   * `onFailed`. Does nothing while a try runs or once the set is loaded.
   */
  load(): void;
};

export function createScenePictures<Picture>({
  loadPicture,
  later,
  onLoaded,
  onFailed,
}: ScenePicturesDeps<Picture>): ScenePictures {
  const loaded = new Map<string, Picture>();
  let trying = false;
  const missing = () => HREFS.filter((href) => !loaded.has(href));
  // Waits for every request to end, so that the retry asks for all that failed at once.
  const askForMissing = () =>
    Promise.allSettled(
      missing().map(async (href) => {
        loaded.set(href, await loadPicture(href));
      }),
    );
  const runTry = async () => {
    await askForMissing();
    if (missing().length > 0) {
      await new Promise<void>((resolve) => later(resolve, RETRY_WAIT_MS));
      await askForMissing();
    }
    // Before the call back, so that one that asks for a new try gets it.
    trying = false;
    if (missing().length > 0) onFailed();
    else onLoaded(loaded);
  };
  return {
    load() {
      if (trying || missing().length === 0) return;
      trying = true;
      void runTry();
    },
  };
}
