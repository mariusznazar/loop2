// Gone parts (D-547): what a program holds where an element the game no longer has stood. This
// unit says whether a value is one and reads them out of a rule, a trip list and a program.
import { isFunctionUse } from "./program-functions.js";
import type {
  Action,
  GoneEntry,
  GonePart,
  JoinedCondition,
  Program,
  ProgramRule,
  RuleGroup,
  TripEntry,
} from "./types.js";

/** Whether a value is a gone part; a trip position with its count is one too. */
export function isGonePart(value: unknown): value is GonePart {
  return (
    typeof value === "object" &&
    value !== null &&
    "gone" in value &&
    typeof value.gone === "string"
  );
}

/**
 * Whether the action of a rule is one the game has, so that it can be judged and carried out; a use of
 * a function is none, since the rules of the function are judged in its place (`expandedProgram`). It
 * says nothing of the rule's condition, which `goneRuleReason` reads too.
 */
export function holdsActionOfToday(
  rule: ProgramRule,
): rule is ProgramRule & { action: Action } {
  return !isGonePart(rule.action) && !isFunctionUse(rule.action);
}

/** The names of the gone parts of a condition of one or of several, in reading order. */
export function goneInCondition(condition: JoinedCondition): string[] {
  if (isGonePart(condition)) return [condition.gone];
  return "kind" in condition ? [] : condition.parts.flatMap(goneInCondition);
}

function goneInAction(action: ProgramRule["action"]): string[] {
  return isGonePart(action) ? [action.gone] : [];
}

/**
 * The words of an element the game no longer has, in its place (D-547): the one text the game
 * writes for it, in the reason of a rule (D-310) and in the rows that show it.
 */
export function goneWords(name: string): string {
  return `nie działa w tej wersji: ${name}`;
}

/**
 * The reason of a rule with a gone part, which names the first in reading order, the condition
 * before the action (D-310); null for a rule with none.
 */
export function goneRuleReason(rule: ProgramRule): string | null {
  const [name] = [
    ...goneInCondition(rule.condition),
    ...goneInAction(rule.action),
  ];
  return name === undefined ? null : goneWords(name);
}

/** Whether a rule group holds such an element, in its own condition or in one of its rules (D-547). */
export function groupHoldsGone(group: RuleGroup): boolean {
  return (
    goneInCondition(group.condition).length > 0 ||
    group.rules.some((rule) => goneRuleReason(rule) !== null)
  );
}

/** The positions of a trip list that are taken or brought: all but the gone ones, in their order. */
export function workingEntries(
  list: readonly (TripEntry | GoneEntry)[],
): TripEntry[] {
  return list.filter((entry): entry is TripEntry => !isGonePart(entry));
}

/** The names of the gone parts of a program by the kind of their place, each in reading order. */
export type GonePlaces = {
  actions: string[];
  conditions: string[];
  take: string[];
  bring: string[];
};

/** The gone parts a program holds; the conditions of rule groups stand with those of rules. */
export function goneParts(program: Program): GonePlaces {
  const rules = program.groups.flatMap((group) => group.rules);
  const inList = (list: readonly (TripEntry | GoneEntry)[]) =>
    list.flatMap((entry) => (isGonePart(entry) ? [entry.gone] : []));
  return {
    actions: rules.flatMap((rule) => goneInAction(rule.action)),
    conditions: program.groups.flatMap((group) => [
      ...goneInCondition(group.condition),
      ...group.rules.flatMap((rule) => goneInCondition(rule.condition)),
    ]),
    take: inList(program.tripPlan.take),
    bring: inList(program.tripPlan.bring),
  };
}
