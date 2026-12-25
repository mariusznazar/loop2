import assert from "node:assert/strict";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  crop,
  opaqueBox,
  pixelAt,
  readPicture,
  writePicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";
import { readFigure } from "../scripts/mage-materials.mjs";
import { joinFigure } from "../scripts/mage-sprites.mjs";
import {
  assertUsage,
  copyFromRepository,
  runScript,
  scratchDirectory,
} from "./node-script-support.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const SHEETS = [
  ["idle", 4],
  ["run", 6],
  ["bend", 6],
  ["death", 8],
];
const POINTS = {
  farArm: ["pivot", "hand"],
  farLeg: ["pivot"],
  nearLeg: ["pivot"],
  torso: ["base", "neck", "nearShoulder", "farShoulder", "nearHip", "farHip"],
  head: ["neck"],
  nearArm: ["pivot", "hand"],
};
const PARTS = Object.keys(POINTS);
const BODY = [200, 0, 0, 255];
const TUNIC = [0, 0, 200, 255];
const CLEAR = [0, 0, 0, 0];
const CELL = 8;
// The layers of the craftsman in his starting clothes.
const DRESSED = ["body", "start-head", "start-torso", "start-legs"];

const materialsOf = (root) =>
  join(root, "assets", "sprite-sources", "craftsman");
const spritesOf = (root) => join(root, "assets", "sprites");

// Materials of a made-up craftsman: a row of cells, one for each part, whose drawing "one" is a pixel
// of the body at 3,3 where all its points stand; the tunic lays its own colour one pixel right of
// the torso's pixel, so no sheet of the starting clothes may show it. The torso's base is at 20,40 in
// every frame, so every part's pixel falls there.
function writeMaterials(root, change = () => {}) {
  const directory = materialsOf(root);
  mkdirSync(directory, { recursive: true });
  const width = PARTS.length * CELL;
  for (const layer of ["body", "start", "fiber-tunic"]) {
    const data = new Uint8Array(width * CELL * 4);
    for (const [column, part] of PARTS.entries()) {
      const at = (3 * width + column * CELL + 3) * 4;
      if (layer === "body") data.set(BODY, at);
      if (layer === "fiber-tunic" && part === "torso") data.set(TUNIC, at + 4);
    }
    writePicture(join(directory, `${layer}.png`), {
      width,
      height: CELL,
      data,
    });
  }
  const split = {
    cell: [CELL, CELL],
    order: PARTS,
    gear: {
      start: Object.fromEntries(PARTS.map((part) => [part, "legs"])),
      worn: ["fiber-tunic"],
    },
    cells: PARTS.map((part, column) => ({
      at: [column, 0],
      part,
      drawing: "one",
      points: Object.fromEntries(POINTS[part].map((point) => [point, [3, 3]])),
    })),
  };
  const frames = Object.fromEntries(
    SHEETS.map(([name, count]) => [
      name,
      Array.from({ length: count }, () => ({
        base: [20, 40],
        parts: Object.fromEntries(
          PARTS.map((part) => [part, { drawing: "one" }]),
        ),
      })),
    ]),
  );
  change(frames);
  writeFileSync(join(directory, "parts.json"), JSON.stringify(split));
  writeFileSync(join(directory, "frames.json"), JSON.stringify(frames));
}

// Runs the script of a scratch repository that holds its own copy of it.
function runCopy(root, args) {
  copyFromRepository(root, [
    "scripts/craftsman-sprites.mjs",
    "scripts/mage-sprites.mjs",
    "scripts/mage-materials.mjs",
    ".claude/skills/loop2-scene-art",
  ]);
  return runScript(join(root, "scripts", "craftsman-sprites.mjs"), args);
}

// The pictures the command makes of a figure with one worn layer, `fiber-tunic`.
const MADE = [
  "bend",
  ...[...DRESSED, "fiber-tunic"].flatMap((layer) => [layer, `${layer}-parts`]),
]
  .map((name) => `craftsman-${name}.png`)
  .sort();

test("the command writes the two pictures of each layer of the craftsman and the sheet of bending in his starting clothes", (t) => {
  // decision: D-539 "Each of the two writes the body without clothes, the starting clothes of each gear place and each worn item as finished files of their own, and the game lays them over one another."
  const root = scratchDirectory(t);
  writeMaterials(root);
  const result = runCopy(root, []);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(readdirSync(spritesOf(root)).sort(), MADE);
  const made = (name) =>
    readPicture(join(spritesOf(root), `craftsman-${name}.png`));
  // Standing, running and dying side by side, a row for each depth; the near arm in the last one.
  const body = made("body");
  assert.deepEqual([body.width, body.height], [18 * 64, 6 * 64]);
  assert.deepEqual(pixelAt(body, 84, 360), BODY);
  assert.deepEqual(pixelAt(body, 85, 360), CLEAR);
  // A cell for each part in one row; the tunic's pixel, right of the torso's, is in its own layer.
  const parts = made("body-parts");
  assert.deepEqual([parts.width, parts.height], [48, 8]);
  assert.deepEqual(
    [3, 11, 19, 27, 28, 35, 43].map((x) => pixelAt(parts, x, 3)),
    [BODY, BODY, BODY, BODY, CLEAR, BODY, BODY],
  );
  assert.deepEqual(pixelAt(made("fiber-tunic-parts"), 28, 3), TUNIC);
});

test("the command with an argument refuses with a usage line and writes nothing", (t) => {
  const root = scratchDirectory(t);
  writeMaterials(root);
  assertUsage(runCopy(root, ["surplus"]));
  assert.equal(existsSync(spritesOf(root)), false);
});

test("materials whose last sheet does not join are refused with nothing written", (t) => {
  const root = scratchDirectory(t);
  writeMaterials(root, (frames) => (frames.death[7].base = [64, 40]));
  const result = runCopy(root, []);
  assert.equal(result.status, 1, result.stderr);
  assert.match(result.stderr, /death, frame 8: .* would leave the frame/);
  assert.equal(existsSync(spritesOf(root)), false);
});

test("the committed pictures of the craftsman are what the script makes of the committed materials", (t) => {
  // decision: D-539 "A script, run by hand before the commit and never by the build, joins the parts of the craftsman into its finished files of `assets/sprites/`."
  // decision: D-539 "Each of the two also makes, for the body and for each of these clothes and items, one finished file that holds every drawing of its figure's parts, each in a cell of its own"
  const root = scratchDirectory(t);
  copyFromRepository(root, ["assets/sprite-sources/craftsman"]);
  const result = runCopy(root, []);
  assert.equal(result.status, 0, result.stderr);
  for (const file of MADE) {
    const [width, height] = file.endsWith("-parts.png")
      ? [22 * 48, 48]
      : file === "craftsman-bend.png"
        ? [6 * 64, 64]
        : [18 * 64, 6 * 64];
    const written = readPicture(join(spritesOf(root), file));
    const committed = readPicture(join(spritesOf(REPOSITORY), file));
    assert.deepEqual(
      [committed.width, committed.height],
      [width, height],
      file,
    );
    assert.deepEqual(
      [written.width, written.height],
      [committed.width, committed.height],
      file,
    );
    assert.ok(
      Buffer.from(written.data).equals(Buffer.from(committed.data)),
      file,
    );
  }
});

test("the committed tunic joins the committed craftsman in every frame", () => {
  const craftsman = readFigure(materialsOf(REPOSITORY));
  const plain = joinFigure(craftsman, DRESSED).sheets;
  const clad = joinFigure(craftsman, [
    "body",
    "start-head",
    "start-legs",
    "fiber-tunic",
  ]).sheets;
  for (const [name, sheet] of Object.entries(clad))
    for (let left = 0; left < sheet.width; left += 64) {
      const frameOf = (picture) => crop(picture, left, 0, 64, 64, name).data;
      assert.notDeepEqual(
        frameOf(sheet),
        frameOf(plain[name]),
        `${name}, frame ${left / 64 + 1}`,
      );
    }
});

// The column each sheet starts at in the committed frames pictures of the layers; bending is a
// finished file of its own.
const FIRST_COLUMN = { idle: 0, run: 4, death: 10 };

const committedPicture = (name, width, height) => {
  const file = `craftsman-${name}.png`;
  const picture = readPicture(join(spritesOf(REPOSITORY), file));
  assert.deepEqual([picture.width, picture.height], [width, height], file);
  return picture;
};

// The box of the craftsman in his starting clothes in each frame of a sheet, its right and bottom
// edges exclusive: of bending in its finished file, of the others in the committed layers, whose
// six rows of depths all lie in one frame.
function figureBoxes(name, frames) {
  const bending = name === "bend";
  const pictures = bending
    ? [committedPicture(name, frames * 64, 64)]
    : DRESSED.map((layer) => committedPicture(layer, 18 * 64, 6 * 64));
  return Array.from({ length: frames }, (_, frame) => {
    const left = ((bending ? 0 : FIRST_COLUMN[name]) + frame) * 64;
    const boxes = pictures
      .flatMap((picture) =>
        Array.from({ length: picture.height / 64 }, (_, depth) =>
          opaqueBox(crop(picture, left, depth * 64, 64, 64, name)),
        ),
      )
      .filter((box) => box !== null);
    return {
      left: Math.min(...boxes.map((box) => box.left)),
      right: Math.max(...boxes.map((box) => box.right)),
      top: Math.min(...boxes.map((box) => box.top)),
      bottom: Math.max(...boxes.map((box) => box.bottom)),
    };
  });
}

test("the standing craftsman lies in columns 16-47 and rows 30-63 of each frame", () => {
  for (const [frame, box] of figureBoxes("idle", 4).entries()) {
    const where = `frame ${frame + 1}: ${JSON.stringify(box)}`;
    assert.ok(box.left >= 16 && box.right <= 48, where);
    assert.ok(box.top >= 30 && box.bottom <= 64, where);
  }
});

test("the craftsman's lowest pixel lies on the last row of every frame, the mage's line of feet", () => {
  for (const [name, frames] of SHEETS)
    assert.deepEqual(
      figureBoxes(name, frames).map((box) => box.bottom),
      Array(frames).fill(64),
      name,
    );
});
