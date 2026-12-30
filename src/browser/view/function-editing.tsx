/**
 * The change of the rules of a function where a program uses it (D-1148, D-164). A function is shown to
 * the parts that draw and edit a program as a program of one group under „Zawsze”, whose name is the
 * function's and whose rules are its rules under the numbers they bear in that use, so the rows, the
 * editing, its picks and the drag are those of a program, and the signs, marks and counts of the use
 * stand at them; in the places of the variables the rows show the values of the use. A function opened
 * on its own on Programy is shown so too, with no use and the names of its variables. A program made
 * so by an edit is turned back into the rules of the function, which go to the copy of the map run or to
 * the player's list, as the program shown says; no edit of it reaches the program. Beside the unfolded
 * rules of a function of the list stands which programs use it. Nothing runs when the module is
 * imported.
 */
import { useLayoutEffect, useRef } from "react";
import { functionUsers } from "../sim/function-acts.js";
import type { FunctionContent } from "../sim/program-check.js";
import {
  innerRuleId,
  innerRuleOf,
  isFunctionUse,
} from "../sim/program-functions.js";
import type {
  FunctionId,
  FunctionUse,
  JoinedCondition,
  Program,
  ProgramFunction,
  RuleId,
  SavedProgram,
} from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import { ReactButton } from "./controls/react-button.js";
import { addRule, ruleNumber } from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import type { PanelActions } from "./program-panel-parts.js";
import { useRuleDrag } from "./rule-drag.js";
import type { RulePanelOpen } from "./rule-panel.js";
import { addedRuleAction } from "./rule-picks.js";
import { DropLine, RuleRow, type ListParts } from "./rule-row.js";
import { ShownVariablesContext } from "./variable-words.js";

/** A function as one use of it shows it. */
export type FunctionView = {
  functionId: FunctionId;
  /** The rule of the program that uses the function. */
  user: RuleId;
  /** The number of that rule, such as „3.1”. */
  number: string;
  /** The condition of that rule, which every rule of the function stands under in this use. */
  using: JoinedCondition;
  /** The function as a program of one group, whose identity no group of a program shares. */
  program: Program;
  held: ProgramFunction;
  /** The use whose values the rows show; null for the function on its own. */
  use: FunctionUse | null;
};

/** `held` as a program of one group, its rules numbered as the use at the rule `user` numbers them. */
function asProgram(held: ProgramFunction, user: RuleId): Program {
  const rules = held.rules.map((own) => ({
    ...own,
    id: innerRuleId({ user, inner: own.id }),
  }));
  return {
    tripPlan: { take: [], bring: [] },
    groups: [
      { id: -user, name: held.name, condition: { kind: "always" }, rules },
    ],
    nextGroupId: 1,
    nextRuleId: held.nextRuleId,
  };
}

/** The number of the using rule where there is none: no rule of a program bears it. */
const NO_USER: RuleId = 0;

/** The function on its own (D-1148): no rule uses it, and its rules bear their numbers in it alone. */
export function ownFunctionView(held: ProgramFunction): FunctionView {
  return {
    functionId: held.id,
    user: NO_USER,
    number: "",
    using: { kind: "always" },
    program: asProgram(held, NO_USER),
    held,
    use: null,
  };
}

/** The function the rule `user` of `program` uses, as that use shows it; null where it uses none. */
function functionView(
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
  user: RuleId,
): FunctionView | null {
  for (const [groupIndex, group] of program.groups.entries()) {
    const ruleIndex = group.rules.findIndex((each) => each.id === user);
    if (ruleIndex < 0) continue;
    const { action, condition } = group.rules[ruleIndex];
    if (!isFunctionUse(action)) return null;
    const held = functions?.find((each) => each.id === action.use);
    if (held === undefined) return null;
    return {
      functionId: held.id,
      user,
      number: ruleNumber(groupIndex, ruleIndex),
      using: condition,
      program: asProgram(held, user),
      held,
      use: action,
    };
  }
  return null;
}

/** The function that holds the rule numbered `ruleId`; null for a rule of the program and for none. */
export function functionViewAt(
  program: Program,
  functions: readonly ProgramFunction[] | undefined,
  ruleId: RuleId | null,
): FunctionView | null {
  const inner = ruleId === null ? null : innerRuleOf(ruleId);
  return inner === null ? null : functionView(program, functions, inner.user);
}

/**
 * The rules of the function a view shows, under their numbers in the function. A rule an edit added
 * already bears such a number.
 */
function contentOf({
  groups: [{ rules }],
  nextRuleId,
}: Program): FunctionContent {
  return {
    rules: rules.map((each) => ({
      ...each,
      id: innerRuleOf(each.id)?.inner ?? each.id,
    })),
    nextRuleId,
  };
}

/**
 * What the editing of a rule is given: the program it changes and what a change and a copy of it do.
 * With `view` it is the function, so the change goes to the function, and the copy is the rule under
 * its number in the use.
 */
export function editorOf(
  view: FunctionView | null,
  program: Program,
  actions: Pick<PanelActions, "edit" | "editFunction">,
  onCopied: (made: RulePanelOpen) => void,
) {
  if (view === null) return { program, onCommit: actions.edit, onCopied };
  return {
    program: view.program,
    within: view,
    onCommit: (next: Program) =>
      actions.editFunction(view.functionId, contentOf(next)),
    onCopied: (made: RulePanelOpen) =>
      onCopied(
        made.ruleId === null
          ? made
          : {
              ...made,
              ruleId: innerRuleId({ user: view.user, inner: made.ruleId }),
            },
      ),
  };
}

/** „1.1”, „1.1 i 2.3”, „1.1, 2.3 i 4.1”. */
function listed(numbers: string[]): string {
  const last = numbers[numbers.length - 1];
  return numbers.length > 1
    ? `${numbers.slice(0, -1).join(", ")} i ${last}`
    : last;
}

/**
 * „Używają jej: Podstawowy mag (reguła 3.1), Eksperymenty (reguła 2.4). Zmiana działa w obu.”: the
 * programs of the list that use the function, each with the numbers of the rules that do (D-1148).
 */
export function usersSentence(
  programs: readonly SavedProgram[],
  functionId: FunctionId,
): string {
  const users = functionUsers(programs, functionId);
  const named = users.map(({ program, places }) => {
    const numbers = places.map((at) => ruleNumber(at.groupIndex, at.ruleIndex));
    const word = numbers.length > 1 ? "reguły" : "reguła";
    return `${program.name} (${word} ${listed(numbers)})`;
  });
  const one = users.length === 1;
  const several = users.length === 2 ? "w obu" : "we wszystkich";
  const reach = one ? "w tym programie" : several;
  return `${one ? "Używa" : "Używają"} jej: ${named.join(", ")}. Zmiana działa ${reach}.`;
}

/**
 * The rules of the function `view` shows, as a list of their own with its drag, its „+ reguła” and
 * the focus after a drop. The focus after the editing of one of them closes is that of the program panel.
 */
export function FunctionList({
  parts,
  view,
}: {
  parts: ListParts;
  view: FunctionView;
}) {
  const root = useRef<HTMLDivElement>(null);
  // The rule a drop moved, which takes the focus once it is drawn in its new place.
  const dropped = useRef<RuleId | null>(null);
  const programKind = useProgramKind();
  const [group] = view.program.groups;
  const drag = useRuleDrag({
    program: view.program,
    root,
    commit: (next, _, move?: MoveHint) => {
      dropped.current = move?.kind === "rule" ? move.ruleId : null;
      parts.editFunction(view.functionId, contentOf(next), move);
    },
  });
  useLayoutEffect(() => {
    const id = dropped.current;
    if (id === null) return;
    dropped.current = null;
    root.current?.querySelector<HTMLElement>(`[data-rule="${id}"]`)?.focus();
  });
  const firstAction = addedRuleAction(parts.state, programKind);

  function add(): void {
    if (firstAction === null) return;
    const next = addRule(view.program, group.id, firstAction);
    if (next === null) return;
    parts.editFunction(view.functionId, contentOf(next));
    parts.onOpen({
      groupId: group.id,
      ruleId: innerRuleId({ user: view.user, inner: view.program.nextRuleId }),
      field: "condition",
      justAdded: true,
    });
  }

  const inList: ListParts = { ...parts, drag };
  return (
    <div
      className="rule-inner-list"
      ref={root}
      data-rules-of={group.id}
      onClickCapture={drag.swallowClick}
      onContextMenu={drag.holdMenu}
    >
      <ShownVariablesContext value={{ held: view.held, use: view.use }}>
        <ol className="rule-list-rules">
          {group.rules.map((own, index) => (
            <RuleRow
              key={own.id}
              parts={inList}
              groupId={group.id}
              rule={own}
              id={own.id}
              number={
                view.number === ""
                  ? String(index + 1)
                  : `${view.number}.${index + 1}`
              }
            />
          ))}
        </ol>
      </ShownVariablesContext>
      {/* Drawn empty: the drag puts the lifted copy of a row in it (`rule-drag.ts`). */}
      <div className="rule-drag-layer" ref={drag.layer} />
      {drag.line === null ? null : <DropLine top={drag.line.top} />}
      <div className="rule-list-actions">
        <ReactButton
          text="+ reguła"
          kind="action"
          variant="small"
          disabled={firstAction === null}
          onClick={add}
        />
      </div>
    </div>
  );
}

/** What stands under the row of an unfolded use: who else the function reaches, and its rules. */
export function FunctionRules({
  parts,
  user,
}: {
  parts: ListParts;
  user: RuleId;
}) {
  const view = functionView(parts.program, parts.functions, user);
  if (view === null) return null;
  return (
    <li className="rule-inner">
      {parts.listedPrograms === null ? null : (
        <p className="rule-function-users">
          {usersSentence(parts.listedPrograms, view.functionId)}
        </p>
      )}
      <FunctionList parts={parts} view={view} />
    </li>
  );
}
