/**
 * The picks of the rule panel's editing as data (D-290, D-306): the named groups of the cells of a
 * condition and of an action, the two steps of an action's pick, the note under each target of a map
 * run, and the first target a kind of action picks. Built from the game state, with nothing drawn; the
 * pick functions of `program-editor.ts` stay in use until Slice 28 removes them.
 */
import {
  ACTION_GROUPS,
  ACTIONS,
  type ActionDef,
  type ActionGroupId,
} from "../sim/data/actions.js";
import {
  CONDITION_GROUPS,
  CONDITIONS,
  type ConditionGroupId,
} from "../sim/data/conditions.js";
import { takesItem } from "../sim/action-targets.js";
import type { Action, Condition, GameState, ItemId } from "../sim/types.js";

import { itemTargetTime, knownTargets } from "./item-target-pick.js";
import {
  actionPick,
  actionTargetPick,
  actionTime,
  conditionPick,
  offeredResources,
} from "./program-editor.js";
import type { PickCell } from "./pick-cells.js";
import { takesResource } from "./rule-sentence.js";

type ActionKind = Action["kind"];
type ConditionKind = Condition["kind"];

/** One cell of a pick with the time and the note the rule panel draws beside it (D-293, D-306). */
export type RulePickCell<Value> = PickCell<Value> & {
  /** The time one carrying out takes, drawn beside the cell; null where none stands. */
  time: string | null;
  /** The note under the cell's name of what the map run holds of its target; null where none stands. */
  note: string | null;
};

/** One of the named groups of a pick; `shown` marks the group of the value the rule holds (D-290). */
export type RulePickGroup<Value, Id extends string> = {
  id: Id;
  label: string;
  shown: boolean;
  cells: RulePickCell<Value>[];
};

/**
 * The second step of an action's pick: the question the data give over its targets, or the sentence
 * of an action that takes no target (D-306).
 */
export type TargetStep =
  | { takesTarget: true; question: string; cells: RulePickCell<string>[] }
  | { takesTarget: false; sentence: string };

const NO_TARGET_SENTENCE = "Ta czynność nie potrzebuje celu.";
const ON_MAP_NOTE = "leży na tej mapie";
const NOT_IN_BACKPACK_NOTE = "brak w plecaku — reguła poczeka";

/**
 * The actions that take their targets from the backpack, whose notes say how many pieces it holds
 * (D-306). „Uderz”, „Napraw”, „Odnów”, „Ucisk” and „Wytwórz” take none of the notes.
 */
const TAKE_FROM_BACKPACK: readonly ActionKind[] = [
  "drop",
  "lightItem",
  "feedCampfire",
  "eat",
  "tend",
  "equip",
];

/**
 * The note under a target of a map run (D-306): „leży na tej mapie” at a target the seeking actions
 * find on the map, „{n} w plecaku” or „brak w plecaku — reguła poczeka” at one taken from the
 * backpack. None outside a map run, at a target that may not be picked, and at any other action's.
 */
function targetNote(
  state: GameState,
  kind: ActionKind,
  value: string,
  greyed: boolean,
): string | null {
  if (state.run === null || greyed) return null;
  if (takesResource(kind)) return ON_MAP_NOTE;
  if (!TAKE_FROM_BACKPACK.includes(kind)) return null;
  const pieces = state.run.character.backpack[value as ItemId];
  return pieces > 0 ? `${pieces} w plecaku` : NOT_IN_BACKPACK_NOTE;
}

/**
 * The four named groups of the conditions, in the order of the data (D-290), each with its cells in
 * the order of the conditions' sections and places; the group of the held condition is the one shown.
 * Pure.
 */
export function conditionPickGroups(
  state: GameState,
  held: Condition,
): RulePickGroup<ConditionKind, ConditionGroupId>[] {
  const cells = conditionPick(state, held).flatMap((section) => section.cells);
  return (Object.keys(CONDITION_GROUPS) as ConditionGroupId[]).map((id) => ({
    id,
    label: CONDITION_GROUPS[id].label,
    shown: CONDITIONS[held.kind].group === id,
    cells: cells
      .filter((cell) => CONDITIONS[cell.value].group === id)
      .map((cell) => ({ ...cell, time: null, note: null })),
  }));
}

/**
 * The six named groups of the actions, in the order of the data (D-290), each with its cells in the
 * order of the actions; a cell carries its time beside it, and the group of the held action is the one
 * shown. A group with no cell in sight stays in the list, so the names always stand in a row. Pure.
 */
export function actionPickGroups(
  state: GameState,
  held: Action,
): RulePickGroup<ActionKind, ActionGroupId>[] {
  const cells = actionPick(state, held).flatMap((section) => section.cells);
  const heldGroup = (ACTIONS[held.kind] as ActionDef).group;
  return (Object.keys(ACTION_GROUPS) as ActionGroupId[]).map((id) => ({
    id,
    label: ACTION_GROUPS[id].label,
    shown: heldGroup === id,
    cells: cells
      .filter((cell) => (ACTIONS[cell.value] as ActionDef).group === id)
      .map((cell) => ({
        ...cell,
        time: actionTime(state, cell.value),
        note: null,
      })),
  }));
}

/**
 * The second step of an action's pick (D-306): the question the data give and the targets the
 * Understanding holds, each with its time where the item's action takes one (D-293) and its note; or
 * the sentence of an action that takes no target. Pure.
 */
export function actionTargetStep(state: GameState, held: Action): TargetStep {
  const def: ActionDef = ACTIONS[held.kind];
  const targets = actionTargetPick(state, held);
  if (targets === null || def.question === undefined)
    return { takesTarget: false, sentence: NO_TARGET_SENTENCE };
  return {
    takesTarget: true,
    question: def.question,
    cells: targets.map((cell) => ({
      ...cell,
      time: takesItem(held.kind)
        ? itemTargetTime(state, held.kind, cell.value)
        : null,
      note: targetNote(state, held.kind, cell.value, cell.greyed),
    })),
  };
}

/**
 * The action a pick of `kind` sets in a rule (D-290): a kind that takes a target gets its first target
 * that can be picked, in the order the pick offers them; null where it takes one and none can be
 * picked. Pure.
 */
export function actionOfKind(
  state: GameState,
  kind: ActionKind,
): Action | null {
  if (takesResource(kind)) {
    const resource = offeredResources(state)[0];
    return resource === undefined ? null : { kind, resource };
  }
  if (takesItem(kind)) {
    const item = knownTargets(state, kind)[0];
    return item === undefined ? null : { kind, item };
  }
  return { kind };
}
