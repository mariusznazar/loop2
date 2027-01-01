/**
 * Zmiany, które wybór w panelu reguły zamienia na nowy program: wybrane pole, wybrana funkcja i wpisana
 * liczba, nazwa grupy oraz to, co panel czyta do rysowania edycji (D-425). Hak `usePickEdits` trzyma
 * wybory i ich wywołania zwrotne; panel (`rule-panel.tsx`) woła go w tym samym miejscu, w którym stały
 * jego haki, i zostaje z rysowaniem. Ten plik nie czyta `rule-panel.tsx`. Nic nie uruchamia się przy
 * imporcie tego modułu.
 */
import { type KeyboardEvent, type RefObject, useEffect, useState } from "react";
import type { ActionId } from "../sim/data/actions.js";
import type { MoveKind } from "../sim/data/creatures.js";
import type { GearPlace } from "../sim/data/gear.js";
import type { ItemId } from "../sim/data/items.js";
import type { LandId } from "../sim/data/lands.js";
import { isWalkTo } from "../sim/walk-things.js";
import type { MapDef } from "../sim/data/map-defs.js";
import { MAPS } from "../sim/data/maps.js";
import type { ResourceId } from "../sim/data/resources.js";
import { isGonePart } from "../sim/gone-parts.js";
import { mapRun } from "../sim/outing.js";
import { isFunctionUse, ownMark } from "../sim/program-functions.js";
import { ruleSigns } from "../sim/run-readouts.js";
import type {
  Action,
  Condition,
  FunctionId,
  GameState,
  GonePart,
  GroupId,
  Program,
  ProgramFunction,
  ProgramKind,
  ProgramRule,
  RuleAction,
  ShownRun,
  VariableId,
  VariableValue,
} from "../sim/types.js";
import { useActionSuggestion } from "./action-suggestion.js";
import {
  type ConditionPath,
  withConditionDirection,
  withConditionItem,
  withConditionKind,
  withConditionLand,
  withConditionMove,
  withConditionPlace,
  withConditionResource,
  withConditionValue,
} from "./condition-edits.js";
import type { FunctionView } from "./function-editing.js";
import {
  editedFunctions,
  withFunctionUse,
  withUseValue,
} from "./function-picks.js";
import { namesItem } from "./item-target-pick.js";
import { variablePicks, withPlainPicked } from "./variable-picks.js";
import {
  offeredItems,
  offeredResources,
  type RuleField,
  renameGroup,
  switchItems,
  withActionItem,
  withActionKind,
  withActionResource,
  withWalkThing,
  withWanderDirection,
} from "./program-editor.js";
import type { TutorialTracker } from "./tutorial-tracker.js";

/** The pick of the open row's condition, of the action or of a variable of a use, open under its row. */
export type OpenPick = "condition" | "action" | `variable:${VariableId}`;

/**
 * The open row and the pick open in the editing, as the panel's `useOpenField` gives them to the picks: the
 * row, its condition, the pick open, the group the player chose, and the way to show another.
 */
export type OpenField = {
  openKey: string;
  row: ConditionPath;
  single: Condition | GonePart | null;
  active: OpenPick | null;
  group: string | null;
  replaced: number;
  show: (
    active: OpenPick | null,
    at?: ConditionPath,
    group?: string | null,
  ) => void;
};

/**
 * The rule or group a pick addresses: its group, its place in the group (null for the group's own
 * condition), and its action.
 */
export type PickTarget = {
  groupId: GroupId;
  index: number | null;
  action: RuleAction | null;
  justAdded: boolean;
};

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
  /** Which thing of „Idź” the pick of a target changes, the number of its things for one more; none for the first. */
  nth?: number;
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
  const { groupId, index, row, condition, action, nth = 0 } = target;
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
      if (kind === "inLand")
        return withConditionLand(
          program,
          groupId,
          index,
          value as LandId,
          row,
        );
      if (kind === "opponentPrepares")
        return withConditionMove(
          program,
          groupId,
          index,
          value as MoveKind,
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
      if (action !== null && "kind" in action && action.kind === "wander")
        return withWanderDirection(program, groupId, index, value === "away");
      if (action !== null && "kind" in action && isWalkTo(action))
        return withWalkThing(program, groupId, index, nth, value as ResourceId);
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

/**
 * The key handler of the editing's section: Escape closes it, and a menu „⋯” that stands open in it closes
 * itself on that Escape instead, so the editing stays (D-501).
 */
export function editingKeyDown(
  own: RefObject<HTMLElement | null>,
  close: () => void,
): (event: KeyboardEvent<HTMLElement>) => void {
  return (event) => {
    if (event.key !== "Escape") return;
    // A menu „⋯” that stands open closes itself on this Escape, and the editing stays (D-501).
    if (own.current?.querySelector(".more-menu-block") != null) return;
    event.preventDefault();
    close();
  };
}

/**
 * What the editing of a rule or group reads to draw it: the marks beside its conditions in the copy of a
 * map run (D-300), the map of the run (D-302), and the functions of the editing (D-290).
 */
export function editingReadings(
  state: GameState,
  copy: boolean,
  programKind: ProgramKind,
  groupId: GroupId,
  rule: ProgramRule | undefined,
  action: RuleAction | null,
  within: Pick<FunctionView, "number" | "using"> | undefined,
) {
  // The marks beside the conditions stand in the editing of the copy of a map run alone (D-300), as
  // the function that picks the rule gives them; a rule or group it passed over has none.
  const judged = copy ? ruleSigns(state)?.judgement.marks : undefined;
  const held =
    judged === undefined
      ? undefined
      : rule === undefined
        ? judged.groups[groupId]
        : judged.rules[rule.id];
  // A rule of a function is judged under the condition of the use joined with its own.
  const marks =
    within === undefined || rule === undefined || held === undefined
      ? held
      : ownMark(within.using, rule.condition, held);
  // The map of the run, by whose solving condition and fed the note of its copy is worded (D-302).
  // A journey goes over no map, so nothing asks for a count there.
  const run = mapRun(state);
  const map: MapDef | undefined = run === null ? undefined : MAPS[run.mapId];
  const functions = editedFunctions(state, copy, programKind, action, within);
  return { marks, map, functions };
}

/**
 * The action the player picked in the editing `openKey` stands open on, null for none: an editing opened
 * on a rule that holds the action has picked none, and another rule, another group or a closed editing
 * starts with none. It is told to the tracker of the hints while it holds, and taken back when the
 * editing goes (D-482). Gives the call that records a pick.
 */
function usePickedAction(
  openKey: string,
  hints: Pick<TutorialTracker, "report"> | undefined,
) {
  const [picked, setPicked] = useState<{
    key: string;
    action: ActionId;
  } | null>(null);
  const action = picked?.key === openKey ? picked.action : null;
  useEffect(() => {
    hints?.report({ pickedAction: action });
  }, [hints, action]);
  useEffect(() => () => hints?.report({ pickedAction: null }), [hints]);
  return (value: ActionId | null): void =>
    setPicked(value === null ? null : { key: openKey, action: value });
}

/**
 * The target the picks of the open editing address: null where the panel draws nothing (no open editing,
 * or a group it does not find). Its picks run only from what the panel draws, so a rule it does not find
 * needs no test here.
 */
export function pickTargetOf(
  open: { justAdded?: true } | null,
  group: { id: GroupId } | undefined,
  index: number | null,
  action: RuleAction | null,
): PickTarget | null {
  return open === null || group === undefined
    ? null
    : { groupId: group.id, index, action, justAdded: open.justAdded === true };
}

/**
 * The picks of the editing, as the panel draws them: a pick of a field, of a function, of a value of a
 * variable and of a committed number, the name typed into the group's name field, and the edits the
 * pick fields get. `target` is null while the panel draws nothing, and then every pick is a no-op. The
 * hooks it calls stand here where the panel's own hooks stood, so the panel's order of hooks is
 * unchanged.
 */
export function usePickEdits({
  state,
  program,
  programKind,
  opened,
  target,
  onCommit,
  hints,
  within,
}: {
  state: GameState;
  program: Program;
  programKind: ProgramKind;
  opened: OpenField;
  target: PickTarget | null;
  /** The function whose rule the editing changes; none in the editing of a rule of a program. */
  within: Pick<FunctionView, "held" | "use"> | undefined;
  onCommit: (program: Program) => void;
  hints: Pick<TutorialTracker, "report"> | undefined;
}) {
  // The name typed into the group's name field while it has the focus; null while it has none.
  const [name, setName] = useState<string | null>(null);
  const pickedAction = usePickedAction(opened.openKey, hints);
  const suggestion = useActionSuggestion();
  const edited =
    within === undefined || target === null
      ? null
      : {
          within,
          program,
          groupId: target.groupId,
          index: target.index,
          row: opened.row,
        };
  const variables =
    edited === null
      ? undefined
      : variablePicks(edited, programKind, (next, field) => {
          // A pick of the action's thing ends what the conditions of a rule just added suggest (D-988).
          if (field === "actionTarget") suggestion.end(opened.openKey);
          onCommit(next);
        });

  /** A pick in `field`: the change goes to the page, and no other field opens. */
  function choose(field: RuleField, value: string, nth = 0): void {
    if (target === null) return;
    if (field === "action") pickedAction(value as ActionId);
    // A plain thing takes a variable's place, the thing under its mark included (D-1203).
    const plain =
      edited === null ? null : withPlainPicked(edited, field, value, nth);
    const changed =
      plain ??
      changedProgram(
        state,
        program,
        {
          groupId: target.groupId,
          index: target.index,
          row: opened.row,
          condition: opened.single,
          action: target.action,
          nth,
        },
        field,
        value,
        programKind,
      );
    const next = suggestion.after(
      {
        key: opened.openKey,
        justAdded: target.justAdded,
        state,
        groupId: target.groupId,
        index: target.index,
        row: opened.row,
      },
      field,
      value,
      program,
      changed,
    );
    if (next !== null) onCommit(next);
  }

  /** A pick of a function: no action is picked, and no condition writes over it (D-988). */
  function chooseFunction(
    offered: readonly ProgramFunction[],
    id: FunctionId,
    run: ShownRun | null,
  ): void {
    const used = offered.find((each) => each.id === id);
    if (target === null || target.index === null || used === undefined) return;
    pickedAction(null);
    suggestion.end(opened.openKey);
    const next = withFunctionUse(program, target.groupId, target.index, used, {
      items: state.understanding.items,
      // A journey goes over no map that would have to hold the first thing of a new use.
      run: run !== null && "world" in run ? null : run,
    });
    if (next !== null) onCommit(next);
  }

  /** „✕” at the thing `nth` of „Idź”: a pick of the player's, so no condition writes over it (D-988). */
  function removeThing(nth: number): void {
    if (target === null || target.index === null) return;
    suggestion.end(opened.openKey);
    const { groupId, index } = target;
    const next = withWalkThing(program, groupId, index, nth, null);
    if (next !== null) onCommit(next);
  }

  function chooseValue(id: VariableId, value: VariableValue): void {
    if (target === null || target.index === null) return;
    const next = withUseValue(program, target.groupId, target.index, id, value);
    if (next !== null) onCommit(next);
  }

  function commitNumber(value: number): void {
    if (target === null) return;
    const next =
      (edited === null ? null : withPlainPicked(edited, "number", value)) ??
      withConditionValue(
        program,
        target.groupId,
        target.index,
        value,
        opened.row,
      );
    if (next !== null) onCommit(next);
  }

  function commitName(): void {
    if (target === null || name === null) return;
    setName(null);
    const next = renameGroup(program, target.groupId, name);
    if (next !== null) onCommit(next);
  }

  return {
    name,
    setName,
    commitName,
    chooseFunction,
    chooseValue,
    commitNumber,
    groupOf: suggestion.groupOf,
    edits: {
      group: opened.group,
      onGroup: (id: string) => opened.show(opened.active, opened.row, id),
      onChoose: choose,
      onRemoveThing: removeThing,
      variables,
    },
  };
}
