// Gone parts (D-547): what a program holds where an element the game no longer has stood. This
// unit says whether a value is one and reads them out of a rule, a trip list and a program. A misfit
// part (D-1202) of a filled rule is passed over as they are, with a reason of its own, and counts as none.
import type {
  Action,
  GoneEntry,
  GonePart,
  JoinedCondition,
  MisfitPart,
  Program,
  ProgramRule,
  RuleGroup,
  TripEntry,
} from "./types.js";

/**
 * Whether a value is a gone part, so that no judge takes it for an element of today; a trip position
 * with its count is one too, and so is a misfit part.
 */
export function isGonePart(value: unknown): value is GonePart {
  return (
    typeof value === "object" &&
    value !== null &&
    "gone" in value &&
    typeof value.gone === "string"
  );
}

/** Whether a gone part is a misfit part, whose thing the game still has. */
function isMisfitPart(part: GonePart): part is MisfitPart {
  return "misfit" in part;
}

/**
 * Whether the action of a rule is one the game has, so that it can be judged and carried out; a use of
 * a function is none, since the rules of the function are judged in its place (`expandedProgram`). It
 * says nothing of the rule's condition, which `goneRuleReason` reads too.
 */
export function holdsActionOfToday(
  rule: ProgramRule,
): rule is ProgramRule & { action: Action } {
  return !isGonePart(rule.action) && !("use" in rule.action);
}

/** The gone and misfit parts of a condition of one or of several, in reading order. */
function partsPassedOver(condition: JoinedCondition): GonePart[] {
  if (isGonePart(condition)) return [condition];
  return "kind" in condition ? [] : condition.parts.flatMap(partsPassedOver);
}

/** The gone and misfit parts of a rule in reading order, the condition before the action. */
function partsOfRule({ condition, action }: ProgramRule): GonePart[] {
  return [
    ...partsPassedOver(condition),
    ...(isGonePart(action) ? [action] : []),
  ];
}

function goneNames(parts: readonly GonePart[]): string[] {
  return parts.filter((part) => !isMisfitPart(part)).map(({ gone }) => gone);
}

/** The names of the gone parts of a condition of one or of several, in reading order. */
export function goneInCondition(condition: JoinedCondition): string[] {
  return goneNames(partsPassedOver(condition));
}

function goneInAction(action: ProgramRule["action"]): string[] {
  return isGonePart(action) ? goneNames([action]) : [];
}

/** Whether a filled rule of a function holds a thing that does not fit it (D-1202). */
export function holdsMisfit(rule: ProgramRule): boolean {
  return partsOfRule(rule).some(isMisfitPart);
}

/**
 * The words of an element the game no longer has, in its place (D-547): the one text the game
 * writes for it, in the reason of a rule (D-310) and in the rows that show it.
 */
export function goneWords(name: string): string {
  return `nie działa w tej wersji: ${name}`;
}

/** Why a gone or a misfit part is passed over: the cause, and its words for the player (D-310). */
export function passedOverPart(part: GonePart): {
  cause: "gone" | "misfit";
  reason: string;
} {
  return isMisfitPart(part)
    ? { cause: "misfit", reason: `${part.gone} tu nie pasuje` }
    : { cause: "gone", reason: goneWords(part.gone) };
}

/**
 * The reason of a rule with a gone or a misfit part, which names the first in reading order, the
 * condition before the action, a gone one before every misfit one (D-310); null for a rule with none.
 */
export function goneRuleReason(rule: ProgramRule): string | null {
  const parts = partsOfRule(rule);
  const first = parts.find((part) => !isMisfitPart(part)) ?? parts[0];
  return first === undefined ? null : passedOverPart(first).reason;
}

/** Whether an action is a use of a function with a gone thing among its values. */
export function usesGoneValue(action: ProgramRule["action"]): boolean {
  return "use" in action && Object.values(action.values ?? {}).some(isGonePart);
}

/**
 * Whether a rule group holds such an element, in its own condition, in one of its rules or in a value of a
 * use of a function (D-547).
 */
export function groupHoldsGone(group: RuleGroup): boolean {
  return (
    goneInCondition(group.condition).length > 0 ||
    group.rules.some(
      (rule) =>
        goneNames(partsOfRule(rule)).length > 0 || usesGoneValue(rule.action),
    )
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
