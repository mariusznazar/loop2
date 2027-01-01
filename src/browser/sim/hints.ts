import {
  HINTS,
  type HintDef,
  type HintId,
  type HintMoment,
  type HintPath,
  type HintStep,
  type HintText,
} from "./data/hints.js";
import { mapRun } from "./outing.js";
import type { GameState } from "./types.js";

/** The windows that introduce the archetypes met on a map, in the order of the data (D-1019). */
export const ARCHETYPE_WINDOWS: readonly HintId[] = (
  Object.keys(HINTS) as HintId[]
).filter((id) => (HINTS[id] as HintDef).moment.kind === "archetypeMet");

/**
 * The runs of a text of a window of `moment` that stand in the game: all but those on the first tool,
 * which stand in the window of an archetype whose tool reached the chest (D-541, D-1019).
 */
export function standingText(
  text: HintText,
  moment: HintMoment,
  { toolsLeftBy }: Pick<GameState, "toolsLeftBy">,
): HintText {
  const left =
    moment.kind === "archetypeMet" && toolsLeftBy.includes(moment.archetype);
  return text.filter((part) => left || part.whereToolLeft !== true);
}

/**
 * The state with the hint counted as shown: the hint comes once, after those already shown, and a
 * state that holds it already keeps its list. The state given is left as it was (D-482, D-04).
 */
export function markHintShown(state: GameState, id: HintId): GameState {
  const { shown } = state.hints;
  return {
    ...state,
    hints: {
      ...state.hints,
      shown: shown.includes(id) ? [...shown] : [...shown, id],
    },
  };
}

/**
 * The state with the hints brought back: none counts as shown, and the player's bringing back is
 * recorded. A map run that carries the mark of the tutorial's pause loses it, so after a reload the
 * window of the first map run does not stand on it; the pause itself stays. The state given is left as
 * it was (D-482, D-280, D-519, D-04).
 */
export function restoreHints(state: GameState): GameState {
  const run = mapRun(state);
  return {
    ...state,
    hints: { shown: [], restored: true },
    ...(run?.pausedForTutorial && {
      run: { ...run, pausedForTutorial: false },
    }),
  };
}

/**
 * The steps of a path that stand for this copy, in order: the step marked for a copy with no rule stands
 * only where the copy holds none, so the counter of the first map run is 7 there and 6 elsewhere (D-482).
 */
export function standingSteps(
  path: HintPath,
  copyHasRule: boolean,
): readonly HintStep[] {
  return path.steps.filter(
    (step) => step.only !== "copyWithoutRule" || !copyHasRule,
  );
}
