/**
 * Where an action leads the character in the scene of a map run. Pure; nothing runs when the module
 * is imported.
 */
import { SCENE, SCENE_FIRE } from "../sim/data/scene.js";
import type { GameMapRun } from "../sim/types.js";
import { PROPS } from "./scene-gathering.js";

/** Where the mage goes: to a place, or nowhere, where it stays as the scene had it before. */
export type MageGoal =
  { kind: "stays" } | { kind: "at"; place: { x: number; y: number } };

const STAYS: MageGoal = { kind: "stays" };

/** The mage's place on the ground line, at the left edge given. */
function at(x: number): MageGoal {
  return { kind: "at", place: { x, y: SCENE.groundLine } };
}

/**
 * Where the mage goes at the current activity; in combat and after an end it stays, and so it does for
 * a kind of action none of the cases names, until the scene gives it a place of its own.
 */
export function goalOf(run: GameMapRun): MageGoal {
  const { current } = run;
  if (run.death !== null || run.completion !== null || current === null)
    return STAYS;
  const { activity } = current;
  if (activity.kind === "wait") return at(SCENE.clearingX);
  const { action } = activity;
  switch (action.kind) {
    case "gather":
    case "patrol": {
      const prop = PROPS[action.resource];
      return prop === undefined ? STAYS : at(prop.mageAt);
    }
    case "craftCampfire":
    case "lightCampfire":
    case "feedCampfire":
      return at(SCENE_FIRE.mageAt);
    case "explore":
    case "wander":
    case "walkTo":
    case "walkToCampfire":
      return at(SCENE.rightEdgeX);
    default:
      return STAYS;
  }
}
