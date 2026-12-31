/**
 * The reason a rule of the copy of a map run cannot start, as the program shows it: in the row of the
 * rule, in the folded row of a function and under the sentence of the open editing (D-308, D-310, D-1371,
 * D-1373), one judging for the three. It draws nothing and nothing runs when the module is imported.
 */
import { filledRule, unfitRules } from "../sim/function-variables.js";
import {
  goneInCondition,
  goneRuleReason,
  isGonePart,
  passedOverPart,
} from "../sim/gone-parts.js";
import {
  expandedProgram,
  innerRuleOf,
  isFunctionUse,
} from "../sim/program-functions.js";
import type { RuleJudgement } from "../sim/program.js";
import { judgedRow, ruleSigns, type RuleSigns } from "../sim/run-readouts.js";
import type {
  FunctionUse,
  GameState,
  GroupId,
  Program,
  ProgramFunction,
  ProgramKind,
  ProgramRule,
  RuleId,
} from "../sim/types.js";
import { valuePieces } from "./variable-words.js";

/**
 * The reason of a plain rule or of a rule of a function, `filled` with the values of its use and judged
 * under the number `id`. The words of a gone part already stand in the line, so the reason they give is
 * not repeated (D-547); a thing of the use that does not fit leaves no words there, so its reason stands
 * always (D-310). The rule whose action goes on names no reason, so it does not say at once that it runs
 * and cannot start; the reason stands again once the action has ended (D-308).
 */
export function ruleReason(
  signs: RuleSigns | null,
  id: RuleId,
  filled: ProgramRule,
): string | null {
  const passed = goneRuleReason(filled);
  if (passed === null)
    return signs === null || signs.running === id
      ? null
      : (signs.judgement.rules[id]?.reason ?? null);
  const gone =
    goneInCondition(filled.condition).length > 0 ||
    (isGonePart(filled.action) &&
      passedOverPart(filled.action).cause === "gone");
  return gone ? null : passed;
}

/** Whether the rule numbered `id` in the expanded program is one of the function used by the rule `user`. */
export const ruleOfUse = (user: RuleId, id: RuleId | null): boolean =>
  id !== null && innerRuleOf(id)?.user === user;

/**
 * The reason of the folded row of `rule`, a use of `held` judged as `judged`. A thing that does not fit
 * stands in sight, whatever the function does (D-310); a gone value already stands in the row in its
 * words (D-547), and a use whose rule is under way is the running row, so it names no reason (D-308).
 */
export function useReason(
  signs: RuleSigns | null,
  rule: ProgramRule,
  held: ProgramFunction | undefined,
  judged: RuleJudgement | undefined,
  programKind: ProgramKind,
): string | null {
  const use = isFunctionUse(rule.action) ? rule.action : null;
  const shown = held === undefined || use === null ? null : { held, use };
  const unfit = shown && unfitRules(shown.held, shown.use)[0]?.reason;
  if (unfit) return unfit;
  if (signs !== null && ruleOfUse(rule.id, signs.running)) return null;
  const reason = judged?.reason ?? null;
  const values =
    shown === null
      ? []
      : valuePieces(shown.held, shown.use, programKind, false);
  return values.some((piece) => piece.gone && piece.text === reason)
    ? null
    : reason;
}

/**
 * The reason of the rule open in the editing of the copy of the map run (D-1371): that of its row, folded
 * where it uses a function; null for a rule with none, for the condition of a group and with no map run.
 * `within` is the function that holds the rule, with the use it was opened from; null for a rule of the
 * program.
 */
export function openRuleReason(
  state: GameState,
  { groupId, ruleId }: { groupId: GroupId; ruleId: RuleId | null },
  within: {
    program: Program;
    held: ProgramFunction;
    use: FunctionUse | null;
  } | null,
): string | null {
  const signs = ruleSigns(state);
  if (state.run === null || signs === null) return null;
  const { program, functions } = state.run.copy;
  const rule = (within?.program ?? program).groups
    .flatMap(({ rules }) => rules)
    .find((each) => each.id === ruleId);
  if (rule === undefined) return null;
  const { action } = rule;
  if (isFunctionUse(action)) {
    const expanded = expandedProgram(program, functions);
    return useReason(
      signs,
      rule,
      functions?.find((each) => each.id === action.use),
      judgedRow(rule, groupId, expanded, signs.judgement),
      "map",
    );
  }
  const filled =
    within === null || within.use === null
      ? rule
      : filledRule(rule, within.held, within.use);
  return ruleReason(signs, rule.id, filled);
}
