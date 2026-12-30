import { ARCHETYPES } from "../sim/data/archetypes.js";
import { CAMPFIRE } from "../sim/data/campfire.js";
import { FED_GROUP } from "../sim/data/fed-people.js";
import { FURNACE } from "../sim/data/furnace.js";
import { MAPS } from "../sim/data/maps.js";
import { RESOURCES } from "../sim/data/resources.js";
import type { ResourceId } from "../sim/data/resources.js";
import { fedTile } from "../sim/fed.js";
import { hexCenter, hexCorners, sameHex } from "../sim/hex.js";
import type { GameState } from "../sim/types.js";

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
  icons: PictureIcon[];
  /**
   * The icon of the campfire standing on the tile, or null: its own icon while the campfire burns
   * and the extinguished campfire's while it has no minutes left, never lit included, and never
   * its minutes (D-19, D-70); it is never dimmed (D-41).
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
   * The icon of those fed on the map, the wanderers, on their tile, or null. It stands there also where
   * the tile is not revealed, since the player sees them from the entry (D-19, D-1090), and it is the
   * same whatever their satiety.
   */
  fed: PictureIconPlace | null;
  outline: "character" | "stepTarget" | null;
};

export type TerrainPicture = {
  width: number;
  height: number;
  /** Shift added to hex coordinates so the whole drawing starts at 0,0. */
  offsetX: number;
  offsetY: number;
  tiles: PictureTile[];
};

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

/**
 * The terrain of the map run as plain data for drawing; pure, no DOM, no number of stock or of the
 * minutes of a campfire or the furnace. A burning stick is not drawn: it stands only in the list of revealed tiles.
 */
export function terrainPicture(
  state: GameState,
  size = TILE_SIZE,
): TerrainPicture {
  const run = state.run;
  if (!run) return { width: 0, height: 0, offsetX: 0, offsetY: 0, tiles: [] };

  const corners = hexCorners(size);
  const centres = run.tiles.map((tile) => hexCenter(tile.at, size));
  const xs = centres.flatMap((c) => corners.map((k) => c.x + k.x));
  const ys = centres.flatMap((c) => corners.map((k) => c.y + k.y));
  const offsetX = -Math.min(...xs);
  const offsetY = -Math.min(...ys);

  // Icons follow the order of the resources in the run's map data, as the tile list does.
  const resourceOrder: ResourceId[] = MAPS[run.mapId].resources.map(
    ({ id }) => id,
  );
  // The square the icons of a tile share, see `ICON_SQUARE`.
  const iconBox = size * ICON_SQUARE;
  const fedAt = fedTile(run);
  const tiles = run.tiles.map((tile, index): PictureTile => {
    const centre = centres[index];
    const cx = centre.x + offsetX;
    const cy = centre.y + offsetY;
    const points = corners.map((k) => `${cx + k.x},${cy + k.y}`).join(" ");
    const present = tile.revealed
      ? resourceOrder.filter((id) => Object.hasOwn(tile.stock, id))
      : [];
    // A campfire stands only on a revealed tile (D-72); its icon follows the resources' icons.
    const campfireHere = tile.revealed
      ? run.campfires.find((c) => sameHex(c.at, tile.at))
      : undefined;
    // The figure of an archetype stands on a revealed tile only while the map run carries it (D-543).
    const figureHere =
      tile.revealed && run.figure !== null && sameHex(run.figure.at, tile.at)
        ? run.figure
        : null;
    // The furnace is seen from the entry, so its tile need not be revealed (D-993).
    const furnaceHere =
      run.furnace !== null && sameHex(run.furnace.at, tile.at);
    // Those fed stand on their tile from the entry too, as the furnace does (D-19, D-1090).
    const fedHere = fedAt !== null && sameHex(fedAt, tile.at);
    // The places follow one order: resources, campfire, figure, furnace, those fed (D-543).
    const campfireSlot = present.length;
    const figureSlot = campfireSlot + (campfireHere === undefined ? 0 : 1);
    const furnaceSlot = figureSlot + (figureHere === null ? 0 : 1);
    const fedSlot = furnaceSlot + (furnaceHere ? 1 : 0);
    const places = iconPlaces(fedSlot + (fedHere ? 1 : 0), cx, cy, iconBox);
    const icons = present.map((resource, i): PictureIcon => ({
      resource,
      icon: RESOURCES[resource].icon,
      ...places[i],
      dimmed: tile.stock[resource] === 0,
    }));
    const campfire =
      campfireHere === undefined
        ? null
        : {
            icon:
              campfireHere.minutesLeft > 0
                ? CAMPFIRE.icon
                : CAMPFIRE.extinguished.icon,
            ...places[campfireSlot],
          };
    const archetype =
      figureHere === null
        ? null
        : {
            icon: ARCHETYPES[figureHere.archetype].icon,
            ...places[figureSlot],
          };
    const furnace = furnaceHere
      ? { icon: FURNACE.icon, ...places[furnaceSlot] }
      : null;
    const fed = fedHere ? { icon: FED_GROUP.icon, ...places[fedSlot] } : null;
    const outline = sameHex(tile.at, run.character.at)
      ? "character"
      : run.current?.stepTo && sameHex(tile.at, run.current.stepTo)
        ? "stepTarget"
        : null;
    return {
      col: tile.col,
      row: tile.row,
      points,
      revealed: tile.revealed,
      icons,
      campfire,
      archetype,
      furnace,
      fed,
      outline,
    };
  });

  return {
    width: Math.max(...xs) + offsetX,
    height: Math.max(...ys) + offsetY,
    offsetX,
    offsetY,
    tiles,
  };
}
