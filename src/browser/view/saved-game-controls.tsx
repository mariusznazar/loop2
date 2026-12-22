/**
 * The controls of the saved game on the screen Programy, in their React form: „Zacznij od zera”
 * (D-402), its confirmation and the sentence of a failed reset beside it. The list of programs draws
 * them from one property and hands its three acts on as they are; the focus of the controls is kept
 * here, where the controls stand. Nothing runs when the module is imported.
 */
import { useLayoutEffect, useRef } from "react";
import { ReactButton } from "./controls/react-button.js";
import { ReactFormWarning } from "./controls/react-text-field.js";

/**
 * The reset of the game as the view gives it (D-402): the control „Zacznij od zera”, at rest or
 * waiting for the server, whether its confirmation stands beside it, and the sentence of a failed
 * reset under it.
 */
export type ResetView = {
  control: "rest" | "waiting";
  confirming: boolean;
  /** The sentence of a failed reset, in `warning` beside the control; null where there is none. */
  line: string | null;
};

/** The three acts of the reset control; the component only passes them on. */
export type SavedGameActs = {
  /** Called when the player asks for „Zacznij od zera”, which opens its confirmation. */
  onResetAsk: () => void;
  /** Called when the player confirms the reset, once per confirmation. */
  onResetConfirm: () => void;
  /** Called when the player withdraws from the confirmation of the reset; nothing else changes. */
  onResetWithdraw: () => void;
};

export type SavedGameControlsProps = {
  /** The reset of the game; null where the page gives none, and then nothing is drawn. */
  reset: ResetView | null;
  acts: SavedGameActs;
};

/** The control of the reset and the words of its confirmation (D-402, D-44). */
const RESET_TEXT = "Zacznij od zera";
const RESET_QUESTION =
  "Obecna gra przejdzie na miejsce poprzedniego zapisu, a gra zacznie się od zera. Poprzedni zapis, który tam jest, zostanie zastąpiony, a jego programów nie da się potem wciągnąć.";
const RESET_CONFIRM_TEXT = "Tak, zacznij od zera";
const RESET_WITHDRAW_TEXT = "Wróć";

/** „Zacznij od zera” with its confirmation and the sentence of a failed reset, drawn in the list's actions. */
export function SavedGameControls({ reset, acts }: SavedGameControlsProps) {
  const resetControl = reset?.control;
  const resetConfirming = reset?.confirming ?? false;
  const resetButton = useRef<HTMLButtonElement>(null);
  const withdrawButton = useRef<HTMLButtonElement>(null);
  // Set by the reset's confirm, and by its open and withdraw: a disabled button loses the focus,
  // and the confirmation's buttons leave with it.
  const focusResetOnRest = useRef(false);
  const focusWithdrawOnOpen = useRef(false);

  useLayoutEffect(() => {
    if (!focusWithdrawOnOpen.current || !resetConfirming) return;
    focusWithdrawOnOpen.current = false;
    withdrawButton.current?.focus();
  }, [resetConfirming]);

  useLayoutEffect(() => {
    if (resetControl === "waiting" || !focusResetOnRest.current) return;
    focusResetOnRest.current = false;
    if (resetControl === "rest") resetButton.current?.focus();
  }, [resetControl]);

  function askReset(): void {
    focusWithdrawOnOpen.current = true;
    acts.onResetAsk();
  }

  function confirmReset(): void {
    focusResetOnRest.current = true;
    acts.onResetConfirm();
  }

  function withdrawReset(): void {
    acts.onResetWithdraw();
    // The confirmation's buttons leave with it; the reset control stays, so focus goes back to it.
    resetButton.current?.focus();
  }

  return (
    <>
      {reset === null ? null : (
        <ReactButton
          text={RESET_TEXT}
          kind="destructive"
          buttonRef={resetButton}
          disabled={reset.control === "waiting"}
          onClick={askReset}
        />
      )}
      {reset === null || reset.line === null ? null : (
        <ReactFormWarning sentence={reset.line} />
      )}
      {reset === null || !reset.confirming ? null : (
        <div className="program-reset-confirm">
          <p className="program-reset-text">{RESET_QUESTION}</p>
          <ReactButton
            text={RESET_CONFIRM_TEXT}
            kind="destructive"
            onClick={confirmReset}
          />
          <ReactButton
            text={RESET_WITHDRAW_TEXT}
            buttonRef={withdrawButton}
            onClick={withdrawReset}
          />
        </div>
      )}
    </>
  );
}
