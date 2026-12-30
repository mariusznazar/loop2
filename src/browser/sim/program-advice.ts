// The advice that a program's layout invites (D-1190, D-1191), read from the program alone. Pure: it judges no
// rule and changes nothing; the caller gives it the programs it compares with.
import { makeRefusal } from "./function-acts.js";
import { sameData } from "./program-lookup.js";
import type {
  GroupId,
  Program,
  ProgramId,
  ProgramKind,
  ProgramRule,
  RuleGroup,
  SavedProgram,
} from "./types.js";

/** The fewest rules that make a long group (D-1190); a use of a function counts as one rule. */
const LONG_GROUP_RULES = 8;

/** The fewest rules that make the same rules (D-1191). */
const SAME_RULES_FEWEST = 3;

/** The long group the advice speaks of, with its number of rules. */
export type LongGroupAdvice = { groupId: GroupId; count: number };

/**
 * The second place of the same rules: a saved program of the list, or another group of the program shown. A group
 * is named by its name, and by its number in the program where it has none (task point 9).
 */
export type SamePlace =
  | { kind: "program"; programId: ProgramId; name: string }
  | { kind: "group"; groupId: GroupId; name: string; number: number };

/** The group of the program shown whose rules stand in a second place too, and where they stand. */
export type SameRulesAdvice = {
  groupId: GroupId;
  count: number;
  place: SamePlace;
};

/** Two rules say the same when their conditions and actions are equal, whatever their numbers. */
function sameRule(one: ProgramRule, other: ProgramRule): boolean {
  return (
    sameData(one.condition, other.condition) &&
    sameData(one.action, other.action)
  );
}

/** Whether the rules of `group` stand in a row, in the same order, in `rules` (D-1191). */
function standsIn(group: RuleGroup, rules: readonly ProgramRule[]): boolean {
  const { rules: own } = group;
  for (let start = 0; start + own.length <= rules.length; start += 1) {
    if (own.every((rule, index) => sameRule(rule, rules[start + index])))
      return true;
  }
  return false;
}

/** The first saved program of the list of the same kind, not `program` itself, that holds the rules of `group`. */
function programWith(
  group: RuleGroup,
  program: Program,
  kind: ProgramKind,
  others: readonly SavedProgram[],
): SavedProgram | undefined {
  return others.find(
    (saved) =>
      saved.kind === kind &&
      saved.program !== program &&
      saved.program.groups.some((each) => standsIn(group, each.rules)),
  );
}

/** Where the rules of `group` stand in a second place: the first program of the list that fits, else the first group. */
function placeOf(
  group: RuleGroup,
  program: Program,
  kind: ProgramKind,
  others: readonly SavedProgram[],
): SamePlace | null {
  const saved = programWith(group, program, kind, others);
  if (saved !== undefined)
    return { kind: "program", programId: saved.id, name: saved.name };
  const index = program.groups.findIndex(
    (each) => each !== group && standsIn(group, each.rules),
  );
  if (index === -1) return null;
  const other = program.groups[index];
  return {
    kind: "group",
    groupId: other.id,
    name: other.name.trim(),
    number: index + 1,
  };
}

/**
 * The first group from the top of `program` that holds at least eight rules, or null where none does (D-1190).
 */
export function longGroupAdvice(program: Program): LongGroupAdvice | null {
  const group = program.groups.find(
    (each) => each.rules.length >= LONG_GROUP_RULES,
  );
  return group === undefined
    ? null
    : { groupId: group.id, count: group.rules.length };
}

/**
 * The first group from the top of `program` whose rules, at least three and the whole group, stand in a second
 * place of the same kind (D-1191), with that place; null where none does. `others` are the saved programs the
 * caller compares with, in the order of the list; a group that „Zrób z tego funkcję” makes no function of gets none.
 */
export function sameRulesAdvice(
  program: Program,
  kind: ProgramKind,
  others: readonly SavedProgram[],
): SameRulesAdvice | null {
  for (const group of program.groups) {
    if (group.rules.length < SAME_RULES_FEWEST || makeRefusal(group) !== null)
      continue;
    const place = placeOf(group, program, kind, others);
    if (place !== null)
      return { groupId: group.id, count: group.rules.length, place };
  }
  return null;
}
