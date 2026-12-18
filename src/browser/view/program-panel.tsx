/**
 * The program panel in React (D-36, D-166 to D-174, D-180, D-282, D-288, D-295, D-302). One
 * panel serves the two screens that edit programs, behind the boundary `createProgramPanel` that
 * `createAccountCard` and `createProgramList` give the page: an element of its own, a first render
 * that is synchronous, `update(state, events)`, `showProgram` and `dispose()`,
 * called from an event handler or the continuation of an answer, never from render or an effect. On
 * the screen of a map run the panel also draws the question „Zapisać, odrzucić, wrócić?” of
 * „Zakończ” (D-173), just above the heading of the copy, while the state of the screen Przejście
 * holds it: the page gives the panel that state and the answers of the question when it creates the
 * panel, and the panel reads the question from it as the screen reads the window (D-407); the panel
 * of Programy is given neither and never draws it. The panel holds the rule list, which draws the rule panel in place, under the row
 * or header it changes, the open rule a state of the panel. Where its controls carry the tracker of
 * the hints of the tutorial (D-482), the screen of a map run draws the stack of the hints of the
 * column of the program right under the copy's section, under a window of a rule or of a rule group
 * where one stands, and tells the tracker which stood and which the player closed; on either screen
 * the window of a rule holds the hint of its second place (`rule-editing.tsx`), and a window closed
 * onto a row under a frame gives the focus to the frame's „✕”. The panel asks the game for every
 * change through `ProgramPanelControls` and never writes the game state. Which program it shows is the
 * boundary's, changed by picking on the list and by the operations of the game. The folding of rule
 * groups is one memory of the page, `createFolding`, which the page makes once and gives to both
 * panels. Nothing runs when the module is imported.
 */
import {
  type RefObject,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { HINTS, type HintId } from "../sim/data/hints.js";
import { ruleSigns, type GameEvent } from "../sim/game.js";
import { copyHasUnsavedChanges, programById } from "../sim/programs.js";
import { mapRunEnded } from "../sim/run.js";
import type {
  GameState,
  GroupId,
  Program,
  ProgramId,
  RuleId,
} from "../sim/types.js";
import type { MoveHint } from "./chronicle-entries.js";
import type { DescriptionsSetting } from "./descriptions-setting.js";
import { ReactHints } from "./controls/react-hint.js";
import { useStandingHints } from "./hint-reading.js";
import type { StandingHint } from "./hint-tracker.js";
import { offeredItems } from "./program-editor.js";
import { useOpenRule } from "./open-rule.js";
import { ProgramsHead, RunHead } from "./program-head.js";
import { useNaming } from "./program-naming.js";
import {
  COPY_VALUE,
  type EndQuestionSource,
  type PanelActions,
  type ShownProgram,
} from "./program-panel-parts.js";
import { RuleListView } from "./rule-list.js";
import { RulePanelView } from "./rule-panel.js";
import {
  endRunEditingHints,
  useEditingHint,
  type EditingHintTracker,
} from "./rule-editing.js";
import {
  useRunScreenSnapshot,
  type RunScreenReading,
} from "./run-screen-reading.js";
import { TripPlanView } from "./trip-plan.js";

/** What the panel's controls ask for; the game view turns each into a simulation call. */
export type ProgramPanelControls = {
  /**
   * An edit of the copy the map run carries out. `move` says which rule or group the player moved,
   * where the edit is a move by „↑”, „↓” or a drop; it is for the chronicle and never reaches the
   * simulation. An edit of a saved program carries none.
   */
  editCopy(program: Program, move?: MoveHint): void;
  /** An edit of the saved program numbered `programId`. */
  editProgram(programId: ProgramId, program: Program): void;
  /** „Nowy program”: a program with the suggested name at the end of the list. */
  createProgram(): void;
  /** „Zapisz” of „Zmień nazwę”, called only with a name the name rule takes. */
  renameProgram(programId: ProgramId, name: string): void;
  /** „Usuń” of the program shown, called only while the list holds more than one program. */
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
   * The tracker of the hints of the tutorial, as far as the panel asks it: which hints stand, and
   * which stood and were closed (D-482). A panel given none draws no hint.
   */
  readonly hints?: PanelHints;
  /**
   * The setting of the switch „Objaśnienia” in the header of the program and of the descriptions in the
   * cells of its windows, one memory of the page for both panels (D-486). A panel given none draws no
   * switch and no description.
   */
  readonly descriptions?: DescriptionsSetting;
};

/** What the panel asks of the tracker of the hints. */
type PanelHints = EditingHintTracker;

/**
 * Which screen the panel serves (D-166). `run` is the screen of a map run: the select list „Program:”
 * with the program the character plays first, shown as the copy with its buttons, the list's actions
 * and „Przełącz postać na ten program”, no trip plan. `programs` is the screen Programy: the saved program the page names,
 * never the copy, under the sentence about a map run the game state holds, with its name above its
 * trip plan and its rules; the list of programs and its actions stand beside the panel, on the screen.
 */
export type ProgramPanelMode = "run" | "programs";

/**
 * The memory of the folding of rule groups (D-295): which groups of each program stand folded to
 * their header. It lives in the page, outside the game state and the save, so a reload
 * forgets it; the panels of the two screens read and change the one memory, so a group folded on one
 * screen stays folded on the other for the same program. A program's key is its number, the copy's
 * is „copy”.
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

/** The reading of a panel given no question of „Zakończ”: it holds none, and never changes. */
const NO_QUESTION: RunScreenReading = {
  subscribe: () => () => undefined,
  snapshot: (() => {
    const none = { question: null, windowShown: false };
    return () => none;
  })(),
};

/** The hints of the stack of the column of the program, in the order the stack shows them. */
const COLUMN_ORDER: readonly HintId[] = [
  "discovery",
  "campfire",
  "copyChange",
  "ruleOrder",
];

/**
 * `shown`, with the saved program the copy of the map run belongs to given as the copy: the screen of
 * a map run shows that program as the copy alone (D-166), and its list has no other position for it.
 */
function asPlayed(state: GameState, shown: ShownProgram): ShownProgram {
  return shown.kind === "saved" && state.run?.copy.programId === shown.programId
    ? { kind: "copy" }
    : shown;
}

/**
 * Which program the panel shows after the simulation call that took `previous` to `state` and
 * produced `events` (D-166, D-173, D-384): at a map run started, by a send or „Restart”, the copy,
 * and the same for the first state shown when it holds a map run, as a loaded game state may
 * (D-212); at a map run's end, the copy's program, or the first of the list where it is gone; a copy
 * shown without a map run or a saved program gone from the list gives way to the first of the list;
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
    programId: state.programs[0].id,
  };
  if (
    state.run &&
    (previous === null ||
      events.some((event) => event.kind === "mapRunStarted"))
  )
    return { kind: "copy" };
  if (previous?.run && !state.run) {
    const owner = programById(state.programs, previous.run.copy.programId);
    return owner ? { kind: "saved", programId: owner.id } : first;
  }
  if (shown.kind === "copy") return state.run ? shown : first;
  return asPlayed(
    state,
    programById(state.programs, shown.programId) ? shown : first,
  );
}

/**
 * The program the editor shows and the counts beside its rules (D-93): the copy with the counts of
 * the map run, a saved program during a map run with none, and outside a map run a saved program
 * with the counts only where they stand beside it. Pure.
 */
export function shownContent(
  state: GameState,
  shown: ShownProgram,
): { program: Program; counts: GameState["ruleCounts"] } {
  if (shown.kind === "copy" && state.run)
    return { program: state.run.copy.program, counts: state.ruleCounts };
  const saved =
    (shown.kind === "saved" && programById(state.programs, shown.programId)) ||
    state.programs[0];
  return {
    program: saved.program,
    counts:
      !state.run && state.countsProgram === saved.id ? state.ruleCounts : null,
  };
}

/**
 * Whether the events of a result start a new copy: a send starts a map run, and a restart carries on
 * the copy of the map run it replaces, its events naming that run's end (D-164, D-294). A switch of the
 * character starts a new copy too, but it has no event of its own; the panel knows it from its act.
 */
function startsNewCopy(events: readonly GameEvent[]): boolean {
  return (
    events.some((event) => event.kind === "mapRunStarted") &&
    !events.some((event) => event.kind === "mapRunEnded")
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
  const run = state.run;
  return (
    run !== null &&
    !mapRunEnded(run) &&
    programById(state.programs, shown.programId) !== undefined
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

/** The hints of `standing`, those of the stack of the column of the program, in its order. Pure. */
function columnHints(standing: readonly StandingHint[]): HintId[] {
  return standing
    .map(({ id }) => id)
    .sort((a, b) => COLUMN_ORDER.indexOf(a) - COLUMN_ORDER.indexOf(b));
}

/**
 * The editing of a rule or of a rule group standing among the elements of `area`, or null: read after
 * each drawing of the panel, since the rule list moves the editing into its place only then.
 */
function useStandingEditing(
  area: RefObject<HTMLElement | null>,
): HTMLElement | null {
  const [standing, setStanding] = useState<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const found =
      area.current?.querySelector<HTMLElement>(".rule-panel") ?? null;
    if (found !== standing) setStanding(found);
  });
  return standing;
}

/**
 * The stack of the hints of the column of the program, with their words from the data, under the
 * window `over` where one stands; nothing without a tracker. The stack stays drawn while it holds no
 * hint, so that it can give the focus its place as its last hint goes.
 */
function ColumnHints({
  tracker,
  ids,
  over,
}: {
  tracker: PanelHints | undefined;
  ids: readonly HintId[];
  over: HTMLElement | null;
}) {
  if (tracker === undefined) return null;
  return (
    <ReactHints
      hints={ids.map((id) => ({ id, text: HINTS[id].text }))}
      onClose={(id) => tracker.closed(id as HintId)}
      onShown={(id) => tracker.stood(id as HintId)}
      over={over}
      // „+ reguła” opens a window over the stack within the act whose edit draws it.
      countsNextFrame
    />
  );
}

type ProgramPanelViewProps = {
  mode: ProgramPanelMode;
  state: GameState;
  shown: ShownProgram;
  actions: PanelActions;
  folding: Folding;
  /** The source of the question of „Zakończ” in a panel of a map run; null where the panel draws none. */
  endQuestion?: EndQuestionSource | null;
  /** The tracker of the hints of the tutorial; left out, the panel draws none. */
  hints?: PanelHints;
  /** The setting of the switch „Objaśnienia” in its header and of its windows; left out, none (D-486). */
  descriptions?: DescriptionsSetting;
};

/**
 * The panel drawn from the game state and the program shown. In `run` mode it holds the list
 * „Program:”, the actions of the list, the copy's section and the name field above the editor; in
 * `programs` mode the sentence of a waiting map run, the program's name and its trip plan. Both hold
 * the rule list, in which the rule panel opens under its row or header.
 */
export function ProgramPanelView({
  mode,
  state,
  shown,
  actions,
  folding,
  endQuestion = null,
  hints,
  descriptions,
}: ProgramPanelViewProps) {
  const key = shownValue(shown);
  const { question } = useRunScreenSnapshot(endQuestion?.state ?? NO_QUESTION);
  const memory = useSyncExternalStore(folding.subscribe, folding.snapshot);
  const list = useRef<HTMLSelectElement>(null);
  const renameButton = useRef<HTMLButtonElement>(null);
  const deleteButton = useRef<HTMLButtonElement>(null);
  const editing = useRef<HTMLDivElement>(null);
  const standingEditing = useStandingEditing(editing);
  const run = state.run;
  const content = shownContent(state, shown);
  const { followed, openRule, closeRule } = useOpenRule({
    key,
    program: content.program,
    question,
    editing,
  });
  const copyShown = shown.kind === "copy" && run !== null;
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

  const folded = memory.get(key) ?? NO_GROUPS;

  function remove(): void {
    if (shown.kind !== "saved" || state.programs.length === 1) return;
    actions.deleteProgram(shown.programId);
    // A button gone, where the panel then shows the program the character plays, or disabled, with one
    // program left, loses focus: focus goes to the list.
    if (deleteButton.current === null || deleteButton.current.disabled)
      list.current?.focus();
  }

  const editingHint = useEditingHint(
    hints,
    mode === "run",
    state,
    followed !== null && followed.ruleId !== null,
  );
  const columnStanding = useStandingHints(hints, {
    mapCard: false,
    places: ["programColumn"],
  });

  const switchTo =
    run !== null && shown.kind === "saved" && canSwitchTo(state, shown)
      ? shown.programId
      : null;
  const rulePanel =
    followed !== null ? (
      <RulePanelView
        state={state}
        program={content.program}
        open={followed}
        copy={copyShown}
        onCommit={actions.edit}
        onClose={closeRule}
        hint={editingHint}
        descriptions={descriptions}
      />
    ) : null;

  const head =
    mode === "run" ? (
      <RunHead
        state={state}
        value={key}
        switchTo={switchTo}
        copyShown={copyShown}
        unsaved={unsaved}
        endQuestion={endQuestion}
        hintStack={
          <ColumnHints
            tracker={hints}
            // The stack stands under the copy's heading, so a saved program shown has none.
            ids={copyShown ? columnHints(columnStanding) : []}
            over={standingEditing}
          />
        }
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
    <>
      {head}
      <div className="program-editing" ref={editing}>
        {mode === "programs" ? (
          <TripPlanView
            key={key}
            program={content.program}
            items={offeredItems(state)}
            onCommit={actions.edit}
          />
        ) : null}
        <RuleListView
          state={state}
          program={content.program}
          counts={content.counts}
          folded={folded}
          open={followed}
          panel={rulePanel}
          signs={copyShown ? ruleSigns(state) : null}
          onCommit={actions.edit}
          onOpen={openRule}
          onFoldedChange={(groups) => folding.set(key, groups)}
        />
      </div>
    </>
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
 * given none draws no question.
 */
export function createProgramPanel(
  controls: ProgramPanelControls,
  mode: ProgramPanelMode = "run",
  folding: Folding = createFolding(),
  endQuestion: EndQuestionSource | null = null,
): ProgramPanel {
  const element = document.createElement("section");
  // A dense place: a card on it or inside it takes the dense padding (styles.css).
  element.className = "program-panel dense-place";
  const root = createRoot(element);
  let state: GameState | null = null;
  let shown: ShownProgram = { kind: "saved", programId: 1 };
  let disposed = false;
  // Set while a switch of the character runs, so the update it makes sees a new copy (D-294).
  let switching = false;

  function draw(): void {
    if (disposed || state === null) return;
    const current = state;
    flushSync(() => {
      root.render(
        <ProgramPanelView
          mode={mode}
          state={current}
          shown={shown}
          actions={actions}
          folding={folding}
          endQuestion={endQuestion}
          hints={controls.hints}
          descriptions={controls.descriptions}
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
    if (shownValue(next) !== shownValue(shown)) commitEditor();
    shown = next;
    draw();
  }

  const actions: PanelActions = {
    show,
    edit(program, move) {
      if (shown.kind === "copy") controls.editCopy(program, move);
      else controls.editProgram(shown.programId, program);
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
      // A new copy has every rule group unfolded: the folds of the copy before it do not pass to it
      // (D-294). The panel of Programy keeps its folds, which are of saved programs.
      if (mode === "run" && (switching || startsNewCopy(events)))
        folding.set(COPY_VALUE, []);
      shown =
        mode === "run"
          ? nextShown(shown, previous, next, events)
          : savedShown(next, shown);
      draw();
      // A map run stopped or ended ends a hint begun in a window on its screen; either panel may
      // be the one given the result that says so.
      if (
        controls.hints !== undefined &&
        (events.some((event) => event.kind === "mapRunEnded") ||
          (next.run !== null && mapRunEnded(next.run)))
      )
        endRunEditingHints(controls.hints);
    },
    showProgram(programId: ProgramId): void {
      const named: ShownProgram = { kind: "saved", programId };
      const saved = state === null ? named : savedShown(state, named);
      const resolved =
        state === null || mode !== "run" ? saved : asPlayed(state, saved);
      if (shownValue(resolved) === shownValue(shown)) return;
      show(resolved);
    },
    scrollToRule(ruleId: RuleId): void {
      if (mode !== "run" || state === null || shown.kind !== "copy") return;
      const groups = state.run?.copy.program.groups ?? [];
      const group = groups.find((each) =>
        each.rules.some((rule) => rule.id === ruleId),
      );
      if (group === undefined) return;
      const target =
        element.querySelector(`[data-rule="${ruleId}"]`) ??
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
