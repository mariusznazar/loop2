/**
 * The table of revealed tiles in React (D-19, D-70, D-125, D-311, D-385): a column per resource of
 * the map, on a journey of every land, a row per revealed tile with its stock, and a last cell with
 * the name of those fed when they stand on the tile, then the state of the furnace, the campfire and
 * the burning items standing on it. It stands in the area with the tabs
 * of the screen of a map run, away from the drawing, and shares the hovered tile with it: a hovered
 * row reports its tile's key through `onHover` and the row of the hovered tile is marked. The
 * hovered tile's key is the screen's, not the table's. It imports the pure `tileList` and builds no
 * element after the pattern of a DOM module (D-265). Nothing runs when the module is imported.
 */
import { Fragment, memo } from "react";
import { sameData } from "../sim/program-lookup.js";
import type { GameState } from "../sim/types.js";
import { tileKey, tileList, type TileListRow } from "./tile-list.js";
import { GameIcon } from "./controls/react-game-icon.js";

/** What the screen gives the table; every render gives it whole. */
export type TileTableProps = {
  /** The game state the table lists; it lists nothing while the state holds no map run. */
  state: GameState;
  /** The key of the hovered tile, „col,row”, or null when none is hovered. */
  hovered: string | null;
  /** Called with the key of the row under the pointer, or null when the pointer is over no row. */
  onHover: (key: string | null) => void;
};

/**
 * Between the texts of the furnace, the campfire and the burning items of one row; each text is a span of its own,
 * so a cell too wide for its area breaks at the separator and never inside a text.
 */
const SEPARATOR = " · ";

/**
 * The row of one revealed tile. Rendered anew only where what it shows changed, so that the long table
 * of a journey keeps up with its game minutes.
 */
const TableRow = memo(function TableRow({
  row,
  marked,
}: {
  row: TileListRow;
  marked: boolean;
}) {
  return (
    <tr data-tile={tileKey(row)} className={marked ? "hovered" : undefined}>
      <th scope="row">{row.label}</th>
      {row.cells.map((value, index) => (
        <td key={index}>{value}</td>
      ))}
      <td className="tile-fire">
        {[...(row.fed === null ? [] : [row.fed]), ...row.fire].map(
          (text, index) => (
            <Fragment key={index}>
              {index === 0 ? null : SEPARATOR}
              <span className="tile-fire-text">{text}</span>
            </Fragment>
          ),
        )}
      </td>
    </tr>
  );
}, sameData);

/** The table; the listeners sit on the table, so they do not depend on its rows. */
export function TileTable({ state, hovered, onHover }: TileTableProps) {
  if (state.run === null) return null;
  const list = tileList(state);
  return (
    <table
      className="tile-list"
      onPointerOver={(event) => {
        const row =
          event.target instanceof Element
            ? event.target.closest("tbody tr[data-tile]")
            : null;
        onHover(row?.getAttribute("data-tile") ?? null);
      }}
      onPointerLeave={() => onHover(null)}
    >
      <thead>
        <tr>
          <th />
          {list.columns.map((column) => (
            <th key={column.resource} scope="col">
              <GameIcon icon={column.icon} /> {column.name}
            </th>
          ))}
          {/* The column of the furnace, the campfire and the burning items has no heading: each text names its thing. */}
          <th />
        </tr>
      </thead>
      <tbody>
        {list.rows.map((row) => {
          const key = tileKey(row);
          return <TableRow key={key} row={row} marked={key === hovered} />;
        })}
      </tbody>
    </table>
  );
}
