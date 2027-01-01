/**
 * The controls of the saved game on the screen Programy, in their React form: „Zacznij od nowa”
 * (D-402) with the window it opens and the sentence of a failed reset beside it, and „Przywróć
 * poprzedni zapis” (D-544) with its question and the sentence of a failed restore. The list of
 * programs draws them from one property and hands their acts on as they are; the focus of the
 * controls is kept here, where the controls stand. While one of the two waits, the other is disabled
 * (D-514). Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef } from "react";
import type { KeyboardEvent } from "react";
import type { ResetScope } from "../sim/reset-scope.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactFormWarning } from "./controls/react-text-field.js";
import { START_ANEW_TITLE, type OutingsAtReset } from "./start-anew-lines.js";
import { StartAnewWindow } from "./start-anew-window.js";

/**
 * The reset of the game as the view gives it (D-402): the control „Zacznij od nowa”, at rest or
 * waiting for the server, whether its window stands open, whether the run's copy has unsaved changes
 * that the window says, and the sentence of a failed reset under it.
 */
export type ResetView = OutingsAtReset & {
  control: "rest" | "waiting";
  windowOpen: boolean;
  /** The sentence of a failed reset, in `warning` beside the control; null where there is none. */
  line: string | null;
};

/**
 * The restore of the previous save as the view gives it (D-544): the control „Przywróć poprzedni
 * zapis”, at rest or waiting for the page, whether its question stands open, and the sentence of a
 * failed restore under it.
 */
export type RestoreView = {
  control: "rest" | "waiting";
  questionOpen: boolean;
  /** The sentence of a failed restore, in `warning` beside the control; null where there is none. */
  line: string | null;
};

/** The acts of the two controls; the component only passes them on. */
export type SavedGameActs = {
  /** Called when the player asks for „Zacznij od nowa”, which opens its window. */
  onResetAsk: () => void;
  /** Called with the scope the window gives, once per confirmation. */
  onResetConfirm: (scope: ResetScope) => void;
  /** Called when the player withdraws from the window; nothing else changes. */
  onResetWithdraw: () => void;
  /** Called when the player asks for „Przywróć poprzedni zapis”, which opens its question. */
  onRestoreAsk: () => void;
  /** Called once per confirmed question. */
  onRestoreConfirm: () => void;
  /** Called when the player withdraws from the question; nothing else changes. */
  onRestoreWithdraw: () => void;
};

export type SavedGameControlsProps = {
  /** The reset of the game; null where the page gives none, and then nothing is drawn. */
  reset: ResetView | null;
  /** The restore of the previous save; null where the account has no such privilege (D-544). */
  restore: RestoreView | null;
  acts: SavedGameActs;
};

/** The text of the restore control (D-544). */
export const RESTORE_TITLE = "Przywróć poprzedni zapis";

/** The question before the restore, which says what the swap does (D-544). */
export const RESTORE_QUESTION =
  "Obecna gra i poprzedni zapis zamienią się miejscami. Jeśli poprzedni zapis jest ze starszej wersji, jego wyprawy i pętle się zakończą.";

/** The confirm of the question and the withdraw, which the window of the reset also words as „Wróć”. */
const RESTORE_CONFIRM = "Przywróć";
const RESTORE_WITHDRAW = "Wróć";

/** The question of the restore, under its control while it stands open (D-544). */
function RestoreQuestion({
  onConfirm,
  onBack,
}: {
  onConfirm: () => void;
  onBack: () => void;
}) {
  const backButton = useRef<HTMLButtonElement>(null);

  // The question takes the focus when it opens, on the way out that changes nothing.
  useLayoutEffect(() => {
    backButton.current?.focus();
  }, []);

  function closeByKey(event: KeyboardEvent<HTMLElement>): void {
    if (event.key !== "Escape") return;
    event.preventDefault();
    onBack();
  }

  return (
    <section
      className="restore-question"
      aria-label={RESTORE_TITLE}
      onKeyDown={closeByKey}
    >
      <p className="restore-question-note">{RESTORE_QUESTION}</p>
      <div className="restore-question-buttons">
        <ReactButton text={RESTORE_CONFIRM} kind="main" onClick={onConfirm} />
        <ReactButton
          text={RESTORE_WITHDRAW}
          buttonRef={backButton}
          onClick={onBack}
        />
      </div>
    </section>
  );
}

/** „Zacznij od nowa” and „Przywróć poprzedni zapis” with their windows and sentences, drawn in the list's actions. */
export function SavedGameControls({
  reset,
  restore,
  acts,
}: SavedGameControlsProps) {
  const resetButton = useRef<HTMLButtonElement>(null);
  // Set by the window's confirm, so that the control gets the focus back once it is at rest again:
  // a disabled button loses the focus.
  const focusResetOnRest = useRef(false);
  const resetControl = reset?.control;
  const restoreButton = useRef<HTMLButtonElement>(null);
  // The same for the restore: set by its question's confirm, and kept for the sentence of a failure.
  const focusRestoreOnRest = useRef(false);
  const restoreControl = restore?.control;

  useLayoutEffect(() => {
    if (resetControl === "waiting" || !focusResetOnRest.current) return;
    focusResetOnRest.current = false;
    if (resetControl === "rest") resetButton.current?.focus();
  }, [resetControl]);

  useLayoutEffect(() => {
    if (restoreControl === "waiting" || !focusRestoreOnRest.current) return;
    focusRestoreOnRest.current = false;
    if (restoreControl === "rest") restoreButton.current?.focus();
  }, [restoreControl]);

  function askReset(): void {
    acts.onResetAsk();
  }

  function confirmReset(scope: ResetScope): void {
    focusResetOnRest.current = true;
    acts.onResetConfirm(scope);
  }

  function withdrawReset(): void {
    acts.onResetWithdraw();
    // The window leaves with its buttons; the reset control stays, so focus goes back to it.
    resetButton.current?.focus();
  }

  function askRestore(): void {
    acts.onRestoreAsk();
  }

  function confirmRestore(): void {
    focusRestoreOnRest.current = true;
    acts.onRestoreConfirm();
  }

  function withdrawRestore(): void {
    acts.onRestoreWithdraw();
    // The question leaves with its buttons; the restore control stays, so focus goes back to it.
    restoreButton.current?.focus();
  }

  return (
    <>
      {reset === null ? null : (
        <ReactButton
          text={START_ANEW_TITLE}
          kind="destructive"
          buttonRef={resetButton}
          disabled={reset.control === "waiting"}
          onClick={askReset}
        />
      )}
      {reset === null || reset.line === null ? null : (
        <ReactFormWarning sentence={reset.line} />
      )}
      {reset === null || !reset.windowOpen ? null : (
        <StartAnewWindow
          copyUnsaved={reset.copyUnsaved}
          journeyGoesOn={reset.journeyGoesOn}
          journeyUnsaved={reset.journeyUnsaved}
          onConfirm={confirmReset}
          onBack={withdrawReset}
        />
      )}
      {restore === null ? null : (
        <ReactButton
          text={RESTORE_TITLE}
          buttonRef={restoreButton}
          disabled={restore.control === "waiting"}
          onClick={askRestore}
        />
      )}
      {restore === null || restore.line === null ? null : (
        <ReactFormWarning sentence={restore.line} />
      )}
      {restore === null || !restore.questionOpen ? null : (
        <RestoreQuestion onConfirm={confirmRestore} onBack={withdrawRestore} />
      )}
    </>
  );
}
