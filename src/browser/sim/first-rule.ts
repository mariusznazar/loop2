import { withFirstChillRule } from "./understanding.js";
import {
  programById,
  reconcileCounts,
  withProgramContent,
} from "./programs.js";
import type { GameState, ProgramCopy } from "./types.js";

/**
 * The rule „Zawsze → Eksploruj” written as D-123 gives, for the first chill and for the step of the
 * first rule of the tutorial (D-482) alike: into the program of `copy` and its base, and into the
 * program the copy belongs to while that program is on the list, whose content revision then rises
 * (D-442); the counts of the rules are reconciled. Returns the state without its map run changed and
 * the copy written, which the caller puts where it keeps its copy. Inputs are not changed.
 */
export function withFirstRuleWritten(
  state: GameState,
  copy: ProgramCopy,
): { state: GameState; copy: ProgramCopy } {
  const written = withFirstChillRule(copy.program);
  const owner = programById(state.programs, copy.programId);
  return {
    state: {
      ...state,
      ruleCounts: reconcileCounts(state.ruleCounts, copy.program, written),
      ...(owner && {
        programs: withProgramContent(
          state.programs,
          owner.id,
          withFirstChillRule(owner.program),
        ),
      }),
    },
    copy: { ...copy, program: written, base: withFirstChillRule(copy.base) },
  };
}
