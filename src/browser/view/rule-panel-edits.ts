/**
 * Zmiany, które wybór w panelu reguły zamienia na nowy program: wybrane pole, wybrana funkcja i wpisana
 * liczba (D-425). Panel zostaje w `rule-panel.tsx`; te funkcje nie rysują nic i nie czytają jego stanu,
 * więc stoją w osobnym pliku, żeby funkcja panelu nie przekraczała progu. Nic nie uruchamia się przy
 * imporcie tego modułu.
 */
import type { GearPlace } from "../sim/data/gear.js";
import type { ItemId } from "../sim/data/items.js";
import type { ResourceId } from "../sim/data/resources.js";
import { isGonePart } from "../sim/gone-parts.js";
import { isFunctionUse } from "../sim/program-functions.js";
import type {
  Action,
  Condition,
  FunctionId,
  GameState,
  GonePart,
  GroupId,
  Program,
  ProgramKind,
  RuleAction,
} from "../sim/types.js";
import {
  type ConditionPath,
  withConditionDirection,
  withConditionItem,
  withConditionKind,
  withConditionPlace,
  withConditionResource,
  withConditionValue,
} from "./condition-edits.js";
import { withFunctionUse } from "./function-picks.js";
import { namesItem } from "./item-target-pick.js";
import {
  offeredItems,
  offeredResources,
  type RuleField,
  switchItems,
  withActionItem,
  withActionKind,
  withActionResource,
} from "./program-editor.js";

/**
 * The rule or group a change addresses: its group, its place in the group (null for the group's own
 * condition), the address of its open row and that row's condition, and its action, null for a group.
 */
type RuleTarget = {
  groupId: GroupId;
  index: number | null;
  row: ConditionPath;
  condition: Condition | GonePart | null;
  action: RuleAction | null;
};

/** The program after `value` is picked in `field` of `target`; null where it changes nothing. */
export function changedProgram(
  state: GameState,
  program: Program,
  target: RuleTarget,
  field: RuleField,
  value: string,
  programKind: ProgramKind,
): Program | null {
  const { groupId, index, row, condition, action } = target;
  switch (field) {
    case "condition":
      return withConditionKind(
        program,
        groupId,
        index,
        value as Condition["kind"],
        offeredResources(state),
        offeredItems(state),
        row,
      );
    case "conditionDirection":
      return withConditionDirection(
        program,
        groupId,
        index,
        value === "opposite",
        row,
      );
    case "conditionTarget": {
      // A gone condition has no target to pick (D-547).
      if (condition !== null && isGonePart(condition)) return null;
      const kind =
        condition !== null && "kind" in condition ? condition.kind : null;
      if (kind === "emptyPlace")
        return withConditionPlace(
          program,
          groupId,
          index,
          value as GearPlace,
          row,
        );
      return kind === "hereBelow"
        ? withConditionResource(
            program,
            groupId,
            index,
            value as ResourceId,
            row,
          )
        : withConditionItem(program, groupId, index, value as ItemId, row);
    }
    case "action":
      return index === null
        ? null
        : withActionKind(
            program,
            groupId,
            index,
            value as Action["kind"],
            offeredResources(state),
            switchItems(state, value as Action["kind"], programKind),
          );
    case "actionTarget":
      if (index === null) return null;
      // An item verb takes an item of its own targets, any other verb a resource.
      return action !== null &&
        !isGonePart(action) &&
        !isFunctionUse(action) &&
        namesItem(action)
        ? withActionItem(program, groupId, index, value as ItemId)
        : withActionResource(program, groupId, index, value as ResourceId);
    case "number":
      return null;
  }
}

/** The program after the pick of the function `id` in the rule at `index`; null where it does already. */
export function pickedFunctionProgram(
  program: Program,
  groupId: GroupId,
  index: number,
  id: FunctionId,
): Program | null {
  return withFunctionUse(program, groupId, index, id);
}

/** The program after the number `value` is committed to the condition at `row`; null where it changes nothing. */
export function committedNumberProgram(
  program: Program,
  groupId: GroupId,
  index: number | null,
  value: number,
  row: ConditionPath,
): Program | null {
  return withConditionValue(program, groupId, index, value, row);
}
