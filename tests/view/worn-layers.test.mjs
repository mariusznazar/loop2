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
  dressOf("elementalMage", gear, MADE_UP).layers.map(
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
  "no weapon in the hand and a thing in a pocket": [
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

test("a worn breastplate takes the place of the starting clothes of the torso on each character", () => {
  // decision: D-540 "The figure wears the breastplate (D-1021) as it wears the rest of its gear"
  // decision: D-640 "A worn item takes the place of the starting clothes of its gear place and of no other."
  for (const [archetype, who] of [
    ["elementalMage", "mage"],
    ["craftsman", "craftsman"],
  ])
    assert.deepEqual(
      dressOf(archetype, { torso: "breastplate" }).layers.map(
        (layer) => layer.pictures.frames.file,
      ),
      [
        `${who}-body.png`,
        `${who}-start-legs.png`,
        `${who}-breastplate.png`,
        `${who}-start-head.png`,
      ],
    );
});

test("the main hand shows the weapon it holds and nothing else that lies in it", () => {
  // decision: D-540 "Once its own drawing is chosen (D-271), the figure wears, in the scene and in every picture of a player's character that D-272 places, save the one in a window of the tutorial, what the character has on its gear: a hat, a coat, leggings, a shield, a pack on the back and a weapon in the hand, each seen from the moment it is put on until it is taken off or worn out."
  const weaponOf = (gear) => dressOf("craftsman", gear).weapon;
  assert.equal(weaponOf({ mainHand: "spear" }).id, "spear");
  for (const gear of [null, {}, { mainHand: null }, { mainHand: "bandage" }])
    assert.equal(weaponOf(gear), null, JSON.stringify(gear));
});

test("a ready frame of a character with a weapon is the frame without it and the weapon alone", () => {
  for (const mirrored of [false, true]) {
    const bare = readyFrame(dressOf("craftsman", null), 4, mirrored);
    const armed = dressOf("craftsman", { mainHand: "stick" });
    const cells = readyFrame(armed, 4, mirrored);
    const isWeapon = ({ picture }) => picture === armed.weapon.thing.picture;
    assert.equal(cells.filter(isWeapon).length, 1);
    assert.deepEqual(
      cells.filter((cell) => !isWeapon(cell)),
      bare,
    );
  }
});

test("a mirrored ready frame holds the weapon in the mirrored place", () => {
  const armed = dressOf("elementalMage", { mainHand: "stick" });
  const [right, left] = [false, true].map((mirrored) =>
    readyFrame(armed, 0, mirrored).find(
      ({ picture }) => picture === armed.weapon.thing.picture,
    ),
  );
  assert.equal(left.mirrored, true);
  assert.deepEqual([left.x, left.y], [64 - 20 - right.x, right.y]);
});
