/**
 * The checkbox, a shared control in React (D-44, D-265): a native checkbox with its label, ticked or
 * not, which a screen can lock in either state, with an optional line of explanation under the label.
 * A tick picks what an act covers, so it is not the switch of a setting (D-501), which says that a
 * setting is on. The classes the checkbox draws are what `styles.css` reads, so the stylesheet stays
 * the one place of the look; `tests/view/checkbox.test.mjs` holds its behaviour and the page of all
 * states (`kitchen-sink`) shows each state. Nothing here runs when the module is imported.
 */
import { useId } from "react";
import type { ChangeEventHandler } from "react";

export function ReactCheckbox({
  label,
  checked,
  locked = false,
  explanation = null,
  onChange,
}: {
  /** The text the box is named by, visible beside it. */
  label: string;
  /** Whether the box is ticked, which the native checkbox says to a reader of the screen. */
  checked: boolean;
  /** Locks the box in its present state: it is shown disabled, and a click changes nothing. */
  locked?: boolean;
  /** A line under the label that tells what the tick does; read as the box's description. */
  explanation?: string | null;
  onChange: ChangeEventHandler<HTMLInputElement>;
}) {
  const explanationId = useId();
  return (
    <div className="checkbox">
      <label
        className={locked ? "checkbox-row checkbox-locked" : "checkbox-row"}
      >
        <input
          type="checkbox"
          className="checkbox-input"
          checked={checked}
          disabled={locked}
          aria-describedby={explanation === null ? undefined : explanationId}
          onChange={onChange}
        />
        <span className="checkbox-label">{label}</span>
      </label>
      {explanation === null ? null : (
        <p className="checkbox-explanation" id={explanationId}>
          {explanation}
        </p>
      )}
    </div>
  );
}
