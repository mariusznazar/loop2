import { movesCharacter, type MoveAction } from "./action-kinds.js";
import { BALANCE } from "./data/balance.js";
import { campfiresStarted } from "./cooking.js";
import { neighbours, tileAt } from "./hex.js";
import { chooseActivity } from "./program.js";
import { nextRandom } from "./random.js";
import { actionMinutes, actionTarget, dataMinutes } from "./skills.js";
import { skillsHere } from "./surroundings.js";
import {
  campfireTarget,
  fedTarget,
  furnaceTarget,
  walkTarget,
} from "./walk-targets.js";
import { namedResources } from "./walk-things.js";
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

/** The tile a move steps onto, the minutes that tile takes and the wander generator after the choice. */
type Step = { stepTo: Hex; minutes: number; wanderRandom: number };

function stepOnto(run: Omit<MapRun, "current">, next: Hex): Step {
  return {
    stepTo: { ...next },
    minutes: tileAt(run.tiles, next)!.stepMinutes,
    wanderRandom: run.wanderRandom,
  };
}

/** The first step of `action`, which can start in `run`, so what it walks to is there. */
function stepOf(run: Omit<MapRun, "current">, action: MoveAction): Step {
  switch (action.kind) {
    case "wander": {
      const around = neighbours(run.tiles, run.character.at);
      const unrevealed = around.filter((tile) => !tile.revealed);
      const candidates = unrevealed.length > 0 ? unrevealed : around;
      const draw = nextRandom(run.wanderRandom);
      const target = candidates[Math.floor(draw.value * candidates.length)];
      return { ...stepOnto(run, target.at), wanderRandom: draw.state };
    }
    case "walkTo":
      return stepOnto(run, walkTarget(run, namedResources(action))!.next);
    case "walkToCampfire":
      return stepOnto(run, campfireTarget(run)!.next);
    case "walkToFurnace":
      return stepOnto(run, furnaceTarget(run)!.next);
    case "walkToWanderers":
      return stepOnto(run, fedTarget(run)!.next);
  }
}

/**
 * Chooses the next activity at the run's minute with the given program and starts it.
 * Only a started Wędruj draws, once, from the wander generator. The pick and the minutes read the
 * character's skills as the place where it stands lets them act (D-120).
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
  const skills = skillsHere(run);
  const acting = { ...run, character: { ...run.character, skills } };
  const activity = chooseActivity(acting, program);
  let step: Step | null = null;
  let campfires = run.campfires;
  let minutes: number = BALANCE.waitMinutes;

  if (activity.kind === "rule") {
    const action = activity.action;
    if (movesCharacter(action)) step = stepOf(acting, action);
    // A start on the embers of a campfire that does not burn uses them here, not at the landing (D-1024).
    campfires = campfiresStarted(acting, action);
    minutes = actionMinutes(
      step?.minutes ?? dataMinutes(action)!,
      action.kind,
      skills,
      actionTarget(action),
      run.character,
    );
  }
  const stepTo = step?.stepTo ?? null;

  const current: CurrentActivity = {
    activity,
    startMinute: run.minute,
    endMinute: run.minute + minutes,
    stepTo,
  };
  return {
    current,
    wanderRandom: step?.wanderRandom ?? run.wanderRandom,
    campfires,
    event: {
      kind: "activityStarted",
      minute: run.minute,
      activity,
      stepTo: stepTo && { ...stepTo },
    },
  };
}
