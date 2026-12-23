/**
 * The controls of the saved game on the screen Programy, in their React form: „Zacznij od nowa”
 * (D-402), the window it opens (`start-anew-window.tsx`) and the sentence of a failed reset beside
 * it. The list of programs draws them from one property and hands its three acts on as they are; the
 * focus of the controls is kept here, where the controls stand. Nothing runs when the module is
 * imported.
 */
import { useLayoutEffect, useRef } from "react";
import type { ResetScope } from "../sim/reset-scope.js";
import { ReactButton } from "./controls/react-button.js";
import { ReactFormWarning } from "./controls/react-text-field.js";
import { START_ANEW_TITLE } from "./start-anew-lines.js";
import { StartAnewWindow } from "./start-anew-window.js";

/**
 * The reset of the game as the view gives it (D-402): the control „Zacznij od nowa”, at rest or
 * waiting for the server, whether its window stands open, whether the run's copy has unsaved changes
 * that the window says, and the sentence of a failed reset under it.
 */
export type ResetView = {
  control: "rest" | "waiting";
  windowOpen: boolean;
  copyUnsaved: boolean;
  /** The sentence of a failed reset, in `warning` beside the control; null where there is none. */
  line: string | null;
};

/** The three acts of the reset control; the component only passes them on. */
export type SavedGameActs = {
  /** Called when the player asks for „Zacznij od nowa”, which opens its window. */
  onResetAsk: () => void;
  /** Called with the scope the window gives, once per confirmation. */
  onResetConfirm: (scope: ResetScope) => void;
  /** Called when the player withdraws from the window; nothing else changes. */
  onResetWithdraw: () => void;
};

export type SavedGameControlsProps = {
  /** The reset of the game; null where the page gives none, and then nothing is drawn. */
  reset: ResetView | null;
  acts: SavedGameActs;
};

/** „Zacznij od nowa” with its window and the sentence of a failed reset, drawn in the list's actions. */
export function SavedGameControls({ reset, acts }: SavedGameControlsProps) {
  const resetButton = useRef<HTMLButtonElement>(null);
  // Set by the window's confirm, so that the control gets the focus back once it is at rest again:
  // a disabled button loses the focus.
  const focusResetOnRest = useRef(false);
  const resetControl = reset?.control;

  useLayoutEffect(() => {
    if (resetControl === "waiting" || !focusResetOnRest.current) return;
    focusResetOnRest.current = false;
    if (resetControl === "rest") resetButton.current?.focus();
  }, [resetControl]);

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
          onConfirm={confirmReset}
          onBack={withdrawReset}
        />
      )}
    </>
  );
}
