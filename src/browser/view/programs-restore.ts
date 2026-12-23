/**
 * The restore control of Programy as the page and the player left it (D-544): a memory of the page
 * outside React, made by the entry of Programy for each building of the screen, in the manner of
 * `programs-reset.ts`. It holds whether the question „Przywróć poprzedni zapis” is open, whether the
 * restore waits for the page, and the sentence of a failed restore. Nothing runs when the module is
 * imported.
 */
import type { RestoreView } from "./saved-game-controls.js";
import type { StateStore } from "./state-store.js";

/** The restore control's state as the entry holds it (D-544): the question, waiting, and the sentence of a failure. */
export type RestoreState = {
  readonly open: boolean;
  readonly waiting: boolean;
  readonly sentence: string | null;
};

export type ProgramRestoreOptions = {
  readonly store: Pick<StateStore, "halted">;
  /** The page's act of a confirmed restore (D-544); left out, the screen draws no restore control. */
  readonly onRestore: (() => void) | undefined;
  /** Whether the screen was taken down; an act that comes after it changes nothing. */
  readonly disposed: () => boolean;
  /** Called after each change of the state, so that the screen draws the list anew. */
  readonly onChange: () => void;
};

export type ProgramRestore = {
  /** The state of the control; a new object after each change. */
  readonly state: () => RestoreState;
  /**
   * The control as the list draws it, or none where the page gives no restore. `resetWaits` is
   * whether the reset control waits, which keeps this control disabled too (D-514).
   */
  readonly view: (resetWaits: boolean) => RestoreView | null;
  /** What the page shows of the restore after its answer: the control waits, or a sentence of failure stands. */
  readonly set: (next: { waiting: boolean; sentence: string | null }) => void;
  /** „Przywróć poprzedni zapis” opens the question; the click changes nothing else and sends nothing (D-544). */
  readonly ask: () => void;
  /** The question's „Wróć” or Escape: it closes and changes nothing (D-544). */
  readonly withdraw: () => void;
  /** The confirmed restore: the question closes, the control waits, and the page is told once (D-544). */
  readonly confirm: () => void;
  /** The player left Programy: the question closes (D-544). */
  readonly leave: () => void;
};

/** Makes the memory of the restore control for one building of the screen Programy. */
export function createProgramRestore(
  options: ProgramRestoreOptions,
): ProgramRestore {
  const { store, onRestore } = options;
  let state: RestoreState = {
    open: false,
    waiting: false,
    sentence: null,
  };

  /** Changes the control's state and draws the list from it. */
  function setState(next: RestoreState): void {
    state = next;
    options.onChange();
  }

  function view(resetWaits: boolean): RestoreView | null {
    if (onRestore === undefined) return null;
    return {
      control: state.waiting || resetWaits ? "waiting" : "rest",
      questionOpen: state.open,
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
      if (onRestore === undefined) return;
      setState({ ...state, open: true });
    },
    withdraw() {
      if (!state.open) return;
      setState({ ...state, open: false });
    },
    confirm() {
      if (store.halted() || options.disposed()) return;
      if (onRestore === undefined) return;
      if (!state.open || state.waiting) return;
      setState({ open: false, waiting: true, sentence: null });
      onRestore();
    },
    leave() {
      if (state.open) setState({ ...state, open: false });
    },
  };
}
