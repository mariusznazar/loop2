/**
 * A figure in one image of a described movement, as layers of pictures from the back to the front
 * (D-711), in a dress or in its own cells, and the drawings a movement asks for that a figure lacks.
 * The figure, the image, the things and the dress are arguments. Pure; nothing runs when the module
 * is imported.
 */
import {
  FIGURE_PARTS,
  type FigurePart,
  PART_KINDS,
  type QuarterTurns,
} from "../sim/data/figure-parts.js";
import type {
  CellPixel,
  Figure,
  FilledBox,
  PictureCell,
  Things,
} from "../sim/data/figures.js";
import type {
  DescribedMovement,
  Hand,
  MovementImage,
  ThingId,
} from "../sim/data/movements.js";
import { LAYER_ORDER } from "../sim/data/worn-things.js";
import type { Facing } from "./scene-memory.js";
import type { HeldThings } from "./scene-movement.js";
import type { Dress } from "./worn-layers.js";

/** One cell of a figure, placed. The cell is mirrored first and turned after. */
export type FigureLayer = PictureCell & {
  /** The left and top edges of the cell as turned, in pixels from those of the figure's frame. */
  x: number;
  y: number;
  /** Quarter turns against the clock as the layer is seen, whichever way the figure faces. */
  turns: QuarterTurns;
  mirrored: boolean;
};

/** A drawing a movement asks for that is not there: of a part, or a thing with no row. */
export type LackedDrawing =
  { part: FigurePart; drawing: string } | { thing: ThingId };

/** A drawing of a part or of a thing as this module reads it, whichever it is of. */
type AnyCell = PictureCell & {
  points: Readonly<Record<string, CellPixel>>;
  box?: FilledBox;
};

/** A cell set in the frame of a figure facing right. */
type SetCell = FigureLayer & {
  points: AnyCell["points"];
  /** The width of the cell as turned. */
  width: number;
  /** The lowest filled row, or no row where the cell does not say how low it reaches. */
  lowest: number;
  /** Where a pixel of the cell as drawn lies in the frame. */
  at: (pixel: CellPixel) => CellPixel;
};

/** What an image asks of a figure: the drawings found and those the figure lacks. */
type Asked = {
  parts: Map<FigurePart, AnyCell>;
  /** The thing in the hand of an arm, with its quarter turns, by the arm. */
  things: Map<FigurePart, { cell: AnyCell; turns: QuarterTurns }>;
  lacked: LackedDrawing[];
};

const USUAL_ORDER = Object.keys(FIGURE_PARTS) as FigurePart[];

const ARMS = [
  ["near", "nearArm"],
  ["far", "farArm"],
] as const satisfies readonly (readonly [Hand, FigurePart])[];

const HELD_AT = LAYER_ORDER.indexOf("held");

const quarterTurns = (turns: number) => (((turns % 4) + 4) % 4) as QuarterTurns;

function askedOf(
  figure: Figure,
  { parts, things: poses }: MovementImage,
  held: HeldThings,
  things: Things,
): Asked {
  const asked: Asked = { parts: new Map(), things: new Map(), lacked: [] };
  const body = figure.torso[parts.torso.drawing];
  if (body !== undefined) asked.parts.set("torso", body);
  else asked.lacked.push({ part: "torso", drawing: parts.torso.drawing });
  for (const part of USUAL_ORDER) {
    if (part === "torso") continue;
    const drawings: Readonly<Partial<Record<string, AnyCell>>> | null =
      figure.parts[part];
    if (drawings === null) continue;
    const { drawing } = parts[part];
    const cell = drawings[drawing];
    if (cell !== undefined) asked.parts.set(part, cell);
    else asked.lacked.push({ part, drawing });
  }
  for (const [hand, arm] of ARMS) {
    const id = held[hand];
    const pose = poses?.[hand];
    if (id === undefined || pose === undefined || figure.parts[arm] === null)
      continue;
    const thing = things[id];
    if (thing === undefined) {
      asked.lacked.push({ thing: id });
      continue;
    }
    const { cell, grip } = thing[pose.drawing];
    asked.things.set(arm, {
      cell: { picture: thing.picture, cell, points: { grip } },
      turns: pose.turns ?? 0,
    });
  }
  return asked;
}

/**
 * Sets a cell so that its point falls on `on`, turned about it. A cell drawn facing left is mirrored
 * before it is turned, so the turns mean the same for every figure.
 */
function setCell(
  { picture, cell, points, box }: AnyCell,
  point: string,
  on: CellPixel,
  turns: QuarterTurns,
  mirrored: boolean,
): SetCell {
  const { width, height } = picture;
  // Where a pixel of the cell lies from the edges of the turned cell.
  const turned = (pixel: CellPixel): CellPixel => {
    const x = mirrored ? width - 1 - pixel.x : pixel.x;
    const { y } = pixel;
    return [
      { x, y },
      { x: y, y: width - 1 - x },
      { x: width - 1 - x, y: height - 1 - y },
      { x: height - 1 - y, y: x },
    ][turns];
  };
  const from = turned(points[point]);
  const [x, y] = [on.x - from.x, on.y - from.y];
  const at = (pixel: CellPixel) => {
    const to = turned(pixel);
    return { x: x + to.x, y: y + to.y };
  };
  return {
    ...{ picture, cell, x, y, turns, mirrored, points, at },
    width: turns % 2 === 0 ? width : height,
    lowest: box
      ? Math.max(
          at({ x: box.left, y: box.top }).y,
          at({ x: box.right, y: box.bottom }).y,
        )
      : -Infinity,
  };
}

/**
 * The layers of one part where its cell is set, from the back to the front, with the thing its arm
 * holds at the thing's place in the order of the data. Without a dress the part is its own cell.
 */
function partLayers(
  part: FigurePart,
  cell: SetCell,
  thing: SetCell | null,
  dress: Dress | undefined,
): SetCell[] {
  const worn = dress
    ?.filter(({ parts }) => parts.includes(part))
    .map(({ entry, pictures }) => ({
      entry,
      layer: { ...cell, picture: pictures.parts },
    })) ?? [{ entry: "body" as const, layer: cell }];
  const under = worn.filter(
    ({ entry }) => LAYER_ORDER.indexOf(entry) < HELD_AT,
  );
  const over = worn.slice(under.length);
  return [
    ...under.map(({ layer }) => layer),
    ...(thing === null ? [] : [thing]),
    ...over.map(({ layer }) => layer),
  ];
}

/**
 * The layers of a figure in one image, from the back to the front, with the things of `held` in its
 * hands. The lowest filled row of the torso and the legs stands on the figure's line, whatever the
 * length of its legs, and the image's shift moves it from there. A figure that lacks a drawing of the
 * image gives null, so that it is never drawn in half (D-711). In a `dress` each part is the dress's
 * layers that cover it, in the cell, at the place and with the turn of the figure's own drawing,
 * which alone says how low the figure reaches.
 */
export function figureLayers(
  figure: Figure,
  image: MovementImage,
  held: HeldThings,
  things: Things,
  faces: Facing,
  dress?: Dress,
): FigureLayer[] | null {
  const asked = askedOf(figure, image, held, things);
  const torso = asked.parts.get("torso");
  if (asked.lacked.length > 0 || torso === undefined) return null;
  const drawnLeft = figure.drawnFacing === "left";
  const set = (part: FigurePart, cell: AnyCell, on: CellPixel) =>
    setCell(
      cell,
      PART_KINDS[FIGURE_PARTS[part].kind].placedBy,
      on,
      image.parts[part].turns ?? 0,
      drawnLeft,
    );
  // The base goes on row 0 first: how far it stands above the line shows once the legs are set.
  const body = set("torso", torso, { x: figure.baseColumn, y: 0 });
  const cells = new Map<FigurePart, SetCell>();
  for (const [part, cell] of asked.parts) {
    const { on } = FIGURE_PARTS[part];
    cells.set(
      part,
      on === null ? body : set(part, cell, body.at(torso.points[on])),
    );
  }
  const layers = (image.order ?? USUAL_ORDER).flatMap((part) => {
    const cell = cells.get(part);
    if (cell === undefined) return [];
    const held = asked.things.get(part);
    const thing =
      held === undefined
        ? null
        : setCell(
            held.cell,
            "grip",
            cell.at(cell.points.hand),
            held.turns,
            false,
          );
    return partLayers(part, cell, thing, dress);
  });
  const lowest = Math.max(...[...cells.values()].map((cell) => cell.lowest));
  const { forward, up } = image.shift ?? { forward: 0, up: 0 };
  const down = figure.frame.height - figure.sink - 1 - lowest - up;
  const facesLeft = faces === "left";
  return layers.map(({ picture, cell, x, y, turns, mirrored, width }) => ({
    picture,
    cell,
    x: facesLeft ? figure.frame.width - width - (x + forward) : x + forward,
    y: y + down,
    // Mirrored whole, a figure turns the other way.
    turns: facesLeft ? quarterTurns(-turns) : turns,
    mirrored: mirrored !== facesLeft,
  }));
}

/**
 * The drawings a movement asks for and the figure lacks, each once, in the order the images ask for
 * them. A part the figure does not draw apart, and a thing in the hand of such an arm, is not lacking.
 */
export function lackedDrawings(
  figure: Figure,
  movement: DescribedMovement,
  held: HeldThings,
  things: Things,
): LackedDrawing[] {
  const lacked = new Map<string, LackedDrawing>();
  for (const image of movement.images)
    for (const drawing of askedOf(figure, image, held, things).lacked)
      lacked.set(JSON.stringify(drawing), drawing);
  return [...lacked.values()];
}
