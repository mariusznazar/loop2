// Which character of the camp picture a press takes and how the choice goes on (D-1691). The
// distances are written out from the box of a standing figure, 32 wide and 34 high over its line.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CAMP_SITTING } from "../../dist/browser/sim/data/camp-scene.js";
import {
  keptChoice,
  pressedCharacter,
  steppedChoice,
} from "../../dist/browser/view/camp-choice.js";

const STANDING = { kind: "described" };
/** A figure standing at 100, 100: its box goes from 84 to 116 across and from 66 to 100 down. */
const figure = (id, x = 100, y = 100, movement = STANDING) => ({
  id,
  x,
  y,
  movement,
});
const press = (x, y, figures, scale = 1) =>
  pressedCharacter({ x, y }, figures, scale);

const DISTANCES = [
  ["24 pixels beside the figure", 140, 80, 1, 1],
  ["25 pixels beside the figure", 141, 80, 1, null],
  ["24 pixels above it", 100, 42, 1, 1],
  ["25 pixels above it", 100, 41, 1, null],
  ["a corner just over 24 pixels away", 133, 117, 1, null],
  ["12 pixels of the drawing drawn twice", 128, 80, 2, 1],
  ["13 pixels of the drawing drawn twice", 129, 80, 2, null],
];

for (const [where, x, y, scale, taken] of DISTANCES)
  test(`a press ${where} takes ${taken === null ? "nobody" : "the character"}`, () => {
    // decision: D-1691 "A click or a touch takes the nearest character, at most 24 px of the page from its figure, and does nothing farther than that, on the campfire, the log and the chest too."
    assert.equal(press(x, y, [figure(1)], scale), taken);
  });

// A sitting figure reaches 31 pixels up, so its box starts at 69.
test("the box of a sitting character is lower than that of a standing one", () => {
  const seated = [figure(1, 100, 100, CAMP_SITTING)];
  assert.equal(press(100, 45, seated), 1);
  assert.equal(press(100, 44, seated), null);
});

test("a press takes the nearer of two characters", () => {
  const two = [figure(1), figure(2, 160)];
  assert.equal(press(128, 80, two), 1);
  assert.equal(press(132, 80, two), 2);
});

// Catches a press on two figures that takes the one drawn behind.
test("of two figures under one point the one in front is taken, in either order", () => {
  const back = figure(1, 100, 100);
  const front = figure(2, 110, 110);
  assert.equal(press(105, 90, [back, front]), 2);
  assert.equal(press(105, 90, [front, back]), 2);
  assert.equal(press(105, 90, [figure(3), figure(4)]), 4);
});

test("a press with nobody on the picture takes nobody", () => {
  assert.equal(press(100, 100, []), null);
});

test("„‹” and „›” go through the camp in the order of the team, round and round", () => {
  // decision: D-1691 "A click or a touch on a character on the camp picture (D-1690) shows its close-up, to the right of the picture in the computer layout and under it in the phone layout: a part of the picture about 84 × 51 pixels of its drawing, drawn at four times those pixels, 336 × 204 px at a page area 360 px wide too, which follows the character, with its name, its archetype, the line „W obozie …” of its card (D-447), „‹” and „›” to the previous and the next character at the camp in the order of the tab „Drużyna” (D-54), round and round, the link „Postać →” to its screen Postać and, in the phone layout, „✕”."
  assert.equal(steppedChoice([1, 3, 4], 1, 1), 3);
  assert.equal(steppedChoice([1, 3, 4], 4, 1), 1);
  assert.equal(steppedChoice([1, 3, 4], 1, -1), 4);
});

// Each row: the case, the chosen one, the team before, who is at the camp, the choice of the
// computer layout and that of the phone layout.
const KEPT = [
  ["an entering", null, [], [2, 3], 2, null],
  ["a chosen one that stays", 3, [1, 2, 3], [1, 3], 3, 3],
  ["a chosen one that leaves", 2, [1, 2, 3], [1, 3], 3, null],
  ["the last one leaving", 3, [1, 2, 3], [1, 2], 1, null],
  ["two leaving at once", 2, [1, 2, 3, 4], [1, 4], 4, null],
  ["a leaving as a new one comes", 2, [1, 2], [1, 3], 3, null],
  ["one no longer in the team", 2, [1, 2, 3], [1, 3], 3, null],
  ["the only one leaving", 1, [1], [], null, null],
  ["one that comes to an empty camp", null, [1], [1], 1, null],
  ["an empty camp", null, [1], [], null, null],
];

for (const [what, chosen, before, atCamp, computer, phone] of KEPT)
  test(`${what} leaves the choice of the computer at ${computer} and that of the phone at ${phone}`, () => {
    // decision: D-1691 "Where the chosen character leaves the camp, the close-up of the computer layout passes to the next one and that of the phone layout closes."
    // decision: D-1691 "Where somebody then comes back, the computer layout shows that character at once and the phone layout stays closed."
    assert.equal(keptChoice(chosen, before, atCamp, false), computer);
    assert.equal(keptChoice(chosen, before, atCamp, true), phone);
  });
