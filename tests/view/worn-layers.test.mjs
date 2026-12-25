import assert from "node:assert/strict";
import { test } from "node:test";
import { dressOf, readyFrame } from "../../dist/browser/view/worn-layers.js";

test("a mirrored ready frame mirrors every layer whole in the frame", () => {
  const cells = readyFrame(dressOf("craftsman", null), 2, true);
  assert.ok(cells.length > 0);
  for (const { x, y, turns, mirrored } of cells)
    assert.deepEqual([x, y, turns, mirrored], [0, 0, 0, true]);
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
