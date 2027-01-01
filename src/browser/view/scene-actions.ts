/**
 * Where an action leads the character in the scene of a map run or a journey. Pure; nothing runs when the module
 * is imported.
 */
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS } from "../sim/data/items.js";
import {
  SCENE,
  SCENE_FED,
  SCENE_FIRE,
  SCENE_FURNACE,
  SCENE_PROPS,
} from "../sim/data/scene.js";
import type { ScenePropPlace } from "../sim/data/scene.js";
import { standsOnFedTile } from "../sim/fed.js";
import type { ShownRun } from "../sim/types.js";

/**
 * Where the mage goes: to a place, or nowhere, where it stays as the scene had it before. `faces` is
 * the way it faces at the place, where the place alone says it; at the prop of a resource the play
 * says whether it turns to the prop, which has two sides.
 */
export type MageGoal =
  | { kind: "stays" }
  | {
      kind: "at";
      place: { x: number; y: number };
      faces?: ScenePropPlace["mageFaces"];
    };

const STAYS: MageGoal = { kind: "stays" };

/** The mage's place on the ground line, at the left edge given, and the way it faces there. */
function at(x: number, faces?: ScenePropPlace["mageFaces"]): MageGoal {
  const place = { x, y: SCENE.groundLine };
  return faces === undefined
    ? { kind: "at", place }
    : { kind: "at", place, faces };
}

/** The place where the furnace is worked at (D-720). */
function atFurnace(): MageGoal {
  return at(SCENE_FURNACE.mageAt, SCENE_FURNACE.mageFaces);
}

/**
 * Where the mage is at an activity with no place of its own: on the tile of those fed it goes beside
 * them and faces them (D-1097), elsewhere to `otherwise`.
 */
function withNoPlace(run: ShownRun, otherwise: MageGoal): MageGoal {
  return standsOnFedTile(run)
    ? at(SCENE_FED.mageAt, SCENE_FED.mageFaces)
    : otherwise;
}

/**
 * Where the mage goes at the current activity; in combat and after an end it stays, and so it does for
 * a kind of action none of the cases names, until the scene gives it a place of its own. Where it
 * would wait at the clearing or stay, `withNoPlace` says where it is.
 */
export function goalOf(run: ShownRun): MageGoal {
  const { current } = run;
  if (run.death !== null || run.completion !== null || current === null)
    return STAYS;
  const { activity } = current;
  if (activity.kind === "wait") return withNoPlace(run, at(SCENE.clearingX));
  const { action } = activity;
  switch (action.kind) {
    case "gather":
    case "patrol":
    case "chip":
    case "split":
      return at(SCENE_PROPS[action.resource].mageAt);
    case "craftCampfire":
    case "lightCampfire":
    case "flintCampfire":
    case "lanternCampfire":
    case "feedCampfire":
    case "dismantleCampfire":
    case "cookDish":
    case "cookPot":
      return at(SCENE_FIRE.mageAt, SCENE_FIRE.mageFaces);
    case "lightFurnace":
    case "feedFurnace":
    case "rekindleFurnace":
    case "reforge":
      return atFurnace();
    case "craft":
      // A thing whose recipe asks for no furnace is made where the mage stands.
      return ITEMS[action.item].recipe?.workplace === FURNACE.id
        ? atFurnace()
        : withNoPlace(run, STAYS);
    case "explore":
    case "wander":
    case "walkTo":
    case "walkToCampfire":
    case "walkToFurnace":
    case "walkToWanderers":
    case "walkToCamp":
      return at(SCENE.rightEdgeX, SCENE.rightEdgeFaces);
    default:
      return withNoPlace(run, STAYS);
  }
}
