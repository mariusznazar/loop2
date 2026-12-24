// The character's movements of a fight as they show: the hands of „Ucisk” and „Załóż”, where a movement
// ends, and the face that stays free (D-720, D-832). Their coverage is in `fight-coverage.test.mjs`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import { playedMovements } from "../../dist/browser/view/scene-movement.js";
import { choiceOf, COMBAT, FIGHT } from "./fight-kinds.mjs";
import { decodePng } from "./png-pixels.mjs";

/** A thing for every item, so that what a hand is given shows also for an item with no picture yet. */
const EVERY_THING = Object.fromEntries(
  Object.keys(ITEMS).map((id) => [id, {}]),
);

test("„Ucisk” with an item that has no picture plays its movement with an empty hand", () => {
  // decision: D-832 "A thing of „Ucisk” whose picture the game's data do not hold leaves the hand empty, and the movement plays all the same."
  const drawn = choiceOf("pressure", "bandage", EVERY_THING);
  const undrawn = choiceOf("pressure", "bandage", {});
  assert.equal(undrawn.movement.kind, "described");
  assert.equal(undrawn.movement, drawn.movement);
  assert.deepEqual(undrawn.held, {});
});

test("„Załóż” looks the same whatever it puts on and holds no weapon", () => {
  // decision: D-720 "One action a fight holds departs from this: at „Załóż” the character draws a belt round its waist and buckles it, in a fight as outside it, and that movement and the belt in its hands are the same whatever it puts on."
  // decision: D-832 "At „Załóż” in a fight the character holds no weapon, whatever it puts on."
  const any = choiceOf("equip", null, EVERY_THING);
  for (const held of Object.values(any.held))
    assert.equal(ITEMS[held]?.weapon, undefined, held);
  for (const id of Object.keys(ITEMS))
    assert.deepEqual(choiceOf("equip", id, EVERY_THING), any, id);
});

test("a movement of an action of a fight plays once and ends where the character stands", () => {
  for (const [kind] of COMBAT) {
    const { images, repeats } = choiceOf(kind).movement;
    assert.equal(repeats, false, kind);
    const { forward, up } = images.at(-1).shift ?? { forward: 0, up: 0 };
    assert.deepEqual([forward, up], [0, 0], kind);
  }
});

// The colours of a face in the three drawings of each head: the skin, the eyes and, on the craftsman,
// the beard. The face is where a head shows these colours.
const FACE = new Set([
  // skin
  "219,165,131",
  "240,198,164",
  // eyes
  "43,28,36",
  // beard
  "163,165,171",
  "205,207,210",
  "236,237,237",
]);

/** The filled pixels of a layer, as `x,y` of the frame, with the colour of each; `sheets` keeps what is read. */
function filled({ picture, cell, x, y, turns, mirrored }, sheets) {
  const { file, width, height } = picture;
  assert.equal(mirrored, false, "precondition: a figure facing right");
  if (!sheets.has(file)) sheets.set(file, decodePng(file).pixels);
  const pixels = sheets.get(file);
  const found = new Map();
  for (let row = 0; row < height; row++)
    for (let column = 0; column < width; column++) {
      const [r, g, b, a] = pixels[row][cell * width + column];
      if (a === 0) continue;
      const [right, down] = [
        [column, row],
        [row, width - 1 - column],
        [width - 1 - column, height - 1 - row],
        [height - 1 - row, column],
      ][turns];
      found.set(`${x + right},${y + down}`, `${r},${g},${b}`);
    }
  return found;
}

test("neither a hand nor the thing in it covers the face in a fight", () => {
  // decision: D-832 "Neither the hand nor the thing in it covers the face of the character."
  const played = playedMovements(MOVEMENTS, PLAYS).filter(({ by }) =>
    by.some(({ kind }) => FIGHT.includes(kind)),
  );
  const sheets = new Map();
  for (const [character, figure] of Object.entries(ARCHETYPE_FIGURES)) {
    const heads = new Set(
      Object.values(figure.parts.head).map(({ cell }) => cell),
    );
    for (const { id, movement, held } of played)
      movement.images.forEach((image, index) => {
        const layers = figureLayers(figure, image, held, THINGS, "right");
        const at = layers.findIndex(
          ({ picture, cell }) =>
            picture === figure.parts.head.level.picture && heads.has(cell),
        );
        const face = [...filled(layers[at], sheets)]
          .filter(([, colour]) => FACE.has(colour))
          .map(([place]) => place);
        assert.ok(face.length > 0, `precondition: ${character} has a face`);
        const above = new Set(
          layers
            .slice(at + 1)
            .flatMap((layer) => [...filled(layer, sheets).keys()]),
        );
        const covered = face.filter((place) => above.has(place));
        assert.deepEqual(
          covered,
          [],
          `${character}, ${id}, image ${index}, ${JSON.stringify(held)}`,
        );
      });
  }
});
