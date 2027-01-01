/**
 * What the editing of a rule reads of the player's functions (D-290, D-1146): the functions the
 * program shown names, the group „Funkcje” of the pick of an action with the functions it offers, the
 * things the pick of a variable offers (D-1206), and the program after a function or a value is picked.
 * Built from the game state, with nothing drawn; nothing runs when the module is imported.
 */
import { ITEMS, type ItemId } from "../sim/data/items.js";
import { targetName } from "../sim/element-words.js";
import { usableInCopy } from "../sim/function-copy.js";
import { newUse, type Discovered } from "../sim/function-uses.js";
import {
  standsAtResource,
  thingsFitting,
  variablePlaces,
} from "../sim/function-variables.js";
import { shownRun } from "../sim/outing.js";
import { isFunctionUse } from "../sim/program-functions.js";
import type {
  GameState,
  GroupId,
  Program,
  ProgramFunction,
  ProgramKind,
  RuleAction,
  ShownRun,
  VariableId,
  VariableValue,
} from "../sim/types.js";
import { replaceRule } from "./condition-edits.js";
import { resourcesOfRun } from "./program-editor.js";
import {
  absentReason,
  seeksUnseen,
  type RulePickCell,
  type RulePickGroup,
} from "./rule-picks.js";

/** The identifier of the group „Funkcje” of the pick of an action. */
export const FUNCTION_GROUP = "functions";

export type EditedFunctions = {
  /** The functions the uses of the program shown name: those of the copy, or those of the list. */
  held: readonly ProgramFunction[] | undefined;
  /** The function the rule of the editing uses; null where its action is no use. */
  used: ProgramFunction | null;
  /** The functions the pick of an action offers, in the order they were made. */
  offered: ProgramFunction[];
};

/**
 * The functions of the editing of a rule with the action `action`, in the copy of a map run where
 * `copy` is set. A program is offered the functions of its kind, and in a map run those of the copy
 * too; the editing of a rule of a function, where `within` is given, is offered none (D-290).
 */
export function editedFunctions(
  state: GameState,
  copy: boolean,
  programKind: ProgramKind,
  action: RuleAction | null,
  within: { number: string } | undefined,
): EditedFunctions {
  const run = copy ? shownRun(state) : null;
  const held = run === null ? state.functions : run.copy.functions;
  const usable =
    run === null
      ? (state.functions ?? [])
      : usableInCopy(run.copy, state.functions);
  const usedId = action !== null && isFunctionUse(action) ? action.use : null;
  return {
    held,
    used: held?.find((each) => each.id === usedId) ?? null,
    offered: within
      ? []
      : usable
          .filter(({ kind }) => kind === programKind)
          .sort((a, b) => a.id - b.id),
  };
}

/**
 * The group „Funkcje” of the pick, shown first where the rule holds a use; null where there is no
 * function to pick. A cell's value is the number of its function. A function that holds a thing the
 * map lacks stands open like any other, since its rule is passed over (D-990).
 */
export function functionPickGroup(
  offered: readonly ProgramFunction[],
  action: RuleAction,
): RulePickGroup<string, typeof FUNCTION_GROUP> | null {
  if (offered.length === 0) return null;
  const used = isFunctionUse(action) ? action.use : null;
  return {
    id: FUNCTION_GROUP,
    label: "Funkcje",
    shown: used !== null,
    cells: offered.map(({ id, name }) => ({
      value: String(id),
      label: name,
      chosen: id === used,
      greyed: false,
      reason: null,
      time: null,
      note: null,
    })),
  };
}

/**
 * The program with the rule at `index` using the function `used`, with the values a new use begins with
 * (D-1201); null where it uses it already, so that the values the player set stay.
 */
export function withFunctionUse(
  program: Program,
  groupId: GroupId,
  index: number,
  used: ProgramFunction,
  discovered: Discovered,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (
    rule === undefined ||
    (isFunctionUse(rule.action) && rule.action.use === used.id)
  )
    return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: newUse(used, discovered),
  });
}

/** The program with `value` in the variable `id` of the use at `index`; null where it changes nothing. */
export function withUseValue(
  program: Program,
  groupId: GroupId,
  index: number,
  id: VariableId,
  value: VariableValue,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (
    rule === undefined ||
    !isFunctionUse(rule.action) ||
    rule.action.values?.[id] === value
  )
    return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: {
      ...rule.action,
      values: { ...rule.action.values, [id]: value },
    },
  });
}

/**
 * The pick of the thing in the variable `id` of a use of `used` that holds `value` (D-1206): the things of
 * `discovered` that fit every place of the variable, and the held value also where it does not. In a
 * run, `run`, a thing that has to lie where the run goes and does not stands greyed, and nothing else greys one
 * (D-289): what this character cannot do is picked, and its rule passed over. Where every place of the
 * variable seeks the unseen, such a thing stands open with the same words as its note (D-310).
 */
export function variableThingCells(
  used: Pick<ProgramFunction, "kind" | "rules">,
  id: VariableId,
  value: VariableValue,
  discovered: readonly string[],
  run: ShownRun | null,
): RulePickCell<string>[] {
  const fitting = thingsFitting(used, id).filter((thing) =>
    discovered.includes(thing),
  );
  const lying = run && resourcesOfRun(run);
  const absent = (thing: ItemId): string | null =>
    run === null ||
    !standsAtResource(used.rules, id, thing) ||
    lying!.has(thing)
      ? null
      : absentReason(run);
  const sought =
    run !== null &&
    variablePlaces(used.rules, id).every(
      (place) => place.of === "action" && seeksUnseen(place.action.kind, run),
    );
  return (Object.keys(ITEMS) as ItemId[])
    .filter((thing) => thing === value || fitting.includes(thing))
    .map((thing) => ({
      value: thing,
      label: targetName(ITEMS[thing].name),
      chosen: thing === value,
      greyed: !sought && absent(thing) !== null,
      reason: sought ? null : absent(thing),
      time: null,
      note: sought ? absent(thing) : null,
    }));
}
