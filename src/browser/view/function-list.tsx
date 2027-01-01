/**
 * The player's functions on the screen Programy (D-1148, D-166): the list „Funkcje” that stands under
 * the list of programs, each function a link to its address with the picked one marked and „obóz”
 * beside a camp function (D-1146), and the picked function opened on the right in the program panel,
 * as a program is: its name, which changes under the rules of the names of programs (D-169), „Usuń”,
 * which stands off while something uses it (D-1144), the list of its variables, who uses it and its rules,
 * with their editing.
 * No button makes a function or copies one. The acts of a function go to the simulation through
 * `createFunctionActs`; a change of its rules goes through the acts of the panel. The links of both
 * lists of Programy are drawn here. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef, useState } from "react";
import {
  deleteFunction,
  deleteRefusal,
  functionUsers,
  renameFunction,
  type DeleteRefusal,
} from "../sim/function-acts.js";
import { programName } from "../sim/programs.js";
import type {
  FunctionId,
  GameState,
  ProgramFunction,
  RuleId,
} from "../sim/types.js";
import { drawnMarks, type ChangeMarks } from "./change-marks.js";
import { countedName } from "./counted-name.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import {
  editorOf,
  FunctionList,
  ownFunctionView,
  usersWords,
  type FunctionView,
} from "./function-editing.js";
import { UseRow } from "./function-rows.js";
import { useOpenRule } from "./open-rule.js";
import {
  FUNCTION_NAME_MESSAGES,
  FunctionHead,
  NameField,
} from "./program-head.js";
import { ProgramKindContext } from "./program-kind.js";
import type { PanelActions } from "./program-panel-parts.js";
import type { ProgramPanelControls } from "./program-panel.js";
import { RulePanelView } from "./rule-panel.js";
import type { ListParts } from "./rule-row.js";
import { screenAddress } from "./screen-address.js";
import type { StateStore } from "./state-store.js";
import { VariableList } from "./variable-list.js";

/** One link of a list of Programy: a program or a function. */
type NamedLink = {
  id: number;
  name: string;
  /** Whether it is of the camp, which „obóz” beside the name says (D-991, D-1146). */
  camp: boolean;
  address: string;
  chosen: boolean;
};

/** A list of Programy: each item a link to its address, the chosen one marked. */
export function NamedLinks({
  label,
  items,
}: {
  label: string;
  items: readonly NamedLink[];
}) {
  return (
    <ul className="program-list-items" aria-label={label}>
      {items.map(({ id, name, camp, address, chosen }) => (
        <li key={id}>
          <a
            className="program-list-item"
            href={address}
            aria-current={chosen ? "page" : undefined}
          >
            <span className="program-list-name">{name}</span>
            {camp ? (
              <>
                {" "}
                <span className="program-list-kind">obóz</span>
              </>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The list „Funkcje” under the list of programs; nothing while the player has no function. */
export function FunctionLinks({
  functions,
  chosenId,
}: {
  functions: readonly ProgramFunction[];
  chosenId: FunctionId | null;
}) {
  if (functions.length === 0) return null;
  return (
    <div className="function-list">
      <h2 className="group-heading">Funkcje</h2>
      <NamedLinks
        label="Funkcje"
        items={functions.map((held) => ({
          id: held.id,
          name: held.name,
          camp: held.kind === "camp",
          address: screenAddress({ kind: "function", functionId: held.id }),
          chosen: held.id === chosenId,
        }))}
      />
    </div>
  );
}

/**
 * After the deletion of the function that stood at `at` of the list: the focus goes to the one that
 * stands there now, else to the one before it, else to the program shown.
 */
function focusBesideDeleted(screen: HTMLElement, at: number): void {
  const links = screen.querySelectorAll<HTMLElement>(".function-list a");
  const nearest =
    links[at] ??
    links[at - 1] ??
    screen.querySelector<HTMLElement>(
      '.program-list-item[aria-current="page"]',
    );
  nearest?.focus();
}

/** Why „Usuń” of a function stands off, in the player's words (D-1144). */
function refusalSentence(refusal: DeleteRefusal): string {
  if (refusal.kind === "endedRun") {
    const ended = refusal.journey
      ? "zakończona podróż"
      : "zakończone przejście";
    return `Nie usuniesz: używa jej ${ended}. Zrób „Zakończ”.`;
  }
  const { count } = refusal;
  const verb = countedName(count, {
    one: "używa",
    few: "używają",
    many: "używa",
  });
  const noun = countedName(count, {
    one: "program",
    few: "programy",
    many: "programów",
  });
  return `Nie usuniesz: ${verb} jej ${count} ${noun}.`;
}

/** What the function on the right asks of the game besides a change of its rules. */
export type FunctionActs = {
  /** „Zapisz” of „Zmień nazwę”, called only with a name the name rule takes. */
  rename(functionId: FunctionId, name: string): void;
  /** „Usuń”, called only for a function nothing uses. */
  remove(functionId: FunctionId): void;
};

/**
 * The acts of a function over the store of the game; `removed` runs after a deletion, and the focus
 * then goes into `screen`, beside the place the function had in the list.
 */
export function createFunctionActs(
  store: Pick<StateStore, "act" | "get">,
  removed: () => void,
  screen: HTMLElement,
): FunctionActs {
  return {
    rename(functionId, name) {
      store.act((take) => take(renameFunction(store.get(), functionId, name)));
    },
    remove(functionId) {
      const listed = store.get().functions ?? [];
      const at = listed.findIndex(({ id }) => id === functionId);
      store.act((take) => take(deleteFunction(store.get(), functionId)));
      removed();
      focusBesideDeleted(screen, at);
    },
  };
}

/** The head of the function on the right, with the memory of its name field. */
function NamedHead({
  state,
  held,
  acts,
  descriptions,
  editFunction,
}: {
  state: GameState;
  held: ProgramFunction;
  acts: FunctionActs;
  descriptions: DescriptionsSetting | undefined;
  editFunction: PanelActions["editFunction"];
}) {
  const [naming, setNaming] = useState<string | null>(null);
  const renameButton = useRef<HTMLButtonElement>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  // Set by „Zmień nazwę”, so the commit that shows the field moves focus into it.
  const focusNameOnOpen = useRef(false);
  useLayoutEffect(() => {
    if (!focusNameOnOpen.current) return;
    focusNameOnOpen.current = false;
    nameInput.current?.focus();
  }, [naming]);

  const checked =
    naming === null
      ? null
      : programName(state.functions ?? [], naming, held.id);
  const nameRefusal = checked !== null && !checked.ok ? checked.reason : null;
  const refusal = deleteRefusal(state, held.id);
  const used = functionUsers(state.programs, held.id).length > 0;

  function save(): void {
    if (naming === null || nameRefusal !== null) return;
    setNaming(null);
    acts.rename(held.id, naming);
    renameButton.current?.focus();
  }

  return (
    <FunctionHead
      state={state}
      held={held}
      refusal={refusal === null ? null : refusalSentence(refusal)}
      users={used ? usersWords(state.programs, held) : null}
      variables={
        <VariableList
          held={held}
          fallback={renameButton}
          onChange={(content) => editFunction(held.id, content)}
        />
      }
      renameButton={renameButton}
      descriptions={descriptions}
      onRename={() => {
        focusNameOnOpen.current = naming === null;
        setNaming(naming === null ? held.name : null);
      }}
      onRemove={() => acts.remove(held.id)}
      naming={
        naming === null ? null : (
          <NameField
            label="Nazwa funkcji"
            error={
              nameRefusal === null ? null : FUNCTION_NAME_MESSAGES[nameRefusal]
            }
            value={naming}
            input={nameInput}
            small
            onChange={setNaming}
            onSave={save}
          />
        )
      }
    />
  );
}

const NOTHING = () => undefined;

/**
 * What the rows of a function opened on its own share: no counts, signs or marks, which are a map
 * run's, and no groups or uses, which a function holds none of.
 */
function ownParts(
  state: GameState,
  view: FunctionView,
  editFunction: ListParts["editFunction"],
  onOpen: ListParts["onOpen"],
  marks: ChangeMarks | null,
): Omit<ListParts, "drag"> {
  return {
    state,
    counts: null,
    folded: [],
    signs: null,
    plaques: { now: null, next: null },
    pick: null,
    program: view.program,
    expanded: view.program,
    functions: state.functions,
    listedPrograms: state.programs,
    editFunction,
    unfolded: [],
    toggleUse: NOTHING,
    openUseFault: NOTHING,
    UseRow,
    amber: null,
    changes: drawnMarks(marks, view.program),
    faults: {},
    name: "",
    openFault: null,
    toggleFault: NOTHING,
    apart: [] as RuleId[],
    showBoth: NOTHING,
    openGroupFault: NOTHING,
    track: () => NOTHING,
    onOpen,
    edits: { add: NOTHING, adds: false, toggleFold: NOTHING },
  };
}

/**
 * The function `held` opened on the right of Programy, as a program is: its head, then its rules, or
 * the editing of one of them in their place (D-288). The page keys it by the number of the function,
 * so another function starts with its name field and editing closed.
 */
export function FunctionPanelView({
  state,
  held,
  actions,
  acts,
  descriptions,
  hints,
}: {
  state: GameState;
  held: ProgramFunction;
  /** The acts of the panel, which a change of the rules goes through. */
  actions: PanelActions;
  acts: FunctionActs;
  descriptions?: DescriptionsSetting;
  hints?: ProgramPanelControls["hints"];
}) {
  const editing = useRef<HTMLDivElement>(null);
  const view = ownFunctionView(held);
  const { followed, marks, noteList, openRule, closeRule } = useOpenRule({
    key: `function:${held.id}`,
    programOf: () => view.program,
    question: null,
    editing,
  });
  // The camp is another place than the map of a map run, as at a camp program (D-992).
  const editorState = held.kind === "camp" ? { ...state, run: null } : state;
  // A function holds no group to drag or fold; `FunctionList` gives its rows their drag.
  const parts = ownParts(
    editorState,
    view,
    actions.editFunction,
    openRule,
    marks,
  ) as ListParts;

  return (
    <ProgramKindContext value={held.kind}>
      <NamedHead
        state={state}
        held={held}
        acts={acts}
        descriptions={descriptions}
        editFunction={actions.editFunction}
      />
      <div
        className="program-editing function-editing"
        ref={editing}
        onClickCapture={noteList}
        onKeyDownCapture={noteList}
      >
        {followed === null ? (
          <div className="rule-list">
            <FunctionList parts={parts} view={view} />
          </div>
        ) : (
          <RulePanelView
            state={editorState}
            {...editorOf(view, view.program, actions, openRule)}
            functionActs={actions}
            open={followed}
            copy={false}
            onClose={() => closeRule()}
            descriptions={descriptions}
            hints={hints}
          />
        )}
      </div>
    </ProgramKindContext>
  );
}
