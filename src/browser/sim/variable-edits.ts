// The edits of the variables of a function (D-1200), on its content or on that of a rule group a function is
// to be made of (`groupContent`): the choice of what becomes a variable (D-1207), its name, its deletion
// (D-1204) and the exchange of a plain thing or number of a rule for a variable (D-1203). A mark leaves the
// thing or the number under it as it stood, so taking the mark off gives the plain rule back. Each edit
// gives a new content, which the acts of `function-acts.ts` check and store.
import type { ItemId } from "./data/items.js";
import {
  MOST_VARIABLES,
  thingsFitting,
  variablePlaces,
} from "./function-variables.js";
import { isGonePart } from "./gone-parts.js";
import type { FunctionContent } from "./program-check.js";
import { freeName, programName } from "./programs.js";
import type {
  Action,
  Condition,
  FunctionVariable,
  JoinedCondition,
  ProgramFunction,
  ProgramNameCheck,
  ProgramRule,
  RuleGroup,
  RuleId,
  VariableId,
  WalkThing,
} from "./types.js";
import { isWalkTo, walkThings } from "./walk-things.js";

/** The action of a rule, or one condition of it by its index in each list on the way down. */
export type PartPlace = { ruleId: RuleId; at: "action" | readonly number[] };

/** Which value of a part: its number, or its thing, `nth` telling the things of „Idź” apart from zero. */
type Slot = { of: "thing" | "number"; nth?: number };

/** The place of a thing or of a number in the rules. */
export type ValuePlace = PartPlace & Slot;

type Part = Condition | Action;

/** `rules` with each condition and each action, but no gone part and no use, replaced as `change` gives. */
function mappedParts(
  rules: readonly ProgramRule[],
  change: <One extends Part>(part: One, place: PartPlace) => One,
): ProgramRule[] {
  return rules.map((rule) => {
    const inCondition = (
      condition: JoinedCondition,
      at: readonly number[],
    ): JoinedCondition => {
      if (isGonePart(condition)) return condition;
      if ("kind" in condition)
        return change(condition, { ruleId: rule.id, at });
      return {
        ...condition,
        parts: condition.parts.map((part, index) =>
          inCondition(part, [...at, index]),
        ),
      };
    };
    const { action } = rule;
    return {
      ...rule,
      condition: inCondition(rule.condition, []),
      action:
        "kind" in action
          ? change(action, { ruleId: rule.id, at: "action" })
          : action,
    };
  });
}

/** The parts of `rules` with their places, from the top in reading order. */
function partsOf(
  rules: readonly ProgramRule[],
): { part: Part; place: PartPlace }[] {
  const parts: { part: Part; place: PartPlace }[] = [];
  mappedParts(rules, (part, place) => {
    parts.push({ part, place });
    return part;
  });
  return parts;
}

/** The second or the third thing of „Idź”; undefined for one it does not have and for any other part. */
function besideIn(part: Part, nth: number): WalkThing | undefined {
  return isWalkTo(part) ? part.besides?.[nth - 1] : undefined;
}

/** The thing or the number a part names, a marked one included; undefined where it names none. */
export function valueIn(
  part: Part,
  of: ValuePlace["of"],
  nth = 0,
): ItemId | number | undefined {
  if (of === "number") return "value" in part ? part.value : undefined;
  if (nth > 0) return besideIn(part, nth)?.resource;
  if ("resource" in part) return part.resource;
  return "item" in part ? part.item : undefined;
}

/** The variable whose mark a part holds for its thing or its number; undefined where that stands plainly. */
export function markIn(
  part: Part,
  of: ValuePlace["of"],
  nth = 0,
): VariableId | undefined {
  if (of === "number")
    return "numberVariable" in part ? part.numberVariable : undefined;
  if (nth > 0) return besideIn(part, nth)?.thingVariable;
  return "thingVariable" in part ? part.thingVariable : undefined;
}

/** The things and the number a part names, each a slot; a second and a third thing in „Idź” alone. */
function slotsOf(part: Part): Slot[] {
  const further = isWalkTo(part) ? (part.besides ?? []) : [];
  const slots: Slot[] = [
    { of: "thing" },
    ...further.map((_, at) => ({ of: "thing" as const, nth: at + 1 })),
    { of: "number" },
  ];
  return slots.filter(({ of, nth }) => valueIn(part, of, nth) !== undefined);
}

function markKey(of: ValuePlace["of"]) {
  return of === "thing" ? "thingVariable" : "numberVariable";
}

/** `part` with `change` made to what holds the slot: a further thing of „Idź”, or the part itself. */
function atSlot<One extends Part>(
  part: One,
  { nth = 0 }: Slot,
  change: <Held extends object>(held: Held) => Held,
): One {
  if (nth === 0 || !isWalkTo(part)) return change(part);
  return {
    ...part,
    besides: part.besides?.map((thing, at) =>
      at === nth - 1 ? change(thing) : thing,
    ),
  };
}

function marked<One extends Part>(part: One, slot: Slot, id: VariableId): One {
  return atSlot(part, slot, (held) => ({ ...held, [markKey(slot.of)]: id }));
}

function withoutKey<Held extends object>(held: Held, gone: string): Held {
  return Object.fromEntries(
    Object.entries(held).filter(([key]) => key !== gone),
  ) as Held;
}

function unmarked<One extends Part>(part: One, slot: Slot): One {
  return atSlot(part, slot, (held) => withoutKey(held, markKey(slot.of)));
}

function samePlace(one: PartPlace, other: PartPlace): boolean {
  return one.ruleId === other.ruleId && String(one.at) === String(other.at);
}

function findPart(
  rules: readonly ProgramRule[],
  place: PartPlace,
): Part | undefined {
  return partsOf(rules).find((each) => samePlace(each.place, place))?.part;
}

/** The condition or the action at `place`; throws where the rules have none there. */
export function partAt(rules: readonly ProgramRule[], place: PartPlace): Part {
  const part = findPart(rules, place);
  if (!part)
    throw new Error(`variables: rule ${place.ruleId} has no part there`);
  return part;
}

/** The part at `place`; throws where nothing there names what the place is of. */
function namedPartAt(rules: readonly ProgramRule[], place: ValuePlace): Part {
  const part = findPart(rules, place);
  if (!part || valueIn(part, place.of, place.nth) === undefined)
    throw new Error(`variables: rule ${place.ruleId} has no ${place.of} there`);
  return part;
}

/** The variable that stands at `place`; undefined where the thing or the number stands plainly. */
export function variableAt(
  rules: readonly ProgramRule[],
  place: ValuePlace,
): VariableId | undefined {
  return markIn(partAt(rules, place), place.of, place.nth);
}

function variablesOf({
  variables,
}: Pick<FunctionContent, "variables">): FunctionVariable[] {
  return variables ?? [];
}

function requireVariable(
  content: FunctionContent,
  id: VariableId,
): FunctionVariable {
  const variable = variablesOf(content).find((each) => each.id === id);
  if (!variable) throw new Error(`variables: no variable ${id}`);
  return variable;
}

/**
 * The rules of a rule group as the content of the function made of it (D-1142), numbered from 1, so that
 * they compose with any using rule.
 */
export function groupContent({ rules }: RuleGroup): FunctionContent {
  return {
    rules: rules.map((rule, index) => ({ ...rule, id: index + 1 })),
    nextRuleId: rules.length + 1,
  };
}

/**
 * The places the player may choose, from the top (D-1207): each thing and each number that stands
 * plainly, also one equal to the value of a variable. What a variable already stands for is none.
 */
export function placesToChoose({
  rules,
}: Pick<FunctionContent, "rules">): ValuePlace[] {
  return partsOf(rules).flatMap(({ part, place }) =>
    slotsOf(part)
      .filter(({ of, nth }) => markIn(part, of, nth) === undefined)
      .map((slot) => ({ ...place, ...slot })),
  );
}

/** Why no variable can be chosen (D-1204): there are ten, or the rules hold nothing to choose. */
export type ChoiceRefusal = "tooMany" | "nothing";

export function choiceRefusal(content: FunctionContent): ChoiceRefusal | null {
  if (variablesOf(content).length >= MOST_VARIABLES) return "tooMany";
  return placesToChoose(content).length === 0 ? "nothing" : null;
}

/** Whether two conditions are about the same thing: one variable, or one thing standing plainly in both. */
function aboutSameThing(one: Part, other: Part): boolean {
  const [first, second] = [one, other].map((part) => markIn(part, "thing"));
  return (
    first === second &&
    (first !== undefined || valueIn(one, "thing") === valueIn(other, "thing"))
  );
}

/** The name the game suggests for the next variable (D-1200). */
function suggestedName(
  content: FunctionContent,
  kind: FunctionVariable["kind"],
): string {
  const taken = new Set(
    variablesOf(content).map(({ name }) => name.toLowerCase()),
  );
  return freeName(taken, kind === "thing" ? "rzecz" : "liczba");
}

/**
 * The content with a new variable, the last of its list, chosen at `place` under the name the game
 * suggests. A thing becomes it everywhere it stands plainly, and a number wherever it stands plainly in a
 * condition of the same kind, about the same thing and with the same value (D-1207).
 */
export function withVariableChosen(
  content: FunctionContent,
  place: ValuePlace,
): FunctionContent {
  const refusal = choiceRefusal(content);
  if (refusal !== null)
    throw new Error(`variables: the choice is refused as ${refusal}`);
  const { of, nth } = place;
  const chosen = namedPartAt(content.rules, place);
  if (markIn(chosen, of, nth) !== undefined)
    throw new Error("variables: a variable stands there already");
  const initial = valueIn(chosen, of, nth);
  const id = content.nextVariableId ?? 1;
  const name = suggestedName(content, of);
  const variable = (
    of === "thing"
      ? { id, name, kind: of, initial }
      : { id, name, kind: of, condition: chosen.kind, initial }
  ) as FunctionVariable;
  const becomes = (part: Part, slot: Slot) =>
    slot.of === of &&
    markIn(part, of, slot.nth) === undefined &&
    valueIn(part, of, slot.nth) === initial &&
    (of === "thing" ||
      (part.kind === chosen.kind && aboutSameThing(part, chosen)));
  return {
    ...content,
    rules: mappedParts(content.rules, (part) =>
      slotsOf(part)
        .filter((slot) => becomes(part, slot))
        .reduce((made, slot) => marked(made, slot, id), part),
    ),
    variables: [...variablesOf(content), variable],
    nextVariableId: id + 1,
  };
}

/**
 * The content with the choice of the variable `id` taken back, `before` being the content the choosing
 * began on, whose own variables stay. With no choice left the content is that of `before` again.
 */
export function withChoiceTakenBack(
  content: FunctionContent,
  id: VariableId,
  before: FunctionContent,
): FunctionContent {
  const { kind } = requireVariable(content, id);
  if (variablesOf(before).some((each) => each.id === id))
    throw new Error(`variables: ${id} is no choice, but was there before it`);
  const left = variablesOf(content).filter((each) => each.id !== id);
  if (left.length === variablesOf(before).length) return before;
  return {
    ...content,
    rules: mappedParts(content.rules, (part) =>
      slotsOf(part)
        .filter(({ of, nth }) => of === kind && markIn(part, of, nth) === id)
        .reduce(unmarked, part),
    ),
    variables: left,
  };
}

/**
 * The name typed for the variable `id`, trimmed, or why it may not stand: nothing is left, or another
 * variable of the function bears it, letter case ignored (D-1200).
 */
export function variableName(
  content: Pick<FunctionContent, "variables">,
  id: VariableId,
  text: string,
): ProgramNameCheck {
  return programName(variablesOf(content), text, id);
}

export function withVariableRenamed(
  content: FunctionContent,
  id: VariableId,
  text: string,
): FunctionContent {
  requireVariable(content, id);
  const checked = variableName(content, id, text);
  if (!checked.ok)
    throw new Error(`variables: the name is refused as ${checked.reason}`);
  return {
    ...content,
    variables: variablesOf(content).map((each) =>
      each.id === id ? { ...each, name: checked.name } : each,
    ),
  };
}

/** Why a variable is not deleted (D-1204): a rule of the function holds it. */
export function variableDeleteRefusal(
  { rules }: Pick<FunctionContent, "rules">,
  id: VariableId,
): "used" | null {
  return variablePlaces(rules, id).length > 0 ? "used" : null;
}

/** The content without the variable `id`, whose number is given to no other. */
export function withoutVariable(
  content: FunctionContent,
  id: VariableId,
): FunctionContent {
  requireVariable(content, id);
  const refusal = variableDeleteRefusal(content, id);
  if (refusal !== null)
    throw new Error(`variables: the deletion is refused as ${refusal}`);
  return {
    ...content,
    variables: variablesOf(content).filter((each) => each.id !== id),
  };
}

/** `rules` with the thing or the number at `place` alone replaced as `change` gives. */
function changedAt(
  rules: readonly ProgramRule[],
  place: ValuePlace,
  change: <One extends Part>(part: One) => One,
): ProgramRule[] {
  return mappedParts(rules, (part, at) =>
    samePlace(at, place) ? change(part) : part,
  );
}

/** `rules` with the mark of the variable `id` at `place`, whatever stood there left under it. */
export function withMarkAt(
  rules: readonly ProgramRule[],
  place: ValuePlace,
  id: VariableId,
): ProgramRule[] {
  return changedAt(rules, place, (part) => marked(part, place, id));
}

/**
 * A variable of the kind a place takes, and whether it may stand there; `standsBeside` where it may not
 * since it is another thing of the same „Idź” already (D-1141).
 */
export type OfferedVariable = {
  variable: FunctionVariable;
  fits: boolean;
  standsBeside?: true;
};

/**
 * `rules` with one more thing in the „Idź” at `place`, whose `nth` is the number of its things: the empty
 * field the player adds, until a variable or a plain thing takes it (D-1232). It holds the first thing of
 * that „Idź”, which the check refuses, so an edit that fills it follows at once.
 */
export function withNextThing(
  rules: readonly ProgramRule[],
  place: ValuePlace,
): ProgramRule[] {
  return mappedParts(rules, (part, at) =>
    samePlace(at, place) &&
    isWalkTo(part) &&
    walkThings(part).length === place.nth
      ? {
          ...part,
          besides: [...(part.besides ?? []), { resource: part.resource }],
        }
      : part,
  );
}

/**
 * The variables for the place `place` of a function (D-1203): the things, or the numbers of the very kind
 * of that condition (D-1205). One that no thing would then fit in all its places may not stand there.
 */
export function variablesAt(
  held: FunctionContent & Pick<ProgramFunction, "kind">,
  place: ValuePlace,
): OfferedVariable[] {
  const { of } = place;
  const part = namedPartAt(held.rules, place);
  const beside = slotsOf(part)
    .filter(
      (slot) => slot.of === "thing" && (slot.nth ?? 0) !== (place.nth ?? 0),
    )
    .map(({ nth }) => markIn(part, of, nth));
  return variablesOf(held).flatMap((variable): OfferedVariable[] => {
    if (variable.kind !== of) return [];
    if (variable.kind === "number")
      return variable.condition === part.kind ? [{ variable, fits: true }] : [];
    if (beside.includes(variable.id))
      return [{ variable, fits: false, standsBeside: true }];
    const rules = withMarkAt(held.rules, place, variable.id);
    const fits =
      thingsFitting({ kind: held.kind, rules }, variable.id).length > 0;
    return [{ variable, fits }];
  });
}

/** The content with the variable `id` in place of what stands at `place`. */
export function withVariableAt(
  held: FunctionContent & Pick<ProgramFunction, "kind">,
  place: ValuePlace,
  id: VariableId,
): FunctionContent {
  if (
    !variablesAt(held, place).some(
      (each) => each.variable.id === id && each.fits,
    )
  )
    throw new Error(`variables: ${id} may not stand there`);
  return {
    ...held,
    rules: withMarkAt(held.rules, place, id),
  };
}

/** The content with a plain thing or number at `place`, in place of a variable or of another one. */
export function withPlainAt(
  content: FunctionContent,
  place: ValuePlace,
  value: ItemId | number,
): FunctionContent {
  namedPartAt(content.rules, place);
  const plain = <One extends Part>(part: One): One => {
    const named = "resource" in part ? "resource" : "item";
    const key = place.of === "number" ? "value" : named;
    return atSlot(unmarked(part, place), place, (held) => ({
      ...held,
      [key]: value,
    }));
  };
  return { ...content, rules: changedAt(content.rules, place, plain) };
}
