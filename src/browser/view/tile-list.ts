import { CAMPFIRE } from "../sim/data/campfire.js";
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS } from "../sim/data/items.js";
import { MAPS } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import { fedGroupOf, fedTile } from "../sim/fed.js";
import { sameHex, tileLabel } from "../sim/hex.js";
import type { GameState, MapRun, Tile } from "../sim/types.js";

/** Shown in a cell for a resource the tile does not have. */
const ABSENT = "—";
/** Between the texts of the furnace, the campfire and the burning items of one row. */
const SEPARATOR = " · ";

export type TileListColumn = {
  resource: ResourceId;
  /** Name shown to the player, from the resources' data. */
  name: string;
  /** The file name of the resource's icon, without the extension. */
  icon: string;
};

export type TileListRow = {
  col: number;
  row: number;
  /** The tile's label, „(col, row)”. */
  label: string;
  /** The tile's stock per column, „—” where the tile lacks the resource. */
  cells: string[];
  /**
   * The state of the map's furnace on its tile, „piec — płonie, zostało 12 min” or „piec — zimny”,
   * then of the tile's campfire, then of each item burning on it, in the map run's order:
   * „ognisko — płonie, zostało 42 min”, „ognisko — wygasłe”, „patyk — płonie, zostało 2 min”,
   * names from the data (D-18; the campfire's text is D-70's, a burning item's D-385). Empty where
   * nothing stands there.
   */
  fire: string[];
  /**
   * The name of the group of those fed on the map, „wędrowcy” or „rysie”, when they stand on this
   * tile, else null: the row is of a revealed tile, so the name shows only once the tile is revealed
   * (D-19, D-1090).
   */
  fed: string | null;
};

export type TileList = { columns: TileListColumn[]; rows: TileListRow[] };

const burningText = (name: string, minutesLeft: number): string =>
  `${name} — płonie, zostało ${minutesLeft} min`;

/** The texts of the furnace, the campfire and the burning items standing on `tile`. */
function fireOn(run: MapRun, tile: Tile): string[] {
  const furnaces =
    run.furnace !== null && sameHex(run.furnace.at, tile.at)
      ? [
          run.furnace.minutesLeft > 0
            ? burningText(FURNACE.name, run.furnace.minutesLeft)
            : `${FURNACE.name} — zimny`,
        ]
      : [];
  const campfires = run.campfires
    .filter((campfire) => sameHex(campfire.at, tile.at))
    .map((campfire) =>
      campfire.minutesLeft > 0
        ? burningText(CAMPFIRE.name, campfire.minutesLeft)
        : `${CAMPFIRE.name} — wygasłe`,
    );
  const items = run.burningItems
    .filter((burning) => sameHex(burning.at, tile.at))
    .map((burning) =>
      burningText(ITEMS[burning.item].name, burning.minutesLeft),
    );
  return [...furnaces, ...campfires, ...items];
}

/** The name of those fed where they stand on `tile`, or null. */
function fedHereOn(run: MapRun, tile: Tile): string | null {
  const at = fedTile(run);
  return at !== null && sameHex(at, tile.at)
    ? fedGroupOf(MAPS[run.mapId])!.name
    : null;
}

/**
 * The list of revealed tiles beside the terrain drawing: one column per resource of the map run's
 * map, in the map's order, and one row per revealed tile, in tile-list order. Pure, no DOM.
 */
export function tileList(state: GameState): TileList {
  const run = state.run;
  if (!run) return { columns: [], rows: [] };
  const columns = MAPS[run.mapId].resources.map(({ id }): TileListColumn => ({
    resource: id,
    name: RESOURCES[id].name,
    icon: RESOURCES[id].icon,
  }));
  const rows = run.tiles
    .filter((tile) => tile.revealed)
    .map((tile): TileListRow => ({
      col: tile.col,
      row: tile.row,
      label: tileLabel(tile),
      cells: columns.map(({ resource }) => {
        const stock = tile.stock[resource];
        return stock === undefined ? ABSENT : String(stock);
      }),
      fire: fireOn(run, tile),
      fed: fedHereOn(run, tile),
    }));
  return { columns, rows };
}

/**
 * The line under the drawing of the game map (D-19, D-70): for the hovered tile, else the character's
 * tile, „(col, row): patyk 12 · jagoda — · …” with the stock of each resource of the map as the tile's
 * row of the table gives it. A tile not revealed gives its label alone, with nothing of its stock,
 * and the state of a campfire stands in the table alone. A key that names no tile of the map run
 * counts as none hovered. Null without a map run. Pure.
 */
export function tileLine(
  state: GameState,
  hovered: string | null,
): string | null {
  const run = state.run;
  if (!run) return null;
  const tile =
    run.tiles.find((candidate) => tileKey(candidate) === hovered) ??
    run.tiles.find((candidate) => sameHex(candidate.at, run.character.at));
  if (!tile) return null;
  const { columns, rows } = tileList(state);
  const row = rows.find((candidate) => tileKey(candidate) === tileKey(tile));
  if (!row) return tileLabel(tile);
  const stock = columns.map(
    (column, index) => `${column.name} ${row.cells[index]}`,
  );
  return `${row.label}: ${stock.join(SEPARATOR)}`;
}

/** The key that ties a tile of the drawing to its row in the list: „col,row”. */
export function tileKey(tile: { col: number; row: number }): string {
  return `${tile.col},${tile.row}`;
}
