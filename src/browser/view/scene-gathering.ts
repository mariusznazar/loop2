/**
 * Gathering in the scene of a map run or a journey: the side the prop of a resource lies on and the
 * effect of a gathering's end. Pure; nothing runs when the module is imported.
 */
import { actionPrice } from "../sim/action-price.js";
import { itemTargets } from "../sim/action-targets.js";
import { ACTIONS, type ActionDef } from "../sim/data/actions.js";
import type { DoingTarget } from "../sim/data/movements.js";
import { RESOURCES } from "../sim/data/resources.js";
import {
  SCENE,
  SCENE_DUST,
  SCENE_EFFECTS,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import type { ScenePropPlace, ScenePropSpot } from "../sim/data/scene.js";
import type { GameEvent } from "../sim/run.js";
import type { Action, GameState } from "../sim/types.js";
import { startsRun } from "./scene-fight.js";
import { spriteOf } from "./scene-sprite.js";
import type { ScenePlacedSprite, ScenePoint } from "./scene-sprite.js";
import type { IconLook } from "./icon-look.js";

/**
 * The two places at the prop of a doing's target, the one the mage goes to and the one across the prop;
 * null where the target has no prop.
 */
export function propPlaces(
  target: DoingTarget | null,
): readonly [ScenePropPlace, ScenePropPlace] | null {
  const props: Partial<Record<DoingTarget, ScenePropSpot>> = SCENE_PROPS;
  const spot = target === null ? undefined : props[target];
  return spot === undefined ? null : [spot, spot.across];
}

/**
 * The side the prop of a doing's target lies on for a mage whose frame has its left edge at `mageX`, as
 * the data give it; null where the target has no prop.
 */
export function propSide(
  target: DoingTarget | null,
  mageX: number,
): "right" | "left" | null {
  const places = propPlaces(target);
  if (places === null) return null;
  const [first, across] = places;
  return (mageX === across.mageAt ? across : first).mageFaces;
}

/**
 * Whether the end of an action of `kind` moves pieces of the backpack, so that the net change of a
 * reading no longer tells whether a gathering hit: its price with no skill bought takes pieces, or
 * it puts some in by making, putting back or giving back. An action of a fight takes none from the
 * backpack, and a gathering or a bringing is the change the effect reads.
 */
export function usesBackpack(kind: Action["kind"]): boolean {
  const { combat, addsToBackpack }: ActionDef = ACTIONS[kind];
  if (combat !== undefined) return false;
  if (["makes", "putsBack", "returns"].includes(addsToBackpack)) return true;
  // The price of the bare verb too: a verb with no item target takes its pieces with none.
  return [undefined, ...itemTargets(kind)].some(
    (item) => actionPrice(kind, {}, item).pieces.length > 0,
  );
}

/**
 * The effect of the end of a gathering, an effect of an ordinary event (D-317): the icon of the
 * resource gathered flying from its prop to the mage's body, or the cloud of dust of a miss, standing at
 * the prop.
 */
export type SceneEffect =
  | { kind: "flight"; look: IconLook; from: ScenePoint; to: ScenePoint }
  | { kind: "dust"; sprite: ScenePlacedSprite };

/**
 * The effect the end of a gathering shows, from the game state of the previous reading, the state of
 * this one and the events the simulation returned with it (D-04), the mage standing with its frame's
 * left edge at `mageX`; null where the reading shows none. The scene has no event of a hit or a
 * miss, so the backpack tells: a gathering that put a piece of its resource into it hit, and „Zbierz” or
 * „Odłup” that put none missed (D-66). „Obchód” never shows a miss, and „Przywołaj”, which brings its piece as
 * a gathering does, shows a flight only (D-365). A reading of a run started has no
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
  if (startsRun(events)) return null;
  if (run.character.id !== was.character.id) return null;
  const ends = events.flatMap((e) => {
    if (e.kind !== "activityFinished" || e.activity.kind !== "rule") return [];
    const { action } = e.activity;
    return action.kind === "gather" ||
      action.kind === "patrol" ||
      action.kind === "summon" ||
      action.kind === "chip" ||
      action.kind === "split"
      ? [action]
      : [];
  });
  if (ends.length !== 1) return null;
  // The end of an action that takes pieces out of the backpack in the same reading leaves only a net
  // change to read, which no longer tells whether the gathering hit.
  const spent = events.some(
    (e) =>
      e.kind === "activityFinished" &&
      e.activity.kind === "rule" &&
      usesBackpack(e.activity.action.kind),
  );
  if (spent) return null;
  const { kind, resource } = ends[0];
  const gained =
    run.character.backpack[resource] > was.character.backpack[resource];
  // A miss is shown for „Zbierz” and „Odłup”: „Obchód” never shows one, „Przywołaj” has no miss (D-365),
  // and „Rozłup” brings its pieces at once, so it shows none (D-366).
  if (!gained && kind !== "gather" && kind !== "chip") return null;
  const { place, picture } = SCENE_PROPS[resource];
  const middle = place.x + picture.width / 2;
  if (!gained)
    return {
      kind: "dust",
      sprite: {
        ...spriteOf(SCENE_DUST),
        x: middle - SCENE_DUST.width / 2,
        y: place.y + SCENE_EFFECTS.dustSink,
      },
    };
  return {
    kind: "flight",
    look: { icon: RESOURCES[resource].icon },
    from: { x: middle, y: place.y - picture.height / 2 },
    to: {
      x: mageX + SCENE_EFFECTS.body.x,
      y: SCENE.groundLine - SCENE_EFFECTS.body.up,
    },
  };
}
