// The pictures of the spells of a fight and the signs of the effects that last over turns (D-833).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CREATURE_BOXES } from "../../dist/browser/sim/data/creature-movements.js";
import { MOVE_KINDS } from "../../dist/browser/sim/data/creatures.js";
import {
  EFFECT_SIGNS,
  MOVE_SIGNS,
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
  ...Object.entries(MOVE_SIGNS),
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

test("every kind of a move has its sign", () => {
  assert.deepEqual(
    Object.keys(MOVE_SIGNS).sort(),
    Object.keys(MOVE_KINDS).sort(),
  );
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
    // The sign of an announced move is the one picture that stands still.
    assert.equal(cells.length === 1, name in MOVE_SIGNS, name);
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
  assert.deepEqual(
    repeating.map(([name]) => name).sort(),
    [...LASTING, ...Object.keys(MOVE_KINDS)].sort(),
  );
});

/** The squares of an icon of the game, by "x,y", each with its colour. */
const iconSquares = (name) => {
  const svg = readFileSync(
    fileURLToPath(new URL(`../../assets/icons/${name}.svg`, import.meta.url)),
    "utf8",
  );
  const squares = new Map();
  for (const [, colour, d] of svg.matchAll(
    /fill="(#[0-9a-f]{6})" d="([^"]*)"/g,
  ))
    for (const [, x, y, width] of d.matchAll(/M(\d+) (\d+)h(\d+)/g))
      for (let at = 0; at < Number(width); at += 1)
        squares.set(`${Number(x) + at},${y}`, colour);
  return squares;
};

const hexOf = (channels) =>
  `#${channels.map((value) => value.toString(16).padStart(2, "0")).join("")}`;

/** The filled pixels of a cell of a picture, by "x,y", each with its colour. */
const cellSquares = (row, cell) => {
  const [pixels] = cellsOf({ ...row, images: [{ cell }] });
  return new Map(
    pixels.flatMap((line, y) =>
      line.flatMap(([red, green, blue, alpha], x) =>
        alpha > 0 ? [[`${x},${y}`, hexOf([red, green, blue])]] : [],
      ),
    ),
  );
};

// Breaks: a cell that draws another sign than the icon, one with no outline or a light one.
test("the sign of each kind of a move is one of the last three cells and draws its icon with a dark outline", () => {
  // decision: D-1243 "Each kind of move has a coloured sign of its own, and the same sign stands at the condition"
  const cells = Object.entries(MOVE_SIGNS).map(([kind, row]) => {
    const { cell } = row.images[row.still];
    assert.equal(row.images.length, 1, kind);
    const drawn = cellSquares(row, cell);
    // The grid of the icon stands in the middle of the cell, 6 pixels from each side.
    const icon = new Map(
      [...iconSquares(MOVE_KINDS[kind].icon)].map(([place, colour]) => {
        const [x, y] = place.split(",").map(Number);
        return [`${x + 6},${y}`, colour];
      }),
    );
    const beside = new Set(
      [...icon.keys()]
        .flatMap((place) => {
          const [x, y] = place.split(",").map(Number);
          return [
            `${x - 1},${y}`,
            `${x + 1},${y}`,
            `${x},${y - 1}`,
            `${x},${y + 1}`,
          ];
        })
        .filter((place) => !icon.has(place)),
    );
    assert.deepEqual(
      [...drawn.keys()].sort(),
      [...icon.keys(), ...beside].sort(),
      kind,
    );
    for (const [place, colour] of icon)
      assert.equal(drawn.get(place), colour, `${kind} at ${place}`);
    const outline = new Set([...beside].map((place) => drawn.get(place)));
    assert.equal(outline.size, 1, kind);
    const [colour] = outline;
    const channels = [1, 3, 5].map((at) =>
      Number.parseInt(colour.slice(at, at + 2), 16),
    );
    assert.ok(Math.max(...channels) < 128, `${kind}: ${colour} is not dark`);
    return [cell, row.picture.frames];
  });
  assert.deepEqual(
    cells.sort(([a], [b]) => a - b),
    [
      [12, 15],
      [13, 15],
      [14, 15],
    ],
  );
});

/**
 * The pixels a sign covers on a creature standing, by "x,y" in the creature's frame, y downward from the
 * line it stands on.
 */
const covered = ({ picture, anchor, images }, box) => {
  const found = new Set();
  for (const { cell, place } of images) {
    const x = Math.round(box.left + place.along * (box.right - box.left));
    const up = Math.round(place.up * (box.bottom - box.top));
    for (const square of cellSquares({ picture }, cell).keys()) {
      const [column, line] = square.split(",").map(Number);
      found.add(`${x - anchor.x + column},${-up - anchor.y + line}`);
    }
  }
  return found;
};

// Breaks: a sign of a move put beside the head or low on it, on the stars or on another sign.
test("the sign of a move stands over the head of every creature and covers neither the stars nor another sign", () => {
  // decision: D-833 "Each kind of announced move has a sign of its own too (D-1243), and the signs on the creature do not cover each other."
  const boxes = Object.entries(CREATURE_BOXES);
  assert.ok(boxes.length > 0);
  for (const [creature, box] of boxes)
    for (const [kind, move] of Object.entries(MOVE_SIGNS)) {
      const own = covered(move, box);
      assert.ok(own.size > 0, kind);
      // The creature is drawn facing left, so its head is over the front half of its box.
      const middle = (box.left + box.right) / 2;
      const top = box.top - box.bottom;
      const astray = [...own].filter((place) => {
        const [column, line] = place.split(",").map(Number);
        return column < box.left || column >= middle || line >= top;
      });
      assert.deepEqual(astray, [], `${creature}: ${kind} not over the head`);
      for (const [effect, sign] of Object.entries(EFFECT_SIGNS)) {
        const other = covered(sign, box);
        assert.deepEqual(
          [...own].filter((place) => other.has(place)),
          [],
          `${creature}: ${kind} on ${effect}`,
        );
      }
    }
});
