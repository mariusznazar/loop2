// The character's movements of a fight, from the game's data alone, so that an action of a fight or an item
// that enters with no movement is named here (D-720, D-832, D-833).
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { figureLayers } from "../../dist/browser/view/scene-figure.js";
import {
  chooseMovement,
  playedMovements,
} from "../../dist/browser/view/scene-movement.js";
import { decodePng } from "./png-pixels.mjs";

const STATES = ["hitTaken", "hitHeldOff", "readiness"];
const COMBAT = Object.entries(ACTIONS).filter(
  ([, { combat }]) => combat !== undefined,
);
/** Every action a fight can hold: its own and those it takes from outside it, as „Załóż”. */
const HELD_IN_FIGHT = Object.keys(ACTIONS).filter(
  (kind) => ACTIONS[kind].combat !== undefined || ACTIONS[kind].alsoInCombat,
);
const FIGHT = [...HELD_IN_FIGHT, ...STATES];

/** A thing for every item, so that what a hand is given shows also for an item with no picture yet. */
const EVERY_THING = Object.fromEntries(
  Object.keys(ITEMS).map((id) => [id, {}]),
);

const choiceOf = (kind, target = null, things = EVERY_THING) =>
  chooseMovement(
    MOVEMENTS,
    PLAYS,
    { kind, target },
    "place",
    () => false,
    things,
  );

/** What a movement shows and at what beat, whatever its name: a copy under another name is the same. */
const shownBy = ({ images, beatMs }) => JSON.stringify([images, beatMs]);

/** The items an action of a fight is done with: those of its targets' property. */
const usedBy = ({ combat, itemTargets }) =>
  combat.strikes === "target" || combat.heals === "target"
    ? Object.keys(ITEMS).filter(
        (id) => ITEMS[id][itemTargets.property] !== undefined,
      )
    : [];

test("every action and every state of a fight has a movement of its own, which no other doing plays", () => {
  // decision: D-720 "The scene shows every action of a fight by a movement of its own"
  // decision: D-833 "A creature's bite that takes no health looks different in the scene from one that takes health, and the character has one movement for a blow it takes and another for a blow that takes it no health."
  assert.ok(COMBAT.length > 0, "precondition");
  const taken = new Map();
  for (const { movement, by } of playedMovements(MOVEMENTS, PLAYS))
    for (const { kind } of by) {
      const kinds = taken.get(shownBy(movement)) ?? new Set();
      taken.set(shownBy(movement), kinds.add(kind));
    }
  for (const kind of FIGHT) {
    const { movement } = choiceOf(kind);
    assert.equal(movement.kind, "described", `${kind} has no movement`);
    assert.deepEqual([...taken.get(shownBy(movement))], [kind]);
  }
});

test("an action that strikes or heals has the thing it is done with in a hand, and no other action holds one", () => {
  // decision: D-832 "While it strikes with „Uderz” the character holds in its hand the very weapon it strikes with"
  for (const [kind, action] of COMBAT) {
    const used = usedBy(action);
    assert.deepEqual(choiceOf(kind).held, {}, `${kind} with no target`);
    for (const id of used) {
      const { held, movement } = choiceOf(kind, id);
      const hands = Object.keys(held);
      assert.deepEqual(Object.values(held), [id], `${kind} with ${id}`);
      assert.ok(
        movement.images.some(({ things }) => things?.[hands[0]] !== undefined),
        `${kind} shows ${id} in no image`,
      );
    }
    if (used.length === 0) assert.deepEqual(choiceOf(kind).movement.holds, {});
  }
});

test("„Ucisk” with an item that has no picture plays its movement with an empty hand", () => {
  // decision: D-832 "A thing of „Ucisk” whose picture the game's data do not hold leaves the hand empty, and the movement plays all the same."
  const drawn = choiceOf("pressure", "bandage");
  const undrawn = choiceOf("pressure", "bandage", {});
  assert.equal(undrawn.movement.kind, "described");
  assert.equal(undrawn.movement, drawn.movement);
  assert.deepEqual(undrawn.held, {});
});

test("„Załóż” looks the same whatever it puts on and holds no weapon", () => {
  // decision: D-720 "One action a fight holds departs from this: at „Załóż” the character draws a belt round its waist and buckles it, in a fight as outside it, and that movement and the belt in its hands are the same whatever it puts on."
  // decision: D-832 "At „Załóż” in a fight the character holds no weapon, whatever it puts on."
  const any = choiceOf("equip");
  for (const held of Object.values(any.held))
    assert.equal(ITEMS[held]?.weapon, undefined, held);
  for (const id of Object.keys(ITEMS))
    assert.deepEqual(choiceOf("equip", id), any, id);
});

test("a movement of an action of a fight plays once and ends where the character stands", () => {
  for (const [kind] of COMBAT) {
    const { images, repeats } = choiceOf(kind).movement;
    assert.equal(repeats, false, kind);
    const { forward, up } = images.at(-1).shift ?? { forward: 0, up: 0 };
    assert.deepEqual([forward, up], [0, 0], kind);
  }
});

// The skin of each head in its three drawings; the face is where a head shows these colours.
const SKIN = new Set(["219,165,131", "240,198,164"]);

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
          .filter(([, colour]) => SKIN.has(colour))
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
