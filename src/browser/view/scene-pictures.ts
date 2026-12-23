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
import type { ScenePicture } from "../sim/data/scene.js";
import {
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../sim/data/scene-landscape.js";
import { spriteOf } from "./scene-sprite.js";

const RETRY_WAIT_MS = 3000;

/** Every picture the scene loads; the drawings page is held to show each of them (D-600). */
export const SCENE_PICTURES: readonly ScenePicture[] = [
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
