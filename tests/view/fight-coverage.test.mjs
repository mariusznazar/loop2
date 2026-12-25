// Every action of a fight and every creature has its movements and pictures, from the game's data alone,
// so that an action or a creature that enters without them is named here (D-720, D-832, D-834).
import assert from "node:assert/strict";
import { test } from "node:test";
import { CREATURE_MOVEMENTS } from "../../dist/browser/sim/data/creature-movements.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { playedMovements } from "../../dist/browser/view/scene-movement.js";
import { choiceOf, COMBAT, FIGHT } from "./fight-kinds.mjs";
import { decodePng } from "./png-pixels.mjs";

/** What a movement shows and at what beat, whatever its name: a copy under another name is the same. */
const shownBy = ({ images, beatMs }) => JSON.stringify([images, beatMs]);

/** The items an action of a fight is done with: those of its targets' property. */
const usedBy = ({ combat, itemTargets }) =>
  [combat.strikes, combat.throws, combat.heals].includes("target")
    ? Object.keys(ITEMS).filter(
        (id) =>
          ITEMS[id][itemTargets.property] !== undefined &&
          (!itemTargets.keptPieceByPiece ||
            ITEMS[id].keeping === "piece-by-piece"),
      )
    : [];

/** The pixels of the drawings of a thing, whatever its identifier and its file. */
const drawingsOf = ({ picture: { file, width }, straight, slanted }) => {
  const { pixels } = decodePng(file);
  return JSON.stringify(
    [straight, slanted].map(({ cell }) =>
      pixels.map((row) => row.slice(cell * width, (cell + 1) * width)),
    ),
  );
};

// invariant: scene-picture-coverage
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

// invariant: scene-picture-coverage
test("an action that strikes, throws or heals has the picture of each thing it is done with in a hand, and no other action holds one", () => {
  // decision: D-720 "The scene shows every action of a fight by a movement of its own and, where the action uses a thing, by that thing held in the hand (D-832), and an action of a fight that uses no thing, as „Kopnij” and „Odskocz”, by a movement alone"
  // decision: D-832 "While it strikes with „Uderz” the character holds in its hand the very weapon it strikes with"
  for (const [kind, action] of COMBAT) {
    const used = usedBy(action);
    assert.deepEqual(choiceOf(kind).held, {}, `${kind} with no target`);
    for (const id of used) {
      assert.ok(Object.hasOwn(THINGS, id), `${id} has no picture in THINGS`);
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

// invariant: scene-picture-coverage
test("each thing an action of a fight is done with has a drawing that no other thing has", () => {
  // decision: D-720 "The game's data name the movement of each action of a fight, a movement for each thing a creature does, a picture of each weapon and a picture of each item worn on the head, the torso, the legs, in the second hand or on the back, and each of these enters the game together with them."
  const used = new Set(COMBAT.flatMap(([, action]) => usedBy(action)));
  assert.ok(used.size > 0, "precondition");
  for (const id of used) {
    const own = drawingsOf(THINGS[id]);
    for (const [other, thing] of Object.entries(THINGS))
      if (other !== id)
        assert.notEqual(drawingsOf(thing), own, `${id} is drawn as ${other}`);
  }
});

// invariant: scene-picture-coverage
test("every creature has a movement for each thing that a creature does or meets in a fight", () => {
  // decision: D-720 "The game's data name the movement of each action of a fight, a movement for each thing a creature does"
  const doings = new Set(
    Object.values(CREATURE_MOVEMENTS).flatMap((rows) => Object.keys(rows)),
  );
  assert.ok(doings.size > 0, "precondition");
  for (const creature of Object.keys(CREATURES))
    for (const doing of doings)
      assert.ok(
        CREATURE_MOVEMENTS[creature]?.[doing]?.images.length > 0,
        `the creature ${creature} has no movement for ${doing}`,
      );
});
