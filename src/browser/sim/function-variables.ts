// The variables of a function (D-1200): where they stand in its rules, which things fit there, and a
// rule filled with the values of one use, which is then the plain rule the player would write by hand
// (D-1141). A thing that does not fit costs that one rule in that one use (D-1202).
import { itemTargets, resourceTargets } from "./action-targets.js";
import { programMayHold } from "./camp-programs.js";
import { ACTIONS, type ActionDef } from "./data/actions.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import { goneRuleReason, holdsMisfit, isGonePart } from "./gone-parts.js";
import type {
  Action,
  Condition,
  FunctionUse,
  FunctionVariable,
  GonePart,
  JoinedCondition,
  MisfitPart,
  ProgramFunction,
  ProgramRule,
  RuleId,
  VariableId,
  VariableValue,
  WalkThing,
} from "./types.js";
import {
  isWalkTo,
  walkThings,
  walkTo,
  type WalkAction,
} from "./walk-things.js";

/** The most variables a function has (D-1200). */
export const MOST_VARIABLES = 10;

/** Where a variable stands: a rule of the function and its action, or one condition of the rule. */
export type VariablePlace = { ruleId: RuleId } & (
  { of: "action"; action: Action } | { of: "condition"; condition: Condition }
);

/** The marks of a part: of its thing, of its number and of the further things of „Idź”, in this order. */
function marksOf(part: Condition | Action): (VariableId | undefined)[] {
  return [
    "thingVariable" in part ? part.thingVariable : undefined,
    "numberVariable" in part ? part.numberVariable : undefined,
    ...("besides" in part
      ? (part.besides ?? []).map(({ thingVariable }) => thingVariable)
      : []),
  ];
}

function conditionsOf(condition: JoinedCondition): Condition[] {
  if (isGonePart(condition)) return [];
  return "parts" in condition
    ? condition.parts.flatMap(conditionsOf)
    : [condition];
}

/** Every place of the variable `id` in the rules of a function, from the top in reading order. */
export function variablePlaces(
  rules: readonly ProgramRule[],
  id: VariableId,
): VariablePlace[] {
  return rules.flatMap(({ id: ruleId, condition, action }): VariablePlace[] => {
    const conditions = conditionsOf(condition)
      .filter((part) => marksOf(part).includes(id))
      .map((part) => ({ ruleId, of: "condition" as const, condition: part }));
    return "kind" in action && marksOf(action).includes(id)
      ? [...conditions, { ruleId, of: "action", action }]
      : conditions;
  });
}

function isResource(thing: ItemId): thing is ResourceId {
  return Object.hasOwn(RESOURCES, thing);
}

/**
 * Whether `thing` in the variable `id` stands as a resource in some rule of `rules`, so that the map has
 * to have it (D-990).
 */
export function standsAtResource(
  rules: readonly ProgramRule[],
  id: VariableId,
  thing: ItemId,
): boolean {
  return (
    isResource(thing) &&
    variablePlaces(rules, id).some(
      (place) =>
        "resource" in (place.of === "action" ? place.action : place.condition),
    )
  );
}

/** `part` with `thing` as its target; the caller answers for the thing fitting there. */
function withThing<Part extends Condition | Action>(
  part: Part,
  thing: ItemId,
): Part {
  return "resource" in part
    ? { ...part, resource: thing }
    : { ...part, item: thing };
}

/** Whether `action` of a function takes `thing` as its target, as the program check would take it. */
function actionTakes(
  { kind }: Pick<ProgramFunction, "kind">,
  action: Action,
  thing: ItemId,
): boolean {
  if (!("resource" in action))
    return (
      itemTargets(action.kind).includes(thing) &&
      programMayHold(kind, withThing(action, thing))
    );
  // A row that narrows no resources, as that of „Idź” and of „Wyczuj”, takes any.
  const narrowed =
    (ACTIONS[action.kind] as ActionDef).resourceTargets !== undefined;
  return (
    isResource(thing) &&
    (!narrowed || resourceTargets(action.kind).includes(thing))
  );
}

function conditionTakes(condition: Condition, thing: ItemId): boolean {
  return !("resource" in condition) || isResource(thing);
}

/**
 * The things that fit every place of the variable `id` in the rules of `held`, in the order of the data;
 * every thing where no rule holds it (D-1206).
 */
export function thingsFitting(
  held: Pick<ProgramFunction, "kind" | "rules">,
  id: VariableId,
): ItemId[] {
  const places = variablePlaces(held.rules, id);
  return (Object.keys(ITEMS) as ItemId[]).filter((thing) =>
    places.every((place) =>
      place.of === "action"
        ? actionTakes(held, place.action, thing)
        : conditionTakes(place.condition, thing),
    ),
  );
}

/** The function as the reading of one use of it takes it. */
type Used = Pick<ProgramFunction, "kind" | "rules" | "variables">;

/**
 * The value `use` holds for `variable`. A use holds one for each variable of its function, so the
 * initial one answers only for a use that lacks it.
 */
export function valueInUse(
  { id, initial }: FunctionVariable,
  { values }: FunctionUse,
): VariableValue {
  return values?.[id] ?? initial;
}

/**
 * What stands for the variable `id` in `use`; undefined for a mark of no variable, which leaves the plain
 * rule.
 */
function valueOf(
  id: VariableId | undefined,
  { variables }: Used,
  use: FunctionUse,
): VariableValue | undefined {
  const variable = variables?.find((each) => each.id === id);
  return variable && valueInUse(variable, use);
}

/** `part` with its marks taken off and the values of `use` under them, or what is passed over instead. */
function filledPart<Part extends Condition | Action>(
  part: Part,
  used: Used,
  use: FunctionUse,
  takes: (thing: ItemId) => boolean,
): Part | GonePart {
  const [thing, number] = marksOf(part).map((id) => valueOf(id, used, use));
  const plain = Object.fromEntries(
    Object.entries(part).filter(
      ([key]) => key !== "thingVariable" && key !== "numberVariable",
    ),
  ) as Part;
  const numbered =
    typeof number === "number" ? { ...plain, value: number } : plain;
  if (thing === undefined || typeof thing === "number") return numbered;
  if (isGonePart(thing)) return { gone: thing.gone };
  if (takes(thing)) return withThing(numbered, thing);
  const misfit: MisfitPart = { gone: ITEMS[thing].name, misfit: true };
  return misfit;
}

/**
 * „Idź” with the values of `use` in the places of its variables, a thing that then stands twice standing
 * once (D-1141); in place of the whole of it a gone thing, before every one that does not fit (D-310).
 */
function filledWalk(
  walk: WalkAction,
  used: Used,
  use: FunctionUse,
): Action | GonePart {
  const filled = walkThings(walk).map((thing): WalkThing | GonePart =>
    // Each thing is filled as that of an „Idź” with one thing.
    filledPart({ kind: walk.kind, ...thing }, used, use, isResource),
  );
  const passedOver = filled.filter(isGonePart);
  if (passedOver.length > 0)
    return passedOver.find((part) => !("misfit" in part)) ?? passedOver[0];
  return walkTo((filled as WalkThing[]).map(({ resource }) => ({ resource })));
}

/**
 * The rule `rule` of the function `used` with the values of `use` in the places of its variables: the
 * plain rule, data for data, that the player would write by hand. A place takes a misfit part where its
 * thing does not fit, and a gone part where the game no longer has the thing (D-547).
 */
export function filledRule(
  rule: ProgramRule,
  used: Used,
  use: FunctionUse,
): ProgramRule {
  if (used.variables === undefined) return rule;
  const filled = (condition: JoinedCondition): JoinedCondition => {
    if (isGonePart(condition)) return condition;
    if ("parts" in condition)
      return { ...condition, parts: condition.parts.map(filled) };
    return filledPart(condition, used, use, (thing) =>
      conditionTakes(condition, thing),
    );
  };
  const filledAction = (action: ProgramRule["action"]) => {
    if (!("kind" in action)) return action;
    if (isWalkTo(action)) return filledWalk(action, used, use);
    return filledPart(action, used, use, (thing) =>
      actionTakes(used, action, thing),
    );
  };
  return {
    ...rule,
    condition: filled(rule.condition),
    action: filledAction(rule.action),
  };
}

/**
 * The rules of `used` that a thing of `use` does not fit, from the top, each with its number in the
 * function and the reason it shows (D-1202). A rule that holds a thing the game no longer has besides
 * shows that reason, which stands before every other (D-310).
 */
export function unfitRules(
  used: Used,
  use: FunctionUse,
): { ruleId: RuleId; reason: string }[] {
  return used.rules.flatMap((rule) => {
    const filled = filledRule(rule, used, use);
    return holdsMisfit(filled)
      ? [{ ruleId: rule.id, reason: goneRuleReason(filled)! }]
      : [];
  });
}
