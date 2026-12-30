/**
 * The grid of the cells of one pick and the row of the names of its groups (D-306, D-290), which the
 * picks of the rule panel draw: the pick of a condition, the two steps of the pick of an action and
 * the pick of a thing. Nothing runs when the module is imported.
 */
import { useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, ReactNode } from "react";
import { ReactButton } from "./controls/react-button.js";
import { ReactPickCell } from "./controls/react-pick-cell.js";
import type { RulePickCell } from "./rule-picks.js";
import type { IconLook } from "./icon-look.js";

/**
 * Cells to a line as the page draws the grid of the pick in `grid`: the number of its column tracks,
 * which the browser gives in pixels, so the arrow keys go to the line above or below in either layout.
 * Where the page gives no tracks in pixels — a document laid out by no browser — the two columns of
 * the computer layout (D-290).
 */
function drawnColumns(grid: HTMLElement | null): number {
  const cells = grid?.querySelector(".rule-panel-cells");
  const view = cells?.ownerDocument.defaultView;
  if (cells == null || view == null) return 2;
  const tracks = view
    .getComputedStyle(cells)
    .gridTemplateColumns.split(" ")
    .filter((track) => track !== "");
  return tracks.length > 0 && tracks.every((track) => track.endsWith("px"))
    ? tracks.length
    : 2;
}

/**
 * The cell an arrow key moves to from the cell at `at` of `total` cells, `columns` to a line. Left
 * and right step through the cells in their order; up and down go to the line above or below, keeping
 * the column, or the last cell of a shorter line. At an edge the cell stays.
 */
function cellAfterKey(
  total: number,
  columns: number,
  at: number,
  key: string,
): number {
  const line = Math.floor(at / columns);
  if (key === "ArrowLeft") return Math.max(0, at - 1);
  if (key === "ArrowRight") return Math.min(total - 1, at + 1);
  if (key === "ArrowDown")
    return (line + 1) * columns < total
      ? Math.min((line + 1) * columns + (at % columns), total - 1)
      : at;
  if (key === "ArrowUp") return line > 0 ? at - columns : at;
  return at;
}

/** The cells of a grid, in the order the panel draws them. */
function cellsOf(grid: HTMLElement | null): HTMLElement[] {
  return grid === null
    ? []
    : [...grid.querySelectorAll<HTMLElement>(".pick-cell")];
}

/** What a pick shows under the name of each cell of its grid: its description, where „Objaśnienia” is on. */
export type Describe = ((value: string) => string | null) | null;

/**
 * The grid of the cells of one pick, `label` its name for a reader of the screen: each cell with its
 * time beside it. The keys move the cursor among the cells, a greyed one included so that its reason
 * can be read, and Enter picks a cell that is not greyed; the cell the cursor stands on, the chosen
 * one before the cursor moves, is the only one in the order of Tab, so Tab leaves the grid.
 */
export function PickGrid({
  label,
  cells,
  look,
  face,
  describe,
  onChoose,
}: {
  label: string;
  cells: RulePickCell<string>[];
  /** The icon of the cell of each value with its plate, where the cells carry one. */
  look?: (value: string) => IconLook;
  /** What a cell draws as its name, where its label in plain words is not all of it. */
  face?: (value: string) => ReactNode;
  describe: Describe;
  onChoose: (value: string) => void;
}) {
  const grid = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState<number | null>(null);
  const chosenAt = cells.findIndex((cell) => cell.chosen);
  const tabbable =
    cursor !== null && cursor < cells.length ? cursor : Math.max(0, chosenAt);

  function gridKey(event: KeyboardEvent<HTMLDivElement>): void {
    const stands = cellsOf(grid.current);
    const at = stands.indexOf(event.target as HTMLElement);
    if (at < 0) return;
    if (event.key === "Enter") {
      event.preventDefault();
      const cell = cells[at];
      if (cell !== undefined && !cell.greyed) onChoose(cell.value);
      return;
    }
    if (!event.key.startsWith("Arrow")) return;
    event.preventDefault();
    const to = cellAfterKey(
      cells.length,
      drawnColumns(grid.current),
      at,
      event.key,
    );
    setCursor(to);
    stands[to]?.focus();
  }

  function gridFocus(event: FocusEvent<HTMLDivElement>): void {
    const at = cellsOf(grid.current).indexOf(event.target);
    if (at >= 0 && at !== cursor) setCursor(at);
  }

  return (
    <div
      className="rule-panel-pick"
      role="group"
      aria-label={label}
      ref={grid}
      onKeyDown={gridKey}
      onFocus={gridFocus}
    >
      <div className="rule-panel-cells">
        {cells.map((cell, at) => (
          <div className="rule-panel-cell" key={cell.value}>
            <ReactPickCell
              text={face?.(cell.value) ?? cell.label}
              {...look?.(cell.value)}
              description={describe?.(cell.value) ?? null}
              note={cell.note}
              chosen={cell.chosen}
              greyed={cell.greyed}
              reason={cell.reason}
              onPick={() => onChoose(cell.value)}
              // Only the cell the keyboard stands on is in the order of Tab, so Tab leaves the grid.
              tabIndex={at === tabbable ? 0 : -1}
            />
            {cell.time === null ? null : (
              <span className="rule-panel-time">{cell.time}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * The names of the groups of a pick in a row, as pills selected in their group, the one `shown`
 * selected (D-290); a click on a name shows the cells of its group and changes no rule.
 */
export function GroupPills({
  label,
  groups,
  shown,
  onShow,
}: {
  label: string;
  groups: { id: string; label: string }[];
  /** The group selected; null where none is. */
  shown: string | null;
  onShow: (id: string) => void;
}) {
  return (
    <div className="rule-panel-groups" role="group" aria-label={label}>
      {groups.map((group) => (
        <ReactButton
          key={group.id}
          text={group.label}
          variant="filter-pill"
          selected={group.id === shown}
          onClick={() => onShow(group.id)}
        />
      ))}
    </div>
  );
}
