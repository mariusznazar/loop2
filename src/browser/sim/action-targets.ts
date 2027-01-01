import { ACTIONS, type ActionDef } from "./data/actions.js";
import {
  CONDITIONS,
  type ConditionDef,
  type ConditionTarget,
} from "./data/conditions.js";
import { FED_GROUPS, type FedGroupDef } from "./data/fed-people.js";
import { ITEMS, type ItemId } from "./data/items.js";
import { MAPS } from "./data/maps.js";
import { RESOURCES, type ResourceId } from "./data/resources.js";
import { keptPieceByPiece } from "./piece-keeping.js";
import type { Action, Condition } from "./types.js";

/** An action that names an item as its target. */
export type ItemAction = Extract<Action, { item: ItemId }>;

/**
 * Whether a kind of action takes an item as its target, as the data of the actions say: the row of
 * the kind names the property of the items' rows that gives it its targets. Read from the table at
 * each call.
 */
export function takesItem(kind: Action["kind"]): kind is ItemAction["kind"] {
  return (ACTIONS[kind] as ActionDef).itemTargets !== undefined;
}

/**
 * What a kind of condition points at, as the data of the conditions say: a resource of the map, an
 * item of the backpack, a place of the gear the player picks, a kind of a creature's move, or
 * nothing. Read from the table at each call, as `takesItem` reads the actions' table.
 */
export function conditionTarget(kind: Condition["kind"]): ConditionTarget {
  return (CONDITIONS[kind] as ConditionDef).target;
}

/** Whether a group of those fed lists the item as its food (D-1091). */
function onFedList(item: ItemId): boolean {
  return Object.values<FedGroupDef>(FED_GROUPS).some(
    ({ eats }) => eats !== "asTheCharacter" && eats[item] !== undefined,
  );
}

/**
 * The items a kind of action takes as its target: the items of the data, in the data's order, whose
 * row holds the property the action's row names, with those on a list of those fed where the row
 * asks it, narrowed to those kept piece by piece where the row asks that; none for a kind that takes
 * no item. Read from the tables at each call, never kept from the load, so a table the balance
 * instrument lays over the data is read too.
 */
export function itemTargets(kind: Action["kind"]): ItemId[] {
  const targets = (ACTIONS[kind] as ActionDef).itemTargets;
  if (targets === undefined) return [];
  const { property, fedLists } = targets;
  return (Object.keys(ITEMS) as ItemId[]).filter(
    (id) =>
      (ITEMS[id][property] !== undefined ||
        (fedLists === true && onFedList(id))) &&
      (targets.keptPieceByPiece !== true || keptPieceByPiece(id)),
  );
}

/**
 * The resources a kind of action takes as its target: the resources of the data that lie on a map of
 * the data, in the data's order, narrowed as the row asks: to the food, to the materials taken by
 * extraction or to all but those; none for a kind whose row names no targets among the resources.
 * Read from the tables at each call, as `itemTargets` reads them.
 */
export function resourceTargets(kind: Action["kind"]): ResourceId[] {
  const targets = (ACTIONS[kind] as ActionDef).resourceTargets;
  if (targets === undefined) return [];
  const onMaps = new Set(
    Object.values(MAPS).flatMap((map) => map.resources.map((each) => each.id)),
  );
  return (Object.keys(RESOURCES) as ResourceId[]).filter(
    (id) =>
      onMaps.has(id) &&
      (targets.food !== true || ITEMS[id].food !== undefined) &&
      (targets.extraction === undefined ||
        targets.extraction === (ITEMS[id].extraction !== undefined)),
  );
}
