import { rejudgedFaults } from "./fault-marks.js";
import { expandedProgram } from "./program-functions.js";
import { withFirstChillRule } from "./understanding.js";
import { reconcileCounts, withProgramContent } from "./programs.js";
import { programById } from "./program-lookup.js";
import type { GameState, ProgramCopy } from "./types.js";

/**
 * The rule „Zawsze → Eksploruj” written as D-123 gives, for the first chill and for the step of the
 * first rule of the tutorial (D-482) alike: into the program of `copy` and its base, and into the
 * program the copy belongs to while that program is on the list, whose content revision then rises
 * (D-442); the counts of the rules are reconciled and the entries of their faults judged by the copy
 * written. Returns the state without its map run changed and the copy written, which the caller puts
 * where it keeps its copy. Inputs are not changed.
 */
export function withFirstRuleWritten(
  state: GameState,
  copy: ProgramCopy,
): { state: GameState; copy: ProgramCopy } {
  const written = withFirstChillRule(copy.program);
  const owner = programById(state.programs, copy.programId);
  const next = {
    ...state,
    ruleCounts: reconcileCounts(
      state.ruleCounts,
      expandedProgram(copy.program, copy.functions),
      expandedProgram(written, copy.functions),
    ),
    ...(owner && {
      programs: withProgramContent(
        state.programs,
        owner.id,
        withFirstChillRule(owner.program),
      ),
    }),
  };
  const writtenCopy = {
    ...copy,
    program: written,
    base: withFirstChillRule(copy.base),
  };
  const run = next.run && { ...next.run, copy: writtenCopy };
  const { ruleFaults } = rejudgedFaults({ ...next, run });
  return { state: { ...next, ruleFaults }, copy: writtenCopy };
}
