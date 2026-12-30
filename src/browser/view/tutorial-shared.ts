// The advice of a common condition as the tracker of the hints holds it (D-810): the advice the program panel
// reports, which of the panels holds it, and the advice a group the panel shows gives first. Pure; nothing here
// draws, and nothing runs when the module is imported.
import {
  sharedConditions,
  type SharedCondition,
} from "../sim/shared-condition.js";
import type {
  LongGroupAdvice,
  SameRulesAdvice,
} from "../sim/program-advice.js";
import type { GroupId, Program, ProgramKind } from "../sim/types.js";

/** The advice of a group, with the kind of the program it stands in, whose words name its condition. */
export type ProgramAdvice = SharedCondition & {
  readonly programKind?: ProgramKind;
};

/**
 * The advice that the same rules stand in a second place (D-1191), as the tracker holds it: whether the panel shows the
 * copy of a map run, which the words of the saved program's place take (P-9).
 */
export type SameRulesHeld = SameRulesAdvice & { readonly copy: boolean };

/** The advice the tracker holds, of any of the three kinds: a common condition, the same rules and a long group. */
export type HeldAdvice = ProgramAdvice | SameRulesHeld | LongGroupAdvice;

/** Whether the advice is the advice of a common condition, which only its condition names. */
export function isSharedAdvice(advice: HeldAdvice): advice is ProgramAdvice {
  return "condition" in advice;
}

/** Whether the advice is the advice of the same rules, which says whether the panel shows the copy. */
export function isSameRulesAdvice(advice: HeldAdvice): advice is SameRulesHeld {
  return "copy" in advice;
}

/**
 * What a program panel reports about the advice: the advice of the group it shows now, or null where the
 * program holds none. `owner` names the panel (`run` or `programs`), so that a panel that holds no advice
 * does not take away the advice another panel reported. `closed` says that the editing of a rule or of a
 * group has just closed, which is the only moment the advice begins (D-810).
 */
export type SharedReport = {
  readonly owner: string;
  readonly advice: ProgramAdvice | null;
  readonly closed?: boolean;
};

/** The advice held, and the panel that reported it. */
export type SharedHeld = {
  readonly owner: string;
  readonly advice: ProgramAdvice;
};

/**
 * The advice the held state takes after `report`: a closed editing with advice begins it, and a report of the
 * panel that holds it moves it to the new advice, or ends it with none. A report of another panel that holds
 * no advice leaves it as it is.
 */
export function nextShared(
  held: SharedHeld | null,
  report: SharedReport,
): SharedHeld | null {
  if (report.advice === null) return held?.owner === report.owner ? null : held;
  if (report.closed === true || held?.owner === report.owner)
    return { owner: report.owner, advice: report.advice };
  return held;
}

/** Whether two advices say the same, so that the step that shows one shows the other. */
export function sameAdvice(
  one: HeldAdvice | undefined,
  other: HeldAdvice | undefined,
): boolean {
  return JSON.stringify(one ?? null) === JSON.stringify(other ?? null);
}

/**
 * The advice a panel shows for `program`: that of the first group, from the top, which is not folded; where
 * every group that fits is folded, that of the first one, so that the advice holds while the step waits for
 * the group to unfold (D-525). Null where no group fits. A camp program gives its kind with it.
 */
export function advisedGroup(
  program: Program,
  folded: readonly GroupId[],
  programKind: ProgramKind = "map",
): ProgramAdvice | null {
  const fitting = sharedConditions(program);
  const advice =
    fitting.find((shared) => !folded.includes(shared.groupId)) ??
    fitting[0] ??
    null;
  return advice === null || programKind === "map"
    ? advice
    : { ...advice, programKind };
}
