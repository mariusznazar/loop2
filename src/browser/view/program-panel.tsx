/**
 * The program panel in React (D-36, D-166 to D-174, D-180, D-282, D-288, D-295, D-302). One
 * panel serves the two screens that edit programs, behind the boundary `createProgramPanel` that
 * `createAccountCard` and `createProgramList` give the page: an element of its own, a first render
 * that is synchronous, `update(state, events)`, `showProgram`, `showFunction` and `dispose()`,
 * called from an event handler or the continuation of an answer, never from render or an effect. On
 * the screen of a map run the panel also draws the question „Zapisać, odrzucić, wrócić?” of
 * „Zakończ” (D-173), just above the heading of the copy, while the state of the screen Przejście
 * holds it: the page gives the panel that state and the answers of the question when it creates the
 * panel, and the panel reads the question from it as the screen reads the window (D-407); the panel
 * of Programy is given neither and never draws it. The panel holds the rule list, or, while a rule or a
 * rule group is open, the editing of it in place of the list (D-288), the open rule a state of the
 * panel; while the editing stands the copy's section stands none. The panel asks the game for every
 * change through `ProgramPanelControls` and never writes the game state. Which program it shows is the
 * boundary's, changed by picking on the list and by the operations of the game. The folding of rule
 * groups and of the functions unfolded in the rows of rules (D-1147) is one memory of the page,
 * `createFolding`, which the page makes once and gives to both panels. On the screen of a map run the
 * panel and its list of rules carry the marks of two steps of the first map run (D-482). Nothing runs
 * when the module is imported.
 */
import { useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { standingMarks } from "../sim/fault-marks.js";
import { mapRun, shownRun } from "../sim/outing.js";
import type { FunctionContent } from "../sim/program-check.js";
import { innerRuleOf } from "../sim/program-functions.js";
import { ruleSigns } from "../sim/run-readouts.js";
import type { GameEvent } from "../sim/run.js";
import { mapRunEnded } from "../sim/run-end.js";
import {
  copyHasUnsavedChanges,
  isLastMapProgram,
  mapProgramById,
  programsOfKind,
} from "../sim/programs.js";
import { programById } from "../sim/program-lookup.js";
import type {
  FunctionId,
  GameState,
  GroupId,
  Program,
  ProgramId,
  ProgramKind,
  RuleId,
} from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import { editorOf, functionViewAt } from "./function-editing.js";
import { FunctionPanelView, type FunctionActs } from "./function-list.js";
import { offeredItems } from "./program-editor.js";
import { useOpenRule } from "./open-rule.js";
import { useAdviceReport } from "./program-advice-report.js";
import { ProgramsHead, RunHead } from "./program-head.js";
import { ProgramKindContext } from "./program-kind.js";
import { useNaming } from "./program-naming.js";
import {
  COPY_VALUE,
  type EndQuestionSource,
  type PanelActions,
  type ShownProgram,
} from "./program-panel-parts.js";
import { markedName } from "./rule-fault.js";
import { RuleListView } from "./rule-list.js";
import { RulePanelView, type RulePanelOpen } from "./rule-panel.js";
import { openRuleReason } from "./rule-reasons.js";
import { useDescribed } from "./rule-editing.js";
import {
  useRunScreenSnapshot,
  type RunScreenReading,
} from "./run-screen-reading.js";
import { TripPlanView } from "./trip-plan.js";
import { TUTORIAL_MARKS } from "./tutorial-layer.js";
import { advisedGroup } from "./tutorial-shared.js";
import type { TutorialTracker } from "./tutorial-tracker.js";

/** What the panel's controls ask for; the game view turns each into a simulation call. */
export type ProgramPanelControls = {
  /**
   * An edit of the copy the map run carries out. `move` says which rule or group the player moved,
   * where the edit is a drop of a drag; it is for the chronicle and never reaches the
   * simulation. An edit of a saved program carries none.
   */
  editCopy(program: Program, move?: MoveHint): void;
  /** An edit of the saved program numbered `programId`. */
  editProgram(programId: ProgramId, program: Program): void;
  /** An edit of the rules of a function in the map run alone, with the hint of a move as `editCopy` has. */
  editFunctionInCopy(
    functionId: FunctionId,
    content: FunctionContent,
    move?: MoveHint,
  ): void;
  /** An edit of the rules of a function of the player's list, which reaches every program that uses it. */
  editFunction(functionId: FunctionId, content: FunctionContent): void;
  /**
   * „Zrób z tego funkcję” in the map run and in the saved program numbered `programId` (D-1142); `chosen` is
   * the content of the group with the chosen variables, left out for a function with none.
   */
  makeFunctionInCopy(groupId: GroupId, chosen?: FunctionContent): void;
  makeFunction(
    programId: ProgramId,
    groupId: GroupId,
    chosen?: FunctionContent,
  ): void;
  /** „Rozwiń na reguły” in the map run and in the saved program numbered `programId` (D-1143). */
  unfoldUseInCopy(ruleId: RuleId): void;
  unfoldUse(programId: ProgramId, ruleId: RuleId): void;
  /** „Nowy program”: a program with the suggested name at the end of the list. */
  createProgram(): void;
  /** „Zapisz” of „Zmień nazwę”, called only with a name the name rule takes. */
  renameProgram(programId: ProgramId, name: string): void;
  /** „Usuń” of the program shown, never called for the last map program. */
  deleteProgram(programId: ProgramId): void;
  /** „Zapisz w programie”, called only while the copy has unsaved changes and its program is on the list. */
  saveCopy(): void;
  /** „Zapisz” of „Zapisz jako nowy program”, called only with a name the name rule takes. */
  saveCopyAsNew(name: string): void;
  /** „Porzuć zmiany”, called only while the copy has unsaved changes and its program is on the list. */
  discardCopy(): void;
  /** „Przełącz postać na ten program”, called only for a saved program the copy does not belong to. */
  switchProgram(programId: ProgramId): void;
  /**
   * The setting of the switch „Objaśnienia” in the header of the program and of the descriptions in the
   * cells of its windows, one memory of the page for both panels (D-486). A panel given none draws no
   * switch and no description.
   */
  readonly descriptions?: DescriptionsSetting;
  /**
   * The tracker of the hints of the tutorial, which the editing of a rule tells the action the player picks
   * (D-482). A panel given none tells nothing.
   */
  readonly hints?: Pick<TutorialTracker, "report">;
};

/**
 * Which screen the panel serves (D-166). `run` is the screen of a map run: the select list „Program:”
 * with the program the character plays first, shown as the copy with its buttons, the list's actions
 * and „Przełącz postać na ten program”, no trip plan. `programs` is the screen Programy: the saved program the page names,
 * never the copy, under the sentences about a map run and a journey the game state holds, with its name above its
 * trip plan and its rules; the list of programs and its actions stand beside the panel, on the screen.
 */
export type ProgramPanelMode = "run" | "programs";

/**
 * The memory of the folding of rule groups (D-295): which groups of each program stand folded to
 * their header. It lives in the page, outside the game state and the save, so a reload
 * forgets it; the panels of the two screens read and change the one memory, so a group folded on one
 * screen stays folded on the other for the same program. A program's key is its number, that of the copy of a
 * map run „copy” and that of the copy of a journey „journeyCopy” (`foldingKey`). The same memory holds, under `usesKey` of a program, the uses whose function stands
 * unfolded in its list, by the numbers of their rules (D-1147), so a function stays unfolded until the
 * player folds it.
 */
export type Folding = {
  /** The groups folded now, by the key of each program; a stable value until a change. */
  snapshot: () => ReadonlyMap<string, readonly GroupId[]>;
  /** Calls `listener` after each change; returns the way to stop. */
  subscribe: (listener: () => void) => () => void;
  /** Replaces the groups folded of the program under `key`. */
  set: (key: string, folded: readonly GroupId[]) => void;
};

/** Makes the memory of folding, empty: every group unfolded. */
export function createFolding(): Folding {
  let memory: ReadonlyMap<string, readonly GroupId[]> = new Map();
  const listeners = new Set<() => void>();
  return {
    snapshot: () => memory,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    set(key, folded) {
      const next = new Map(memory);
      if (folded.length === 0) next.delete(key);
      else next.set(key, folded);
      memory = next;
      for (const listener of [...listeners]) listener();
    },
  };
}

export type ProgramPanel = {
  /** The panel, for the page to place. */
  element: HTMLElement;
  /**
   * Shows the given game state. `events` are those of the simulation call that returned it: a map
   * run started, by a send or „Restart”, shows the copy, on the screen of a map run.
   */
  update(state: GameState, events: readonly GameEvent[]): void;
  /**
   * Shows the saved program numbered `programId`, as a pick on the list „Program:” does; one that
   * is not on the list gives way to the first. On the screen of a map run the program the character
   * plays is shown as the copy, never as a saved program (D-166). Text typed into the editor and not
   * yet committed goes to the program it was typed into first. Showing what is shown changes nothing.
   */
  showProgram(programId: ProgramId): void;
  /**
   * Shows the function of the list numbered `functionId` in place of the program (D-1148), for the
   * screen Programy, until `showProgram`. A panel given no acts of functions, or a number no function
   * bears, shows the program.
   */
  showFunction(functionId: FunctionId): void;
  /**
   * A click on „Teraz” or „Potem” (D-336), for the screen of a map run to call from an event handler:
   * scrolls the program once so that the row of the rule numbered `ruleId` stands in the middle of the
   * window, or, where the group that holds it is folded and its row is not drawn, the header of that
   * group. It does so only while the panel shows the copy of the map run; while it shows a saved
   * program, and where the copy holds no such rule, it does nothing. The program does not follow the
   * rule afterwards.
   */
  scrollToRule(ruleId: RuleId): void;
  /** Unmounts the panel and takes it out of the page. */
  dispose(): void;
};

const NO_GROUPS: readonly GroupId[] = [];

/**
 * The key the folding of `shown` stands under in the memory of folding. The copy of a journey has one of
 * its own: a map run and a journey stand at once, each with its own copy (D-164).
 */
function foldingKey(state: GameState, shown: ShownProgram): string {
  return shown.kind === "copy" && shownRun(state) && !mapRun(state)
    ? "journeyCopy"
    : shownValue(shown);
}

/** The key the unfolded uses of the program under `key` stand under in the memory of folding. */
function usesKey(key: string): string {
  return `uses:${key}`;
}

/**
 * Unfolds every rule group and folds every function of the copy of the run `state` shows, as a new copy
 * stands: the folds of the copy before it do not pass to it (D-294).
 */
export function forgetCopyFolds(folding: Folding, state: GameState): void {
  const copy = foldingKey(state, { kind: "copy" });
  folding.set(copy, []);
  folding.set(usesKey(copy), []);
}

/** The reading of a panel given no question of „Zakończ”: it holds none, and never changes. */
const NO_QUESTION: RunScreenReading = {
  subscribe: () => () => undefined,
  snapshot: (() => {
    const none = { question: null, windowShown: false, pick: null };
    return () => none;
  })(),
};

/**
 * `shown`, with the saved program the copy of the map run belongs to given as the copy: the screen of
 * a map run shows that program as the copy alone (D-166), and its list has no other position for it.
 */
function asPlayed(state: GameState, shown: ShownProgram): ShownProgram {
  return shown.kind === "saved" &&
    shownRun(state)?.copy.programId === shown.programId
    ? { kind: "copy" }
    : shown;
}

/**
 * Which program the panel shows after the simulation call that took `previous` to `state` and
 * produced `events` (D-166, D-173, D-384): at a map run or a journey started, by a send or „Restart”,
 * the copy, and the same for the first state shown when it holds a map run, as a loaded game state may
 * (D-212); at a map run's end, the copy's program, or the first map program where it is gone; a copy
 * shown without a map run or a saved program gone from the list gives way to the first map program;
 * otherwise what was shown. During a map run the copy's program is never given as a saved one: it is
 * the copy (D-166, D-384). Pure.
 */
export function nextShown(
  shown: ShownProgram,
  previous: GameState | null,
  state: GameState,
  events: readonly GameEvent[],
): ShownProgram {
  const first: ShownProgram = {
    kind: "saved",
    programId: programsOfKind(state.programs, "map")[0].id,
  };
  const run = shownRun(state);
  const before = previous && shownRun(previous);
  if (
    run &&
    (previous === null ||
      events.some(
        ({ kind }) => kind === "mapRunStarted" || kind === "journeyStarted",
      ))
  )
    return { kind: "copy" };
  if (before && !run) {
    const owner = programById(state.programs, before.copy.programId);
    return owner ? { kind: "saved", programId: owner.id } : first;
  }
  if (shown.kind === "copy") return run ? shown : first;
  return asPlayed(
    state,
    mapProgramById(state.programs, shown.programId) ? shown : first,
  );
}

/**
 * The program the editor shows, its kind and the counts beside its rules (D-93): the copy with the counts of
 * the map run, a saved program during a map run with none, and outside a map run a saved program
 * with the counts only where they stand beside it. Pure.
 */
export function shownContent(
  state: GameState,
  shown: ShownProgram,
): {
  program: Program;
  programKind: ProgramKind;
  counts: GameState["ruleCounts"];
} {
  const run = shownRun(state);
  if (shown.kind === "copy" && run)
    return {
      program: run.copy.program,
      programKind: "map",
      counts: state.ruleCounts,
    };
  const saved =
    (shown.kind === "saved" && programById(state.programs, shown.programId)) ||
    state.programs[0];
  return {
    program: saved.program,
    programKind: saved.kind,
    counts: !run && state.countsProgram === saved.id ? state.ruleCounts : null,
  };
}

/**
 * Whether the events of a result start a new copy: a send starts a map run or a journey, and a restart
 * carries on the copy of the one it replaces, its events naming that one's end (D-164, D-294). A switch of the
 * character starts a new copy too, but it has no event of its own; the panel knows it from its act.
 */
export function startsNewCopy(events: readonly GameEvent[]): boolean {
  return (
    events.some(
      ({ kind }) => kind === "mapRunStarted" || kind === "journeyStarted",
    ) &&
    !events.some(
      ({ kind }) => kind === "mapRunEnded" || kind === "journeyEnded",
    )
  );
}

/**
 * Whether „Przełącz postać na ten program” stands beside the saved program shown: a map run not
 * ended. The saved program shown there is never the one the copy belongs to, since the panel of a map
 * run shows that one as the copy (`asPlayed`, D-166, D-174).
 */
function canSwitchTo(
  state: GameState,
  shown: { kind: "saved"; programId: ProgramId },
): boolean {
  const run = shownRun(state);
  return (
    run !== null &&
    !mapRunEnded(run) &&
    mapProgramById(state.programs, shown.programId) !== undefined
  );
}

/** The value of the list's position of what the panel shows. */
function shownValue(shown: ShownProgram): string {
  return shown.kind === "copy" ? COPY_VALUE : String(shown.programId);
}

/** The saved program of the list the panel of Programy shows for `shown`: itself, or the first one. */
function savedShown(
  state: GameState,
  shown: ShownProgram,
): { kind: "saved"; programId: ProgramId } {
  return shown.kind === "saved" && programById(state.programs, shown.programId)
    ? shown
    : { kind: "saved", programId: state.programs[0].id };
}

type ProgramPanelViewProps = {
  mode: ProgramPanelMode;
  state: GameState;
  shown: ShownProgram;
  actions: PanelActions;
  folding: Folding;
  /** The source of the question of „Zakończ” in a panel of a map run; null where the panel draws none. */
  endQuestion?: EndQuestionSource | null;
  /** The setting of the switch „Objaśnienia” in its header and of its windows; left out, none (D-486). */
  descriptions?: DescriptionsSetting;
  /** The tracker of the hints, which the editing of a rule tells its picks of an action; left out, none. */
  hints?: ProgramPanelControls["hints"];
};

/**
 * The panel drawn from the game state and the program shown. In `run` mode it holds the list
 * „Program:”, the actions of the list, the copy's section and the name field above the editor; in
 * `programs` mode the sentence above the editor, the program's name and, for a map program, its trip plan. Both hold
 * the rule list, which the editing of a rule or of a group takes the place of while it is open.
 */
export function ProgramPanelView({
  mode,
  state,
  shown,
  actions,
  folding,
  endQuestion = null,
  descriptions,
  hints,
}: ProgramPanelViewProps) {
  const key = shownValue(shown);
  const { question, pick } = useRunScreenSnapshot(
    endQuestion?.state ?? NO_QUESTION,
  );
  const memory = useSyncExternalStore(folding.subscribe, folding.snapshot);
  const described = useDescribed(descriptions);
  const list = useRef<HTMLSelectElement>(null);
  const renameButton = useRef<HTMLButtonElement>(null);
  const deleteButton = useRef<HTMLButtonElement>(null);
  const editing = useRef<HTMLDivElement>(null);
  const run = shownRun(state);
  const content = shownContent(state, shown);
  const { programKind } = content;
  // The camp is another place than the map of a map run, so the picks, times and prices of a camp
  // program are read as with no map run going on (D-992).
  const editorState =
    programKind === "camp" && run !== null ? { ...state, run: null } : state;
  const copyShown = shown.kind === "copy" && run !== null;
  const functions = copyShown ? run.copy.functions : state.functions;
  const viewAt = (ruleId: RuleId | null) =>
    functionViewAt(content.program, functions, ruleId);
  const { followed, marks, noteList, openRule, closeRule } = useOpenRule({
    key,
    programOf: (ruleId) => viewAt(ruleId)?.program ?? content.program,
    question,
    editing,
  });
  const unsaved = copyShown && copyHasUnsavedChanges(state);
  const {
    naming,
    refusal,
    nameInput,
    toggleRename,
    toggleSaveNew,
    saveName,
    changeName,
  } = useNaming({
    state,
    shown,
    key,
    copyShown,
    unsaved,
    actions,
    list,
    renameButton,
  });

  const folds = foldingKey(state, shown);
  const folded = memory.get(folds) ?? NO_GROUPS;
  const unfolded = memory.get(usesKey(folds)) ?? NO_GROUPS;

  function remove(): void {
    if (shown.kind !== "saved") return;
    const saved = programById(state.programs, shown.programId);
    if (saved === undefined || isLastMapProgram(state.programs, saved)) return;
    actions.deleteProgram(shown.programId);
    // A button gone, where the panel then shows the program the character plays, or disabled, with one
    // map program left, loses focus: focus goes to the list.
    if (deleteButton.current === null || deleteButton.current.disabled)
      list.current?.focus();
  }

  /** The copy made in the editing (D-987): a rule opens its own editing, a group stands unfolded on the list. */
  function showCopied(made: RulePanelOpen): void {
    if (made.ruleId !== null) {
      openRule(made);
      return;
    }
    // A program put back to an earlier content gives its next number again, which may stand folded here.
    folding.set(
      folds,
      folded.filter((id) => id !== made.groupId),
    );
    closeRule(made);
  }

  // The editing stands in place of the list (D-288): the copy's section and the list go while it
  // stands, and the list comes back with it closed (D-171).
  const editingStands = followed !== null;
  const switchTo =
    run !== null && shown.kind === "saved" && canSwitchTo(state, shown)
      ? shown.programId
      : null;
  const within = viewAt(followed?.ruleId ?? null);
  const rulePanel =
    followed !== null ? (
      <RulePanelView
        state={editorState}
        {...editorOf(within, content.program, actions, showCopied)}
        functionActs={actions}
        open={followed}
        copy={copyShown}
        reason={copyShown ? openRuleReason(state, followed, within) : undefined}
        onClose={() => closeRule()}
        descriptions={descriptions}
        hints={hints}
      />
    ) : null;

  // The advices about the program the panel shows (D-810, D-1190, D-1191), reported to the tracker by the hook.
  const advice = advisedGroup(content.program, folded, programKind);
  useAdviceReport({
    mode,
    hints,
    advice,
    editingStands,
    editing,
    program: content.program,
    programKind,
    programs: state.programs,
    shownId:
      shown.kind === "saved"
        ? shown.programId
        : (run?.copy.programId ?? undefined),
    copy: copyShown,
  });

  const head =
    mode === "run" ? (
      <RunHead
        state={state}
        value={key}
        switchTo={switchTo}
        copyShown={copyShown}
        unsaved={unsaved}
        editingStands={editingStands}
        endQuestion={endQuestion}
        playPick={endQuestion?.answers.playPick}
        naming={naming}
        refusal={refusal}
        actions={actions}
        list={list}
        renameButton={renameButton}
        deleteButton={deleteButton}
        nameInput={nameInput}
        onRename={toggleRename}
        onSaveNew={toggleSaveNew}
        onSaveName={saveName}
        onRemove={remove}
        onNameChange={changeName}
        descriptions={descriptions}
      />
    ) : (
      <ProgramsHead state={state} shown={shown} descriptions={descriptions} />
    );

  return (
    <ProgramKindContext value={programKind}>
      {head}
      <div
        className="program-editing"
        ref={editing}
        onClickCapture={noteList}
        onKeyDownCapture={noteList}
        {...(mode === "run"
          ? { [TUTORIAL_MARKS.element]: "runEmptyProgram" }
          : {})}
      >
        {mode === "programs" && programKind === "map" ? (
          <TripPlanView
            key={key}
            program={content.program}
            items={offeredItems(state)}
            onCommit={actions.edit}
          />
        ) : null}
        {rulePanel ?? (
          <RuleListView
            state={editorState}
            program={content.program}
            counts={content.counts}
            folded={folded}
            functions={functions}
            unfolded={unfolded}
            listedPrograms={copyShown ? null : state.programs}
            signs={copyShown ? ruleSigns(state) : null}
            legend={copyShown && described}
            pick={copyShown ? pick : null}
            copyOfRun={mode === "run" && copyShown}
            faults={standingMarks(state, shown)}
            changes={marks}
            name={markedName(state)}
            onCommit={actions.edit}
            onOpen={openRule}
            onFoldedChange={(groups) => folding.set(folds, groups)}
            onUnfoldedChange={(uses) => folding.set(usesKey(folds), uses)}
            onEditFunction={actions.editFunction}
          />
        )}
      </div>
    </ProgramKindContext>
  );
}

/**
 * Builds the program panel for the screen `mode` names; the screen of a map run unless told. The
 * panel stands in an element of its own and draws when the page gives it a game state through
 * `update`. Which program it shows is the boundary's: `update` changes it at a map run started or
 * ended and for a program gone from the list, a pick on the list and `showProgram` change it, and
 * picking changes no game state. `folding` is the page's memory of folded groups, which the panels of
 * both screens read; left out, the panel has one of its own. `endQuestion` is what the panel of a map
 * run draws the question „Zapisać, odrzucić, wrócić?” from, the state of the screen Przejście with
 * the answers of the question; the panel of Programy is given none, and the panel of a map run
 * given none draws no question. `functionActs` are the acts of a function opened in the panel, which
 * the panel of Programy alone is given.
 */
export function createProgramPanel(
  controls: ProgramPanelControls,
  mode: ProgramPanelMode = "run",
  folding: Folding = createFolding(),
  endQuestion: EndQuestionSource | null = null,
  functionActs: FunctionActs | null = null,
): ProgramPanel {
  const element = document.createElement("section");
  // A dense place: a card on it or inside it takes the dense padding (styles.css).
  element.className = "program-panel dense-place";
  // The program of the first map run is what its step lights up; the panel of Programy is no such program (D-482).
  if (mode === "run")
    element.setAttribute(TUTORIAL_MARKS.element, "runProgram");
  const root = createRoot(element);
  let state: GameState | null = null;
  let shown: ShownProgram = { kind: "saved", programId: 1 };
  let disposed = false;
  /** The function shown in place of the program; null while a program is shown. */
  let shownFunction: FunctionId | null = null;
  // Set while a switch of the character runs, so the update it makes sees a new copy (D-294).
  let switching = false;

  function draw(): void {
    if (disposed || state === null) return;
    const current = state;
    const held = current.functions?.find((each) => each.id === shownFunction);
    flushSync(() => {
      if (held !== undefined && functionActs !== null) {
        root.render(
          <FunctionPanelView
            key={held.id}
            state={current}
            held={held}
            actions={actions}
            acts={functionActs}
            descriptions={controls.descriptions}
            hints={controls.hints}
          />,
        );
        return;
      }
      root.render(
        <ProgramPanelView
          mode={mode}
          state={current}
          shown={shown}
          actions={actions}
          folding={folding}
          endQuestion={endQuestion}
          descriptions={controls.descriptions}
          hints={controls.hints}
        />,
      );
    });
  }

  /**
   * Text typed into an editor field and not yet committed goes to the program it was typed into: the
   * field commits when it loses focus, before the editor shows another program.
   */
  function commitEditor(): void {
    const active = element.ownerDocument.activeElement;
    const area = element.querySelector(".program-editing");
    if (active instanceof HTMLElement && area?.contains(active) === true)
      active.blur();
  }

  function show(next: ShownProgram): void {
    if (shownFunction !== null || shownValue(next) !== shownValue(shown))
      commitEditor();
    shownFunction = null;
    shown = next;
    draw();
  }

  const actions: PanelActions = {
    show,
    edit(program, move) {
      if (shown.kind === "copy") controls.editCopy(program, move);
      else controls.editProgram(shown.programId, program);
    },
    editFunction(functionId, content, move) {
      if (shown.kind === "copy")
        controls.editFunctionInCopy(functionId, content, move);
      else controls.editFunction(functionId, content);
    },
    makeFunction(groupId, chosen) {
      if (shown.kind === "copy") controls.makeFunctionInCopy(groupId, chosen);
      else controls.makeFunction(shown.programId, groupId, chosen);
    },
    unfoldUse(ruleId) {
      if (shown.kind === "copy") controls.unfoldUseInCopy(ruleId);
      else controls.unfoldUse(shown.programId, ruleId);
    },
    createProgram() {
      if (state === null) return;
      const programId = state.nextProgramId;
      controls.createProgram();
      if (state && programById(state.programs, programId))
        show({ kind: "saved", programId });
    },
    renameProgram: (programId, name) => controls.renameProgram(programId, name),
    deleteProgram: (programId) => controls.deleteProgram(programId),
    saveCopy: () => controls.saveCopy(),
    saveCopyAsNew: (name) => controls.saveCopyAsNew(name),
    discardCopy: () => controls.discardCopy(),
    switchProgram(programId) {
      switching = true;
      try {
        controls.switchProgram(programId);
      } finally {
        switching = false;
      }
      show({ kind: "copy" });
    },
  };

  return {
    element,
    update(next: GameState, events: readonly GameEvent[]): void {
      const previous = state;
      state = next;
      // The panel of Programy keeps its folds, which are of saved programs.
      if (mode === "run" && (switching || startsNewCopy(events)))
        forgetCopyFolds(folding, next);
      shown =
        mode === "run"
          ? nextShown(shown, previous, next, events)
          : savedShown(next, shown);
      draw();
    },
    showProgram(programId: ProgramId): void {
      const named: ShownProgram = { kind: "saved", programId };
      const saved = state === null ? named : savedShown(state, named);
      const resolved =
        state === null || mode !== "run" ? saved : asPlayed(state, saved);
      if (shownFunction === null && shownValue(resolved) === shownValue(shown))
        return;
      show(resolved);
    },
    showFunction(functionId: FunctionId): void {
      if (functionId === shownFunction) return;
      commitEditor();
      shownFunction = functionId;
      draw();
    },
    scrollToRule(ruleId: RuleId): void {
      if (mode !== "run" || state === null || shown.kind !== "copy") return;
      const groups = shownRun(state)?.copy.program.groups ?? [];
      // The rule of the program whose row holds `ruleId`: itself, or the use a rule of a function is in.
      const user = innerRuleOf(ruleId)?.user ?? ruleId;
      const group = groups.find((each) =>
        each.rules.some((rule) => rule.id === user),
      );
      if (group === undefined) return;
      const target =
        element.querySelector(`[data-rule="${ruleId}"]`) ??
        element.querySelector(`[data-rule="${user}"]`) ??
        element.querySelector(`[data-group="${group.id}"] .rule-list-header`);
      target?.scrollIntoView({ block: "center" });
    },
    dispose(): void {
      disposed = true;
      root.unmount();
      element.remove();
    },
  };
}
