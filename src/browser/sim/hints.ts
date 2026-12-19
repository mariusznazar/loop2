import type { HintId, HintPath, HintStep } from "./data/hints.js";
import type { GameState } from "./types.js";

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
 * recorded. The state given is left as it was (D-482, D-280, D-04).
 */
export function restoreHints(state: GameState): GameState {
  return {
    ...state,
    hints: { shown: [], restored: true },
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
