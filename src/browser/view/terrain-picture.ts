import { ARCHETYPES } from "../sim/data/archetypes.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { FURNACE } from "../sim/data/furnace.js";
import type { LandId } from "../sim/data/lands.js";
import { MAPS } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import { fedGroupOf, fedTile } from "../sim/fed.js";
import { hexCenter, hexCorners, sameHex } from "../sim/hex.js";
import { CAMP } from "../sim/journey-tiles.js";
import { shownRun } from "../sim/outing.js";
import type { GameState, Hex, ShownRun } from "../sim/types.js";
import { campArrow } from "./camp-arrow.js";
import {
  resourceOrder,
  seenTiles,
  surroundingTiles,
  type SeenTile,
} from "./tile-list.js";

/** Where an icon is drawn. */
export type PictureIconPlace = {
  /** File name in `assets/icons`, without the extension. */
  icon: string;
  /** Top-left corner and side of the square the icon is drawn in. */
  x: number;
  y: number;
  size: number;
};

export type PictureIcon = PictureIconPlace & {
  resource: ResourceId;
  /** The tile's stock of the resource is 0. */
  dimmed: boolean;
};

export type PictureTile = {
  col: number;
  row: number;
  /** SVG polygon points. */
  points: string;
  revealed: boolean;
  /** The land of a revealed tile of a journey, whose colour it takes (D-41). */
  land?: LandId;
  icons: PictureIcon[];
  /**
   * The icon of the campfire standing on the tile, or null: its own icon while the campfire burns
   * and the extinguished campfire's while it has no minutes left, never lit included, and never
   * its minutes (D-19, D-70); it is never dimmed (D-41). On the tile of the camp of a journey it is
   * the one large campfire that marks the camp.
   */
  campfire: PictureIconPlace | null;
  /**
   * The icon of the archetype whose figure stands on the tile, or null: the tile is revealed and the
   * map run carries the figure there. It is the archetype's own icon, never dimmed, and it follows
   * the campfire's icon (D-543).
   */
  archetype: PictureIconPlace | null;
  /**
   * The icon of the map's furnace on its tile, or null. It stands there also where the tile is not
   * revealed, since the player sees the furnace from the entry (D-993), and it is the same burning or
   * cold, never with its minutes (D-19).
   */
  furnace: PictureIconPlace | null;
  /**
   * The icon of the group of those fed on the map, on their tile, or null. It stands there also where
   * the tile is not revealed, since the player sees them from the entry (D-19, D-1090), and it is the
   * same whatever their satiety.
   */
  fed: PictureIconPlace | null;
  outline: "character" | "stepTarget" | null;
};

export type TerrainPicture = {
  width: number;
  height: number;
  /** Shift added to hex coordinates so the whole drawing starts at 0,0; none on a journey. */
  offsetX: number;
  offsetY: number;
  /**
   * Where the drawing of a journey starts, since its tiles stand around the camp and do not move as
   * the world grows; absent on a map, which starts at 0,0.
   */
  left?: number;
  top?: number;
  /**
   * The points of the arrow to the camp of a journey, or null where the camp is near (D-1476); absent on
   * a map.
   */
  campArrow?: string | null;
  tiles: PictureTile[];
};

/** What of a journey is drawn: all that is known of its world, or the surroundings of its character. */
export type JourneyScope = "world" | "surroundings";

/** The tile radius the game draws with by default; the kitchen-sink page uses it too. */
export const TILE_SIZE = 24;

/** The side of the square the icons of a tile share, as a multiple of the tile's size. */
export const ICON_SQUARE = 1.4;

/** The side of the grid of squares an icon is drawn on, in pixels (D-27). */
const ICON_GRID = 16;

/**
 * Places `count` icons on a tile centred at cx, cy: two a row, centred, in a square of side `box`. The
 * place of an icon is half the box, or a third of it where the icons take three rows; its side is the
 * largest multiple of the icon's own grid that fits the place, or the place where none fits (D-512).
 * At a multiple of the grid the corners stand on whole pixels, so the squares of an icon keep one size.
 */
export function iconPlaces(
  count: number,
  cx: number,
  cy: number,
  box: number,
): { x: number; y: number; size: number }[] {
  const rows = Math.ceil(count / 2);
  const room = box / Math.max(2, rows);
  const whole = room >= ICON_GRID;
  const size = whole ? Math.floor(room / ICON_GRID) * ICON_GRID : room;
  const at = (corner: number) => (whole ? Math.round(corner) : corner);
  return Array.from({ length: count }, (_, i) => {
    const inRow = Math.min(2, count - Math.floor(i / 2) * 2);
    return {
      x: at(cx + (i % 2) * size - (inRow * size) / 2),
      y: at(cy + Math.floor(i / 2) * size - (rows * size) / 2),
      size,
    };
  });
}

/** What stands on a tile besides its resources, each by its icon, and the outline around it. */
type Standing = {
  campfire: string | null;
  archetype: string | null;
  furnace: string | null;
  fed: string | null;
  outline: PictureTile["outline"];
};

function standingOn(
  run: ShownRun,
  fedAt: Hex | null,
  tile: SeenTile,
): Standing {
  // A campfire stands only on a revealed tile (D-72).
  const campfire = tile.revealed
    ? run.campfires.find((c) => sameHex(c.at, tile.at))
    : undefined;
  // The figure of an archetype stands on a revealed tile only while the map run carries it (D-543).
  const figure =
    tile.revealed && run.figure !== null && sameHex(run.figure.at, tile.at)
      ? run.figure
      : null;
  return {
    campfire:
      campfire === undefined
        ? null
        : campfire.minutesLeft > 0
          ? CAMPFIRE.icon
          : CAMPFIRE.extinguished.icon,
    archetype: figure === null ? null : ARCHETYPES[figure.archetype].icon,
    // The furnace is seen from the entry, so its tile need not be revealed (D-993).
    furnace:
      run.furnace !== null && sameHex(run.furnace.at, tile.at)
        ? FURNACE.icon
        : null,
    // Those fed stand on their tile from the entry too, as the furnace does (D-19, D-1090).
    // They are data of a map, so a journey has none.
    fed:
      !("world" in run) && fedAt !== null && sameHex(fedAt, tile.at)
        ? fedGroupOf(MAPS[run.mapId])!.icon
        : null,
    outline: sameHex(tile.at, run.character.at)
      ? "character"
      : run.current?.stepTo && sameHex(tile.at, run.current.stepTo)
        ? "stepTarget"
        : null,
  };
}

/** The tile with its icons in their places around the centre cx, cy. */
function pictureTile(
  tile: SeenTile,
  standing: Standing,
  resources: readonly ResourceId[],
  size: number,
  cx: number,
  cy: number,
): PictureTile {
  const points = hexCorners(size)
    .map((k) => `${cx + k.x},${cy + k.y}`)
    .join(" ");
  const present = tile.revealed
    ? resources.filter((id) => Object.hasOwn(tile.stock, id))
    : [];
  // The icons that follow those of the resources, in this order; an absent one takes no place.
  const others = [
    standing.campfire,
    standing.archetype,
    standing.furnace,
    standing.fed,
  ];
  const count = present.length + others.filter((icon) => icon !== null).length;
  // The square the icons of a tile share, see `ICON_SQUARE`.
  const places = iconPlaces(count, cx, cy, size * ICON_SQUARE);
  const icons = present.map((resource, i): PictureIcon => ({
    resource,
    icon: RESOURCES[resource].icon,
    ...places[i],
    dimmed: tile.stock[resource] === 0,
  }));
  let next = present.length;
  const [campfire, archetype, furnace, fed] = others.map((icon) =>
    icon === null ? null : { icon, ...places[next++] },
  );
  return {
    col: tile.col,
    row: tile.row,
    points,
    revealed: tile.revealed,
    ...(tile.land === undefined ? {} : { land: tile.land }),
    icons,
    campfire,
    archetype,
    furnace,
    fed,
    outline: standing.outline,
  };
}

/**
 * The tile of the camp: one large campfire in its middle, whatever burns there, and no resource, since
 * none lies there (D-1167).
 */
function campTile(
  tile: SeenTile,
  standing: Standing,
  size: number,
  cx: number,
  cy: number,
): PictureTile {
  const bare = { ...standing, campfire: null, archetype: null };
  // Twice the square, so that the one place of it is as wide as the square itself.
  const [place] = iconPlaces(1, cx, cy, 2 * size * ICON_SQUARE);
  return {
    ...pictureTile(tile, bare, [], size, cx, cy),
    campfire: { icon: CAMPFIRE.icon, ...place },
  };
}

/**
 * The drawn tiles of a journey, each with what it was drawn from beside the tile itself, so that a game
 * minute draws anew only the tiles it changed and a large world keeps up.
 */
const drawnOfJourney = new WeakMap<
  SeenTile,
  { from: string; drawn: PictureTile }
>();

/**
 * The tiles of a journey that are drawn, placed around the camp; the drawing is as large as holds them
 * all. That of the world starts and ends on whole pixels, so that its icons, which stand on whole
 * pixels from the middle of the camp, stay sharp at the size they are drawn in (D-512).
 */
function journeyPicture(
  run: ShownRun,
  scope: JourneyScope,
  size: number,
): TerrainPicture {
  const tiles = scope === "world" ? seenTiles(run) : surroundingTiles(run);
  const resources = resourceOrder(run);
  const corners = hexCorners(size);
  let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity];
  const drawnTiles = tiles.map((tile) => {
    const centre = hexCenter(tile.at, size);
    for (const corner of corners) {
      left = Math.min(left, centre.x + corner.x);
      right = Math.max(right, centre.x + corner.x);
      top = Math.min(top, centre.y + corner.y);
      bottom = Math.max(bottom, centre.y + corner.y);
    }
    const standing = standingOn(run, null, tile);
    const from = JSON.stringify([size, standing]);
    const kept = drawnOfJourney.get(tile);
    if (kept?.from === from) return kept.drawn;
    const drawn =
      tile.revealed && sameHex(tile.at, CAMP)
        ? campTile(tile, standing, size, centre.x, centre.y)
        : pictureTile(tile, standing, resources, size, centre.x, centre.y);
    drawnOfJourney.set(tile, { from, drawn });
    return drawn;
  });
  if (scope === "world") {
    [left, top] = [Math.floor(left), Math.floor(top)];
    [right, bottom] = [Math.ceil(right), Math.ceil(bottom)];
  }
  return {
    width: right - left,
    height: bottom - top,
    offsetX: 0,
    offsetY: 0,
    left,
    top,
    campArrow: campArrow(run.character.at, size),
    tiles: drawnTiles,
  };
}

/**
 * The terrain of the run as plain data for drawing; pure, no DOM, no number of stock or of the minutes
 * of a campfire or the furnace. A burning stick is not drawn: it stands only in the list of revealed
 * tiles. `scope` is read on a journey alone.
 */
export function terrainPicture(
  state: GameState,
  size = TILE_SIZE,
  scope: JourneyScope = "world",
): TerrainPicture {
  const run = shownRun(state);
  if (!run) return { width: 0, height: 0, offsetX: 0, offsetY: 0, tiles: [] };
  if ("world" in run) return journeyPicture(run, scope, size);

  const seen = seenTiles(run);
  const corners = hexCorners(size);
  const centres = seen.map((tile) => hexCenter(tile.at, size));
  const xs = centres.flatMap((c) => corners.map((k) => c.x + k.x));
  const ys = centres.flatMap((c) => corners.map((k) => c.y + k.y));
  const offsetX = -Math.min(...xs);
  const offsetY = -Math.min(...ys);

  // Icons follow the order of the resources in the run's map data, as the tile list does.
  const resources = resourceOrder(run);
  const fedAt = fedTile(run);
  const tiles = seen.map((tile, index) =>
    pictureTile(
      tile,
      standingOn(run, fedAt, tile),
      resources,
      size,
      centres[index].x + offsetX,
      centres[index].y + offsetY,
    ),
  );

  return {
    width: Math.max(...xs) + offsetX,
    height: Math.max(...ys) + offsetY,
    offsetX,
    offsetY,
    tiles,
  };
}
