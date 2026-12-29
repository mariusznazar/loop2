// The rule groups whose rules share one condition, which the advice of a common condition speaks of
// (D-810). A pure reading of the program: it judges no rule and changes nothing.
import { goneInCondition } from "./gone-parts.js";
import { sameData } from "./program-lookup.js";
import type {
  GroupId,
  JoinedCondition,
  Program,
  ProgramRule,
  RuleGroup,
  RuleId,
} from "./types.js";

/** Where the rules that share a condition stand in their group: all of it, its start or its end. */
export type SharedPlace = "whole" | "start" | "end";

/** The advice for one rule group: the rules that share a condition, and where they stand. */
export type SharedCondition = {
  groupId: GroupId;
  place: SharedPlace;
  /** All of the run of rules that share the condition, not only the first three. */
  count: number;
  /** The first of those rules in the order of the group. */
  firstRuleId: RuleId;
  condition: JoinedCondition;
};

/** The fewest rules in a row that make the advice (D-810). */
const FEWEST_RULES = 3;

function isAlways(condition: JoinedCondition): boolean {
  return "kind" in condition && condition.kind === "always";
}

/** A condition that can be shared: not „Zawsze” and with no part that no longer works. */
function canBeShared(condition: JoinedCondition): boolean {
  return !isAlways(condition) && goneInCondition(condition).length === 0;
}

/**
 * How many rules stand in a row from the rule at `from`, moving by `step`, with the same condition as
 * that rule, counting that rule itself.
 */
function runFrom(rules: ProgramRule[], from: number, step: 1 | -1): number {
  const first = rules[from];
  let count = 0;
  for (
    let index = from;
    index >= 0 &&
    index < rules.length &&
    sameData(rules[index].condition, first.condition);
    index += step
  ) {
    count += 1;
  }
  return count;
}

/** The advice for one group: the whole of it, else its start, else its end; null where none fits. */
function sharedInGroup(group: RuleGroup): SharedCondition | null {
  const { rules } = group;
  if (!isAlways(group.condition) || rules.length < FEWEST_RULES) return null;
  const first = rules[0];
  const last = rules[rules.length - 1];
  const head = runFrom(rules, 0, 1);
  const tail = runFrom(rules, rules.length - 1, -1);
  if (head >= FEWEST_RULES && canBeShared(first.condition)) {
    const place = head === rules.length ? "whole" : "start";
    return {
      groupId: group.id,
      place,
      count: head,
      firstRuleId: first.id,
      condition: first.condition,
    };
  }
  if (tail >= FEWEST_RULES && canBeShared(last.condition)) {
    return {
      groupId: group.id,
      place: "end",
      count: tail,
      firstRuleId: rules[rules.length - tail].id,
      condition: last.condition,
    };
  }
  return null;
}

/** The advice of every rule group of `program` that it speaks of, in the order of the groups. */
export function sharedConditions(program: Program): SharedCondition[] {
  return program.groups.flatMap((group) => {
    const shared = sharedInGroup(group);
    return shared === null ? [] : [shared];
  });
}
