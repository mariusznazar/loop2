import { BALANCE } from "./data/balance.js";
import { campfiresStarted } from "./cooking.js";
import { neighbours, tileAt } from "./hex.js";
import { chooseActivity } from "./program.js";
import { nextRandom } from "./random.js";
import { actionMinutes, actionTarget, dataMinutes } from "./skills.js";
import { skillsOn } from "./understanding.js";
import { campfireTarget, furnaceTarget, walkTarget } from "./walk-targets.js";
import type {
  Activity,
  CurrentActivity,
  Hex,
  MapRun,
  Program,
} from "./types.js";

/** The event a started activity leaves: its minute, the activity and the step it takes, if any. */
export type ActivityStartedEvent = {
  kind: "activityStarted";
  minute: number;
  activity: Activity;
  stepTo: Hex | null;
};

/**
 * Chooses the next activity at the run's minute with the given program and starts it.
 * Only a started Wędruj draws, once, from the wander generator. The pick and the minutes read the
 * character's skills as the map of the map run lets them act (D-120).
 */
export function startActivity(
  run: Omit<MapRun, "current">,
  program: Program,
): {
  current: CurrentActivity;
  wanderRandom: number;
  campfires: MapRun["campfires"];
  event: ActivityStartedEvent;
} {
  const skills = skillsOn(run.character.skills, run.mapId);
  const acting = { ...run, character: { ...run.character, skills } };
  const activity = chooseActivity(acting, program);
  let wanderRandom = run.wanderRandom;
  let campfires = run.campfires;
  let stepTo: Hex | null = null;
  let minutes: number = BALANCE.waitMinutes;

  if (activity.kind === "rule") {
    const action = activity.action;
    switch (action.kind) {
      case "wander": {
        const around = neighbours(run.tiles, run.character.at);
        const unrevealed = around.filter((tile) => !tile.revealed);
        const candidates = unrevealed.length > 0 ? unrevealed : around;
        const draw = nextRandom(run.wanderRandom);
        wanderRandom = draw.state;
        const target = candidates[Math.floor(draw.value * candidates.length)];
        stepTo = { ...target.at };
        minutes = target.stepMinutes;
        break;
      }
      case "walkTo":
      case "walkToCampfire":
      case "walkToFurnace": {
        const target =
          action.kind === "walkTo"
            ? walkTarget(acting, action.resource)
            : action.kind === "walkToCampfire"
              ? campfireTarget(acting)
              : furnaceTarget(acting);
        const next = target!.next;
        stepTo = { ...next };
        minutes = tileAt(run.tiles, next)!.stepMinutes;
        break;
      }
      case "explore":
      case "gather":
      case "patrol":
      case "drop":
      case "craftCampfire":
      case "lightCampfire":
      case "dismantleCampfire":
      case "lightItem":
      case "flintCampfire":
      case "flintItem":
      case "lanternCampfire":
      case "feedCampfire":
      case "lightFurnace":
      case "feedFurnace":
      case "rekindleFurnace":
      case "reforge":
      case "tend":
      case "equip":
      case "repair":
      case "sharpen":
      case "patch":
      case "wrap":
      case "sense":
      case "renew":
      case "greatRenewal":
      case "summon":
      case "enchantFlame":
      case "enchantEmber":
      case "enchantFrost":
      case "enchantWarmth":
      case "craft":
      case "eat":
      case "chip":
      case "split":
        minutes = dataMinutes(action)!;
        break;
      case "cookDish":
      case "cookPot":
        // A start on the embers of a campfire that does not burn uses them here, not at the landing (D-1024).
        campfires = campfiresStarted(acting, action);
        minutes = dataMinutes(action)!;
        break;
    }
    minutes = actionMinutes(
      minutes,
      action.kind,
      skills,
      actionTarget(action),
      run.character,
    );
  }

  const current: CurrentActivity = {
    activity,
    startMinute: run.minute,
    endMinute: run.minute + minutes,
    stepTo,
  };
  return {
    current,
    wanderRandom,
    campfires,
    event: {
      kind: "activityStarted",
      minute: run.minute,
      activity,
      stepTo: stepTo && { ...stepTo },
    },
  };
}
