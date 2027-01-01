/**
 * The condition of a kind that a program gets when the kind is picked, made from the data of the
 * conditions: the editing of a program takes it from here and decides nothing of what it holds.
 */
import { conditionTarget } from "./action-targets.js";
import { CONDITIONS, type ConditionDef } from "./data/conditions.js";
import { MOVE_KINDS } from "./data/creatures.js";
import { JOURNEY } from "./data/lands.js";
import type { ItemId } from "./data/items.js";
import type { ResourceId } from "./data/resources.js";
import { fittedPlaces } from "./gear-places.js";
import { conditionNumber } from "./program.js";
import type { Condition } from "./types.js";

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
  | "move"
  | "land"
  | "opposite"
  | "thingVariable"
  | "numberVariable"
> extends never
  ? true
  : never;

/**
 * A new condition of `kind`, made from what the data say it points at and whether it takes a number:
 * a number starts at the data's default, a resource is the first of `resources`, an item the one the
 * data name as the kind's default where `items` holds it, otherwise the first of `items`, a place
 * of the gear the first some item fits (D-459), a kind of a move the first of the data and a land the
 * one a journey starts in. Null where
 * there is nothing to name, and where the data give no number to a kind that points at a resource or
 * an item.
 */
export function newCondition(
  kind: ConditionKind,
  resources: readonly ResourceId[],
  items: readonly ItemId[],
): Condition | null {
  const value = conditionNumber(kind)?.defaultValue;
  switch (conditionTarget(kind)) {
    case "none":
      return (value === undefined ? { kind } : { kind, value }) as Condition;
    case "move":
      return { kind, move: Object.keys(MOVE_KINDS)[0] } as Condition;
    case "land":
      return { kind, land: JOURNEY.startingLand } as Condition;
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
