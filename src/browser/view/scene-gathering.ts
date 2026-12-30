/**
 * Gathering in the scene of a map run: the side the prop of a resource lies on and the effect of a
 * gathering's end. Pure; nothing runs when the module is imported.
 */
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
import type { GameState } from "../sim/types.js";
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
 * The actions whose end takes pieces out of the backpack (crafting, lighting, feeding a fire or those
 * fed, eating, tending and putting a piece on the gear, D-458, and throwing a piece away, „Wyrzuć”,
 * D-484; mending with „Napraw”, lighting with the flint, „Skrzesaj — ognisko” and
 * „Skrzesaj — {rzecz}”, and sharpening and patching, „Naostrz” and „Załataj”, D-561, which take their
 * pieces from the backpack as well;
 * lighting with the lantern, „Rozpal latarenką — ognisko”, which takes its sticks from it too; the
 * two cookings, „Ugotuj” and „Ugotuj w garnku”, which take their pieces and put their portions into it;
 * the four „Zaklnij”, each of which takes a wolf's fang; taking a campfire apart, „Rozbierz — ognisko”,
 * D-367, which puts sticks into it; lighting, feeding and rekindling the furnace; and „Przekuj”, which
 * takes a weapon and puts ore into it).
 */
const USES_BACKPACK: ReadonlySet<string> = new Set([
  "craftCampfire",
  "lightCampfire",
  "flintCampfire",
  "lanternCampfire",
  "cookDish",
  "cookPot",
  "lightItem",
  "flintItem",
  "feedCampfire",
  "eat",
  "feed",
  "craft",
  "tend",
  "equip",
  "drop",
  "repair",
  "sharpen",
  "patch",
  "dismantleCampfire",
  "lightFurnace",
  "feedFurnace",
  "rekindleFurnace",
  "reforge",
  "enchantFlame",
  "enchantEmber",
  "enchantFrost",
  "enchantWarmth",
]);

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
 * a gathering does, shows a flight only (D-365). A reading of a map run started has no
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
      USES_BACKPACK.has(e.activity.action.kind),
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
