// What the program check asks of the variables of a function (D-1200): their declarations, the marks
// that stand for them in its rules, the values of a use and what an edit may add to those. The check
// itself hands in its readers and its refusal, so that this file does not import it back.
import { programTakesCondition } from "./camp-programs.js";
import { CONDITIONS } from "./data/conditions.js";
import {
  hasExactKeys,
  isPlainObject,
  listWithoutHoles,
  ownData,
} from "./document-checks.js";
import { MOST_VARIABLES, standsAtResource } from "./function-variables.js";
import { isGonePart } from "./gone-parts.js";
import { conditionNumber } from "./program.js";
import type {
  Action,
  Condition,
  FunctionUse,
  FunctionVariable,
  GonePart,
  Program,
  ProgramFunction,
  ProgramKind,
  RuleId,
  VariableId,
  VariableValue,
} from "./types.js";
import type { ItemId } from "./data/items.js";
import type { ResourceId } from "./data/resources.js";
import { isWalkTo, MOST_WALK_THINGS, type WalkAction } from "./walk-things.js";

/** Throws the refusal of the program check. */
export type Refuse = (message: string) => never;

type NumberKind = Extract<Condition, { value: number }>["kind"];

/** The readers of the program check that a variable and a value of one are read by. */
export type ValueReading = {
  /** An item of the data or a gone part. */
  thing: (value: unknown) => ItemId | GonePart;
  number: (condition: NumberKind, value: unknown) => number;
  /** A positive safe integer. */
  identity: (value: unknown) => number;
  /** An identity below the counter `next` that `seen` does not hold yet. */
  unique: (value: unknown, next: number, seen: Set<number>) => number;
  refuse: Refuse;
};

/**
 * `part` with the marks of variables that `value` holds for it. A mark names one of `variables` that
 * fits the place: a thing where a thing is named, a number of this very condition where a number stands
 * (D-1205). `variables` is null in a program, which holds no mark. Whether the thing fits is not asked,
 * since a misfit costs one rule in one use and is no fault of the document (D-1202).
 */
export function withMarks<Part extends Condition | Action>(
  value: Record<string, unknown>,
  part: Part,
  variables: ReadonlyMap<unknown, FunctionVariable> | null,
  refuse: Refuse,
): Part {
  const fitting = {
    thingVariable: (variable: FunctionVariable) =>
      variable.kind === "thing" && ("item" in part || "resource" in part),
    numberVariable: (variable: FunctionVariable) =>
      variable.kind === "number" &&
      "value" in part &&
      variable.condition === part.kind,
  };
  let marked = part;
  for (const [key, fits] of Object.entries(fitting)) {
    if (!Object.hasOwn(value, key)) continue;
    const variable = variables?.get(value[key]);
    if (!variable || !fits(variable))
      return refuse("program: a mark names no variable that may stand there");
    marked = { ...marked, [key]: variable.id };
  }
  if (!isWalkTo(part) || part.besides === undefined) return marked;
  const read = value.besides as readonly Record<string, unknown>[];
  const besides = part.besides.map((thing, at) => {
    if (!Object.hasOwn(read[at], "thingVariable")) return thing;
    const variable = variables?.get(read[at].thingVariable);
    return variable?.kind === "thing"
      ? { ...thing, thingVariable: variable.id }
      : refuse("program: a mark names no variable that may stand there");
  });
  return { ...marked, besides };
}

/**
 * „Idź” with one to three things (D-1230), its marks left to `withMarks`. `besides` holds one or two and
 * no key where there is none, so that one „Idź” has one form; no plain thing and no variable stands twice,
 * and what is under a mark is not asked (`walk-things.ts`).
 */
export function checkWalk(
  value: Record<string, unknown>,
  resource: (value: unknown) => ResourceId,
  refuse: Refuse,
): WalkAction {
  const first = { resource: resource(value.resource) };
  if (!Object.hasOwn(value, "besides")) return { kind: "walkTo", ...first };
  const { besides } = value;
  // The count is asked first, so no list is walked that is too long to be taken.
  const list =
    Array.isArray(besides) &&
    besides.length > 0 &&
    besides.length < MOST_WALK_THINGS
      ? listWithoutHoles(besides)
      : undefined;
  if (!list?.every(isPlainObject))
    return refuse(
      `program: an action walks to at most ${MOST_WALK_THINGS} things, those after the first in a list`,
    );
  const read = list as Record<string, unknown>[];
  const names = [value, ...read].map((each) =>
    Object.hasOwn(each, "thingVariable") ? each.thingVariable : each.resource,
  );
  if (new Set(names).size !== names.length)
    return refuse("program: an action walks to one thing twice");
  return {
    kind: "walkTo",
    ...first,
    besides: read.map((each) => ({ resource: resource(each.resource) })),
  };
}

/**
 * A variable of a function of `programKind`, numbered below `next` and by no number of `ids`. A camp
 * function has the numbers of the conditions of a camp program alone (D-992).
 */
function checkVariable(
  value: unknown,
  next: number,
  ids: Set<number>,
  programKind: ProgramKind,
  reading: ValueReading,
): FunctionVariable {
  const refusal = "program: a variable is not a named thing or number";
  if (!isPlainObject(value)) return reading.refuse(refusal);
  const read = value as Record<string, unknown>;
  const { name, kind, condition, initial } = read;
  const keys = ["id", "name", "kind", "initial"];
  if (kind === "number") keys.push("condition");
  if (
    (kind !== "thing" && kind !== "number") ||
    !hasExactKeys(value, keys) ||
    typeof name !== "string" ||
    name === "" ||
    name !== name.trim()
  )
    return reading.refuse(refusal);
  const id = reading.unique(read.id, next, ids);
  if (kind === "thing")
    return { id, name, kind, initial: reading.thing(initial) };
  const asked = condition as NumberKind;
  if (
    typeof condition !== "string" ||
    !Object.hasOwn(CONDITIONS, condition) ||
    !programTakesCondition(programKind, asked) ||
    !conditionNumber(asked, programKind)
  )
    return reading.refuse(refusal);
  const number = reading.number(asked, initial);
  return { id, name, kind, condition: asked, initial: number };
}

/**
 * The variables of a function and their counter, neither where it never had one: at most ten, their
 * names each once, letter case aside (D-1200).
 */
export function checkVariables(
  { variables, nextVariableId }: Record<string, unknown>,
  programKind: ProgramKind,
  reading: ValueReading,
): Pick<ProgramFunction, "variables" | "nextVariableId"> {
  if (variables === undefined && nextVariableId === undefined) return {};
  const next = reading.identity(nextVariableId);
  // The count is asked first, so no list is walked that is too long to be taken.
  const list =
    Array.isArray(variables) && variables.length <= MOST_VARIABLES
      ? listWithoutHoles(variables)
      : undefined;
  if (!list)
    return reading.refuse(
      `program: a function has a list of at most ${MOST_VARIABLES} variables`,
    );
  const ids = new Set<number>();
  const checked = list.map((each) =>
    checkVariable(each, next, ids, programKind, reading),
  );
  const names = new Set(checked.map(({ name }) => name.toLowerCase()));
  if (names.size !== checked.length)
    return reading.refuse("program: two variables have one name");
  return { variables: checked, nextVariableId: next };
}

/**
 * The values of a use of `used`, one for each of its variables and no other (D-1200); none where the use
 * holds none and the function has none. A number equal to the variable's initial one is taken as it
 * stands, since a new use begins with it (D-1201).
 */
export function checkUseValues(
  use: Record<string, unknown>,
  { variables }: ProgramFunction,
  reading: ValueReading,
): FunctionUse["values"] {
  const own = variables ?? [];
  const { values } = use;
  if (values === undefined && own.length === 0) return undefined;
  const keys = own.map(({ id }) => String(id));
  if (!isPlainObject(values) || !hasExactKeys(values, keys))
    return reading.refuse(
      "program: a use holds a value for each variable of its function alone",
    );
  const checked = own.map((variable) => {
    const value = ownData(values, String(variable.id))?.value;
    if (variable.kind === "thing")
      return [variable.id, reading.thing(value)] as const;
    const number =
      value === variable.initial
        ? variable.initial
        : reading.number(variable.condition, value);
    return [variable.id, number] as const;
  });
  // A function that never had a variable has uses of one shape, with no field of values.
  return variables && Object.fromEntries<VariableValue>(checked);
}

/** Throws where `after` holds a name of a gone part more often than `before` did. */
export function refuseAddedNames(
  after: readonly string[],
  before: readonly string[],
  place: string,
  refuse: Refuse,
): void {
  const unused = [...before];
  for (const name of after) {
    const at = unused.indexOf(name);
    if (at < 0)
      refuse(`program: a gone part is added in the place of ${place}`);
    unused.splice(at, 1);
  }
}

/** A value with the variable it stands for. */
type Valued = { variable: FunctionVariable; value: VariableValue };

/** A value that a use in a program holds, with its place. */
type UsedValue = Valued & { ruleId: RuleId; used: ProgramFunction };

/** The values of the uses in `program` of the variables that those of `functions` have. */
export function usedValues(
  program: Program | null,
  functions: readonly ProgramFunction[],
): UsedValue[] {
  const rules = program?.groups.flatMap((group) => group.rules) ?? [];
  return rules.flatMap(({ id: ruleId, action }) => {
    if (!("use" in action)) return [];
    const used = functions.find(({ id }) => id === action.use);
    if (!used) return [];
    return (used.variables ?? []).flatMap((variable) => {
      const value = action.values?.[variable.id];
      return value === undefined ? [] : [{ ruleId, used, variable, value }];
    });
  });
}

/** The initial values of the variables of a function, each with its variable. */
export function initialValues(
  content: Pick<ProgramFunction, "variables"> | null,
): Valued[] {
  return (content?.variables ?? []).map((variable) => ({
    variable,
    value: variable.initial,
  }));
}

/** The numbers among `values`, each after the kind of its condition. */
export function heldNumbers(values: readonly Valued[]): string[] {
  return values.flatMap(({ variable, value }) =>
    variable.kind === "number" && typeof value === "number"
      ? [`${variable.condition} ${value}`]
      : [],
  );
}

/** The names of the gone parts among `values`. */
export function goneValues(values: readonly Valued[]): string[] {
  return values.flatMap(({ value }) => (isGonePart(value) ? [value.gone] : []));
}

/** Whether `value` is the initial value of `variable`, a gone part by its name. */
function isInitial({ variable, value }: Valued): boolean {
  if (!isGonePart(value)) return variable.initial === value;
  return isGonePart(variable.initial) && variable.initial.gone === value.gone;
}

/** One variable of one function. */
function variableOf({ used, variable }: UsedValue): string {
  return `${used.id} ${variable.id}`;
}

/**
 * Throws where an edit puts into a use a gone thing, or, in a map run on the resources `run` gives, a
 * resource that the map lacks and that a place of the function asks the map for (D-990). Both are taken
 * where the program held them before, and where a new use or a new variable begins with its initial
 * value (D-1201). A lacking resource is held by the use of its own rule; that of another use counts only
 * for a rule that `previous`, the program before the edit, does not have, such as a copy (D-987).
 */
export function refuseAddedValues(
  after: readonly UsedValue[],
  before: readonly UsedValue[],
  previous: Program | null,
  run: { resources: ReadonlySet<string> } | null,
  refuse: Refuse,
): void {
  const placeOf = (each: UsedValue) => `${each.ruleId} ${variableOf(each)}`;
  const heldAs = (each: UsedValue) =>
    `${variableOf(each)} ${JSON.stringify(each.value)}`;
  const places = new Set(before.map(placeOf));
  const held = new Set(before.map(heldAs));
  const heldHere = new Set(
    before.map((each) => `${each.ruleId} ${heldAs(each)}`),
  );
  const rules = previous?.groups.flatMap((group) => group.rules) ?? [];
  const ruleIds = new Set(rules.map(({ id }) => id));
  const added = after.filter(
    (each) => places.has(placeOf(each)) || !isInitial(each),
  );
  refuseAddedNames(goneValues(added), goneValues(before), "a value", refuse);
  if (!run) return;
  for (const each of added) {
    const { used, value } = each;
    const id: VariableId = each.variable.id;
    if (
      typeof value === "string" &&
      !run.resources.has(value) &&
      standsAtResource(used.rules, id, value) &&
      !(ruleIds.has(each.ruleId)
        ? heldHere.has(`${each.ruleId} ${heldAs(each)}`)
        : held.has(heldAs(each)))
    )
      refuse(`program: ${value} does not lie on the map of the map run`);
  }
}
