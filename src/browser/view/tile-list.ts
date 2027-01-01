import { CAMPFIRE } from "../sim/data/campfire.js";
import { FURNACE } from "../sim/data/furnace.js";
import { ITEMS } from "../sim/data/items.js";
import { JOURNEY_LANDS, LANDS, type LandId } from "../sim/data/lands.js";
import { MAPS } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import { fedGroupOf, fedTile } from "../sim/fed.js";
import { hexDistance, sameHex, tileLabel } from "../sim/hex.js";
import { BESIDE, comesBefore } from "../sim/journey-paths.js";
import { revealedTile, type JourneyWorld } from "../sim/journey-world.js";
import { shownRun } from "../sim/outing.js";
import type { GameState, Hex, ShownRun } from "../sim/types.js";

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

/**
 * A tile of the run as the drawing and the list read it: any tile of a game map, and of a journey a
 * revealed tile, one of the ring of hidden tiles around those, or the hidden tile the character is on
 * beyond that ring.
 */
export type SeenTile = {
  at: Hex;
  col: number;
  row: number;
  revealed: boolean;
  /** The pieces of each resource that lies on the tile; none of a hidden tile of a journey. */
  stock: Partial<Record<ResourceId, number>>;
  /** The land of a revealed tile of a journey. */
  land?: LandId;
};

/** A place of a journey with its offset column and row, counted from the camp at (0, 0). */
const placed = (at: Hex) => ({
  at,
  col: at.q + Math.floor(at.r / 2),
  row: at.r,
});

const inOrder = (a: Hex, b: Hex): number => (comesBefore(a, b) ? -1 : 1);

const hiddenTile = (at: Hex): SeenTile => ({
  ...placed(at),
  revealed: false,
  stock: {},
});

/** The revealed places of a world, each with its key, and the ring around them, both by row. */
type Places = { revealed: [string, Hex][]; ring: SeenTile[] };

/** The places of each set of revealed tiles, which stays the same value until a tile is revealed. */
const placesOf = new WeakMap<JourneyWorld["revealed"], Places>();

function journeyPlaces(revealed: JourneyWorld["revealed"]): Places {
  const known = placesOf.get(revealed);
  if (known) return known;
  const ring = new Map<string, Hex>();
  for (const at of revealed.values())
    for (const step of BESIDE) {
      const beside = { q: at.q + step.q, r: at.r + step.r };
      const key = `${beside.q},${beside.r}`;
      if (!revealed.has(key)) ring.set(key, beside);
    }
  const places: Places = {
    revealed: [...revealed].sort(([, a], [, b]) => inOrder(a, b)),
    ring: [...ring.values()].sort(inOrder).map(hiddenTile),
  };
  placesOf.set(revealed, places);
  return places;
}

/**
 * The revealed tiles made for the world of one seed, each with what it missed when it was made. What a
 * tile misses is a new value whenever its pieces change, so a tile is made anew only then, and a game
 * minute costs no tile of a large world that stayed as it was.
 */
let made = {
  seed: Number.NaN,
  tiles: new Map<string, { missing: unknown; tile: SeenTile }>(),
};

const seenOf = new WeakMap<JourneyWorld, readonly SeenTile[]>();

/** The revealed tiles of a world by row, then the ring of hidden ones around them. */
function journeyTiles(world: JourneyWorld): readonly SeenTile[] {
  const known = seenOf.get(world);
  if (known) return known;
  if (made.seed !== world.seed) made = { seed: world.seed, tiles: new Map() };
  const places = journeyPlaces(world.revealed);
  const revealed = places.revealed.map(([key, at]) => {
    const missing = world.missing.get(key);
    const kept = made.tiles.get(key);
    if (kept && kept.missing === missing) return kept.tile;
    const { land, resources } = revealedTile(world, at)!;
    const tile: SeenTile = {
      ...placed(at),
      revealed: true,
      land,
      stock: Object.fromEntries(resources.map(({ id, stock }) => [id, stock])),
    };
    made.tiles.set(key, { missing, tile });
    return tile;
  });
  const seen = [...revealed, ...places.ring];
  seenOf.set(world, seen);
  return seen;
}

/** Whether `at` is a revealed tile of the world or one of the ring around those. */
const revealedOrInRing = (world: JourneyWorld, at: Hex): boolean =>
  [{ q: 0, r: 0 }, ...BESIDE].some((step) =>
    world.revealed.has(`${at.q + step.q},${at.r + step.r}`),
  );

/**
 * The tiles of the run that are drawn: those of the map, or those a journey knows of with the one its
 * character is on, which the character may have reached over unrevealed tiles (D-1476).
 */
export function seenTiles(run: ShownRun): readonly SeenTile[] {
  if (!("world" in run)) return run.tiles;
  const tiles = journeyTiles(run.world);
  const { at } = run.character;
  return revealedOrInRing(run.world, at) ? tiles : [...tiles, hiddenTile(at)];
}

/** How far from the character the small drawing of a journey reaches, in steps (D-1476). */
export const SURROUNDINGS_STEPS = 3;

/**
 * The surroundings of the character of a journey: every tile up to `SURROUNDINGS_STEPS` from it, hidden
 * ones far from each revealed tile too, so there are always as many of them (D-1476).
 */
export function surroundingTiles(run: ShownRun): readonly SeenTile[] {
  const { at } = run.character;
  const tiles = seenTiles(run).filter(
    (tile) => hexDistance(tile.at, at) <= SURROUNDINGS_STEPS,
  );
  const seen = new Set(tiles.map(tileKey));
  for (let q = -SURROUNDINGS_STEPS; q <= SURROUNDINGS_STEPS; q += 1)
    for (let r = -SURROUNDINGS_STEPS; r <= SURROUNDINGS_STEPS; r += 1) {
      const tile = hiddenTile({ q: at.q + q, r: at.r + r });
      if (hexDistance(tile.at, at) > SURROUNDINGS_STEPS) continue;
      if (!seen.has(tileKey(tile))) tiles.push(tile);
    }
  return tiles;
}

/**
 * The resources a tile of the run may hold, in the order the drawing and the list give them: those of
 * the map, and on a journey those of every land.
 */
export function resourceOrder(run: ShownRun): ResourceId[] {
  const resources =
    "world" in run
      ? JOURNEY_LANDS.flatMap((land) => [...LANDS[land].resources])
      : MAPS[run.mapId].resources;
  return [...new Set(resources.map(({ id }): ResourceId => id))];
}

const burningText = (name: string, minutesLeft: number): string =>
  `${name} — płonie, zostało ${minutesLeft} min`;

/** The texts of the furnace, the campfire and the burning items standing on `tile`. */
function fireOn(run: ShownRun, tile: SeenTile): string[] {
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
function fedHereOn(run: ShownRun, tile: SeenTile): string | null {
  // Those fed are data of a map.
  if ("world" in run) return null;
  const at = fedTile(run);
  return at !== null && sameHex(at, tile.at)
    ? fedGroupOf(MAPS[run.mapId])!.name
    : null;
}

/** The line of a tile that gives stock: its label and each resource with its cell. */
const stockLine = (
  label: string,
  resources: readonly ResourceId[],
  cells: readonly string[],
): string =>
  `${label}: ${resources
    .map((resource, index) => `${RESOURCES[resource].name} ${cells[index]}`)
    .join(SEPARATOR)}`;

/** The row of a revealed tile, its cells in the order of `resources`. */
function rowOf(
  run: ShownRun,
  resources: readonly ResourceId[],
  tile: SeenTile,
): TileListRow {
  return {
    col: tile.col,
    row: tile.row,
    label: tileLabel(tile),
    cells: resources.map((resource) => {
      const stock = tile.stock[resource];
      return stock === undefined ? ABSENT : String(stock);
    }),
    fire: fireOn(run, tile),
    fed: fedHereOn(run, tile),
  };
}

/**
 * The list of revealed tiles beside the terrain drawing: one column per resource of the run, in the
 * order of `resourceOrder`, and one row per revealed tile, in tile-list order. Pure, no DOM.
 */
export function tileList(state: GameState): TileList {
  const run = shownRun(state);
  if (!run) return { columns: [], rows: [] };
  const resources = resourceOrder(run);
  const columns = resources.map((id): TileListColumn => ({
    resource: id,
    name: RESOURCES[id].name,
    icon: RESOURCES[id].icon,
  }));
  const rows = seenTiles(run)
    .filter((tile) => tile.revealed)
    .map((tile) => rowOf(run, resources, tile));
  return { columns, rows };
}

/**
 * The line under the drawing of the game map (D-19, D-70): for the hovered tile, else the character's
 * tile, „(col, row): patyk 12 · jagoda — · …” with the stock of each resource of the run as the tile's
 * row of the table gives it. A tile not revealed gives its label alone, with nothing of its stock,
 * and the state of a campfire stands in the table alone. A key that names no tile of the drawing, and
 * none of the surroundings on a journey, counts as none hovered. Null without a run. Pure.
 */
export function tileLine(
  state: GameState,
  hovered: string | null,
): string | null {
  const run = shownRun(state);
  if (!run) return null;
  const tiles = seenTiles(run);
  const isHovered = (candidate: SeenTile) => tileKey(candidate) === hovered;
  const tile =
    tiles.find(isHovered) ??
    (hovered !== null && "world" in run
      ? surroundingTiles(run).find(isHovered)
      : undefined) ??
    tiles.find((candidate) => sameHex(candidate.at, run.character.at));
  if (!tile) return null;
  if (!tile.revealed) return tileLabel(tile);
  const resources = resourceOrder(run);
  const row = rowOf(run, resources, tile);
  return stockLine(row.label, resources, row.cells);
}

/** The label the room of the line counts on for a journey, which has no edge: two digits on each side. */
const FAR_LABEL = tileLabel({ col: -99, row: -99 });

/** The largest stock the data of the map, or of any land, gives a tile of the run of a resource. */
function mostOf(run: ShownRun, resource: ResourceId): number {
  const made: readonly { id: ResourceId; stock: number | readonly number[] }[] =
    "world" in run
      ? JOURNEY_LANDS.flatMap((land) => [...LANDS[land].resources])
      : MAPS[run.mapId].resources;
  return Math.max(
    ...made.filter(({ id }) => id === resource).flatMap(({ stock }) => stock),
  );
}

/**
 * A line no line of a tile of the run is longer than, which the card of the computer layout keeps room
 * for, so that marking another tile moves nothing under it. It goes by the data and not by the tiles
 * known, so the room stays the same all the way. A cell is the wider of the largest stock and „—”,
 * which is wider than one digit and narrower than two. Null without a run. Pure.
 */
export function longestTileLine(state: GameState): string | null {
  const run = shownRun(state);
  if (!run) return null;
  const resources = resourceOrder(run);
  const label =
    "world" in run
      ? FAR_LABEL
      : run.tiles
          .map(tileLabel)
          .reduce((longest, next) =>
            next.length > longest.length ? next : longest,
          );
  const cells = resources.map((resource) => {
    const most = mostOf(run, resource);
    return most < 10 ? ABSENT : String(most);
  });
  return stockLine(label, resources, cells);
}

/** The key that ties a tile of the drawing to its row in the list: „col,row”. */
export function tileKey(tile: { col: number; row: number }): string {
  return `${tile.col},${tile.row}`;
}
