/**
 * The switch of a setting, a shared control in React (D-501, D-265), such as „Objaśnienia” of the editing of
 * a rule (D-486): a button with `aria-pressed` whose text is its label alone, with a track and its
 * knob before it. The classes and attributes it draws are what `styles.css` reads, so the stylesheet
 * stays the one place of the look; `tests/view/shared-controls.test.mjs` holds each state of it.
 * Nothing here runs when the module is imported.
 */
import type { MouseEventHandler } from "react";

export function ReactSwitch({
  label,
  on,
  disabled,
  onClick,
}: {
  /** The setting's name, the visible text and the whole accessible name. */
  label: string;
  /** Whether the setting is on, which `aria-pressed` says. */
  on: boolean;
  /** Locks a switch that cannot be used now. */
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  return (
    <button
      type="button"
      className="button setting-switch"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="setting-switch-track" aria-hidden="true">
        <span className="setting-switch-knob" />
      </span>
      {label}
    </button>
  );
}
