/**
 * The reset control of Programy as the page and the player left it (D-402): a memory of the page
 * outside React, made by the entry of Programy for each building of the screen (D-407), never of the
 * game state or of a save. It holds whether the window „Zacznij od nowa” is open, whether the reset
 * waits for the server, and the sentence of a failed reset. Each change makes a new state object, so
 * the screen draws the list anew only when it changed. Nothing runs when the module is imported.
 */
import { effectiveScope, type ResetScope } from "../sim/reset-scope.js";
import type { ResetView } from "./saved-game-controls.js";
import type { StateStore } from "./state-store.js";

/** The reset control's state as the entry holds it (D-402): the window, waiting, and the sentence of a failure. */
export type ResetState = {
  readonly open: boolean;
  readonly waiting: boolean;
  readonly sentence: string | null;
};

export type ProgramResetOptions = {
  readonly store: Pick<StateStore, "halted">;
  /** Whether the account holds the previous-save privilege (D-400); where it does not, no reset control stands. */
  readonly previousSaveAllowed: boolean;
  /** The page's act of a confirmed „Zacznij od nowa” (D-402); left out, the game shows no reset control. */
  readonly onReset: ((scope: ResetScope) => void) | undefined;
  /** Whether the screen was taken down; an act that comes after it changes nothing. */
  readonly disposed: () => boolean;
  /** Called after each change of the state, so that the screen draws the list anew. */
  readonly onChange: () => void;
};

export type ProgramReset = {
  /** The state of the control; a new object after each change. */
  readonly state: () => ResetState;
  /**
   * The control as the list draws it, or none where the page gives no reset (D-402). `copyUnsaved`
   * is whether the run's copy has unsaved changes, which the window says before its confirmation.
   */
  readonly view: (copyUnsaved: boolean) => ResetView | null;
  /** What the page shows of the reset after its answer: the control waits, or a sentence of failure stands. */
  readonly set: (next: { waiting: boolean; sentence: string | null }) => void;
  /**
   * „Zacznij od nowa” opens the window; the click changes nothing else, and nothing shows where the
   * control is not shown (D-402).
   */
  readonly ask: () => void;
  /** The window's „Wróć” or Escape: it closes and changes nothing (D-402). */
  readonly withdraw: () => void;
  /**
   * The confirmed reset with the scope the window gave: the window closes, the control waits, and the
   * page is told once. Nothing is sent where no field is ticked (D-402). The game sends no save and
   * no request for the reset of its own; the page makes the request and answers it through `set`.
   */
  readonly confirm: (scope: ResetScope) => void;
  /** The player left Programy: the window closes (D-402). */
  readonly leave: () => void;
};

/** Makes the memory of the reset control for one building of the screen Programy. */
export function createProgramReset(options: ProgramResetOptions): ProgramReset {
  const { store, onReset } = options;
  let state: ResetState = {
    open: false,
    waiting: false,
    sentence: null,
  };

  /** Changes the control's state and draws the list from it. */
  function setState(next: ResetState): void {
    state = next;
    options.onChange();
  }

  function view(copyUnsaved: boolean): ResetView | null {
    if (!options.previousSaveAllowed || onReset === undefined) return null;
    return {
      control: state.waiting ? "waiting" : "rest",
      windowOpen: state.open,
      copyUnsaved,
      line: state.sentence,
    };
  }

  return {
    state: () => state,
    view,
    set(next) {
      if (options.disposed()) return;
      setState({
        open: state.open,
        waiting: next.waiting,
        sentence: next.sentence,
      });
    },
    ask() {
      if (store.halted() || options.disposed()) return;
      if (state.waiting || state.open) return;
      if (!options.previousSaveAllowed || onReset === undefined) return;
      setState({ ...state, open: true });
    },
    withdraw() {
      if (!state.open) return;
      setState({ ...state, open: false });
    },
    confirm(scope) {
      if (store.halted() || options.disposed()) return;
      if (!options.previousSaveAllowed || onReset === undefined) return;
      if (!state.open || state.waiting) return;
      if (!Object.values(effectiveScope(scope)).some(Boolean)) return;
      setState({ open: false, waiting: true, sentence: null });
      onReset(scope);
    },
    leave() {
      if (state.open) setState({ ...state, open: false });
    },
  };
}
