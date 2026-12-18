/**
 * The grid of pick cells of a rule panel's field, and the row of its number field, with the helpers
 * only they use. `rule-panel.tsx` draws the window of a rule or a group with them. Nothing runs when
 * the module is imported.
 */
import type { FocusEvent, KeyboardEvent, RefObject } from "react";
import { ACTIONS } from "../sim/data/actions.js";
import { CONDITIONS, type ConditionDef } from "../sim/data/conditions.js";
import { conditionNumber } from "../sim/program.js";
import type { Action, Condition } from "../sim/types.js";
import { ReactNumberField } from "./controls/react-number-field.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import type { PickSection } from "./pick-cells.js";
import { readNumberField, type RuleField } from "./program-editor.js";

/** The words of each field above its value or its pick; the fields and their order are D-306's. */
export const FIELD_LABELS: Record<RuleField, string> = {
  condition: "Warunek",
  number: "Liczba",
  conditionTarget: "Cel warunku",
  action: "Czynność",
  actionTarget: "Cel czynności",
};

/**
 * Cells to a line in a field's grid in the computer layout: the conditions in two columns (D-290),
 * every other pick in four. `program-panel.css` draws the same numbers, the class `two-columns` naming
 * the first, and two for every pick in the phone layout, which `drawnColumns` reads.
 */
function columnsOf(field: RuleField): number {
  return field === "condition" ? 2 : 4;
}

/**
 * Cells to a line as the page draws the grid of the pick in `grid`: the number of its column tracks,
 * which the browser gives in pixels, so the arrow keys go to the line above or below in either layout.
 * Where the page gives no tracks in pixels — a document laid out by no browser — the number of
 * `columnsOf`.
 */
function drawnColumns(grid: HTMLElement | null, field: RuleField): number {
  const cells = grid?.querySelector(".rule-panel-cells");
  const view = cells?.ownerDocument.defaultView;
  if (cells == null || view == null) return columnsOf(field);
  const tracks = view
    .getComputedStyle(cells)
    .gridTemplateColumns.split(" ")
    .filter((track) => track !== "");
  return tracks.length > 0 && tracks.every((track) => track.endsWith("px"))
    ? tracks.length
    : columnsOf(field);
}

/**
 * The cell an arrow key moves to from the cell at `at`, the cells counted through all sections of a
 * grid whose sections hold `lengths` cells and set `columns` to a line. Left and right step through
 * the cells in their order; up and down go to the line above or below, also into the next or the
 * previous section, keeping the column where that line has it. At an edge the cell stays.
 */
function cellAfterKey(
  lengths: readonly number[],
  columns: number,
  at: number,
  key: string,
): number {
  const total = lengths.reduce((sum, length) => sum + length, 0);
  if (key === "ArrowLeft") return Math.max(0, at - 1);
  if (key === "ArrowRight") return Math.min(total - 1, at + 1);
  let section = 0;
  let start = 0;
  while (at >= start + lengths[section]) {
    start += lengths[section];
    section += 1;
  }
  const offset = at - start;
  const line = Math.floor(offset / columns);
  const column = offset % columns;
  if (key === "ArrowDown") {
    if ((line + 1) * columns < lengths[section])
      return (
        start + Math.min((line + 1) * columns + column, lengths[section] - 1)
      );
    if (section + 1 >= lengths.length) return at;
    return (
      start + lengths[section] + Math.min(column, lengths[section + 1] - 1)
    );
  }
  if (key === "ArrowUp") {
    if (line > 0) return start + (line - 1) * columns + column;
    if (section === 0) return at;
    const length = lengths[section - 1];
    const last = Math.floor((length - 1) / columns) * columns;
    return start - length + Math.min(last + column, length - 1);
  }
  return at;
}

/** A pick of one field in sections, whatever the field: a target's pick is one section with no name. */
export type FieldPick = PickSection<string>[];

/** The cells of a grid, in the order of its sections, as the panel draws them. */
export function cellsOf(grid: HTMLElement | null): HTMLElement[] {
  return grid === null
    ? []
    : [...grid.querySelectorAll<HTMLElement>(".pick-cell")];
}

/**
 * The grid of pick cells of the open field. The keys move the cursor among the cells and Enter picks
 * a cell that is not greyed; the cell `tabbable` is the only one in the order of Tab.
 */
export function PickGrid({
  field,
  sections,
  cursor,
  tabbable,
  gridRef,
  timeOf,
  describe,
  onCursor,
  onChoose,
}: {
  field: RuleField;
  sections: FieldPick;
  cursor: number | null;
  tabbable: number;
  gridRef: RefObject<HTMLDivElement | null>;
  timeOf: (value: string) => string | null;
  /** The description of the cell of each value, where the switch „Opisy” is on; null where it is off. */
  describe: ((value: string) => string | null) | null;
  onCursor: (at: number | null) => void;
  onChoose: (value: string) => void;
}) {
  const flat = sections.flatMap((section) => section.cells);

  function gridKey(event: KeyboardEvent<HTMLDivElement>): void {
    const cells = cellsOf(gridRef.current);
    const at = cells.indexOf(event.target as HTMLElement);
    if (at < 0) return;
    if (event.key === "Enter") {
      event.preventDefault();
      const cell = flat[at];
      if (cell !== undefined && !cell.greyed) onChoose(cell.value);
      return;
    }
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const to = cellAfterKey(
      sections.map((section) => section.cells.length),
      drawnColumns(gridRef.current, field),
      at,
      event.key,
    );
    onCursor(to);
    cells[to]?.focus();
  }

  function gridFocus(event: FocusEvent<HTMLDivElement>): void {
    const at = cellsOf(gridRef.current).indexOf(event.target);
    if (at >= 0 && at !== cursor) onCursor(at);
  }

  let cellsBefore = 0;
  return (
    <div
      // The sections of the conditions bear no names, so a line parts them (D-290).
      className={
        field === "condition" ? "rule-panel-pick parted" : "rule-panel-pick"
      }
      role="group"
      aria-label={FIELD_LABELS[field]}
      ref={gridRef}
      onKeyDown={gridKey}
      onFocus={gridFocus}
    >
      {sections.map((section, at) => (
        <div className="rule-panel-section" key={section.name ?? at}>
          {section.name === null ? null : (
            <h4 className="rule-panel-section-name group-heading">
              {section.name}
            </h4>
          )}
          <div
            className={
              columnsOf(field) === 2
                ? "rule-panel-cells two-columns"
                : "rule-panel-cells"
            }
          >
            {section.cells.map((cell) => {
              // The cells of the grid are counted through all its sections, as `flat` counts them.
              const index = cellsBefore;
              cellsBefore += 1;
              const time = timeOf(cell.value);
              return (
                <div className="rule-panel-cell" key={cell.value}>
                  <ReactPickCell
                    text={cell.label}
                    icon={
                      field === "action"
                        ? ACTIONS[cell.value as Action["kind"]].icon
                        : undefined
                    }
                    description={describe?.(cell.value) ?? null}
                    chosen={cell.chosen}
                    greyed={cell.greyed}
                    reason={cell.reason}
                    onPick={() => onChoose(cell.value)}
                    // Only the cell the keyboard stands on is in the order of Tab, so Tab leaves the grid.
                    tabIndex={index === tabbable ? 0 : -1}
                  />
                  {time === null ? null : (
                    <span className="rule-panel-time">{time}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * The number field of a condition, with the unit of its kind beside it. Enter commits the number as
 * the field reads it and moves on to `after`, also where the number stays as it was.
 */
export function NumberRow({
  label,
  condition,
  active,
  after,
  moveTo,
  onCommit,
  inputRef,
}: {
  label: string;
  condition: Condition;
  active: RuleField;
  after: RuleField | null;
  moveTo: (field: RuleField) => void;
  onCommit: (value: number) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}) {
  const number = conditionNumber(condition.kind);
  if (number === null || !("value" in condition)) return null;
  // The unit comes from the condition's data, beside the field and not in the field itself.
  const def: ConditionDef = CONDITIONS[condition.kind];
  return (
    <div className="rule-panel-field">
      <span className="rule-panel-label">{label}</span>
      <span className="rule-panel-value">
        <span
          className="rule-panel-number"
          onFocus={() => {
            if (active !== "number") moveTo("number");
          }}
          onKeyDown={(event) => {
            // The field commits a changed number on Enter itself; the panel then moves on. The key press
            // is consumed here: the focus goes to a cell of the next pick during this event, and a browser
            // would otherwise deliver the same Enter to that cell and pick it.
            if (event.key !== "Enter") return;
            event.preventDefault();
            if (after !== null) moveTo(after);
          }}
        >
          <ReactNumberField
            label={label}
            number={number}
            value={condition.value}
            rule={(text, held) => readNumberField(text, held, number)}
            onCommit={onCommit}
            inputRef={inputRef}
          />
        </span>
        {def.unit === undefined ? null : (
          <span className="rule-panel-unit">{def.unit}</span>
        )}
      </span>
    </div>
  );
}
