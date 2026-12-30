/**
 * The marks of what the player has just changed in the editing of a rule or a rule group (D-1221): a frame
 * inside the edge of a row or a header, and a line where a deleted rule or group stood. Both stand over the
 * list and move nothing in it. `list-return.ts` says what is marked and for how long; how a mark fades, or
 * under the setting for reduced motion does not, is the stylesheet's (`program-panel.css`). Nothing runs when
 * the module is imported.
 */
import type { CSSProperties } from "react";
import { innerRuleOf } from "../sim/program-functions.js";
import type { GroupId, Program, RuleId } from "../sim/types.js";

/** How long a mark stands, in ms: the time D-1221 gives it. */
export const CHANGE_MARK_MS = 1000;

/** What the return from an editing marks, by the numbers of the program. */
export type ChangeMarks = {
  /** Tells one return from another, so that a mark on the same row begins anew. */
  round: number;
  /** The list's position of the program marked: another program may hold the same numbers. */
  key: string;
  rules: readonly RuleId[];
  groups: readonly GroupId[];
  /** The place of what was deleted: the group of a rule, or null for a group, and its place among the rest. */
  deleted: { groupId: GroupId | null; at: number } | null;
};

/** The marks by what the list draws now, keyed `group:{id}` and `rule:{id}`. */
export type DrawnMarks = {
  round: number;
  framed: ReadonlySet<string>;
  /**
   * The line: before place `at` of the rules under the key `in`, or of the groups under `groups`; with a null
   * `at` under the row or header of that key, whose rules are folded.
   */
  line: { in: string; at: number | null } | null;
};

const NO_MARKS: DrawnMarks = { round: 0, framed: new Set(), line: null };

/** The key of the groups themselves in `DrawnMarks`. */
export const GROUPS = "groups";

/**
 * `marks` at the rows the list draws now: what stands in a folded group is marked at the header of the
 * group, and what stands in a folded function at the row of its use. Pure.
 */
export function drawnMarks(
  marks: ChangeMarks | null,
  program: Program,
  folded: readonly GroupId[] = [],
  unfolded: readonly RuleId[] = [],
): DrawnMarks {
  if (marks === null) return NO_MARKS;
  /** The row or header that stands for the row under `user`, or null where that row is drawn. */
  const over = (id: RuleId): string | null => {
    const group = program.groups.find((each) =>
      each.rules.some((rule) => rule.id === id),
    );
    return group !== undefined && folded.includes(group.id)
      ? `group:${group.id}`
      : null;
  };
  const inFunction = (user: RuleId): string | null =>
    over(user) ?? (unfolded.includes(user) ? null : `rule:${user}`);
  const listed = (id: RuleId) =>
    program.groups.some((group) => group.rules.some((rule) => rule.id === id));

  const framed = new Set(marks.groups.map((id) => `group:${id}`));
  for (const id of marks.rules) {
    const user = listed(id) ? null : (innerRuleOf(id)?.user ?? null);
    framed.add((user === null ? over(id) : inFunction(user)) ?? `rule:${id}`);
  }

  let line: DrawnMarks["line"] = null;
  if (marks.deleted !== null) {
    const { groupId, at } = marks.deleted;
    if (groupId === null) line = { in: GROUPS, at };
    else {
      const own = program.groups.some((group) => group.id === groupId);
      const foldedAt = own
        ? folded.includes(groupId)
          ? `group:${groupId}`
          : null
        : // The rules of a function stand in a group of the number of its use below zero.
          inFunction(-groupId);
      line =
        foldedAt === null
          ? { in: `group:${groupId}`, at }
          : { in: foldedAt, at: null };
    }
  }
  return { round: marks.round, framed, line };
}

const MARK_STYLE = {
  "--change-mark-time": `${CHANGE_MARK_MS}ms`,
} as CSSProperties;

/** The frame of the row or header under `row`, where it is marked; the row holds it as its first element. */
export function ChangeFrame({
  marks,
  row,
}: {
  marks: DrawnMarks;
  row: string;
}) {
  return marks.framed.has(row) ? (
    <span
      className="change-frame"
      key={marks.round}
      aria-hidden="true"
      style={MARK_STYLE}
    />
  ) : null;
}

/** The line of a deletion, where `marks` give it the place `at` of `within`; an element of no height. */
export function DeletionLine({
  marks,
  within,
  at,
  as: Tag = "div",
}: {
  marks: DrawnMarks;
  within: string;
  at: number | null;
  /** The element that may stand there: `li` among the rows of a list. */
  as?: "div" | "li";
}) {
  const { line } = marks;
  return line !== null && line.in === within && line.at === at ? (
    <Tag
      className="change-line"
      key={marks.round}
      aria-hidden="true"
      style={MARK_STYLE}
    />
  ) : null;
}
