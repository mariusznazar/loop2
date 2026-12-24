// The advice of a common condition as the tracker of the hints holds it (D-810): the advice the program panel
// reports, which of the panels holds it, and the advice a group the panel shows gives first. Pure; nothing here
// draws, and nothing runs when the module is imported.
import {
  sharedConditions,
  type SharedCondition,
} from "../sim/shared-condition.js";
import type { GroupId, Program } from "../sim/types.js";

/**
 * What a program panel reports about the advice: the advice of the group it shows now, or null where the
 * program holds none. `owner` names the panel (`run` or `programs`), so that a panel that holds no advice
 * does not take away the advice another panel reported. `closed` says that the editing of a rule or of a
 * group has just closed, which is the only moment the advice begins (D-810).
 */
export type SharedReport = {
  readonly owner: string;
  /** The program the panel shows: a saved program's number, or the copy of a run. */
  readonly place?: string;
  /** The groups the program holds now. */
  readonly groups?: readonly GroupId[];
  readonly advice: SharedCondition | null;
  readonly closed?: boolean;
};

/** The advice held, the panel that reported it and the program it was reported for. */
export type SharedHeld = {
  readonly owner: string;
  readonly place?: string;
  readonly advice: SharedCondition;
};

/**
 * The advice the held state takes after `report`: a closed editing with advice begins it, and a report of the
 * panel that holds it ends it with no advice, or keeps it while its program is shown and its group stands
 * (D-525). The advice moves on only where its group is gone, so a step waits for its group rather than
 * taking the advice of another one. A report of another panel that holds no advice leaves it as it is.
 */
export function nextShared(
  held: SharedHeld | null,
  report: SharedReport,
): SharedHeld | null {
  if (report.advice === null) return held?.owner === report.owner ? null : held;
  if (report.closed === true)
    return { owner: report.owner, place: report.place, advice: report.advice };
  if (held?.owner !== report.owner) return held;
  const stays =
    held.place !== report.place ||
    (report.groups ?? []).includes(held.advice.groupId);
  return stays
    ? held
    : { owner: report.owner, place: report.place, advice: report.advice };
}

/** Whether two advices say the same, so that the step that shows one shows the other. */
export function sameAdvice(
  one: SharedCondition | undefined,
  other: SharedCondition | undefined,
): boolean {
  return JSON.stringify(one ?? null) === JSON.stringify(other ?? null);
}

/**
 * The advice a panel shows for `program`: that of the first group, from the top, which is not folded; where
 * every group that fits is folded, that of the first one, so that the advice holds while the step waits for
 * the group to unfold (D-525). Null where no group fits.
 */
export function advisedGroup(
  program: Program,
  folded: readonly GroupId[],
): SharedCondition | null {
  const fitting = sharedConditions(program);
  return (
    fitting.find((shared) => !folded.includes(shared.groupId)) ??
    fitting[0] ??
    null
  );
}
