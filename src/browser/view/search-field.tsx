/**
 * A search field with its magnifying glass (D-27), which the screen Mapy and the pick of a thing in
 * the rule panel draw; its look is `search-field.css`. Nothing runs when the module is imported.
 */
import type { CSSProperties } from "react";
import { ReactTextField } from "./controls/react-text-field.js";
import { SEARCH_ICON } from "./credits.js";

export function SearchField({
  className,
  label,
  hint,
  value,
  onType,
}: {
  /** The class of the place that holds the field. */
  className: string;
  /** The name of the field for a reader of the screen. */
  label: string;
  hint: string;
  value: string;
  onType: (value: string) => void;
}) {
  return (
    <div className={`${className} search-field`}>
      <span
        className="icon-mask search-field-icon"
        aria-hidden="true"
        style={
          { "--icon": `url("/icons/${SEARCH_ICON.icon}.svg")` } as CSSProperties
        }
      />
      <ReactTextField
        label={label}
        hint={hint}
        spellCheck={false}
        value={value}
        onChange={(event) => onType(event.target.value)}
      />
    </div>
  );
}
