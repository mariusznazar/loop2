// Joins the parts of the mage into the pictures the game takes: for the body, the starting clothes of
// each gear place and each worn item a picture of its frames of standing, running and dying and one of
// every drawing of the parts (D-539, D-711). It is run by hand before a commit, never by the build.
//
//   node scripts/mage-sprites.mjs [--standing <file outside assets/sprites/>]
//
// From the materials in `assets/sprite-sources/mage/`, whose files `mage-materials.mjs` reads, it
// writes `assets/sprites/mage-<layer>.png` and `mage-<layer>-parts.png` of each layer. Nothing is
// written unless everything joins. It also names, and leaves in place, each `mage-` picture there
// that it no longer makes. After a change of an input, run it, remove the files it names as obsolete
// and commit all it wrote; none of it is edited by hand. Built-in modules and the skill's picture code
// only.
//
// With `--standing` it writes the first standing frame of the mage in its starting clothes, 64 x 64 px,
// to the file named and nothing else: the whole standing mage to set a new drawing against.
//
// A new worn thing, `<name>` being its item's identifier in lower-case words with hyphens:
// 1. Draw `<name>.png` in the materials of every character, `assets/sprite-sources/mage/`,
//    `assets/sprite-sources/craftsman/` and `assets/sprite-sources/cook/`, in the cell of every drawing
//    of the parts of its place.
// 2. Add `<name>` to `gear.worn` in `parts.json` of each.
// 3. Run `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs` and
//    `node scripts/cook-sprites.mjs`.
// 4. Add the item's entry, `layer("<name>")`, to `worn` in `src/browser/sim/data/worn-things.ts`.
// 5. Name its six files in `README.md` and in `PACK_OF_SPRITE` of `tests/view/icons.test.mjs`.
// 6. Look at it on the drawings page (`npm run drawings`).
// 7. Run `worn-coverage` and `icons` of `tests/view/`, `tests/mage-sprites.test.mjs` and
//    `tests/cook-sprites.test.mjs`, which name what is missing (the cook's test catches only a file
//    that differs from its materials and a standing cook outside its columns and rows), and add it
//    to the lists of `scene-pictures`, `standing-figure`, `drawings-list` and `drawings-page` there.
import { existsSync, mkdirSync, readdirSync, realpathSync } from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import { writePicture } from "../.claude/skills/loop2-scene-art/image.mjs";
import { GEAR_PLACES, PARTS, readFigure, SHEETS } from "./mage-materials.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const SPRITES = join(REPOSITORY, "assets", "sprites");
const USAGE =
  "usage: node scripts/mage-sprites.mjs [--standing <file outside assets/sprites/>]";
const FRAME = 64;
// The starting clothes of one gear place are the layer `start-<place>`.
const START_LAYERS = GEAR_PLACES.map((place) => `start-${place}`);
const STARTING = ["body", ...START_LAYERS];

export class UsageError extends Error {}

// A pixel's place beside the point its part is placed by, after quarter turns against the clock.
function turned([x, y], turns) {
  let place = [x, y];
  for (let turn = 0; turn < turns; turn++) place = [place[1], -place[0]];
  return place;
}

const blank = (width, height) => ({
  width,
  height,
  data: new Uint8Array(width * height * 4),
});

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

// The pictures of the materials a part takes for the layers asked for, from back to front: the
// starting clothes of a gear place lie on the parts of that place alone.
function picturesOf(figure, part, drawing, layers) {
  const { layers: pictures } = figure.drawings.get(part).get(drawing);
  return layers.flatMap((layer) => {
    if (START_LAYERS.includes(layer))
      return `start-${figure.gear.start[part]}` === layer
        ? [{ layer, ...pictures.start }]
        : [];
    if (layer !== "body" && !figure.gear.worn.includes(layer))
      throw new Refusal(`${figure.name}: it has no layer ${layer}`);
    return [{ layer, ...pictures[layer] }];
  });
}

// The visible pixels of a drawing in the layers asked for, from back to front, so that a later one
// lies over an earlier one at the same place.
function* seenPixels(figure, part, drawing, layers) {
  for (const { layer, width, height, data } of picturesOf(
    figure,
    part,
    drawing,
    layers,
  )) {
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const at = (y * width + x) * 4;
        if (data[at + 3] === 0) continue;
        yield { layer, x, y, colour: data.subarray(at, at + 4) };
      }
  }
}

// Draws one part of one frame into the sheet, whose frame starts at the pixel `[left, top]`.
function drawPart(
  sheet,
  [left, top],
  figure,
  part,
  move,
  place,
  layers,
  where,
) {
  const { points } = figure.drawings.get(part).get(move.drawing);
  const pivot = points[PARTS[part].placedBy];
  for (const { layer, x, y, colour } of seenPixels(
    figure,
    part,
    move.drawing,
    layers,
  )) {
    const [column, row] = moved(
      place,
      turned(offset(pivot, [x, y]), move.turns),
    );
    if (column < 0 || column >= FRAME || row < 0 || row >= FRAME)
      throw new Refusal(
        `${where}: the visible pixel at ${x},${y} of the ${part}'s ${move.drawing} in the ${layer} layer would leave the frame`,
      );
    sheet.data.set(colour, ((top + row) * sheet.width + left + column) * 4);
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

// Draws the parts of the frames of one sheet side by side, each in its frame's own order; `topOf`
// gives the row of pixels a part's frame starts on from the part's rank in that order.
function drawFrames(picture, left, figure, name, layers, topOf) {
  return figure.sheets[name].map((frame, index) => {
    const places = placesOf(figure, frame);
    const where = `${figure.name}: ${name}, frame ${index + 1}`;
    for (const [rank, part] of frame.order.entries())
      drawPart(
        picture,
        [left + index * FRAME, topOf(rank)],
        figure,
        part,
        frame.parts[part],
        places[part],
        layers,
        where,
      );
    return handsOf(figure, frame, places);
  });
}

/**
 * The sheets of the figure joined of `layers`, a list from back to front of "body",
 * "start-<gear place>" and the names of worn layers, as pictures, and for each frame of each sheet
 * where the two hand points fall, counted within the frame. It touches no file.
 */
export function joinFigure(figure, layers) {
  const sheets = {};
  const hands = {};
  for (const [name, frames] of Object.entries(figure.sheets)) {
    sheets[name] = blank(frames.length * FRAME, FRAME);
    hands[name] = drawFrames(sheets[name], 0, figure, name, layers, () => 0);
  }
  return { sheets, hands };
}

/**
 * One layer's frames of standing, running and dying side by side, in six rows: each part of a frame
 * in the row of its depth, its rank in the frame's own order, 0 at the top. It touches no file.
 */
export function joinLayerFrames(figure, layer) {
  const count = SHEETS.reduce(
    (sum, name) => sum + figure.sheets[name].length,
    0,
  );
  const picture = blank(count * FRAME, Object.keys(PARTS).length * FRAME);
  let left = 0;
  for (const name of SHEETS) {
    drawFrames(picture, left, figure, name, [layer], (rank) => rank * FRAME);
    left += figure.sheets[name].length * FRAME;
  }
  return picture;
}

/**
 * One layer's picture of every drawing of the parts, unturned, a cell for each in one row: the parts
 * in the order of PARTS, the drawings of a part in the order the materials give them. Only
 * `src/browser/sim/data/figures.ts` says again which cell holds which drawing. It touches no file.
 */
export function joinLayerParts(figure, layer) {
  const cells = [...figure.drawings].flatMap(([part, drawings]) =>
    [...drawings.keys()].map((drawing) => ({ part, drawing })),
  );
  const { width, height } = figure.drawings
    .get(cells[0].part)
    .get(cells[0].drawing).layers.body;
  const picture = blank(width * cells.length, height);
  for (const [index, { part, drawing }] of cells.entries())
    for (const { x, y, colour } of seenPixels(figure, part, drawing, [layer]))
      picture.data.set(colour, (y * picture.width + index * width + x) * 4);
  return picture;
}

// The first frame of standing of the figure in its starting clothes.
function joinStanding(figure) {
  const picture = blank(FRAME, FRAME);
  const first = { ...figure, sheets: { idle: figure.sheets.idle.slice(0, 1) } };
  drawFrames(picture, 0, first, "idle", STARTING, () => 0);
  return picture;
}

// Every picture of the figure, by the end of its file's name.
function picturesFor(figure) {
  const pictures = {};
  for (const layer of [...STARTING, ...figure.gear.worn]) {
    pictures[layer] = joinLayerFrames(figure, layer);
    pictures[`${layer}-parts`] = joinLayerParts(figure, layer);
  }
  return pictures;
}

/**
 * Writes the pictures of the character whose materials lie in the directory of that name, after all of
 * them have joined. Returns the files written and the pictures of the character that are no longer
 * made, which stay where they are.
 */
export function makePictures(repository, character) {
  const pictures = picturesFor(
    readFigure(join(repository, "assets", "sprite-sources", character)),
  );
  const directory = join(repository, "assets", "sprites");
  mkdirSync(directory, { recursive: true });
  const made = Object.entries(pictures).map(([name, picture]) => {
    const file = `${character}-${name}.png`;
    writePicture(join(directory, file), picture);
    return file;
  });
  const obsolete = readdirSync(directory)
    .filter(
      (file) =>
        file.startsWith(`${character}-`) &&
        /\.png$/i.test(file) &&
        !made.includes(file),
    )
    .sort();
  const path = (file) => `assets/sprites/${file}`;
  return { written: made.map(path), obsolete: obsolete.map(path) };
}

/** The lines a command prints of what `makePictures` returned. */
export function reportOf({ written, obsolete }) {
  return [
    ...written.map((file) => `wrote ${file}`),
    ...obsolete.map((file) => `obsolete ${file}: remove it`),
  ];
}

/** Writes the pictures of the mage; returns what `makePictures` returns. */
export function makeSprites(repository = REPOSITORY) {
  return makePictures(repository, "mage");
}

/** Writes the standing mage in its starting clothes to `file`. */
export function writeStanding(file, repository = REPOSITORY) {
  const materials = join(repository, "assets", "sprite-sources", "mage");
  writePicture(file, joinStanding(readFigure(materials)));
}

function isAmongSprites(file) {
  const from = relative(SPRITES, resolve(file));
  return !isAbsolute(from) && from !== ".." && !from.startsWith(`..${sep}`);
}

export function parseArguments(argv) {
  let standing;
  for (let at = 0; at < argv.length; at += 2) {
    const [name, value] = [argv[at], argv[at + 1]];
    if (name !== "--standing") throw new UsageError(`unknown argument ${name}`);
    if (standing !== undefined) throw new UsageError("--standing given twice");
    if (value === undefined || value.startsWith("-"))
      throw new UsageError("--standing needs a file");
    if (isAmongSprites(value))
      throw new UsageError("--standing needs a file outside assets/sprites/");
    standing = value;
  }
  return { standing };
}

// Node.js loads a script by its real path, so a path that leads through a link is
// resolved before the two are compared; a plain comparison would do nothing and end with 0.
if (
  existsSync(process.argv[1] ?? "") &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  let given;
  try {
    given = parseArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    if (given.standing === undefined)
      for (const line of reportOf(makeSprites())) console.log(line);
    else {
      writeStanding(given.standing);
      console.log(`wrote ${given.standing}`);
    }
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
