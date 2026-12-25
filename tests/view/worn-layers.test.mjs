import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { readPicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { SCENE_MAGES } from "../../dist/browser/sim/data/scene.js";
import {
  ARCHETYPE_LAYERS,
  LAYER_ORDER,
  WORN_PLACES,
} from "../../dist/browser/sim/data/worn-things.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";
import { PARTS, readFigure } from "../../scripts/mage-materials.mjs";
import { joinFigure } from "../../scripts/mage-sprites.mjs";

const REPOSITORY = fileURLToPath(new URL("../../", import.meta.url));
const FRAME = 64;
const DEPTHS = [0, 1, 2, 3, 4, 5];
// The motions drawn from the layers, in the order their columns lie in; bending is a finished sheet.
const motionsOf = (archetype) => {
  const { idle, run, death } = SCENE_MAGES[archetype];
  return { idle, run, death };
};
const CLOTHED = ["head", "torso", "legs"];
const CHARACTERS = { elementalMage: "mage", craftsman: "craftsman" };

// An item's layer is named by its identifier in lower-case words with hyphens.
const layerName = (item) =>
  item.replace(/[A-Z]/g, (capital) => `-${capital.toLowerCase()}`);

const pictures = new Map();
function pictureOf(file) {
  if (!pictures.has(file))
    pictures.set(file, readPicture(`${REPOSITORY}assets/sprites/${file}`));
  return pictures.get(file);
}

const materials = (character) =>
  readFigure(`${REPOSITORY}assets/sprite-sources/${character}`);

const wornItems = (archetype) => Object.keys(ARCHETYPE_LAYERS[archetype].worn);

// Every gear the data allow: for each place nothing or one of its items.
const outfits = (archetype) =>
  Object.keys(WORN_PLACES).reduce(
    (gears, place) =>
      gears.flatMap((gear) =>
        [
          null,
          ...wornItems(archetype).filter((item) => ITEMS[item].fits === place),
        ].map((item) => ({ ...gear, [place]: item })),
      ),
    [{}],
  );

// The layers the script joins for a gear, from the order of the data.
const joined = (gear) =>
  LAYER_ORDER.flatMap((entry) => {
    if (entry === "held") return [];
    if (entry === "body") return ["body"];
    if (gear[entry]) return [layerName(gear[entry])];
    return CLOTHED.includes(entry) ? [`start-${entry}`] : [];
  });

// One ready frame laid from the committed files, as the view lays it.
function laid(cells) {
  const data = new Uint8Array(FRAME * FRAME * 4);
  for (const { picture, cell, x, y, turns, mirrored } of cells) {
    assert.deepEqual([x, y, turns, mirrored], [0, 0, 0, false]);
    const sheet = pictureOf(picture.file);
    const left = (cell % picture.frames) * FRAME;
    const top = Math.floor(cell / picture.frames) * FRAME;
    for (let row = 0; row < FRAME; row++)
      for (let column = 0; column < FRAME; column++) {
        const at = ((top + row) * sheet.width + left + column) * 4;
        if (sheet.data[at + 3] !== 0)
          data.set(sheet.data.subarray(at, at + 4), (row * FRAME + column) * 4);
      }
  }
  return data;
}

function cropped(sheet, index) {
  const data = new Uint8Array(FRAME * FRAME * 4);
  for (let row = 0; row < FRAME; row++) {
    const at = (row * sheet.width + index * FRAME) * 4;
    data.set(sheet.data.subarray(at, at + FRAME * 4), row * FRAME * 4);
  }
  return data;
}

for (const [archetype, character] of Object.entries(CHARACTERS))
  test(`every ready frame of the ${character} laid from the committed files is what the script joins, in each outfit`, () => {
    // decision: D-539 "Each of the two writes the body without clothes, the starting clothes of each gear place and each worn item as finished files of their own, and the game lays them over one another."
    const figure = materials(character);
    const gears = [...outfits(archetype), null];
    for (const item of wornItems(archetype))
      gears.push({ [ITEMS[item].fits]: item });
    let frames = 0;
    for (const gear of gears) {
      const { sheets } = joinFigure(figure, joined(gear ?? {}));
      const dress = dressOf(archetype, gear);
      for (const [sheet, { first, frames: count }] of Object.entries(
        motionsOf(archetype),
      )) {
        assert.equal(count, figure.sheets[sheet].length, sheet);
        for (let index = 0; index < count; index++, frames++)
          assert.ok(
            Buffer.from(laid(readyFrame(dress, first + index, false))).equals(
              Buffer.from(cropped(sheets[sheet], index)),
            ),
            `${JSON.stringify(gear)}: ${sheet}, frame ${index + 1}`,
          );
      }
    }
    // The craftsman falls in eight frames, the last two with the head before the near arm.
    assert.equal(frames, gears.length * (character === "craftsman" ? 18 : 16));
  });

const CELL = 48;
// Where the cell of a part stands in the frame the script draws it alone into.
const INSET = 8;

// One part's drawing laid from the committed parts files, as the view lays it in a described movement.
function laidPart(layers, cell) {
  const own = layers.filter((layer) => layer.cell === cell);
  assert.ok(own.length > 0);
  const data = new Uint8Array(CELL * CELL * 4);
  for (const { picture, x, y, turns, mirrored } of own) {
    assert.match(picture.file, /-parts\.png$/);
    assert.deepEqual([x, y, turns, mirrored], [own[0].x, own[0].y, 0, false]);
    const sheet = pictureOf(picture.file);
    for (let row = 0; row < CELL; row++)
      for (let column = 0; column < CELL; column++) {
        const at = (row * sheet.width + cell * CELL + column) * 4;
        if (sheet.data[at + 3] !== 0)
          data.set(sheet.data.subarray(at, at + 4), (row * CELL + column) * 4);
      }
  }
  return data;
}

// The same drawing joined by the script: a frame of the part alone, its cell at the inset.
function joinedPart(figure, part, drawing, layers) {
  const first = (name) => figure.drawings.get(name).keys().next().value;
  const parts = Object.fromEntries(
    [...figure.drawings.keys()].map((name) => [
      name,
      {
        drawing: name === part ? drawing : first(name),
        turns: 0,
        shift: [0, 0],
      },
    ]),
  );
  const torso = figure.drawings.get("torso").get(parts.torso.drawing);
  const { points } = figure.drawings.get(part).get(drawing);
  const pivot = points[PARTS[part].placedBy];
  const { on } = PARTS[part];
  // The shift takes back the way from the torso's base to the point the part is placed on.
  if (on !== null)
    parts[part].shift = [0, 1].map(
      (axis) => torso.points.base[axis] - torso.points[on][axis],
    );
  const probe = [
    { base: [pivot[0] + INSET, pivot[1] + INSET], order: [part], parts },
  ];
  const { sheets } = joinFigure({ ...figure, sheets: { probe } }, layers);
  const data = new Uint8Array(CELL * CELL * 4);
  for (let row = 0; row < CELL; row++) {
    const at = ((INSET + row) * FRAME + INSET) * 4;
    data.set(sheets.probe.data.subarray(at, at + CELL * 4), row * CELL * 4);
  }
  return data;
}

for (const [archetype, character] of Object.entries(CHARACTERS))
  test(`every part cell of the ${character} laid from the committed files is what the script joins, in each outfit`, () => {
    const figure = materials(character);
    const { torso, parts } = ARCHETYPE_FIGURES[archetype];
    const cells = { torso, ...parts };
    const standing = Object.fromEntries(
      Object.entries(cells).map(([part, own]) => [
        part,
        { drawing: Object.keys(own)[0] },
      ]),
    );
    const gears = [...outfits(archetype), null];
    for (const item of wornItems(archetype))
      gears.push({ [ITEMS[item].fits]: item });
    let laidCells = 0;
    for (const gear of gears) {
      const dress = dressOf(archetype, gear);
      const layers = joined(gear ?? {});
      for (const [part, own] of Object.entries(cells))
        for (const [drawing, { cell }] of Object.entries(own)) {
          const image = { parts: { ...standing, [part]: { drawing } } };
          const worn = figureLayers(
            ARCHETYPE_FIGURES[archetype],
            image,
            {},
            {},
            "right",
            dress,
          );
          assert.ok(
            Buffer.from(laidPart(worn, cell)).equals(
              Buffer.from(joinedPart(figure, part, drawing, layers)),
            ),
            `${JSON.stringify(gear)}: the ${part}'s ${drawing}`,
          );
          laidCells++;
        }
    }
    assert.equal(laidCells, gears.length * 22);
  });

test("a mirrored ready frame mirrors every layer whole in the frame", () => {
  const cells = readyFrame(dressOf("craftsman", null), 2, true);
  assert.ok(cells.length > 0);
  for (const { x, y, turns, mirrored } of cells)
    assert.deepEqual([x, y, turns, mirrored], [0, 0, 0, true]);
});

// Every filled pixel of a picture, in the cell of the given size it lies in.
function* filled({ width, data }, size) {
  for (let at = 0; at < data.length / 4; at++) {
    if (data[at * 4 + 3] === 0) continue;
    const [x, y] = [at % width, Math.floor(at / width)];
    yield {
      column: Math.floor(x / size),
      line: Math.floor(y / size),
      x: x % size,
      y: y % size,
    };
  }
}

// The layers of an archetype beside its body, each with its place.
const placedLayers = (archetype) => [
  ...Object.entries(ARCHETYPE_LAYERS[archetype].start),
  ...Object.entries(ARCHETYPE_LAYERS[archetype].worn).map(([item, layer]) => [
    ITEMS[item].fits,
    layer,
  ]),
];

const boxOf = (archetype, part, drawing) => {
  const { torso, parts } = ARCHETYPE_FIGURES[archetype];
  return part === "torso" ? torso[drawing].box : parts[part]?.[drawing].box;
};

for (const [archetype, character] of Object.entries(CHARACTERS))
  test(`no layer of the ${character} leaves the parts and depths of its place, the figure's box or the standing envelope`, () => {
    const figure = materials(character);
    const drawings = [...figure.drawings].flatMap(([part, own]) =>
      [...own.keys()].map((drawing) => ({ part, drawing })),
    );
    const orders = Object.values(motionsOf(archetype)).reduce(
      (all, { first }, at) => {
        const name = Object.keys(motionsOf(archetype))[at];
        figure.sheets[name].forEach((frame, index) => {
          all[first + index] = frame.order;
        });
        return all;
      },
      [],
    );
    const standing = SCENE_MAGES[archetype].idle;
    for (const [place, layer] of placedLayers(archetype)) {
      const { parts, depths } = WORN_PLACES[place];
      const { file } = layer.frames;
      const frames = pictureOf(file);
      assert.deepEqual(
        [frames.width, frames.height],
        [orders.length * FRAME, DEPTHS.length * FRAME],
        file,
      );
      for (const { column, line, x, y } of filled(frames, FRAME)) {
        const where = `${file}: pixel ${x},${y} of column ${column}, depth ${line}`;
        assert.ok(depths.includes(line), where);
        assert.ok(parts.includes(orders[column][line]), where);
        if (column < standing.first + standing.frames)
          assert.ok(x >= 20 && x <= 44 && y >= 30 && y <= 63, where);
      }
      const cells = layer.parts.file;
      for (const { column, x, y } of filled(pictureOf(cells), 48)) {
        const { part, drawing } = drawings[column];
        const where = `${cells}: pixel ${x},${y} of the ${part}'s ${drawing}`;
        assert.ok(parts.includes(part), where);
        const box = boxOf(archetype, part, drawing);
        if (box !== undefined) assert.ok(y <= box.bottom, where);
      }
    }
  });

// Made-up layers for the five places, each named by its file alone.
const pair = (name) => ({
  frames: { file: name, width: 64, height: 64, frames: 1, rows: 6 },
  parts: { file: `${name}-parts`, width: 48, height: 48, frames: 1 },
});
const MADE_UP = {
  elementalMage: {
    body: pair("body"),
    start: {
      head: pair("start-head"),
      torso: pair("start-torso"),
      legs: pair("start-legs"),
    },
    worn: {
      fiberCap: pair("cap"),
      fiberTunic: pair("tunic"),
      fiberLeggings: pair("leggings"),
      hideShield: pair("shield"),
      hideCarrier: pair("carrier"),
    },
  },
};
const UNDRESSED = ["body", "start-legs", "start-torso", "start-head"];
const shown = (gear) =>
  dressOf("elementalMage", gear, MADE_UP).map(
    (layer) => layer.pictures.frames.file,
  );

const HIDING = {
  "no gear": [null, UNDRESSED],
  "empty places": [
    { head: null, torso: null, legs: null, secondHand: null, back: null },
    UNDRESSED,
  ],
  "a cap": [{ head: "fiberCap" }, ["body", "start-legs", "start-torso", "cap"]],
  "a tunic": [
    { torso: "fiberTunic" },
    ["body", "start-legs", "tunic", "start-head"],
  ],
  leggings: [
    { legs: "fiberLeggings" },
    ["body", "leggings", "start-torso", "start-head"],
  ],
  "a shield": [{ secondHand: "hideShield" }, ["shield", ...UNDRESSED]],
  "a carrier": [{ back: "hideCarrier" }, [...UNDRESSED, "carrier"]],
  "an item with no layers": [{ torso: "furTunic" }, UNDRESSED],
  "what the hand and a pocket hold": [
    { mainHand: "fiberTunic", pocket1: "fiberCap" },
    UNDRESSED,
  ],
};

for (const [what, [gear, expected]] of Object.entries(HIDING))
  test(`the dress from the back to the front with ${what}`, () => {
    // decision: D-540 "The clothes an archetype starts in are a part of its figure and no item: they take no slot and give no warmth, and a worn item covers them."
    // decision: D-640 "A worn item takes the place of the starting clothes of its gear place and of no other."
    assert.deepEqual(shown(gear), expected);
  });
