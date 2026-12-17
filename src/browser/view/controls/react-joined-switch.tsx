/**
 * The switch of joined buttons, a shared control in React (D-501, D-130, D-265), such as the switch of
 * the pace right after „Pauza”: one group, named for a reader of the screen, of the shared button of
 * the variant `pace`, the one in force selected in its group. The screen gives the options and the
 * value in force; a click asks the screen for the button's value, and the control knows no game state.
 * `tests/view/shared-controls.test.mjs` holds each state of it. Nothing here runs when the module is
 * imported.
 */
import { ReactButton } from "./react-button.js";

/** One button of the switch: its text, and the value a click on it asks for. */
export type JoinedSwitchOption<T> = { value: T; text: string };

export function ReactJoinedSwitch<T>({
  label,
  options,
  value,
  disabled,
  onChoose,
}: {
  /** The switch's name, which the group carries for a reader of the screen. */
  label: string;
  /** The buttons in their order. */
  options: readonly JoinedSwitchOption<T>[];
  /** The value in force; its button alone is selected. */
  value: T;
  /** Locks every button of the switch while it cannot be used now, with each text kept. */
  disabled?: boolean;
  /** Asks the screen for the value of the button a click reaches. */
  onChoose: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="joined-switch">
      {options.map((option) => (
        <ReactButton
          key={String(option.value)}
          text={option.text}
          variant="pace"
          selected={option.value === value}
          disabled={disabled}
          onClick={() => onChoose(option.value)}
        />
      ))}
    </div>
  );
}
