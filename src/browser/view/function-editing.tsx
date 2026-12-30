/**
 * The change of the rules of a function where a program uses it (D-1148, D-164). A function is shown to
 * the parts that draw and edit a program as a program of one group under „Zawsze”, whose name is the
 * function's and whose rules are its rules under the numbers they bear in that use, so the rows, the
 * editing, its picks and the drag are those of a program, and the signs, marks and counts of the use
 * stand at them; in the places of the variables the rows show the values of the use. A function opened
 * on its own on Programy is shown so too, with no use and the names of its variables. A program made
 * so by an edit is turned back into the rules of the function, which go to the copy of the map run or to
 * the player's list, as the program shown says; no edit of it reaches the program. Under the rules stands
 * „+ zmienna”, which opens the choice of the variables in their place (D-1204). Beside the unfolded
 * rules of a function of the list stands which programs use it, and in which of those uses a rule will
 * not work (D-1148). Nothing runs when the module is imported.
 */
import {
  Fragment,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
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
import { choiceRefusal, type ChoiceRefusal } from "../sim/variable-edits.js";
import { unfitUses } from "../sim/function-uses.js";
import type { MoveHint } from "./chronicle-entries.js";
import { DeletionLine } from "./change-marks.js";
import { ReactButton } from "./controls/react-button.js";
import { unfitText } from "./function-save-lines.js";
import { addRule, ruleNumber } from "./program-editor.js";
import { useProgramKind } from "./program-kind.js";
import type { PanelActions } from "./program-panel-parts.js";
import { useRuleDrag } from "./rule-drag.js";
import type { RulePanelOpen } from "./rule-panel.js";
import { addedRuleAction } from "./rule-picks.js";
import { DropLine, RuleRow, type ListParts } from "./rule-row.js";
import { VariableChoice } from "./variable-choice.js";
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

/** The content of the function `held` as it stands, which a change of its variables starts from. */
export function heldContent(held: ProgramFunction): FunctionContent {
  const { rules, nextRuleId, variables, nextVariableId } = held;
  return {
    rules,
    nextRuleId,
    ...(variables !== undefined && { variables, nextVariableId }),
  };
}

/**
 * The content of the function `view` shows with the rules of its program, under their numbers in the
 * function; a rule an edit added already bears such a number. The variables are those the function has.
 */
function contentOf(
  { held }: FunctionView,
  { groups: [{ rules }], nextRuleId }: Program,
): FunctionContent {
  return {
    ...heldContent(held),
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
      actions.editFunction(view.functionId, contentOf(view, next)),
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
 * What the sentence beside a function says of its uses on the list: who uses it, and in which of the
 * uses a rule of it will not work (D-1148, D-1202).
 */
export function usersWords(
  programs: readonly SavedProgram[],
  held: ProgramFunction,
): ReactNode {
  const unfit = unfitText(unfitUses(programs, held));
  return (
    <>
      {usersSentence(programs, held.id)}
      {unfit === null ? null : (
        <>
          {" "}
          <span className="rule-unfit">{unfit}</span>
        </>
      )}
    </>
  );
}

/** Why „+ zmienna” stands off (D-1204). */
const CHOICE_REFUSALS: Record<ChoiceRefusal, string> = {
  tooMany: "Nie dodasz: funkcja ma już dziesięć zmiennych.",
  nothing: "Nie dodasz: w regułach nie ma rzeczy ani liczby do wybrania.",
};

/**
 * The rules of the function `view` shows with what stands under them, or in their place the choice of
 * its new variables while it is open. A change of the function made elsewhere while it is open closes
 * it, so it never writes over that change.
 */
export function FunctionList({
  parts,
  view,
}: {
  parts: ListParts;
  view: FunctionView;
}) {
  const root = useRef<HTMLDivElement>(null);
  // The function as it was when the choice opened; null while it is closed.
  const [choosingFor, setChoosingFor] = useState<ProgramFunction | null>(null);
  const choosing = choosingFor === view.held;
  // Set as the choice closes. `from` is the function a change is still to replace: the change can be
  // drawn after the choice has closed, and „+ zmienna” may stand off only then.
  const refocus = useRef<{ from: ProgramFunction | null } | null>(null);
  useLayoutEffect(() => {
    if (choosing || refocus.current === null) return;
    if (view.held === refocus.current.from) return;
    refocus.current = null;
    // „+ zmienna”, or „+ reguła” where „+ zmienna” now stands off.
    const buttons = root.current?.querySelectorAll<HTMLElement>(
      ".rule-list-actions > button:not(:disabled)",
    );
    buttons?.[buttons.length - 1]?.focus();
  });

  function close(from: ProgramFunction | null = null): void {
    refocus.current = { from };
    setChoosingFor(null);
  }

  return (
    <div ref={root}>
      {choosing ? (
        <VariableChoice
          before={heldContent(view.held)}
          back="Funkcja"
          title={`Funkcja „${view.held.name}”`}
          make="Dodaj zmienne"
          onGiveUp={() => close()}
          onMake={(content) => {
            const added =
              (content.variables?.length ?? 0) >
              (view.held.variables?.length ?? 0);
            close(added ? view.held : null);
            if (added) parts.editFunction(view.functionId, content);
          }}
        />
      ) : (
        <FunctionRuleList
          parts={parts}
          view={view}
          onAddVariable={() => setChoosingFor(view.held)}
        />
      )}
    </div>
  );
}

/**
 * The rules of the function `view` shows, as a list of their own with its drag, its „+ reguła”, its
 * „+ zmienna” and the focus after a drop. The focus after the editing of one of them closes is that of
 * the program panel.
 */
function FunctionRuleList({
  parts,
  view,
  onAddVariable,
}: {
  parts: ListParts;
  view: FunctionView;
  onAddVariable: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const refusalId = useId();
  const refusal = choiceRefusal(heldContent(view.held));
  // The rule a drop moved, which takes the focus once it is drawn in its new place.
  const dropped = useRef<RuleId | null>(null);
  const programKind = useProgramKind();
  const [group] = view.program.groups;
  const drag = useRuleDrag({
    program: view.program,
    root,
    commit: (next, _, move?: MoveHint) => {
      dropped.current = move?.kind === "rule" ? move.ruleId : null;
      parts.editFunction(view.functionId, contentOf(view, next), move);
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
    parts.editFunction(view.functionId, contentOf(view, next));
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
            <Fragment key={own.id}>
              <DeletionLine
                marks={parts.changes}
                within={`group:${group.id}`}
                at={index}
                as="li"
              />
              <RuleRow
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
            </Fragment>
          ))}
          <DeletionLine
            marks={parts.changes}
            within={`group:${group.id}`}
            at={group.rules.length}
            as="li"
          />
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
        <ReactButton
          text="+ zmienna"
          kind="action"
          variant="small"
          disabled={refusal !== null}
          describedBy={refusal === null ? undefined : refusalId}
          onClick={onAddVariable}
        />
      </div>
      {refusal === null ? null : (
        <p className="function-refusal" id={refusalId}>
          {CHOICE_REFUSALS[refusal]}
        </p>
      )}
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
          {usersWords(parts.listedPrograms, view.held)}
        </p>
      )}
      <FunctionList parts={parts} view={view} />
    </li>
  );
}
