/**
 * What the conditions of a rule just added suggest for its action (D-988, D-989, D-306): the action
 * written into the rule, the group of the pick of an action that opens, and the thing an action the
 * player clicks starts from. What each condition suggests in each direction is data
 * (`data/conditions.ts`); the rule panel calls the Hook with every pick made in its editing and commits
 * the program it gives back, so a condition and the action it writes make one edit.
 */
import { useState } from "react";
import {
  ACTIONS,
  type ActionDef,
  type ActionGroupId,
} from "../sim/data/actions.js";
import {
  CONDITIONS,
  type ActionSuggestion,
  type ConditionDef,
} from "../sim/data/conditions.js";
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { ResourceId } from "../sim/data/resources.js";
import { itemTargets, takesItem } from "../sim/action-targets.js";
import { isGonePart } from "../sim/gone-parts.js";
import { programMayHold } from "../sim/camp-programs.js";
import { allowedResources } from "../sim/program-check.js";
import type {
  Action,
  Condition,
  GameState,
  GonePart,
  GroupId,
  Program,
  ProgramKind,
} from "../sim/types.js";
import type { ConditionPath } from "./condition-edits.js";
import { rowAt } from "./condition-field.js";
import {
  targetableResources,
  withAction,
  type RuleField,
} from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import { mayBePicked, programTakesActionGroup } from "./rule-picks.js";
import { takesResource } from "./rule-sentence.js";

type ActionKind = Action["kind"];

/** The thing a condition names: a resource of the map or an item of the backpack; null for any other. */
function thingOf(condition: Condition): ItemId | null {
  if ("resource" in condition) return condition.resource;
  return "item" in condition ? condition.item : null;
}

/** The action of `kind` on `thing`; null where the kind takes no such thing. */
function actionOn(kind: ActionKind, thing: ItemId): Action | null {
  if (takesItem(kind))
    return itemTargets(kind).includes(thing) ? { kind, item: thing } : null;
  // A thing that lies on no map is a target of no action on the map (D-289), whether or not the data
  // narrow the targets of the kind.
  if (!takesResource(kind) || !allowedResources(null).has(thing)) return null;
  const [resource] = targetableResources(kind, [thing as ResourceId]);
  return resource === undefined ? null : { kind, resource };
}

/** An action to write, or the group of the pick to open; null for a condition that suggests nothing. */
type Suggested = { write: Action } | { open: ActionGroupId } | null;

/**
 * What `condition` suggests: the action its data write on the thing it names where the player could pick
 * it now (D-289), otherwise the group of that action, otherwise the group its data open. An action or a
 * group a program of `programKind` does not take is passed over (D-992). Pure.
 */
export function suggestedBy(
  state: GameState,
  condition: Condition,
  programKind: ProgramKind = "map",
): Suggested {
  const { suggests }: ConditionDef = CONDITIONS[condition.kind];
  const direction = "opposite" in condition ? "opposite" : "plain";
  const suggestion: ActionSuggestion | undefined = suggests?.[direction];
  if (suggestion === undefined) return null;
  const thing = thingOf(condition);
  if (thing !== null)
    for (const kind of suggestion.writes ?? []) {
      const action = actionOn(kind, thing);
      if (action === null || !programMayHold(programKind, action)) continue;
      return mayBePicked(state, action, programKind)
        ? { write: action }
        : { open: (ACTIONS[kind] as ActionDef).group };
    }
  const row = suggestion.opens?.find(
    ({ holds, group }) =>
      programTakesActionGroup(programKind, group) &&
      (holds === undefined ||
        (thing !== null && ITEMS[thing][holds] !== undefined)),
  );
  return row === undefined ? null : { open: row.group };
}

/** What the editing of the rule `key` holds of the suggestions; see `useActionSuggestion`. */
type Held = {
  key: string;
  /** The conditions still write an action and open a group: the player has picked no action. */
  suggesting: boolean;
  /** The group the last condition that suggested one opens; null for the group of the rule's action. */
  group: ActionGroupId | null;
  /** The thing the condition changed last names. */
  thing: ItemId | null;
};

/** The rule an editing is open on, as the picks of its editing address it. */
type EditedRule = {
  /** Names the editing: another rule, group or a closed editing holds nothing of this one. */
  key: string;
  /** The rule was just added by „+ reguła” and its editing not closed since; no other has suggestions. */
  justAdded: boolean;
  state: GameState;
  groupId: GroupId;
  index: number | null;
  /** The address of the open row of the condition, the one a pick of a condition changes. */
  row: ConditionPath;
};

const CONDITION_FIELDS: readonly RuleField[] = [
  "condition",
  "conditionDirection",
  "conditionTarget",
];

/**
 * The suggestions of the editing of a rule just added: `group` is the group of the pick of an action
 * they open, and `after` gives the program after the pick of `value` in `field`, where `program` is the
 * one before it and `changed` the one the pick alone makes, null where it changes nothing. A pick of an
 * action or of its thing, the one the rule holds included, ends the writing and the opening; the thing
 * of the condition changed last goes on until the editing closes. In any other rule and in a group
 * `after` gives `changed` back. `end` ends the writing and the opening at a pick of a function, which
 * a condition never suggests (D-988).
 */
export function useActionSuggestion() {
  const [held, setHeld] = useState<Held | null>(null);
  const programKind = useProgramKind();

  function current(key: string): Held {
    return held?.key === key
      ? held
      : { key, suggesting: true, group: null, thing: null };
  }

  function afterCondition(rule: EditedRule, changed: Program): Program {
    const { key, state, groupId, index, row } = rule;
    const group = changed.groups.find((each) => each.id === groupId);
    const written = index === null ? undefined : group?.rules[index];
    const condition: Condition | GonePart | null =
      written === undefined ? null : rowAt(written.condition, row);
    if (index === null || condition === null || isGonePart(condition))
      return changed;
    const before = current(key);
    const thing = thingOf(condition);
    const suggested = before.suggesting
      ? suggestedBy(state, condition, programKind)
      : null;
    if (suggested === null) {
      setHeld({ ...before, thing });
      return changed;
    }
    if ("open" in suggested) {
      setHeld({ ...before, group: suggested.open, thing });
      return changed;
    }
    const { write } = suggested;
    setHeld({
      ...before,
      group: (ACTIONS[write.kind] as ActionDef).group,
      thing,
    });
    return withAction(changed, groupId, index, write) ?? changed;
  }

  function after(
    rule: EditedRule,
    field: RuleField,
    value: string,
    program: Program,
    changed: Program | null,
  ): Program | null {
    const { key, justAdded, state, groupId, index } = rule;
    if (!justAdded || index === null) return changed;
    if (CONDITION_FIELDS.includes(field))
      return changed === null ? null : afterCondition(rule, changed);
    const before = current(key);
    setHeld({ ...before, suggesting: false, group: null });
    if (field !== "action" || before.thing === null) return changed;
    const started = actionOn(value as ActionKind, before.thing);
    return started !== null && mayBePicked(state, started, programKind)
      ? withAction(program, groupId, index, started)
      : changed;
  }

  function end(key: string): void {
    setHeld({ ...current(key), suggesting: false, group: null });
  }

  return { groupOf: (key: string) => current(key).group, after, end };
}
