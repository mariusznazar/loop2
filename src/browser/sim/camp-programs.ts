// What a program of each kind may hold: a map program every action and condition of the data, a camp
// program those of its own closed lists, with the words and the numbers they have at the camp.
import { ACTIONS, type ActionDef } from "./data/actions.js";
import {
  CAMP_ACTIONS,
  CAMP_CONDITION_GROUPS,
  CAMP_CONDITIONS,
  CAMP_FIRST_RULE,
} from "./data/camp-programs.js";
import {
  CONDITION_GROUPS,
  CONDITIONS,
  type ConditionDef,
  type ConditionGroupId,
} from "./data/conditions.js";
import { ITEMS } from "./data/items.js";
import { numberedGroup } from "./numbered-group.js";
import { isFunctionUse } from "./program-functions.js";
import type {
  Action,
  Condition,
  JoinedCondition,
  Program,
  ProgramKind,
  Understanding,
} from "./types.js";

/** The kinds of actions a camp program may hold, in the order of its data. */
export const CAMP_ACTION_KINDS = Object.keys(
  CAMP_ACTIONS,
) as (keyof typeof CAMP_ACTIONS)[];

/** Whether a program of `programKind` may hold an action of `kind`. */
export function programTakesAction(
  programKind: ProgramKind,
  kind: Action["kind"],
): boolean {
  return programKind === "map" || Object.hasOwn(CAMP_ACTIONS, kind);
}

/** An action of a kind a camp program may hold. */
export type CampAction = Extract<Action, { kind: keyof typeof CAMP_ACTIONS }>;

/** A condition a camp program may hold. */
export type CampCondition = Extract<
  Condition,
  { kind: keyof typeof CAMP_CONDITIONS }
>;

/**
 * Whether a camp program may hold `action` with what it names: the camp has no place of work, so a
 * camp program makes nothing whose recipe asks for one (D-992).
 */
export function campMayHold(action: Action): action is CampAction {
  if (!programTakesAction("camp", action.kind)) return false;
  return (
    action.kind !== "craft" ||
    ITEMS[action.item].recipe?.workplace === undefined
  );
}

/** Whether a program of `programKind` may hold `action` with what it names (D-992). */
export function programMayHold(
  programKind: ProgramKind,
  action: Action,
): boolean {
  return programKind === "map" || campMayHold(action);
}

/** Whether a program of `programKind` may hold a condition of `kind`. */
export function programTakesCondition(
  programKind: ProgramKind,
  kind: Condition["kind"],
): boolean {
  return programKind === "map" || Object.hasOwn(CAMP_CONDITIONS, kind);
}

/** Whether a camp program may hold `condition`. */
export function campMayAsk(condition: Condition): condition is CampCondition {
  return programTakesCondition("camp", condition.kind);
}

/** The row of an action as a program of `programKind` reads it. */
export function programActionDef(
  programKind: ProgramKind,
  kind: Action["kind"],
): ActionDef {
  const def: ActionDef = ACTIONS[kind];
  return programKind === "camp" && kind in CAMP_ACTIONS
    ? { ...def, ...CAMP_ACTIONS[kind as keyof typeof CAMP_ACTIONS] }
    : def;
}

/** The row of a condition as a program of `programKind` reads it. */
export function programConditionDef(
  programKind: ProgramKind,
  kind: Condition["kind"],
): ConditionDef {
  const def: ConditionDef = CONDITIONS[kind];
  return programKind === "camp" && kind in CAMP_CONDITIONS
    ? { ...def, ...CAMP_CONDITIONS[kind as keyof typeof CAMP_CONDITIONS] }
    : def;
}

/** The label of a group of the pick of a condition in a program of `programKind`. */
export function conditionGroupLabel(
  programKind: ProgramKind,
  group: ConditionGroupId,
): string {
  const groups: Record<ConditionGroupId, { label: string }> =
    programKind === "camp"
      ? { ...CONDITION_GROUPS, ...CAMP_CONDITION_GROUPS }
      : CONDITION_GROUPS;
  return groups[group].label;
}

/** Whether the player has discovered an action that works at the camp, so may make a camp program. */
export function knowsCampAction(understanding: Understanding): boolean {
  return CAMP_ACTION_KINDS.some((kind) => understanding.actions.includes(kind));
}

/**
 * The content of a new camp program: the rule group „Grupa 1” under „Zawsze” with the ready rule of
 * the data where the player has discovered its condition, its action and its item, and empty where not.
 * It has no trip plan, so its lists stay empty and it has no switch.
 */
export function newCampProgram({
  actions,
  conditions,
  items,
}: Understanding): Program {
  const { condition, action } = CAMP_FIRST_RULE;
  const known =
    conditions.includes(condition.kind) &&
    actions.includes(action.kind) &&
    items.includes(action.item);
  return {
    tripPlan: { take: [], bring: [] },
    groups: [
      {
        ...numberedGroup(1),
        rules: known
          ? [{ id: 1, condition: { ...condition }, action: { ...action } }]
          : [],
      },
    ],
    nextGroupId: 2,
    nextRuleId: known ? 2 : 1,
  };
}

/** Whether every part of `condition`, at any depth, may stand in a camp program; a gone part may. */
function conditionFitsCamp(condition: JoinedCondition): boolean {
  if ("parts" in condition) return condition.parts.every(conditionFitsCamp);
  return "gone" in condition || programTakesCondition("camp", condition.kind);
}

/**
 * Whether the whole of `program` may stand in a camp program: its conditions and actions from the
 * closed lists of the camp or gone from the data, and its trip plan empty, without the switch. A use of
 * a function fits, since the program check asks for a function of the program's kind.
 */
export function fitsCamp(program: Program): boolean {
  const { take, bring, waitForAll } = program.tripPlan;
  return (
    take.length === 0 &&
    bring.length === 0 &&
    waitForAll === undefined &&
    program.groups.every(
      (group) =>
        conditionFitsCamp(group.condition) &&
        group.rules.every(
          ({ condition, action }) =>
            conditionFitsCamp(condition) &&
            ("gone" in action ||
              isFunctionUse(action) ||
              programMayHold("camp", action)),
        ),
    )
  );
}
