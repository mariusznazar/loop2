/**
 * The entry of the screen Programy in the registry of screens (D-166, D-280, D-281, D-402):
 * the list of programs, with the list „Funkcje” under it, beside a program panel that shows the saved
 * program or the function the address names, never the copy (D-166), and with no number the program the
 * copy belonged to after „Zakończ” (D-173). Built once and hidden while another screen shows. The entry
 * holds the memory of the screen's reset of the game (`programs-reset.ts`). Nothing here runs when the
 * module is imported.
 */
import {
  copyProgram,
  createProgram,
  deleteProgram,
  renameProgram,
} from "../sim/programs.js";
import { programById } from "../sim/program-lookup.js";
import { knowsCampAction } from "../sim/camp-programs.js";
import type { GameResult } from "../sim/game.js";
import type { ResetScope } from "../sim/reset-scope.js";
import type { FunctionId, GameState, ProgramId } from "../sim/types.js";
import { createFunctionActs } from "./function-list.js";
import { createProgramList } from "./program-list.js";
import {
  createProgramPanel,
  type Folding,
  type ProgramPanelControls,
} from "./program-panel.js";
import { createProgramReset, type ResetState } from "./programs-reset.js";
import { createProgramRestore, type RestoreState } from "./programs-restore.js";
import { resolveScreen, screenAddress } from "./screen-address.js";
import type { Screen, ScreenEntry } from "./screen-registry.js";
import { outingsAtReset, type OutingsAtReset } from "./start-anew-lines.js";
import type { StateStore } from "./state-store.js";

export type ProgramsEntryOptions = {
  readonly store: Pick<StateStore, "get" | "act" | "halted">;
  /** The acts of the program panel, shared with Przejście. */
  readonly acts: ProgramPanelControls;
  /** The memory of the folding of rule groups, shared with Przejście (D-295). */
  readonly folding: Folding;
  /** The page's act of a confirmed „Zacznij od nowa” (D-402); left out, the game shows no reset control. */
  readonly onReset?: (scope: ResetScope) => void;
  /** The page's act of a confirmed restore of the previous save (D-544); left out, the game shows no restore control. */
  readonly onRestore?: () => void;
};

export type ProgramsEntry = ScreenEntry & {
  /** Sets what the reset control shows (D-402); the page calls it from the game's `setReset`. */
  setReset(next: { waiting: boolean; sentence: string | null }): void;
  /** Sets what the restore control shows (D-544); the page calls it from the game's `setRestore`. */
  setRestore(next: { waiting: boolean; sentence: string | null }): void;
};

/** Makes the entry of Programy. */
export function createProgramsEntry(
  options: ProgramsEntryOptions,
): ProgramsEntry {
  const { store } = options;
  let setReset: ProgramsEntry["setReset"] = () => undefined;
  let setRestore: ProgramsEntry["setRestore"] = () => undefined;

  return {
    kinds: ["programs", "program", "function"],
    lives: "always",
    setReset: (next) => setReset(next),
    setRestore: (next) => setRestore(next),
    build(port) {
      /** Whether Programy was shown when `placed` last ran, so that only an entering asks. */
      let onProgramsScreen = false;
      let disposed = false;
      /** What the list was last drawn from, so a game minute that changes no program redraws nothing. */
      let drawn: {
        programs: GameState["programs"];
        chosenId: ProgramId | null;
        functions: GameState["functions"];
        chosenFunction: FunctionId | null;
        reset: ResetState;
        restore: RestoreState;
        outings: OutingsAtReset;
        offersCamp: boolean;
      } | null = null;

      /**
       * The saved program Programy shows for `screen`: the one its address names; for `#/programy`
       * the program the copy of the last map run belonged to, which the counts stand beside from
       * „Zakończ” to the next send (D-173, D-93), or the first of the list where none does; and the
       * first where the one named is gone (D-281).
       */
      function programShownOn(screen: Screen): ProgramId {
        const state = store.get();
        const named =
          screen.kind === "program"
            ? screen.programId
            : (state.countsProgram ?? state.programs[0].id);
        return programById(state.programs, named)
          ? named
          : state.programs[0].id;
      }

      /** The function `screen` names, or null where it names none that is on the list. */
      function functionShownOn(screen: Screen): FunctionId | null {
        if (screen.kind !== "function") return null;
        const { functionId } = screen;
        const held = store.get().functions;
        return held?.some(({ id }) => id === functionId) ? functionId : null;
      }

      /** After a deletion: what is shown may be gone, and the nearest screen opens in its place (D-281). */
      function leaveGone(): void {
        const here = port.current();
        // The screen shown is one of Programy: none names the list of accounts, so no role is asked.
        const nearest = resolveScreen(here, store.get(), false);
        if (screenAddress(nearest) !== screenAddress(here))
          port.show(nearest, "replace");
        port.focusIfLost();
      }

      /**
       * Appends a program by `make` and opens its address, as „Nowy program” and „Kopiuj” do: the program
       * made takes the number the game state held next (D-165).
       */
      function addAndOpen(make: (state: GameState) => GameResult): void {
        const made: { id: ProgramId | null } = { id: null };
        store.act((take) => {
          made.id = store.get().nextProgramId;
          take(make(store.get()));
        });
        const { id } = made;
        if (id !== null && programById(store.get().programs, id))
          port.show({ kind: "program", programId: id }, "go");
      }

      /** Gives the program panel and the list of Programy the program they show. */
      function drawPrograms(): void {
        const state = store.get();
        const screen = port.current();
        const chosenFunction = functionShownOn(screen);
        let chosenId: ProgramId | null = null;
        if (chosenFunction === null) {
          chosenId = programShownOn(screen);
          panel.showProgram(chosenId);
        } else panel.showFunction(chosenFunction);
        const resetState = reset.state();
        const restoreState = restore.state();
        const outings = outingsAtReset(state);
        const offersCamp = knowsCampAction(state.understanding);
        if (
          drawn?.programs === state.programs &&
          drawn.chosenId === chosenId &&
          drawn.functions === state.functions &&
          drawn.chosenFunction === chosenFunction &&
          drawn.reset === resetState &&
          drawn.restore === restoreState &&
          drawn.outings.copyUnsaved === outings.copyUnsaved &&
          drawn.outings.journeyGoesOn === outings.journeyGoesOn &&
          drawn.outings.journeyUnsaved === outings.journeyUnsaved &&
          drawn.offersCamp === offersCamp
        )
          return;
        drawn = {
          programs: state.programs,
          chosenId,
          functions: state.functions,
          chosenFunction,
          reset: resetState,
          restore: restoreState,
          outings,
          offersCamp,
        };
        list.update({
          programs: state.programs,
          chosenId,
          functions: state.functions,
          chosenFunction,
          offersCamp,
          reset: reset.view(outings, restoreState.waiting),
          restore: restore.view(resetState.waiting),
        });
      }

      // The reset control holds its own memory (D-402); each change of it draws the list anew.
      const reset = createProgramReset({
        store,
        onReset: options.onReset,
        disposed: () => disposed,
        onChange: drawPrograms,
      });
      setReset = reset.set;
      // The restore control holds its own memory (D-544), drawn the same way.
      const restore = createProgramRestore({
        store,
        onRestore: options.onRestore,
        disposed: () => disposed,
        onChange: drawPrograms,
      });
      setRestore = restore.set;

      const section = document.createElement("section");
      // The two areas are cards of a dense place, set apart by the gap of the cards (styles.css).
      section.className = "screen programs-screen card-stack dense-place";
      section.tabIndex = -1;
      // The panel of Programy shows a saved program, which the list beside it and the address name.
      const panel = createProgramPanel(
        options.acts,
        "programs",
        options.folding,
        null,
        createFunctionActs(store, leaveGone, section),
      );
      panel.element.classList.add("screen-area", "card");
      // The list of programs on Programy. A pick is a link to the program's address, which the
      // address listener turns into the screen; the list's acts go to the simulation (D-166, D-167,
      // D-169), and the saved game's acts to the reset (D-402).
      const list = createProgramList({
        // Only one of the two questions stands open at a time: each ask waits for the other to close.
        savedGame: {
          onResetAsk: () => {
            if (!restore.state().open) reset.ask();
          },
          onResetConfirm: reset.confirm,
          onResetWithdraw: reset.withdraw,
          onRestoreAsk: () => {
            if (!reset.state().open) restore.ask();
          },
          onRestoreConfirm: restore.confirm,
          onRestoreWithdraw: restore.withdraw,
        },
        onCreate(kind) {
          addAndOpen((state) => createProgram(state, kind));
        },
        // „Kopiuj” appends the program it makes at the end of the list and opens it, as „Nowy program” does (D-167).
        onCopy(programId) {
          addAndOpen((state) => copyProgram(state, programId));
        },
        onRename(programId, name) {
          store.act((take) =>
            take(renameProgram(store.get(), programId, name)),
          );
        },
        onDelete(programId) {
          store.act((take) => take(deleteProgram(store.get(), programId)));
          leaveGone();
        },
        props: {
          programs: store.get().programs,
          chosenId: null,
          reset: reset.view(
            outingsAtReset(store.get()),
            restore.state().waiting,
          ),
          restore: restore.view(reset.state().waiting),
        },
      });
      list.element.classList.add("screen-area", "card");
      // Programy has two areas, the list and the program panel; an open rule's panel stands in the
      // panel's rule list, under the row or header it changes (D-288, D-282).
      section.append(list.element, panel.element);

      return {
        element: section,
        // An editor field of Programy that has focus commits its text when it loses focus, to the
        // program it was typed into; the commit is made before the screen or the program changes.
        commit() {
          const active = document.activeElement;
          if (active && section.contains(active))
            (active as HTMLElement).blur();
        },
        // The confirmations close when the player leaves Programy, not at a change of program on it.
        placed(screen) {
          const onPrograms =
            screen.kind === "programs" ||
            screen.kind === "program" ||
            screen.kind === "function";
          // The player left Programy: the confirmation of the reset closes (D-402).
          if (!onPrograms && onProgramsScreen) {
            reset.leave();
            restore.leave();
          }
          onProgramsScreen = onPrograms;
          drawPrograms();
        },
        drawResult(events) {
          panel.update(store.get(), events);
          drawPrograms();
        },
        drawReading: () => undefined,
        dispose() {
          disposed = true;
          list.dispose();
          panel.dispose();
        },
      };
    },
  };
}
