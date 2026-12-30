/**
 * The part of the moments of the hints of the tutorial that the game state holds (D-482, D-04): the
 * band of a discovery, the band that names an item or an archetype, the chill, the copy changed, a program rule that
 * cannot start and the copy holding two program rules, each read without the word „pierwszy”. Each of
 * them is a moment of a manual map run that has not ended, so none holds on the screen of an ended one.
 * The moments of the visits, of the first map run, of the entry to Postać with the tab „Umiejętności”
 * and of a bracket in an editing are not the game state's: the tracker (`tutorial-tracker.ts`) takes
 * the visits from the registry of the screens, the first map run from the store, and the entry and the
 * editing from what the screens report; the advice of a common condition (D-810) comes from the program
 * panel the same way. Pure; nothing runs when the module is imported.
 */
import { BALANCE } from "../sim/data/balance.js";
import type { HintMoment } from "../sim/data/hints.js";
import { mapRunEnded } from "../sim/run-end.js";
import { ruleSigns, type RuleSigns } from "../sim/run-readouts.js";
import { goneRuleReason } from "../sim/gone-parts.js";
import {
  expandedProgram,
  innerRuleOf,
  isFunctionUse,
  useJudgement,
} from "../sim/program-functions.js";
import { copyHasUnsavedChanges } from "../sim/programs.js";
import { programById } from "../sim/program-lookup.js";
import type {
  GameMapRun,
  GameState,
  GroupId,
  Program,
  ProgramRule,
  RuleId,
} from "../sim/types.js";

/** The manual map run of `state` while it has not ended; null otherwise. */
function runGoingOn(state: GameState): GameMapRun | null {
  return state.run !== null && !mapRunEnded(state.run) ? state.run : null;
}

/** Whether a manual map run goes on in `state`: there is one, and it has not ended. */
export function mapRunGoesOn(state: GameState): boolean {
  return runGoingOn(state) !== null;
}

/** The program rules the copy of the map run of `state` holds, in all its rule groups; 0 without one. */
export function rulesInCopy(state: GameState): number {
  return (
    state.run?.copy.program.groups.reduce(
      (count, group) => count + group.rules.length,
      0,
    ) ?? 0
  );
}

/**
 * Whether the bar of the row of `rule`, of the group `groupId`, stands amber. A use of a function is
 * judged by the rules `expanded` holds in its place (D-1147), and by its own condition where that
 * holds a gone part, as its row is.
 */
function standsAmber(
  signs: RuleSigns,
  expanded: Program,
  groupId: GroupId,
  rule: ProgramRule,
): boolean {
  const { judgement, running } = signs;
  if (!isFunctionUse(rule.action))
    return judgement.rules[rule.id]?.bar === "blocked" && rule.id !== running;
  if (running !== null && innerRuleOf(running)?.user === rule.id) return false;
  if (goneRuleReason(rule) !== null)
    return judgement.groups[groupId] !== "unmet";
  return useJudgement(rule.id, expanded, judgement).bar === "blocked";
}

/**
 * The program rules of the copy whose bar stands amber in a map run that goes on, from the top: those
 * the judging of the pick finds unable to start (D-308), a rule outside the repertoire included, save
 * the rule whose action is being carried out while another wins, whose bar stands in `running` (D-527).
 * A rule of a rule group whose condition does not hold is judged as one whose condition does not hold,
 * so it is never among them. A use of a function is one rule of the copy.
 */
export function amberRules(state: GameState): RuleId[] {
  const run = runGoingOn(state);
  const signs = ruleSigns(state);
  if (run === null || signs === null) return [];
  const { program, functions } = run.copy;
  const expanded = expandedProgram(program, functions);
  return program.groups.flatMap((group) =>
    group.rules
      .filter((rule) => standsAmber(signs, expanded, group.id, rule))
      .map((rule) => rule.id),
  );
}

/**
 * Whether `moment`, one the game state holds, lasts in `state`; null for a moment the game state does
 * not hold. The moment of a program rule that cannot start lasts while any bar of the copy stands
 * amber (D-527); the moment of a changed copy holds only while the copy's program is on the list, since
 * a copy whose program is gone has no „Zapisz w programie” (D-168).
 */
export function stateMomentLasts(
  moment: HintMoment,
  state: GameState,
): boolean | null {
  const run = runGoingOn(state);
  switch (moment.kind) {
    case "visit":
    case "firstMapRun":
    case "skillsTab":
    case "firstBracket":
    case "sharedCondition":
      return null;
    case "discoveryBand":
      return run !== null && state.discovery !== null;
    case "discoveryNames":
      return (
        run !== null && state.discovery?.items.includes(moment.item) === true
      );
    case "archetypeMet":
      return (
        run !== null &&
        state.discovery?.archetypes.includes(moment.archetype) === true
      );
    case "chilled":
      return run !== null && run.body.temperature < BALANCE.body.chilledBelow;
    case "copyChanged":
      return (
        run !== null &&
        copyHasUnsavedChanges(state) &&
        programById(state.programs, run.copy.programId) !== undefined
      );
    case "ruleCannotStart":
      return amberRules(state).length > 0;
    case "copyTwoRules":
      return run !== null && rulesInCopy(state) >= 2;
  }
}
