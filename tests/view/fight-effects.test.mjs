// The pictures of the spells of a fight and the signs of the effects that last over turns (D-833).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  EFFECT_SIGNS,
  SPELL_PICTURES,
} from "../../dist/browser/sim/data/fight-effects.js";
import { decodePng } from "./png-pixels.mjs";

/** The spells of a fight: its actions that cost nature energy (D-144). */
const SPELLS = Object.entries(ACTIONS)
  .filter(([, { combat, natureEnergy }]) => combat && natureEnergy > 0)
  .map(([id]) => id)
  .sort();

/** The effects a spell of the data leaves on the creature over turns. */
const LASTING = [
  ...new Set(
    Object.values(ACTIONS).flatMap(({ combat }) => combat?.leaves?.kind ?? []),
  ),
].sort();

/** Every picture the data hold, under the name of what it shows. */
const PICTURES = [
  ...Object.entries(SPELL_PICTURES).flatMap(([id, { steady, flash }]) => [
    [`${id} steady`, steady],
    [`${id} flash`, flash],
  ]),
  ...Object.entries(EFFECT_SIGNS),
];

/** The pixels of each cell a picture shows, each cell once, as rows of [r, g, b, a]. */
const cellsOf = ({ picture: { file, width }, images }) => {
  const { pixels } = decodePng(file);
  return [...new Set(images.map(({ cell }) => cell))].map((cell) =>
    pixels.map((row) => row.slice(cell * width, (cell + 1) * width)),
  );
};

/** The names of the pictures that show one drawing, by that drawing. */
const ownersOfDrawings = () => {
  const owners = new Map();
  for (const [name, row] of PICTURES)
    for (const cell of cellsOf(row)) {
      const drawing = JSON.stringify(cell);
      owners.set(drawing, [...(owners.get(drawing) ?? []), name]);
    }
  return [...owners.values()];
};

/** The light of the lightest filled pixel of a picture, from 0 to 1, by the weights of WCAG. */
const lightest = (row) => {
  const linear = (value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  const lights = cellsOf(row)
    .flat(2)
    .filter(([, , , alpha]) => alpha > 0)
    .map(([red, green, blue]) => {
      const [r, g, b] = [red, green, blue].map((v) => linear(v / 255));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    });
  return lights.reduce((most, light) => Math.max(most, light), 0);
};

test("every spell of a fight has its pictures, and no blow, kick or dodge has any", () => {
  // decision: D-833 "Blows, kicks and bites bring no flash and are read from the movement of both sides, and only the spells of a fight flash."
  // decision: D-833 "Each spell has besides its flash a movement and a picture that does not flash, by which it is known also where its flash is left out (D-317)."
  assert.ok(SPELLS.length > 0);
  assert.deepEqual(Object.keys(SPELL_PICTURES).sort(), SPELLS);
});

test("every effect that lasts over turns has its sign", () => {
  assert.ok(LASTING.length > 0);
  assert.deepEqual(Object.keys(EFFECT_SIGNS).sort(), LASTING);
});

test("no two spells and no two signs share a drawing, nor do the two pictures of one spell", () => {
  const owners = ownersOfDrawings();
  assert.ok(owners.length > 0);
  assert.deepEqual(
    owners.filter((names) => names.length > 1),
    [],
  );
});

test("every picture lies whole in its file, moves, and is no larger than 64 by 64 pixels", () => {
  assert.ok(PICTURES.length > 0);
  for (const [name, { picture, anchor, images, still }] of PICTURES) {
    const { file, width, height, frames } = picture;
    const png = decodePng(file);
    assert.deepEqual([png.width, png.height], [width * frames, height], file);
    assert.ok(width <= 64 && height <= 64, `${name}: ${width} x ${height}`);
    assert.ok(anchor.x >= 0 && anchor.x < width, name);
    assert.ok(anchor.y >= 0 && anchor.y < height, name);
    for (const { cell } of images)
      assert.ok(Number.isInteger(cell) && cell >= 0 && cell < frames, name);
    assert.ok(images[still] !== undefined, `${name} has no still image`);
    const cells = cellsOf({ picture, images });
    assert.ok(cells.length > 1, `${name} stands still`);
    for (const cell of cells)
      assert.ok(
        cell.flat().some(([, , , alpha]) => alpha > 0),
        `${name} shows an empty cell`,
      );
  }
});

test("the picture that does not flash holds no pixel as light as the flash of its spell", () => {
  const rows = Object.entries(SPELL_PICTURES);
  assert.ok(rows.length > 0);
  for (const [id, { steady, flash }] of rows)
    assert.ok(lightest(steady) < lightest(flash), id);
});

test("a picture of a spell plays once, and a sign repeats for as long as its effect lasts", () => {
  // decision: D-833 "An effect that lasts over turns (D-140) stands as a sign of its own on the creature for as long as it lasts"
  const repeating = PICTURES.filter(([, { repeats }]) => repeats);
  assert.deepEqual(repeating.map(([name]) => name).sort(), LASTING);
});
