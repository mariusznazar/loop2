import assert from "node:assert/strict";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import {
  enterKnowledge,
  understandingCounts,
} from "../../dist/browser/sim/knowledge-seen.js";

/** A state frozen at every depth, so a function that writes to what it was given throws. */
function frozen(value) {
  if (value !== null && typeof value === "object") {
    Object.values(value).forEach(frozen);
    Object.freeze(value);
  }
  return value;
}

/** `state` whose Understanding holds the given lists, the counts left as they stand. */
const knowing = (state, lists) => ({
  ...state,
  understanding: { ...state.understanding, ...lists },
});

test("a new game holds the counts of what its Understanding holds from the start", () => {
  // decision: D-531 "The game state holds, for each of five kinds of things the Understanding records — character skill trees, actions, conditions, items and creatures — how many things of that kind the Understanding held at the player's last entering of the screen Wiedza, and a new game holds the counts of what its Understanding holds from the start."
  // Written out: a new Understanding holds the action „Eksploruj”, the condition „Zawsze” and the archetype
  // of the mage, which has no count (D-531), and nothing else.
  assert.deepEqual(newGame().knowledgeSeen, {
    trees: 0,
    actions: 1,
    conditions: 1,
    items: 0,
    creatures: 0,
  });
});

test("the counts of an Understanding are the lengths of its five counted lists", () => {
  assert.deepEqual(
    understandingCounts({
      trees: ["a", "b", "c"],
      actions: ["explore"],
      conditions: [],
      items: ["stick", "berry"],
      creatures: ["wolf", "fox", "bear", "boar"],
    }),
    { trees: 3, actions: 1, conditions: 0, items: 2, creatures: 4 },
  );
});

test("an entering that finds no list grown hands back the very state it was given", () => {
  // decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)."
  const state = newGame();
  assert.equal(enterKnowledge(state), state);
  const seen = {
    ...newGame(),
    knowledgeSeen: {
      trees: 0,
      actions: 1,
      conditions: 1,
      items: 0,
      creatures: 0,
    },
  };
  assert.equal(enterKnowledge(seen), seen);
});

/** A list of the Understanding longer than the count of a new game, for each kind. */
const GROWN = {
  trees: ["smallItemGathering", "tending"],
  actions: ["explore", "gather"],
  conditions: ["always", "chilled"],
  items: ["stick", "berry"],
  creatures: ["wolf"],
};

for (const [kind, list] of Object.entries(GROWN))
  test(`an entering that finds only the list of ${kind} grown sets every count to the length of its list and changes nothing it was given`, () => {
    // decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)."
    const before = knowing(newGame(), { [kind]: list });
    const state = frozen(structuredClone(before));
    const entered = enterKnowledge(state);
    assert.notEqual(entered, state);
    assert.deepEqual(entered.knowledgeSeen, {
      trees: 0,
      actions: 1,
      conditions: 1,
      items: 0,
      creatures: 0,
      [kind]: list.length,
    });
    assert.deepEqual(state, before);
    assert.deepEqual(
      { ...entered, knowledgeSeen: null },
      { ...before, knowledgeSeen: null },
    );
  });

test("an entering sets the counts of all five counted lists at once, and a second entering hands the state back", () => {
  // decision: D-531 "At each entering of the screen Wiedza the browser view passes that entering to a function of the simulation, which sets each count to the number of things of its kind and leaves the game state as it was where no kind has grown since, so that such an entering sends no save (D-207)."
  const state = knowing(newGame(), {
    trees: ["smallItemGathering", "tending"],
    actions: ["explore", "gather", "chill"],
    conditions: ["always", "chilled"],
    items: ["stick"],
    creatures: ["wolf"],
  });
  const entered = enterKnowledge(state);
  assert.deepEqual(entered.knowledgeSeen, {
    trees: 2,
    actions: 3,
    conditions: 2,
    items: 1,
    creatures: 1,
  });
  assert.equal(enterKnowledge(entered), entered);
});

test("a count above the length of its list is no growth, but a list grown elsewhere resets it to its length", () => {
  const above = {
    ...knowing(newGame(), {}),
    knowledgeSeen: {
      trees: 5,
      actions: 1,
      conditions: 1,
      items: 0,
      creatures: 0,
    },
  };
  assert.equal(enterKnowledge(above), above);
  const grown = knowing(above, { items: ["stick"] });
  assert.deepEqual(enterKnowledge(grown).knowledgeSeen, {
    trees: 0,
    actions: 1,
    conditions: 1,
    items: 1,
    creatures: 0,
  });
});
