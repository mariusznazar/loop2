/**
 * The pictures of the scene and the loading of them (D-550, D-552): one common set, of what every map
 * shows, a fight's among them, and one set for each kind of place. A map needs the common set and that
 * of its kind. Each picture is fetched once and kept. The still picture of a kind comes with the code
 * of the game and is in no set.
 */
import {
  SCENE_CREATURES,
  SCENE_DUST,
  SCENE_FED,
  SCENE_FIRE,
  SCENE_FURNACE,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import { ARCHETYPE_FIGURES } from "../sim/data/figures.js";
import type { Figure, PictureCell } from "../sim/data/figures.js";
import { WEAPON_THINGS } from "../sim/data/held-things.js";
import type { ScenePicture } from "../sim/data/scene.js";
import { ARCHETYPE_LAYERS } from "../sim/data/worn-things.js";
import type {
  ArchetypeLayers,
  LayerPictures,
} from "../sim/data/worn-things.js";
import { CREATURE_POSES } from "../sim/data/creature-movements.js";
import { EFFECT_SIGNS, SPELL_PICTURES } from "../sim/data/fight-effects.js";
import { SCENE_KINDS } from "../sim/data/scene-landscape.js";
import type { SceneKind } from "../sim/data/scene-landscape.js";
import { GAME_MOVEMENTS, playedMovements } from "./scene-movement.js";
import type { MovementData } from "./scene-movement.js";
import { spriteOf } from "./scene-sprite.js";

const RETRY_WAIT_MS = 3000;

/** The pictures the scene of every map draws from finished frames or a still drawing. */
const SHEET_PICTURES: readonly ScenePicture[] = [
  ...Object.values(SCENE_CREATURES).flatMap((sheets) =>
    Object.values<ScenePicture>(sheets),
  ),
  ...Object.values(SCENE_PROPS).map((prop) => prop.picture),
  SCENE_FIRE.picture,
  SCENE_FIRE.low.picture,
  SCENE_FURNACE.picture,
  ...Object.values(SCENE_FED.backgrounds)
    .flat()
    .map((spot) => spot.picture),
  ...Object.values(SCENE_FED.people).map((spot) => spot.picture),
  SCENE_DUST,
];

/** The pictures of every drawing of every part the figures draw apart, the torso's among them. */
export const partPictures = (figures: readonly Figure[]) =>
  figures.flatMap(({ torso, parts }) =>
    [
      ...Object.values<PictureCell>(torso),
      ...Object.values(parts).flatMap((drawings) =>
        drawings === null ? [] : Object.values<PictureCell>(drawings),
      ),
    ].map(({ picture }) => picture),
  );

type Layers = Readonly<Record<string, ArchetypeLayers>>;

/** Every layer of one archetype, also those of the items no outfit of the moment wears. */
export const layersOfArchetype = ({
  body,
  start,
  worn,
}: ArchetypeLayers): LayerPictures[] => [
  body,
  ...Object.values(start),
  ...Object.values(worn),
];

/** One of the two pictures of every layer of every character, worn now or not. */
const layerPictures = (layers: Layers, of: keyof LayerPictures) =>
  Object.values(layers)
    .flatMap(layersOfArchetype)
    .map((layer) => layer[of]);

/** The pictures of the weapons and of the pickaxes, which stand wherever a character does (D-711). */
export const WEAPON_PICTURES: readonly ScenePicture[] = Object.values(
  WEAPON_THINGS,
).flatMap((thing) => thing?.picture ?? []);

/** The pictures with each file once. */
export const onceByFile = (
  pictures: readonly ScenePicture[],
): ScenePicture[] => [
  ...new Map(pictures.map((picture) => [picture.file, picture])).values(),
];

/** The data of a fight that bring pictures of their own. */
export type FightPictureData = {
  poses: Readonly<Record<string, ScenePicture>>;
  spells: Readonly<
    Partial<
      Record<
        string,
        {
          steady: { picture: ScenePicture };
          flash: { picture: ScenePicture };
        }
      >
    >
  >;
  signs: Readonly<Record<string, { picture: ScenePicture }>>;
};

const GAME_FIGHT: FightPictureData = {
  poses: CREATURE_POSES,
  spells: SPELL_PICTURES,
  signs: EFFECT_SIGNS,
};

/** The poses of the animals and the pictures of the spells and the signs. */
const fightPictures = ({ poses, spells, signs }: FightPictureData) => [
  ...Object.values(poses),
  ...Object.values(spells).flatMap((spell) =>
    spell === undefined ? [] : [spell.steady.picture, spell.flash.picture],
  ),
  ...Object.values(signs).map(({ picture }) => picture),
];

/**
 * The pictures the scene of every map needs for these data, whatever its kind of place, each file once. The
 * frames of every layer, the weapons and the pickaxes are among them, so that no map opens with a figure half
 * dressed or with what its hand wields still to come. While a play names a described movement, they also
 * hold the parts of these figures and of every layer and the other things that end up in a hand; otherwise
 * none of these is asked for, so that no picture nothing shows can stop the scene (D-711, D-552).
 */
export function picturesOfScene(
  { movements, plays, things }: MovementData,
  figures: Readonly<Record<string, Figure>>,
  fight: FightPictureData = GAME_FIGHT,
  layers: Layers = ARCHETYPE_LAYERS,
): ScenePicture[] {
  const played = playedMovements(movements, plays, things);
  const described =
    played.length === 0
      ? []
      : [
          ...partPictures(Object.values(figures)),
          ...layerPictures(layers, "parts"),
          ...played.flatMap(({ held }) =>
            Object.values(held).flatMap((id) => things[id]?.picture ?? []),
          ),
        ];
  return onceByFile([
    ...SHEET_PICTURES,
    ...layerPictures(layers, "frames"),
    ...WEAPON_PICTURES,
    ...fightPictures(fight),
    ...described,
  ]);
}

const COMMON_PICTURES = picturesOfScene(GAME_MOVEMENTS, ARCHETYPE_FIGURES);

const picturesOfKind = (kind: SceneKind): readonly ScenePicture[] => [
  ...Object.values(kind.pictures),
  kind.ground,
];

/** Every picture the scene may load; the drawings page is held to show each of them (D-600). */
export const SCENE_PICTURES: readonly ScenePicture[] = [
  ...COMMON_PICTURES,
  ...Object.values(SCENE_KINDS).flatMap(picturesOfKind),
];

const hrefsOf = (pictures: readonly ScenePicture[]) =>
  pictures.map((picture) => spriteOf(picture).href);

const COMMON_HREFS = hrefsOf(COMMON_PICTURES);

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
  /** All that a map of `kind` needs has come. */
  onLoaded: (kind: SceneKind) => void;
  onFailed: (kind: SceneKind) => void;
};

export type ScenePictures<Picture> = {
  /**
   * Starts a try for the pictures a map of `kind` still lacks, which ends in `onLoaded` or, after one
   * retry, in `onFailed`. Does nothing while such a try runs or once they are all loaded.
   */
  load(kind: SceneKind): void;
  /**
   * Once a map of `kind` has all it needs: the pictures loaded, each under its URL, the `href` of a
   * sprite of the scene. Null until then.
   */
  of(kind: SceneKind): ReadonlyMap<string, Picture> | null;
};

export function createScenePictures<Picture>({
  loadPicture,
  later,
  onLoaded,
  onFailed,
}: ScenePicturesDeps<Picture>): ScenePictures<Picture> {
  const loaded = new Map<string, Picture>();
  /** The requests on their way, so that two kinds ask for a picture of the common set once. */
  const requests = new Map<string, Promise<void>>();
  const trying = new Set<SceneKind>();

  const missing = (kind: SceneKind) =>
    [...COMMON_HREFS, ...hrefsOf(picturesOfKind(kind))].filter(
      (href) => !loaded.has(href),
    );
  const request = (href: string): Promise<void> => {
    let asked = requests.get(href);
    if (asked === undefined) {
      const fetch = async () => {
        loaded.set(href, await loadPicture(href));
      };
      // Forgotten only after it is kept here, also where the loader throws at once.
      asked = fetch().finally(() => requests.delete(href));
      requests.set(href, asked);
    }
    return asked;
  };
  // Waits for every request to end, so that the retry asks for all that failed at once.
  const askForMissing = (kind: SceneKind) =>
    Promise.allSettled(missing(kind).map(request));
  const runTry = async (kind: SceneKind) => {
    await askForMissing(kind);
    if (missing(kind).length > 0) {
      await new Promise<void>((resolve) => later(resolve, RETRY_WAIT_MS));
      await askForMissing(kind);
    }
    // Before the call back, so that one that asks for a new try gets it.
    trying.delete(kind);
    if (missing(kind).length > 0) onFailed(kind);
    else onLoaded(kind);
  };
  return {
    load(kind) {
      if (trying.has(kind) || missing(kind).length === 0) return;
      trying.add(kind);
      void runTry(kind);
    },
    of: (kind) => (missing(kind).length === 0 ? loaded : null),
  };
}
