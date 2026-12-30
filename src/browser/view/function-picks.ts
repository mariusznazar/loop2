/**
 * What the editing of a rule reads of the player's functions (D-290, D-1146): the functions the
 * program shown names, the group „Funkcje” of the pick of an action with the functions it offers, and
 * the program after one of them is picked. Built from the game state, with nothing drawn; nothing runs
 * when the module is imported.
 */
import { usableInCopy } from "../sim/function-copy.js";
import { isFunctionUse } from "../sim/program-functions.js";
import type {
  FunctionId,
  GameState,
  GroupId,
  Program,
  ProgramFunction,
  ProgramKind,
  RuleAction,
} from "../sim/types.js";
import { replaceRule } from "./condition-edits.js";
import type { RulePickGroup } from "./rule-picks.js";

/** The identifier of the group „Funkcje” of the pick of an action. */
export const FUNCTION_GROUP = "functions";

export type EditedFunctions = {
  /** The functions the uses of the program shown name: those of the copy, or those of the list. */
  held: readonly ProgramFunction[] | undefined;
  /** The name of the function the rule of the editing uses; null where its action is no use. */
  name: string | null;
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
  const run = copy ? state.run : null;
  const held = run === null ? state.functions : run.copy.functions;
  const usable =
    run === null
      ? (state.functions ?? [])
      : usableInCopy(run.copy, state.functions);
  const used = action !== null && isFunctionUse(action) ? action.use : null;
  return {
    held,
    name: held?.find((each) => each.id === used)?.name ?? null,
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

/** The program with the rule at `index` using the function `id`; null where it does already. */
export function withFunctionUse(
  program: Program,
  groupId: GroupId,
  index: number,
  id: FunctionId,
): Program | null {
  const rule = program.groups.find((group) => group.id === groupId)?.rules[
    index
  ];
  if (
    rule === undefined ||
    (isFunctionUse(rule.action) && rule.action.use === id)
  )
    return null;
  return replaceRule(program, groupId, index, {
    ...rule,
    action: { use: id },
  });
}
