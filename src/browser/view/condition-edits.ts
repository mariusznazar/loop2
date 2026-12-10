/**
 * Pure edits of one rule's or one rule group's condition in a program, and the helpers that replace
 * a rule's place in its group. The rule panel and the program editor use them; nothing here draws.
 */
import { CONDITIONS } from "../sim/data/conditions.js";
import type { GearPlace } from "../sim/data/gear.js";
import { conditionNumber, fittedPlaces } from "../sim/program.js";
import type {
  Condition,
  GroupId,
  ItemId,
  Program,
  ProgramRule,
  ResourceId,
} from "../sim/types.js";

type ConditionKind = Condition["kind"];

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
 * A new condition of `kind`: a kind that takes a number starts with the data's default, one that
 * names a resource with the first of `resources`, „Zapas poniżej” and „Mam co najmniej” with the item
 * the data names as their default where `items` holds it, otherwise with the first of `items`. Null
 * where there is nothing to name, and for a kind none of the cases names, so that a kind added to the
 * data before the editor names it gives no condition. „Puste” starts with the first place some item
 * fits (D-459).
 */
function newCondition(
  kind: ConditionKind,
  resources: readonly ResourceId[],
  items: readonly ItemId[],
): Condition | null {
  if (kind === "always" || kind === "awayFromCampfire") return { kind };
  if (kind === "emptyPlace") {
    const place = fittedPlaces()[0];
    return place === undefined ? null : { kind, place };
  }
  const value = conditionNumber(kind)?.defaultValue;
  if (value === undefined) return null;
  switch (kind) {
    case "hereBelow": {
      const resource = resources[0];
      return resource === undefined ? null : { kind, resource, value };
    }
    case "itemBelow":
    case "itemAtLeast": {
      const preferred = CONDITIONS[kind].defaultItem;
      const item = items.includes(preferred) ? preferred : items[0];
      return item === undefined ? null : { kind, item, value };
    }
    case "temperatureBelow":
    case "satietyBelow":
    case "natureEnergyBelow":
    case "campfireLeftBelow":
    case "healthBelow":
    case "opponentHealthBelow":
      return { kind, value };
    default:
      return null;
  }
}

/**
 * The condition of the closed list the edits address; a null row addresses the group's own
 * condition, using the same controls as a rule. None for a list of conditions, which no edit here
 * changes.
 */
function conditionAt(
  program: Program,
  groupId: GroupId,
  index: number | null,
): Condition | undefined {
  const group = program.groups.find((each) => each.id === groupId);
  const condition =
    index === null ? group?.condition : group?.rules[index]?.condition;
  return condition && "kind" in condition ? condition : undefined;
}

function replaceCondition(
  program: Program,
  groupId: GroupId,
  index: number | null,
  condition: Condition,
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

/**
 * The condition switched to `kind` (null index selects the group), with the data's default number;
 * a condition that names a resource takes the first of `resources`, „Zapas poniżej” and „Mam co
 * najmniej” the item the data names as their default where `items` holds it, otherwise the first of
 * `items`. Null when the
 * kind is already chosen or there is nothing to name.
 */
export function withConditionKind(
  program: Program,
  groupId: GroupId,
  index: number | null,
  kind: ConditionKind,
  resources: readonly ResourceId[],
  items: readonly ItemId[],
): Program | null {
  const previous = conditionAt(program, groupId, index);
  if (!previous || previous.kind === kind) return null;
  const condition = newCondition(kind, resources, items);
  if (!condition) return null;
  return replaceCondition(program, groupId, index, condition);
}

/** The condition's resource; a null index selects the group. Null result when unchanged or absent. */
export function withConditionResource(
  program: Program,
  groupId: GroupId,
  index: number | null,
  resource: ResourceId,
): Program | null {
  const previous = conditionAt(program, groupId, index);
  if (
    !previous ||
    previous.kind !== "hereBelow" ||
    previous.resource === resource
  )
    return null;
  return replaceCondition(program, groupId, index, { ...previous, resource });
}

/** The condition's place of the gear; a null index selects the group. Null result when unchanged or absent. */
export function withConditionPlace(
  program: Program,
  groupId: GroupId,
  index: number | null,
  place: GearPlace,
): Program | null {
  const previous = conditionAt(program, groupId, index);
  if (!previous || previous.kind !== "emptyPlace" || previous.place === place)
    return null;
  return replaceCondition(program, groupId, index, { ...previous, place });
}

/** The condition's item; a null index selects the group. Null result when unchanged or absent. */
export function withConditionItem(
  program: Program,
  groupId: GroupId,
  index: number | null,
  item: ItemId,
): Program | null {
  const previous = conditionAt(program, groupId, index);
  if (
    !previous ||
    (previous.kind !== "itemBelow" && previous.kind !== "itemAtLeast") ||
    previous.item === item
  )
    return null;
  return replaceCondition(program, groupId, index, { ...previous, item });
}

/** The condition's number; a null index selects the group. Null result when unchanged or absent. */
export function withConditionValue(
  program: Program,
  groupId: GroupId,
  index: number | null,
  value: number,
): Program | null {
  const previous = conditionAt(program, groupId, index);
  if (!previous || !("value" in previous) || previous.value === value)
    return null;
  return replaceCondition(program, groupId, index, { ...previous, value });
}
