// Joins the parts of the mage into the finished sheets of standing, running, bending and dying that
// the game draws, and into the picture of its parts that a described movement puts together (D-539,
// D-711). It is run by hand before a commit, never by the build.
//
//   node scripts/mage-sprites.mjs
//
// From the materials in `assets/sprite-sources/mage/`, whose files `mage-materials.mjs` reads, it
// makes the mage in its starting clothes and writes `assets/sprites/mage-idle.png`, `mage-run.png`,
// `mage-bend.png`, `mage-death.png` and `mage-parts.png`, which are not edited by hand. Nothing is
// written unless all four sheets join. Built-in modules and the skill's picture code only.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import { writePicture } from "../.claude/skills/loop2-scene-art/image.mjs";
import { PARTS, readFigure } from "./mage-materials.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/mage-sprites.mjs";
const FRAME = 64;

export class UsageError extends Error {}

// A pixel's place beside the point its part is placed by, after quarter turns against the clock.
function turned([x, y], turns) {
  let place = [x, y];
  for (let turn = 0; turn < turns; turn++) place = [place[1], -place[0]];
  return place;
}

const offset = (from, to) => [to[0] - from[0], to[1] - from[1]];
const moved = (...steps) =>
  steps.reduce(([x, y], [dx, dy]) => [x + dx, y + dy]);

// Where the placing point of each part falls in the frame: the torso's at the frame's base, every
// other on the torso's point for it, which turns with the torso, and then the part's shift.
function placesOf(figure, frame) {
  const move = frame.parts.torso;
  const { points } = figure.drawings.get("torso").get(move.drawing);
  return Object.fromEntries(
    Object.entries(PARTS).map(([part, { on }]) => [
      part,
      on === null
        ? frame.base
        : moved(
            frame.base,
            turned(offset(points.base, points[on]), move.turns),
            frame.parts[part].shift,
          ),
    ]),
  );
}

// The layers of a part that are seen, from below: the body, the starting clothes unless a worn item
// takes their gear place, and the worn items.
function seenLayers(figure, part, worn) {
  const hidden = worn.some(
    (item) => figure.gear[item] === figure.gear.start[part],
  );
  return ["body", ...(hidden ? [] : ["start"]), ...worn];
}

// The visible pixels of a drawing in the layers that are seen, from below, so that a later one lies
// over an earlier one at the same place.
function* seenPixels(figure, part, drawing, worn) {
  const { layers } = figure.drawings.get(part).get(drawing);
  for (const layer of seenLayers(figure, part, worn)) {
    const { width, height, data } = layers[layer];
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const at = (y * width + x) * 4;
        if (data[at + 3] === 0) continue;
        yield { layer, x, y, colour: data.subarray(at, at + 4) };
      }
  }
}

// Draws one part of one frame into the sheet, whose frame starts at the column `left`.
function drawPart(sheet, left, figure, part, move, place, worn, where) {
  const { points } = figure.drawings.get(part).get(move.drawing);
  const pivot = points[PARTS[part].placedBy];
  for (const { layer, x, y, colour } of seenPixels(
    figure,
    part,
    move.drawing,
    worn,
  )) {
    const [column, row] = moved(
      place,
      turned(offset(pivot, [x, y]), move.turns),
    );
    if (column < 0 || column >= FRAME || row < 0 || row >= FRAME)
      throw new Refusal(
        `${where}: the visible pixel at ${x},${y} of the ${part}'s ${move.drawing} in the ${layer} layer would leave the frame`,
      );
    sheet.data.set(colour, (row * sheet.width + left + column) * 4);
  }
}

// Where the two hand points fall in a frame.
function handsOf(figure, frame, places) {
  return Object.fromEntries(
    ["nearArm", "farArm"].map((part) => {
      const move = frame.parts[part];
      const { points } = figure.drawings.get(part).get(move.drawing);
      return [
        part,
        moved(
          places[part],
          turned(offset(points.pivot, points.hand), move.turns),
        ),
      ];
    }),
  );
}

/**
 * The four sheets of the figure wearing the items of `worn`, as pictures, and for each frame of each
 * sheet where the two hand points fall, counted within the frame. It touches no file.
 */
export function joinFigure(figure, worn) {
  const sheets = {};
  const hands = {};
  for (const [name, frames] of Object.entries(figure.sheets)) {
    const width = frames.length * FRAME;
    const sheet = {
      width,
      height: FRAME,
      data: new Uint8Array(width * FRAME * 4),
    };
    hands[name] = frames.map((frame, index) => {
      const places = placesOf(figure, frame);
      const where = `${figure.name}: ${name}, frame ${index + 1}`;
      for (const part of frame.order)
        drawPart(
          sheet,
          index * FRAME,
          figure,
          part,
          frame.parts[part],
          places[part],
          worn,
          where,
        );
      return handsOf(figure, frame, places);
    });
    sheets[name] = sheet;
  }
  return { sheets, hands };
}

/**
 * Every drawing of every part of the figure in its starting clothes, unturned, a cell for each in one
 * row: the parts in the order of PARTS, the drawings of a part in the order the materials give them.
 * Only `src/browser/sim/data/figures.ts` says again which cell holds which drawing.
 */
export function joinParts(figure) {
  const cells = [...figure.drawings].flatMap(([part, drawings]) =>
    [...drawings.keys()].map((drawing) => ({ part, drawing })),
  );
  const { width, height } = figure.drawings
    .get(cells[0].part)
    .get(cells[0].drawing).layers.body;
  const picture = {
    width: width * cells.length,
    height,
    data: new Uint8Array(width * cells.length * height * 4),
  };
  for (const [index, { part, drawing }] of cells.entries())
    for (const { x, y, colour } of seenPixels(figure, part, drawing, []))
      picture.data.set(colour, (y * picture.width + index * width + x) * 4);
  return picture;
}

/**
 * Writes the pictures of the character whose materials lie in the directory of that name, after all of
 * them have joined; returns the files written.
 */
export function makePictures(repository, character) {
  const figure = readFigure(
    join(repository, "assets", "sprite-sources", character),
  );
  const pictures = {
    ...joinFigure(figure, []).sheets,
    parts: joinParts(figure),
  };
  mkdirSync(join(repository, "assets", "sprites"), { recursive: true });
  return Object.entries(pictures).map(([name, picture]) => {
    const file = `assets/sprites/${character}-${name}.png`;
    writePicture(join(repository, file), picture);
    return file;
  });
}

/** Writes the pictures of the mage; returns the files written. */
export function makeSprites(repository = REPOSITORY) {
  return makePictures(repository, "mage");
}

export function readArguments(argv) {
  if (argv.length > 0)
    throw new UsageError(`expected no argument, got ${argv.length}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try {
    readArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    for (const path of makeSprites()) console.log(`wrote ${path}`);
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
