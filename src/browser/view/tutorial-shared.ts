// The advice of a program as the tracker of the hints holds it (D-810, D-1190, D-1191): the advices the program
// panel reports, which one the tracker holds and which of the panels reported it (D-1192), and the advice of a
// common condition a group the panel shows gives first. Pure; nothing here draws, and nothing runs when the
// module is imported.
import type { HintId } from "../sim/data/hints.js";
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
 * copy of a map run, which the words of the saved program's place take.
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

/** The hints about the layout of a program, each also the kind of its moment, in the order of D-1192. */
const ADVICE_KINDS = [
  "sharedCondition",
  "sameRules",
  "longGroup",
] as const satisfies readonly HintId[];

export type AdviceKind = (typeof ADVICE_KINDS)[number];

/** Which of the hints the advice is of. */
export function adviceKind(advice: HeldAdvice): AdviceKind {
  if (isSharedAdvice(advice)) return "sharedCondition";
  return isSameRulesAdvice(advice) ? "sameRules" : "longGroup";
}

/**
 * What a program panel reports about the advices: of each kind the advice of the group it speaks of now, or null
 * or nothing where the program holds none; `advice` is that of a common condition. `owner` names the panel (`run`
 * or `programs`), so that a panel that holds no advice does not take away the advice another panel reported.
 * `closed` says that the editing of a rule or of a group has just closed, which is the only moment an advice
 * begins (D-810, D-1190, D-1191).
 */
export type LayoutReport = {
  readonly owner: string;
  readonly advice: ProgramAdvice | null;
  readonly sameRules?: SameRulesHeld | null;
  readonly longGroup?: LongGroupAdvice | null;
  readonly closed?: boolean;
};

/** The one advice held, and the panel that reported it. */
export type LayoutHeld = {
  readonly owner: string;
  readonly advice: HeldAdvice;
};

/** What the tracker knows of the hints at a report: those shown, and whether the hint held has stood. */
export type AdviceSeen = {
  readonly shown?: readonly HintId[];
  readonly stood?: boolean;
};

/**
 * The advice the held state takes after `report` (D-1192). A closed editing leaves the advice whose hint has
 * stood and is not closed yet, as long as its kind still fits; otherwise it begins the first advice that fits
 * and whose hint is not shown, so the one that lost waits for the next closing. Where none begins, and at a
 * report that closes nothing, the advice of the panel that holds it moves to what its kind speaks of now, or ends
 * where it fits nowhere; the advice of another panel stays.
 */
export function nextLayoutAdvice(
  held: LayoutHeld | null,
  report: LayoutReport,
  seen: AdviceSeen = {},
): LayoutHeld | null {
  const { owner } = report;
  const readings: Record<AdviceKind, HeldAdvice | null> = {
    sharedCondition: report.advice,
    sameRules: report.sameRules ?? null,
    longGroup: report.longGroup ?? null,
  };
  const mine = held?.owner === owner;
  const current = held && mine ? readings[adviceKind(held.advice)] : null;
  const isShown = (kind: AdviceKind) => seen.shown?.includes(kind) === true;
  const stays =
    current !== null && seen.stood === true && !isShown(adviceKind(current));
  if (report.closed === true && !stays) {
    for (const kind of ADVICE_KINDS) {
      const advice = readings[kind];
      if (advice !== null && !isShown(kind)) return { owner, advice };
    }
  }
  if (!mine) return held;
  return current === null ? null : { owner, advice: current };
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
