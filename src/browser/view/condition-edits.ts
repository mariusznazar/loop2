/**
 * Pure edits of one rule's or one rule group's condition in a program, and the helpers that replace
 * a rule's place in its group. The rule panel and the program editor use them; nothing here draws.
 *
 * A condition is one condition of the closed list or a list of several (D-491). An edit addresses a
 * row or a list of it by its group, its rule (null for the group's own condition) and its path.
 * Each edit gives a condition in the one form the program check gives back unchanged, and null where
 * it would leave the stored condition as it is, leave it empty or take it past the depth the check
 * reads.
 */
import {
  CONDITIONS,
  type ConditionDef,
  type ConnectiveId,
} from "../sim/data/conditions.js";
import type { GearPlace } from "../sim/data/gear.js";
import { isGonePart } from "../sim/gone-parts.js";
import { conditionTarget } from "../sim/action-targets.js";
import { fittedPlaces } from "../sim/gear-places.js";
import { conditionNumber } from "../sim/program.js";
import { CONDITION_DEPTH_BOUND } from "../sim/program-check.js";
import { sameData } from "../sim/program-lookup.js";
import type {
  Condition,
  ConditionList,
  GonePart,
  GroupId,
  JoinedCondition,
  Program,
  ProgramRule,
} from "../sim/types.js";
import type { ItemId } from "../sim/data/items.js";
import type { ResourceId } from "../sim/data/resources.js";

type ConditionKind = Condition["kind"];

/** Every key that some condition of the closed list has. */
type ConditionKey = Condition extends infer C
  ? C extends C
    ? keyof C
    : never
  : never;

/**
 * `newCondition` writes these keys and leaves out `opposite` and the marks of variables, which stand
 * only in a rule of a function (D-1200). Its casts hide a missing key from the compiler, so a
 * condition of the closed list with a further key fails the type check here.
 */
true satisfies Exclude<
  ConditionKey,
  | "kind"
  | "value"
  | "resource"
  | "item"
  | "place"
  | "opposite"
  | "thingVariable"
  | "numberVariable"
> extends never
  ? true
  : never;

/**
 * Where a row or a list stands in a condition: the index of the part in each list from the top down;
 * empty for the condition itself.
 */
export type ConditionPath = readonly number[];

/** The connective a new bracket takes in or around a list of the connective of the key. */
const OTHER_CONNECTIVE: Record<ConnectiveId, ConnectiveId> = {
  all: "any",
  any: "all",
};

/** The program with only the named group's rules replaced. */
export function replaceRules(
  program: Program,
  groupId: GroupId,
  rules: ProgramRule[],
): Program {
  return {
    ...program,
    groups: program.groups.map((group) =>
      group.id === groupId ? { ...group, rules } : group,
    ),
  };
}

/** The program with one rule replaced; the input and rule identity are kept. */
export function replaceRule(
  program: Program,
  groupId: GroupId,
  index: number,
  rule: ProgramRule,
): Program {
  const group = program.groups.find((each) => each.id === groupId)!;
  return replaceRules(
    program,
    groupId,
    group.rules.map((each, at) => (at === index ? rule : each)),
  );
}

/**
 * A new condition of `kind`, made from what the data say it points at and whether it takes a number:
 * a number starts at the data's default, a resource is the first of `resources`, an item the one the
 * data name as the kind's default where `items` holds it, otherwise the first of `items`, and a place
 * of the gear the first some item fits (D-459). Null where there is nothing to name, and where the
 * data give no number to a kind that points at a resource or an item.
 */
function newCondition(
  kind: ConditionKind,
  resources: readonly ResourceId[],
  items: readonly ItemId[],
): Condition | null {
  const value = conditionNumber(kind)?.defaultValue;
  switch (conditionTarget(kind)) {
    case "none":
      return (value === undefined ? { kind } : { kind, value }) as Condition;
    case "gear": {
      const place = fittedPlaces()[0];
      return place === undefined ? null : ({ kind, place } as Condition);
    }
    case "resource": {
      const resource = resources[0];
      return resource === undefined || value === undefined
        ? null
        : ({ kind, resource, value } as Condition);
    }
    case "item": {
      const preferred = (CONDITIONS[kind] as ConditionDef).defaultItem;
      const item = items.find((each) => each === preferred) ?? items[0];
      return item === undefined || value === undefined
        ? null
        : ({ kind, item, value } as Condition);
    }
  }
}

/** The condition of a rule, or the group's own for a null index. */
function wholeCondition(
  program: Program,
  groupId: GroupId,
  index: number | null,
): JoinedCondition | undefined {
  const group = program.groups.find((each) => each.id === groupId);
  return index === null ? group?.condition : group?.rules[index]?.condition;
}

function replaceCondition(
  program: Program,
  groupId: GroupId,
  index: number | null,
  condition: JoinedCondition,
): Program {
  const group = program.groups.find((each) => each.id === groupId)!;
  return index === null
    ? {
        ...program,
        groups: program.groups.map((each) =>
          each.id === groupId ? { ...each, condition } : each,
        ),
      }
    : replaceRule(program, groupId, index, {
        ...group.rules[index],
        condition,
      });
}

/** The row or the list at `path`; none where the path names nothing. */
function partAt(
  condition: JoinedCondition,
  path: ConditionPath,
): JoinedCondition | undefined {
  if (path.length === 0) return condition;
  const [at, ...rest] = path;
  const part = "parts" in condition ? condition.parts[at] : undefined;
  return part && partAt(part, rest);
}

/**
 * The condition with the part at `path`, which names one, replaced by `next`, or taken out for a null
 * `next`. A list left with no part goes too; null where nothing is left.
 */
function replacedAt(
  condition: JoinedCondition,
  path: ConditionPath,
  next: JoinedCondition | null,
): JoinedCondition | null {
  if (path.length === 0 || !("parts" in condition)) return next;
  const [at, ...rest] = path;
  const parts = condition.parts.flatMap((part, each) => {
    if (each !== at) return [part];
    const replaced = replacedAt(part, rest, next);
    return replaced === null ? [] : [replaced];
  });
  return parts.length === 0
    ? null
    : { connective: condition.connective, parts };
}

/** How many lists stand one within another, the list at the top counting as the first. */
function listDepth(condition: JoinedCondition): number {
  if (!("parts" in condition)) return 0;
  return (
    1 +
    condition.parts.reduce(
      (deepest, part) => Math.max(deepest, listDepth(part)),
      0,
    )
  );
}

/**
 * The program with the part at `path` replaced by what `change` gives for it: null takes the part
 * out, undefined refuses the edit. `change` also gets the connective of the list the part stands in,
 * the whole condition counting as standing in a list „wszystkie”. A list at the top left with one
 * condition of the closed list gives that condition. Null where the address names nothing, the edit
 * is refused, the condition would be what it was or empty, or its lists would stand deeper than the
 * program check reads.
 */
function withPart(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
  change: (
    part: JoinedCondition,
    standsIn: ConnectiveId,
  ) => JoinedCondition | null | undefined,
): Program | null {
  const whole = wholeCondition(program, groupId, index);
  const part = whole && partAt(whole, path);
  if (!whole || !part) return null;
  const list = path.length === 0 ? undefined : partAt(whole, path.slice(0, -1));
  const next = change(part, list && "parts" in list ? list.connective : "all");
  if (next === undefined) return null;
  let condition = replacedAt(whole, path, next);
  if (condition === null) return null;
  if (
    "parts" in condition &&
    condition.parts.length === 1 &&
    "kind" in condition.parts[0]
  )
    condition = condition.parts[0];
  if (
    sameData(condition, whole) ||
    listDepth(condition) > CONDITION_DEPTH_BOUND
  )
    return null;
  return replaceCondition(program, groupId, index, condition);
}

/** The condition of the closed list in the row at `path`; none for a list. */
function rowAt(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Condition | undefined {
  const whole = wholeCondition(program, groupId, index);
  const part = whole && partAt(whole, path);
  return part && "kind" in part ? part : undefined;
}

/**
 * The row at `path` as a condition of the closed list or as a gone part (D-547), which stands in a
 * row's place too; none for a list.
 */
function rowOrGoneAt(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Condition | GonePart | undefined {
  const whole = wholeCondition(program, groupId, index);
  const part = whole && partAt(whole, path);
  return part && !("parts" in part) ? part : undefined;
}

/**
 * The row at `path` switched to `kind` (null index selects the group), with the data's default
 * number; a condition that names a resource takes the first of `resources`, „Zapas” the item the
 * data names as its default where `items` holds it, otherwise the first of `items`. A gone part at the
 * row is replaced by the kind (D-547). Null when the kind is already chosen, there is nothing to name or the path names no row.
 */
export function withConditionKind(
  program: Program,
  groupId: GroupId,
  index: number | null,
  kind: ConditionKind,
  resources: readonly ResourceId[],
  items: readonly ItemId[],
  path: ConditionPath = [],
): Program | null {
  const previous = rowOrGoneAt(program, groupId, index, path);
  if (!previous || (!isGonePart(previous) && previous.kind === kind))
    return null;
  const condition = newCondition(kind, resources, items);
  if (!condition) return null;
  return withPart(program, groupId, index, path, () => condition);
}

/** The resource of the row at `path`; a null index selects the group. Null result when unchanged or absent. */
export function withConditionResource(
  program: Program,
  groupId: GroupId,
  index: number | null,
  resource: ResourceId,
  path: ConditionPath = [],
): Program | null {
  const previous = rowAt(program, groupId, index, path);
  if (!previous || !("resource" in previous) || previous.resource === resource)
    return null;
  return withPart(program, groupId, index, path, () => ({
    ...previous,
    resource,
  }));
}

/** The place of the gear of the row at `path`; a null index selects the group. Null result when unchanged or absent. */
export function withConditionPlace(
  program: Program,
  groupId: GroupId,
  index: number | null,
  place: GearPlace,
  path: ConditionPath = [],
): Program | null {
  const previous = rowAt(program, groupId, index, path);
  if (!previous || !("place" in previous) || previous.place === place)
    return null;
  return withPart(program, groupId, index, path, () => ({
    ...previous,
    place,
  }));
}

/** The item of the row at `path`; a null index selects the group. Null result when unchanged or absent. */
export function withConditionItem(
  program: Program,
  groupId: GroupId,
  index: number | null,
  item: ItemId,
  path: ConditionPath = [],
): Program | null {
  const previous = rowAt(program, groupId, index, path);
  if (!previous || !("item" in previous) || previous.item === item) return null;
  return withPart(program, groupId, index, path, () => ({ ...previous, item }));
}

/**
 * The direction of the row at `path`, `opposite` for the second one; a null index selects the group.
 * The number and the target stay. Null result when unchanged, when the condition has one direction or
 * when absent.
 */
export function withConditionDirection(
  program: Program,
  groupId: GroupId,
  index: number | null,
  opposite: boolean,
  path: ConditionPath = [],
): Program | null {
  const previous = rowAt(program, groupId, index, path);
  if (!previous || !("directions" in CONDITIONS[previous.kind])) return null;
  const next: Condition & { opposite?: true } = { ...previous };
  // Today's direction is written by the absence of the key (D-376).
  delete next.opposite;
  if (opposite) next.opposite = true;
  return withPart(program, groupId, index, path, () => next);
}

/** The number of the row at `path`; a null index selects the group. Null result when unchanged or absent. */
export function withConditionValue(
  program: Program,
  groupId: GroupId,
  index: number | null,
  value: number,
  path: ConditionPath = [],
): Program | null {
  const previous = rowAt(program, groupId, index, path);
  if (!previous || !("value" in previous) || previous.value === value)
    return null;
  return withPart(program, groupId, index, path, () => ({
    ...previous,
    value,
  }));
}

/**
 * The program with `newPart` appended to the list at `path`; a condition of one row counts as a list
 * „wszystkie” holding it. Null at a row of a list.
 */
function withPartAppended(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
  newPart: (list: ConditionList) => JoinedCondition,
): Program | null {
  return withPart(program, groupId, index, path, (part) => {
    // A gone part is no list, so a row is not added to it, even as the whole condition (D-547).
    if (isGonePart(part)) return undefined;
    if (!("parts" in part) && path.length > 0) return undefined;
    const list: ConditionList =
      "parts" in part ? part : { connective: "all", parts: [part] };
    return {
      connective: list.connective,
      parts: [...list.parts, newPart(list)],
    };
  });
}

/** „+ warunek” under the list at `path`: a row „Zawsze” at its end. */
export function withConditionRow(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Program | null {
  return withPartAppended(program, groupId, index, path, () => ({
    kind: "always",
  }));
}

/** „+ nawias” under the list at `path`: at its end a bracket of one row „Zawsze”, of the other connective. */
export function withConditionBracket(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Program | null {
  return withPartAppended(program, groupId, index, path, (list) => ({
    connective: OTHER_CONNECTIVE[list.connective],
    parts: [{ kind: "always" }],
  }));
}

/**
 * „W nawias” at the row or the list at `path`. A row goes into a bracket of its own, of the other
 * connective than its list's. A list of two parts or more, the whole condition or a bracket, goes
 * into a new list holding it alone, of the other connective than its own; a list of one part is left.
 */
export function withConditionWrapped(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Program | null {
  return withPart(program, groupId, index, path, (part, standsIn) => {
    if ("parts" in part)
      return part.parts.length < 2
        ? undefined
        : { connective: OTHER_CONNECTIVE[part.connective], parts: [part] };
    const bracket: ConditionList = {
      connective: OTHER_CONNECTIVE[standsIn],
      parts: [part],
    };
    // A list at the top cannot hold a row alone, so the one row of a condition keeps a list around
    // its bracket.
    return path.length === 0
      ? { connective: standsIn, parts: [bracket] }
      : bracket;
  });
}

/**
 * The move of the row at `path`, „W górę” or „W dół” of its „⋯”: it changes places with the part before
 * it (-1) or after it (1) in its list, a bracket whole. Null at the ends of the list and for a bracket,
 * which is not moved by this.
 */
export function withConditionRowMoved(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
  step: -1 | 1,
): Program | null {
  const at = path.at(-1);
  if (at === undefined) return null;
  return withPart(program, groupId, index, path.slice(0, -1), (list) => {
    if (!("parts" in list)) return undefined;
    const row = list.parts[at];
    const other = list.parts[at + step];
    if (!row || "parts" in row || !other) return undefined;
    const parts = [...list.parts];
    parts[at] = other;
    parts[at + step] = row;
    return { connective: list.connective, parts };
  });
}

/**
 * „Usuń warunek” of the row at `path`, with each bracket it leaves empty. Null for the last row of the
 * condition, which is never left empty.
 */
export function withoutConditionRow(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Program | null {
  return withPart(program, groupId, index, path, (part) =>
    "parts" in part ? undefined : null,
  );
}

/**
 * Whether the part at `path` of `condition` is a bracket that holds every row of the condition: each
 * list above it holds it alone, so that deleting it would leave nothing.
 */
export function holdsWholeCondition(
  condition: JoinedCondition,
  path: ConditionPath,
): boolean {
  const part = partAt(condition, path);
  if (path.length === 0 || part === undefined || !("parts" in part))
    return false;
  return path.every((_, depth) => {
    const list = partAt(condition, path.slice(0, depth));
    return list !== undefined && "parts" in list && list.parts.length === 1;
  });
}

/**
 * „Usuń nawias” of the bracket at `path`: it goes with what it holds and each bracket it leaves
 * empty, or, where it holds the whole condition, only its parentheses go — its rows take the place of
 * the list that holds it alone, with its connective (D-288). Null for the whole condition, which is
 * no bracket, and for a row.
 */
export function withoutConditionBracket(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
): Program | null {
  const whole = wholeCondition(program, groupId, index);
  if (whole !== undefined && holdsWholeCondition(whole, path))
    return withPart(program, groupId, index, path.slice(0, -1), (list) =>
      "parts" in list ? list.parts[0] : undefined,
    );
  return withPart(program, groupId, index, path, (part) =>
    "parts" in part ? null : undefined,
  );
}

/** The switch „wszystkie / którykolwiek” of the list at `path`, which a list of two parts or more has. */
export function withConditionConnective(
  program: Program,
  groupId: GroupId,
  index: number | null,
  path: ConditionPath,
  connective: ConnectiveId,
): Program | null {
  return withPart(program, groupId, index, path, (part) =>
    "parts" in part && part.parts.length > 1
      ? { connective, parts: part.parts }
      : undefined,
  );
}
