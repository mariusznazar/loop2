/**
 * Gathering in the scene of a map run: which prop belongs to which resource, the bending of the mage
 * and its side, and the effect of a gathering's end. Pure; nothing runs when the module is imported.
 */
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import {
  SCENE,
  SCENE_DUST,
  SCENE_EFFECTS,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import type { ScenePropSpot, SceneSpot } from "../sim/data/scene.js";
import type { GameEvent } from "../sim/run.js";
import type { GameMapRun, GameState } from "../sim/types.js";
import { spriteOf } from "./scene-sprite.js";
import type { ScenePlacedSprite, ScenePoint } from "./scene-sprite.js";

/** The prop of each resource that has one in the scene. */
export const PROPS: Partial<Record<ResourceId, ScenePropSpot>> = SCENE_PROPS;

/**
 * Whether the mage bends: it gathers, with „Zbierz” or „Obchód”, the whole action through, where the
 * badge stands too, so not while waiting, in combat or after an end of the map run.
 */
export function bendingOf(run: GameMapRun): boolean {
  const { current } = run;
  if (
    current === null ||
    current.activity.kind === "wait" ||
    run.death !== null ||
    run.completion !== null
  )
    return false;
  const kind = current.activity.action.kind;
  return kind === "gather" || kind === "patrol";
}

/** The way the mage faces while it bends: toward the prop of the resource it gathers, if it has one. */
export function bendFacingOf(run: GameMapRun): "right" | "left" | null {
  if (!bendingOf(run)) return null;
  const activity = run.current?.activity;
  if (activity === undefined || activity.kind !== "rule") return null;
  const { action } = activity;
  if (action.kind !== "gather" && action.kind !== "patrol") return null;
  return PROPS[action.resource]?.mageFaces ?? null;
}

/**
 * The actions whose end takes pieces out of the backpack (crafting, lighting, feeding, eating,
 * tending and putting a piece on the gear, D-458, and throwing a piece away, „Wyrzuć”, D-484).
 */
const USES_BACKPACK: ReadonlySet<string> = new Set([
  "craftCampfire",
  "lightCampfire",
  "lightItem",
  "feedCampfire",
  "eat",
  "craft",
  "tend",
  "equip",
  "drop",
]);

/**
 * The effect of the end of a gathering, an effect of an ordinary event (D-317): the icon of the
 * resource gathered flying from the prop, or from the mage's feet where the resource has none, to the
 * mage's body, or the cloud of dust of a miss, standing at the prop or at the feet.
 */
export type SceneEffect =
  | { kind: "flight"; href: string; from: ScenePoint; to: ScenePoint }
  | { kind: "dust"; sprite: ScenePlacedSprite };

/**
 * The effect the end of a gathering shows, from the game state of the previous reading, the state of
 * this one and the events the simulation returned with it (D-04), the mage standing with its frame's
 * left edge at `mageX`; null where the reading shows none. The scene has no event of a hit or a
 * miss, so the backpack tells: a gathering that put a piece of its resource into it hit, and „Zbierz”
 * that put none missed (D-66). „Obchód” never shows a miss. A reading of a map run started has no
 * previous reading of it, and a reading that carries more than one end of a gathering, as after a tab
 * left in the background, carries effects that are all overdue, so it shows none (D-317); nor does a
 * reading in which an action that takes pieces out of the backpack also ended, since the backpack's
 * net change then tells nothing of the gathering.
 */
export function sceneEffect(
  before: GameState,
  after: GameState,
  events: readonly GameEvent[],
  mageX: number,
): SceneEffect | null {
  const run = after.run;
  const was = before.run;
  if (run === null || was === null) return null;
  if (events.some((e) => e.kind === "mapRunStarted")) return null;
  if (run.character.id !== was.character.id) return null;
  const ends = events.flatMap((e) => {
    if (e.kind !== "activityFinished" || e.activity.kind !== "rule") return [];
    const { action } = e.activity;
    return action.kind === "gather" || action.kind === "patrol" ? [action] : [];
  });
  if (ends.length !== 1) return null;
  // The end of an action that takes pieces out of the backpack in the same reading leaves only a net
  // change to read, which no longer tells whether the gathering hit.
  const spent = events.some(
    (e) =>
      e.kind === "activityFinished" &&
      e.activity.kind === "rule" &&
      USES_BACKPACK.has(e.activity.action.kind),
  );
  if (spent) return null;
  const { kind, resource } = ends[0];
  const gained =
    run.character.backpack[resource] > was.character.backpack[resource];
  if (!gained && kind === "patrol") return null;
  const prop: SceneSpot | undefined = PROPS[resource];
  const feet = {
    x: mageX + SCENE_EFFECTS.feet.x,
    y: SCENE.groundLine - SCENE_EFFECTS.feet.up,
  };
  if (!gained) {
    const middle =
      prop === undefined ? feet.x : prop.place.x + prop.picture.width / 2;
    const sink = SCENE_EFFECTS.dustSink;
    return {
      kind: "dust",
      sprite: {
        ...spriteOf(SCENE_DUST),
        x: middle - SCENE_DUST.width / 2,
        y: (prop === undefined ? SCENE.groundLine : prop.place.y) + sink,
      },
    };
  }
  return {
    kind: "flight",
    href: `/icons/${RESOURCES[resource].icon}.svg`,
    from:
      prop === undefined
        ? feet
        : {
            x: prop.place.x + prop.picture.width / 2,
            y: prop.place.y - prop.picture.height / 2,
          },
    to: {
      x: mageX + SCENE_EFFECTS.body.x,
      y: SCENE.groundLine - SCENE_EFFECTS.body.up,
    },
  };
}
