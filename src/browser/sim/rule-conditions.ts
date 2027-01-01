// What the conditions of a program rule and of its group say of the rule before any map run (D-305):
// that they can never hold together, or that a „Wędruj” above holds whenever they do and so always
// wins. It holds no words.
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { holdsActionOfToday, isGonePart } from "./gone-parts.js";
import type {
  CharacterSkills,
  Condition,
  JoinedCondition,
  Program,
  ProgramRule,
  RuleGroup,
  RuleId,
} from "./types.js";
import {
  joinedConditionInRepertoire,
  outsideReason,
  type Reach,
} from "./understanding.js";

/** Whether a part of a condition is written in the rule or in its group. */
export type ConditionPlace = "group" | "rule";

export type PlacedCondition = { condition: Condition; place: ConditionPlace };

/** The parts that all hold in one way of fulfilling the conditions of a rule and of its group. */
export type ConditionAlternative = PlacedCondition[];

export type RuleConditionFault =
  | {
      kind: "contradictory";
      /** The side in the direction its kind names: „poniżej”, „nie ma” or „puste”. */
      plain: PlacedCondition;
      /** The side in the opposite direction. */
      opposite: PlacedCondition;
    }
  /** Two „Jestem w” with different lands, in the order of reading. */
  | { kind: "contradictory"; lands: [PlacedCondition, PlacedCondition] }
  | { kind: "covered"; by: RuleId };

/** The most alternatives a condition is read as; past it there is no answer. */
const MOST_ALTERNATIVES = 256;

/** The kinds of condition that hold while what they read is below their number. */
type BelowKind = Extract<Condition, { value: number }>["kind"];

type BelowCondition = Extract<Condition, { kind: BelowKind }>;

/**
 * The lowest value of what each such condition reads, which nothing is below; null where it has none,
 * as for the temperature of a body, which the cold of a map lowers without a floor.
 */
const LOWEST_READ: Record<BelowKind, number | null> = {
  hereBelow: 0,
  temperatureBelow: null,
  satietyBelow: 0,
  fedSatietyBelow: 0,
  natureEnergyBelow: 0,
  staminaBelow: 0,
  dishBelow: 0,
  itemBelow: 0,
  backpackRoomBelow: 0,
  campfireLeftBelow: 0,
  furnaceLeftBelow: 0,
  healthBelow: 0,
  opponentHealthBelow: 0,
  attackPossibleWithin: 0,
  campDistanceBelow: 0,
  farthestBelow: 0,
};

function isBelow(condition: Condition): condition is BelowCondition {
  return Object.hasOwn(LOWEST_READ, condition.kind);
}

/** Whether the condition holds in the direction opposite to the one of its kind (D-376). */
export function isOpposite(condition: Condition): boolean {
  return "opposite" in condition && condition.opposite === true;
}

/** Whether some value fulfils the condition; a player writes one that none does to switch a rule off. */
function fulfillable(condition: Condition): boolean {
  if (isOpposite(condition) || !isBelow(condition)) return true;
  const lowest = LOWEST_READ[condition.kind];
  return lowest === null || condition.value > lowest;
}

/** Every way of holding both lists of alternatives at once; null past the most there may be. */
function joined(
  left: ConditionAlternative[],
  right: ConditionAlternative[],
): ConditionAlternative[] | null {
  if (left.length * right.length > MOST_ALTERNATIVES) return null;
  return left.flatMap((one) => right.map((other) => [...one, ...other]));
}

/** The alternatives of one condition written at `place`; a gone part has none. */
function alternativesAt(
  condition: JoinedCondition,
  place: ConditionPlace,
): ConditionAlternative[] | null {
  if (isGonePart(condition)) return [];
  if ("kind" in condition)
    return fulfillable(condition) ? [[{ condition, place }]] : [];
  let found: ConditionAlternative[] =
    condition.connective === "all" ? [[]] : [];
  for (const part of condition.parts) {
    const own = alternativesAt(part, place);
    if (own === null) return null;
    const next =
      condition.connective === "all" ? joined(found, own) : [...found, ...own];
    if (next === null || next.length > MOST_ALTERNATIVES) return null;
    found = next;
  }
  return found;
}

/**
 * The alternatives of the condition of a rule together with that of its group, the group's parts
 * first: the rule can start in a state where all parts of one of them hold. An alternative with a
 * part no value fulfils is left out, so an empty list is a rule the player switched off. Null past
 * 256 alternatives.
 */
export function conditionAlternatives(
  group: JoinedCondition,
  rule: JoinedCondition,
): ConditionAlternative[] | null {
  const ofGroup = alternativesAt(group, "group");
  const ofRule = alternativesAt(rule, "rule");
  return ofGroup === null || ofRule === null ? null : joined(ofGroup, ofRule);
}

type Contradiction = Extract<RuleConditionFault, { kind: "contradictory" }>;

/** The order in which pairs are named: within the group, within the rule, then one from each. */
function pairRank(pair: Contradiction): number {
  const [one, other] =
    "lands" in pair ? pair.lands : [pair.plain, pair.opposite];
  if (one.place !== other.place) return 2;
  return one.place === "group" ? 0 : 1;
}

/** What a condition points at; undefined for a kind that points at nothing. */
function pointedAt(condition: Condition): string | undefined {
  if ("resource" in condition) return condition.resource;
  if ("item" in condition) return condition.item;
  if ("move" in condition) return condition.move;
  if ("land" in condition) return condition.land;
  return "place" in condition ? condition.place : undefined;
}

/** Whether both read one thing: one kind and one target. */
function readsSame(one: Condition, other: Condition): boolean {
  return one.kind === other.kind && pointedAt(one) === pointedAt(other);
}

/** Whether no value fulfils both a condition and its opposite. */
function exclude(plain: Condition, opposite: Condition): boolean {
  if (!readsSame(plain, opposite)) return false;
  if (!("value" in plain && "value" in opposite)) return true;
  return opposite.value >= plain.value;
}

/** The pairs of an alternative that name two lands, which no character stands in at once. */
function landPairs(alternative: ConditionAlternative): Contradiction[] {
  const named = alternative.flatMap((each) =>
    each.condition.kind === "inLand"
      ? [{ placed: each, land: each.condition.land }]
      : [],
  );
  return named.flatMap((one, index) =>
    named
      .slice(index + 1)
      .filter((other) => other.land !== one.land)
      .map((other) => ({
        kind: "contradictory" as const,
        lands: [one.placed, other.placed] as [PlacedCondition, PlacedCondition],
      })),
  );
}

/** The pair of an alternative that no value fulfils, the first by `pairRank`; null where none. */
export function contradictionIn(
  alternative: ConditionAlternative,
): Contradiction | null {
  const opposites = alternative.filter((each) => isOpposite(each.condition));
  const pairs: Contradiction[] = alternative.flatMap((plain) => {
    if (isOpposite(plain.condition)) return [];
    return opposites
      .filter((opposite) => exclude(plain.condition, opposite.condition))
      .map((opposite) => ({
        kind: "contradictory" as const,
        plain,
        opposite,
      }));
  });
  const [first] = [...pairs, ...landPairs(alternative)].sort(
    (one, other) => pairRank(one) - pairRank(other),
  );
  return first ?? null;
}

/** Whether `other` holds in every state in which `part` does, as far as the two alone tell. */
function implies(part: Condition, other: Condition): boolean {
  if (other.kind === "always") return true;
  if (!readsSame(part, other) || isOpposite(part) !== isOpposite(other))
    return false;
  if (!("value" in part && "value" in other)) return true;
  return isOpposite(part)
    ? other.value <= part.value
    : other.value >= part.value;
}

/** Whether `wider` holds in every state in which the alternatives of `narrower` do. */
function holdsWhenever(
  wider: ConditionAlternative[],
  narrower: ConditionAlternative[],
): boolean {
  return narrower.every((alternative) =>
    wider.some((other) =>
      other.every(({ condition }) =>
        alternative.some((part) => implies(part.condition, condition)),
      ),
    ),
  );
}

/**
 * Whether a rule can be judged at all: it shows no reason of its own, a gone part among them, and
 * its group is one the character can carry out (D-127, D-547).
 */
export function judged(
  group: RuleGroup,
  rule: ProgramRule,
  reach: Reach,
  skills: CharacterSkills,
): boolean {
  return (
    outsideReason(reach, rule, skills) === null &&
    joinedConditionInRepertoire(reach.repertoire, group.condition)
  );
}

/** Whether the action of a rule can be started in a turn of combat, where „Wędruj” cannot. */
function startsInCombat(rule: ProgramRule): boolean {
  if (!holdsActionOfToday(rule)) return false;
  const def: ActionDef = ACTIONS[rule.action.kind];
  return def.combat !== undefined || def.alsoInCombat === true;
}

/**
 * What the conditions of the rule `ruleId` and of its group say of it, a contradiction before
 * covering; null where they say nothing, and where there is no certainty: for a rule switched off,
 * one of more than 256 alternatives and one that shows a reason of its own. `reach` and
 * `skills` are what `outsideReason` takes.
 */
export function ruleConditionFault(
  program: Program,
  ruleId: RuleId,
  reach: Reach,
  skills: CharacterSkills = {},
): RuleConditionFault | null {
  const placed = program.groups.flatMap((group) =>
    group.rules.map((rule) => ({ group, rule })),
  );
  const index = placed.findIndex(({ rule }) => rule.id === ruleId);
  const own = placed[index];
  if (!own || !judged(own.group, own.rule, reach, skills)) return null;
  const alternatives = conditionAlternatives(
    own.group.condition,
    own.rule.condition,
  );
  if (alternatives === null || alternatives.length === 0) return null;
  const contradictions = alternatives.map(contradictionIn);
  const [first] = contradictions;
  if (first && contradictions.every((found) => found !== null)) return first;
  if (startsInCombat(own.rule)) return null;
  const cover = placed.slice(0, index).find(({ group, rule }) => {
    if (!holdsActionOfToday(rule) || rule.action.kind !== "wander")
      return false;
    if (!judged(group, rule, reach, skills)) return false;
    const wider = conditionAlternatives(group.condition, rule.condition);
    return wider !== null && holdsWhenever(wider, alternatives);
  });
  return cover ? { kind: "covered", by: cover.rule.id } : null;
}
