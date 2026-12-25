// Reads the materials of a figure made of parts, the mage's directory `assets/sprite-sources/mage/`
// or the craftsman's `assets/sprite-sources/craftsman/`, into a figure in memory for
// `scripts/mage-sprites.mjs` and `scripts/craftsman-sprites.mjs`, and refuses a bad directory,
// naming it and the place. This module alone knows the form of the files. A module: nothing runs
// when it is imported.
//
// The directory holds:
// - `body.png`, `start.png` and a PNG for each worn thing, named after its item (`fiber-tunic.png`):
//   the layers, all of one size, cut into regular cells; one cell holds one drawing of one part, the
//   same in every layer. `body` is the figure without its starting clothes, `start` those clothes. A
//   pixel is opaque or clear. The directory holds no PNG but these.
// - `parts.json`: the split of the figure.
//     { "cell": [width, height],
//       "order": [the six parts from back to front],
//       "gear": { "start": { <part>: "head" | "torso" | "legs" }, "worn": [<layer>] },
//       "cells": [{ "at": [column, row], "part": <part>, "drawing": <name>,
//                   "points": { <point>: [x, y] } }] }
//   A point is a pixel of its cell. A part gives the point it is placed by and the points it
//   carries, as PARTS lists them. `gear.start` says which gear place each part's starting clothes
//   belong to; `gear.worn` names the worn layers, and no place: the item's row says where it is worn.
// - `frames.json`: the frames of the four sheets.
//     { "idle": [<frame>], "run": [...], "bend": [...], "death": [...] }
//   where a frame is
//     { "base": [x, y] of the torso's base in the frame,
//       "parts": { <part>: { "drawing": <name>, "turns": 0 to 3, "shift": [across, down] } },
//       "order": [the six parts], only where the usual order does not serve }
//   `turns` and `shift` may be left out. Turns are quarter turns against the clock about the point
//   the part is placed by.
//
// The names of the drawings are those the materials give; this module lists none.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import { crop, readPicture } from "../.claude/skills/loop2-scene-art/image.mjs";

// Each part: the point it is placed by, the further points its drawings carry, and the point of the
// torso it is placed on, which the torso lacks.
export const PARTS = {
  farArm: { placedBy: "pivot", carries: ["hand"], on: "farShoulder" },
  farLeg: { placedBy: "pivot", carries: [], on: "farHip" },
  nearLeg: { placedBy: "pivot", carries: [], on: "nearHip" },
  torso: {
    placedBy: "base",
    carries: ["neck", "nearShoulder", "farShoulder", "nearHip", "farHip"],
    on: null,
  },
  head: { placedBy: "neck", carries: [], on: "neck" },
  nearArm: { placedBy: "pivot", carries: ["hand"], on: "nearShoulder" },
};
// The layers every figure has; `gear.worn` names the others.
const OWN_LAYERS = ["body", "start"];
// The end of the file of the sheet of bending, which no worn layer may take.
const BEND = "bend";
export const SHEETS = ["idle", "run", "bend", "death"];
const PART_NAMES = Object.keys(PARTS);
export const GEAR_PLACES = ["head", "torso", "legs"];
const SHIFT_LIMIT = 2;

function refuse(place, reason) {
  throw new Refusal(`${place}: ${reason}`);
}

// The value as an object with every required key and no key but those and the optional ones.
function objectOf(value, place, required, optional = []) {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    refuse(place, "it is not an object");
  for (const key of Object.keys(value))
    if (!required.includes(key) && !optional.includes(key))
      refuse(place, `unknown name ${key}`);
  for (const key of required)
    if (!Object.hasOwn(value, key)) refuse(place, `${key} is missing`);
  return value;
}

function listOf(value, place) {
  if (!Array.isArray(value) || value.length === 0)
    refuse(place, "it is not a list with at least one item");
  return value;
}

function pairOf(value, place) {
  if (
    !Array.isArray(value) ||
    value.length !== 2 ||
    !value.every(Number.isSafeInteger)
  )
    refuse(place, "it is not a pair of whole numbers");
  return value;
}

function orderOf(value, place) {
  const order = listOf(value, place);
  for (const part of order)
    if (!PART_NAMES.includes(part)) refuse(place, `unknown name ${part}`);
  if (
    order.length !== PART_NAMES.length ||
    new Set(order).size !== order.length
  )
    refuse(place, "it does not name each of the six parts once");
  return order;
}

function readJson(path) {
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch (error) {
    refuse(path, `cannot be read (${error.code ?? error.name})`);
  }
  try {
    return JSON.parse(text);
  } catch {
    return refuse(path, "it is not JSON");
  }
}

function readLayers(directory, names) {
  const pictures = {};
  for (const layer of names) {
    const path = join(directory, `${layer}.png`);
    const picture = readPicture(path);
    const { width, height, data } = picture;
    for (let at = 3; at < data.length; at += 4)
      if (data[at] !== 0 && data[at] !== 255) {
        const pixel = (at - 3) / 4;
        refuse(
          path,
          `the pixel at ${pixel % width},${Math.floor(pixel / width)} is partly transparent (alpha ${data[at]})`,
        );
      }
    const first = pictures.body ?? picture;
    if (width !== first.width || height !== first.height)
      refuse(
        path,
        `it is ${width} x ${height}, where body.png is ${first.width} x ${first.height}`,
      );
    pictures[layer] = picture;
  }
  for (const file of readdirSync(directory))
    if (/\.png$/i.test(file) && !names.some((name) => file === `${name}.png`))
      refuse(join(directory, file), "gear.worn does not list it");
  return pictures;
}

// The names of the worn layers. Each is a file name of the directory, so its form is held to one.
function wornOf(value, place) {
  if (!Array.isArray(value)) refuse(place, "it is not a list");
  for (const [index, name] of value.entries()) {
    const where = `${place}[${index}]`;
    if (typeof name !== "string" || !/^[a-z]+(-[a-z]+)*$/.test(name))
      refuse(where, "it is not lower-case words with hyphens");
    if ([...OWN_LAYERS, BEND].includes(name) || name.startsWith("start-"))
      refuse(where, `${name} names another layer`);
    if (value.indexOf(name) !== index) refuse(where, `${name} is listed twice`);
  }
  return value;
}

function gearOf(value, place) {
  const gear = objectOf(value, place, ["start", "worn"]);
  objectOf(gear.start, `${place}.start`, PART_NAMES);
  for (const [part, name] of Object.entries(gear.start))
    if (!GEAR_PLACES.includes(name))
      refuse(`${place}.start.${part}`, `unknown name ${name}`);
  wornOf(gear.worn, `${place}.worn`);
  return gear;
}

// The points of a drawing: each one present, inside the cell and on a pixel the body fills.
function pointsOf(value, part, body, place) {
  const names = [PARTS[part].placedBy, ...PARTS[part].carries];
  const points = objectOf(value, `${place}.points`, names);
  for (const name of names) {
    const where = `${place}, point ${name}`;
    const [x, y] = pairOf(points[name], where);
    if (x < 0 || x >= body.width || y < 0 || y >= body.height)
      refuse(where, `misplaced: ${x},${y} lies outside the cell`);
    if (body.data[(y * body.width + x) * 4 + 3] === 0)
      refuse(where, `misplaced: ${x},${y} is transparent in the body layer`);
  }
  return points;
}

// The drawings of every part, each with its points and its pixels in each layer.
function drawingsOf(cells, size, layers, place) {
  const [width, height] = size;
  const drawings = new Map(PART_NAMES.map((part) => [part, new Map()]));
  const taken = new Set();
  for (const [index, value] of listOf(cells, place).entries()) {
    const where = `${place}[${index}]`;
    const cell = objectOf(value, where, ["at", "part", "drawing", "points"]);
    const { part, drawing } = cell;
    if (!PART_NAMES.includes(part)) refuse(where, `unknown name ${part}`);
    if (typeof drawing !== "string" || drawing === "")
      refuse(where, "its drawing has no name");
    const [column, row] = pairOf(cell.at, `${where}.at`);
    if (column < 0 || row < 0)
      refuse(`${where}.at`, "it lies before the first");
    if (taken.has(`${column},${row}`))
      refuse(where, `the cell ${column},${row} is named twice`);
    taken.add(`${column},${row}`);
    if (drawings.get(part).has(drawing))
      refuse(where, `the drawing ${drawing} of ${part} is given twice`);
    const pixels = Object.fromEntries(
      Object.keys(layers).map((layer) => [
        layer,
        crop(layers[layer], column * width, row * height, width, height, where),
      ]),
    );
    drawings.get(part).set(drawing, {
      points: pointsOf(
        cell.points,
        part,
        pixels.body,
        `${where} (${part} ${drawing})`,
      ),
      layers: pixels,
    });
  }
  for (const part of PART_NAMES)
    if (drawings.get(part).size === 0)
      refuse(place, `the part ${part} is missing`);
  return drawings;
}

// What one part does in a frame: its drawing, its quarter turns and its shift.
function moveOf(value, part, drawings, place) {
  const move = objectOf(value, place, ["drawing"], ["turns", "shift"]);
  const { drawing, turns = 0 } = move;
  if (!drawings.get(part).has(drawing))
    refuse(place, `unknown name ${drawing}: ${part} has no such drawing`);
  if (![0, 1, 2, 3].includes(turns))
    refuse(place, `its turns are not 0, 1, 2 or 3`);
  const shift = pairOf(move.shift ?? [0, 0], `${place}.shift`);
  if (PARTS[part].on === null && Object.hasOwn(move, "shift"))
    refuse(place, "the torso takes no shift: its base gives its place");
  if (shift.some((step) => Math.abs(step) > SHIFT_LIMIT))
    refuse(
      place,
      `the shift ${shift} is over the limit of ${SHIFT_LIMIT} pixels across and ${SHIFT_LIMIT} down or up`,
    );
  return { drawing, turns, shift };
}

function sheetsOf(value, order, drawings, place) {
  const recipe = objectOf(value, place, SHEETS);
  const sheets = {};
  for (const sheet of SHEETS)
    sheets[sheet] = listOf(recipe[sheet], `${place}: ${sheet}`).map(
      (given, index) => {
        const where = `${place}: ${sheet}, frame ${index + 1}`;
        const frame = objectOf(given, where, ["base", "parts"], ["order"]);
        const moves = objectOf(frame.parts, `${where}, parts`, PART_NAMES);
        return {
          base: pairOf(frame.base, `${where}, base`),
          order:
            frame.order === undefined
              ? order
              : orderOf(frame.order, `${where}, order`),
          parts: Object.fromEntries(
            PART_NAMES.map((part) => [
              part,
              moveOf(moves[part], part, drawings, `${where}, ${part}`),
            ]),
          ),
        };
      },
    );
  for (const [part, { shift }] of Object.entries(sheets.idle[0].parts))
    if (shift.some((step) => step !== 0))
      refuse(
        `${place}: idle, frame 1, ${part}`,
        "the first standing frame shifts nothing",
      );
  return sheets;
}

/** The figure of the materials in the directory, or a Refusal that names the file and the place. */
export function readFigure(directory) {
  const path = join(directory, "parts.json");
  const split = objectOf(readJson(path), path, [
    "cell",
    "order",
    "gear",
    "cells",
  ]);
  const size = pairOf(split.cell, `${path}: cell`);
  if (size.some((side) => side < 1)) refuse(`${path}: cell`, "it has no size");
  const order = orderOf(split.order, `${path}: order`);
  const gear = gearOf(split.gear, `${path}: gear`);
  const layers = readLayers(directory, [...OWN_LAYERS, ...gear.worn]);
  const drawings = drawingsOf(split.cells, size, layers, `${path}: cells`);
  const recipe = join(directory, "frames.json");
  const sheets = sheetsOf(readJson(recipe), order, drawings, recipe);
  return { name: directory, order, gear, drawings, sheets };
}
