/**
 * The pick cell, a React component (D-265). The classes and attributes it draws are what
 * `styles.css` reads, so the stylesheet stays the one place of the look;
 * `tests/view/shared-controls.test.mjs` holds its states and its click. Nothing here runs when the
 * module is imported.
 */
import { useId } from "react";
import type { MouseEventHandler, ReactNode } from "react";
import type { IconLook } from "../icon-look.js";
import { GameIcon } from "./react-game-icon.js";

/**
 * The parts a screen gives a cell in the look of a tile (D-44, D-329): the control draws them in
 * their roles and knows nothing of the screen that built them (D-395).
 */
export type PickCellTile = {
  /** What the tile stands for as a picture, drawn before the name, built by the screen. */
  picture: ReactNode;
  /** The line under the name, in its role, with the roles the screen gives its own parts. */
  line: ReactNode;
};

type PickCellCommon = {
  /**
   * The cell's name, such as „Kopnij”, in elements of the screen's own where it marks some of it; on a
   * tile, the name over its line.
   */
  text: ReactNode;
  /** The cell is the one chosen in its group. */
  chosen?: boolean;
  /** The cell may not be picked now; on a tile, the tile takes no pick. */
  greyed?: boolean;
  /** Called on a click of a cell that may be picked; a greyed cell never calls it. */
  onPick?: MouseEventHandler<HTMLButtonElement>;
  /** The cell's place in the order of Tab; left out, the button sets none. The rule panel sets it. */
  tabIndex?: number;
};

/** The cell of a pick of the rule panel: the icon of an action, a description and a reason. */
type PickCellPlain = {
  tile?: undefined;
  /** File name in `assets/icons` of the cell's icon, without the extension; left out, no icon. */
  icon?: string;
  /** The kind of the action the cell names, whose plate its icon stands on; left out for a thing. */
  plate?: IconLook["plate"];
  /**
   * The description of what the cell names, drawn under its name and given to the button as its
   * description, not as part of its name (D-486); null or left out, none.
   */
  description?: string | null;
  /**
   * What the screen says of the thing the cell names, drawn under the description and before the
   * reason; null or left out, no note. The button's name does not hold it.
   */
  note?: string | null;
  /** Why the cell is greyed, drawn inside it; null or left out, no reason. */
  reason?: string | null;
};

/** The cell in the look of a tile, which draws the parts the screen gives and no icon, description or reason. */
type PickCellTiled = {
  tile: PickCellTile;
  icon?: never;
  plate?: never;
  description?: never;
  note?: never;
  reason?: never;
};

export type ReactPickCellProps = PickCellCommon &
  (PickCellPlain | PickCellTiled);

/**
 * A pick cell of the rule panel: a button of its group, selected when chosen, greyed when not picked.
 * Inside it, in this order, stand the icon, the name, the description, the note and, on a greyed
 * cell, the reason, which is part of the button's name; the description is hidden from the name and read as the
 * button's description, so a reader of the screen hears the name of each cell first.
 *
 * Given `tile`, the cell stands in the look of a tile (D-329): the picture the screen gives, then in
 * one column the name and the line the screen gives under it, then at the right the round mark of the
 * pick, with the dot of the chosen option in it. A greyed tile takes no pick and is dimmed by the
 * stylesheet's roles, never by opacity (D-505).
 */
export function ReactPickCell({
  text,
  icon,
  plate,
  description,
  note,
  chosen = false,
  greyed = false,
  reason,
  tile,
  onPick,
  tabIndex,
}: ReactPickCellProps) {
  const descriptionId = useId();
  const described = description !== undefined && description !== null;
  return (
    <button
      type="button"
      className={[
        "button",
        "pick-cell",
        tile !== undefined ? "pick-tile" : undefined,
        chosen ? "selected" : undefined,
        greyed ? "greyed" : undefined,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-pressed={chosen}
      aria-disabled={greyed ? "true" : undefined}
      aria-describedby={described ? descriptionId : undefined}
      onClick={greyed ? undefined : onPick}
      tabIndex={tabIndex}
    >
      {tile !== undefined ? (
        <>
          <span className="pick-cell-picture">{tile.picture}</span>
          <span className="pick-cell-tile-text">
            <span className="pick-cell-name">{text}</span>
            <span className="pick-cell-line">{tile.line}</span>
          </span>
          <span className="pick-cell-mark" aria-hidden="true">
            {chosen ? <span className="pick-cell-mark-dot" /> : null}
          </span>
        </>
      ) : (
        <>
          {icon !== undefined ? <GameIcon icon={icon} plate={plate} /> : null}
          <span className="pick-cell-name">{text}</span>
          {described ? (
            <span
              className="pick-cell-description"
              id={descriptionId}
              aria-hidden="true"
            >
              {description}
            </span>
          ) : null}
          {note !== undefined && note !== null ? (
            <span className="pick-cell-note">{note}</span>
          ) : null}
          {greyed && reason ? (
            <span className="pick-cell-reason">{reason}</span>
          ) : null}
        </>
      )}
    </button>
  );
}
