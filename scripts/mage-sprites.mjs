// Joins the parts of each mage into the finished sheets of standing, running, bending and dying, as
// variants the drawings page shows (D-601). It is run by hand before a commit, never by the build.
//
//   node scripts/mage-sprites.mjs
//
// From every directory `assets/sprite-sources/mage-<label>/`, whose files `mage-materials.mjs`
// reads, it makes the plain mage and the mage in the kaftan, each with its `variant.json`, in
// `assets/sprite-variants/characters/elementalMage/<label>/` and `<label>-kaftan/`. Nothing is
// written unless all of them join. Built-in modules and the skill's picture code only.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import { writePicture } from "../.claude/skills/loop2-scene-art/image.mjs";
import { PARTS, readFigure } from "./mage-materials.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/mage-sprites.mjs";
const FRAME = 64;
const MATERIALS = /^mage-(.*)$/;
const LABEL = /^[A-Za-z0-9-]+$/;
// The suffix of a variant's label and what the mage wears over the starting clothes in it.
const VARIANTS = [
  ["", []],
  ["-kaftan", ["kaftan"]],
];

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

// Draws one part of one frame into the sheet, whose frame starts at the column `left`.
function drawPart(sheet, left, figure, part, move, place, worn, where) {
  const { points, layers } = figure.drawings.get(part).get(move.drawing);
  const pivot = points[PARTS[part].placedBy];
  for (const layer of seenLayers(figure, part, worn)) {
    const { width, height, data } = layers[layer];
    for (let y = 0; y < height; y++)
      for (let x = 0; x < width; x++) {
        const at = (y * width + x) * 4;
        if (data[at + 3] === 0) continue;
        const [column, row] = moved(
          place,
          turned(offset(pivot, [x, y]), move.turns),
        );
        if (column < 0 || column >= FRAME || row < 0 || row >= FRAME)
          throw new Refusal(
            `${where}: the visible pixel at ${x},${y} of the ${part}'s ${move.drawing} in the ${layer} layer would leave the frame`,
          );
        sheet.data.set(
          data.subarray(at, at + 4),
          (row * sheet.width + left + column) * 4,
        );
      }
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

// The labels of the mages whose materials the repository holds.
function labelsOf(sources) {
  let entries;
  try {
    entries = readdirSync(sources, { withFileTypes: true });
  } catch (error) {
    throw new Refusal(
      `${sources}: cannot be read (${error.code ?? error.name})`,
    );
  }
  const labels = [];
  for (const entry of entries) {
    const found = MATERIALS.exec(entry.name);
    if (!found || !entry.isDirectory()) continue;
    if (!LABEL.test(found[1]))
      throw new Refusal(
        `${join(sources, entry.name)}: unknown name: a label is letters without diacritics, digits and hyphens`,
      );
    labels.push(found[1]);
  }
  if (labels.length === 0)
    throw new Refusal(`${sources}: it holds no directory mage-<label>`);
  for (const label of labels) {
    const taken = labels.find((other) => label === `${other}-kaftan`);
    if (taken !== undefined)
      throw new Refusal(
        `${join(sources, `mage-${label}`)}: its plain variant would take the directory of mage ${taken} in the kaftan`,
      );
  }
  return labels.sort();
}

/** Every variant of every mage of the repository, joined in memory: its directory and its files. */
export function makeVariants(repository = REPOSITORY) {
  const sources = join(repository, "assets", "sprite-sources");
  return labelsOf(sources).flatMap((label) => {
    const figure = readFigure(join(sources, `mage-${label}`));
    return VARIANTS.map(([suffix, worn]) => {
      const { sheets } = joinFigure(figure, worn);
      return {
        directory: `assets/sprite-variants/characters/elementalMage/${label}${suffix}`,
        sheets,
        description: {
          frames: Object.fromEntries(
            Object.entries(sheets).map(([name, sheet]) => [
              name,
              sheet.width / FRAME,
            ]),
          ),
        },
      };
    });
  });
}

/** Writes the variants, after all of them have joined; returns the files written. */
export function makeSprites(repository = REPOSITORY) {
  const written = [];
  for (const { directory, sheets, description } of makeVariants(repository)) {
    mkdirSync(join(repository, directory), { recursive: true });
    for (const [name, sheet] of Object.entries(sheets)) {
      writePicture(join(repository, directory, `${name}.png`), sheet);
      written.push(`${directory}/${name}.png`);
    }
    writeFileSync(
      join(repository, directory, "variant.json"),
      `${JSON.stringify(description, null, 2)}\n`,
    );
    written.push(`${directory}/variant.json`);
  }
  return written;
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
