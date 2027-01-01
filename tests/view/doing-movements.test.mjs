// The movement and the held thing of each action that is neither of a fight nor a gathering, from the
// game's data alone, so that an action that enters without them is named here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import {
  chooseMovement,
  movementLength,
} from "../../dist/browser/view/scene-movement.js";

const GATHERINGS = ["gather", "patrol"];
const actions = Object.keys(ACTIONS).filter(
  (kind) => ACTIONS[kind].combat === undefined && !GATHERINGS.includes(kind),
);

const chosen = (kind, target = null, phase = "place") =>
  chooseMovement(MOVEMENTS, PLAYS, { kind, target }, phase, () => false);

/** The actions whose movement is described, every other going by a sheet of the character. */
const described = actions.filter(
  (kind) => chosen(kind).movement.kind === "described",
);

// invariant: scene-picture-coverage
test("every action outside a fight and gathering has a movement of the data and does not merely stand", () => {
  // decision: D-720 "Outside a fight the scene shows every action but „Zbierz” and „Obchód” by a movement"
  assert.ok(actions.length > 0, "precondition");
  for (const kind of actions)
    assert.notEqual(
      chosen(kind).movement,
      MOVEMENTS.stand,
      `the action ${kind} has no movement in the scene; ` +
        'the section "Movements" of the skill loop2-scene-art says how to add one',
    );
});

test("the image an action stands on under reduced motion shows every thing the character holds", () => {
  for (const kind of actions) {
    const { movement, held } = chosen(kind);
    const { things = {} } = movement.images?.[movement.still] ?? {};
    const shown = Object.keys(things).map((hand) => held[hand]);
    for (const thing of Object.values(held).filter(Boolean))
      assert.ok(shown.includes(thing), `${kind}: ${thing}`);
  }
});

test("every movement of an action outside a fight and gathering moves the figure by whole pixels", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone"
  const shifts = described.flatMap((kind) =>
    chosen(kind).movement.images.flatMap(({ shift = {} }, index) =>
      Object.entries(shift).map(([way, by]) => ({ kind, index, way, by })),
    ),
  );
  assert.ok(shifts.length > 0, "precondition");
  for (const { kind, index, way, by } of shifts)
    assert.ok(Number.isInteger(by), `${kind}, image ${index}: ${way} ${by}`);
});

test("„Wyrzuć” and „Załóż” show whole within the second they take at 1×, and only „Załóż” does not repeat", () => {
  // decision: D-720 "Outside a fight a movement that repeats keeps its own beat at every pace"
  for (const kind of ["drop", "equip"])
    assert.ok(movementLength(chosen(kind).movement) <= 1000, kind);
  assert.deepEqual(
    described.filter((kind) => !chosen(kind).movement.repeats),
    ["equip"],
  );
});

test("„Wędruj”, „Idź” and the walks to a fire and to those fed go in one movement on the way and on in place at the edge", () => {
  // decision: D-720 "At an action done at the campfire the character faces the campfire, and at „Eksploruj”, „Wędruj”, „Idź” and „Idź — ognisko” it faces right once it stands at the right edge, where at the last three it walks on in place for as long as the action lasts"
  // decision: D-720 "„Idź — piec” is shown as „Idź — ognisko” is."
  // decision: D-720 "„Idź — podopieczni” and „Idź — obóz” are shown as „Idź — ognisko” is."
  for (const kind of [
    "wander",
    "walkTo",
    "walkToCampfire",
    "walkToFurnace",
    "walkToWanderers",
    "walkToCamp",
  ])
    assert.equal(
      chosen(kind, null, "way").movement,
      chosen(kind).movement,
      kind,
    );
});

test("„Idź” and „Idź — ognisko” go in the ordinary step with no prop in the hands", () => {
  // decision: D-720 "At „Idź” and „Idź — ognisko” the character goes in its ordinary step, with no prop in its hands"
  for (const kind of [
    "walkTo",
    "walkToCampfire",
    "walkToFurnace",
    "walkToWanderers",
    "walkToCamp",
  ])
    for (const phase of ["way", "place"]) {
      const { movement, held } = chosen(kind, null, phase);
      assert.equal(movement, MOVEMENTS.run, `${kind}, ${phase}`);
      assert.deepEqual(held, {}, `${kind}, ${phase}`);
    }
});

test("„Opatrz” holds a poultice where the item is one, and a bandage otherwise", () => {
  // decision: D-720 "Where one of these actions has a prop, the prop is held in the hand and does not tell which item is its target; only at „Opatrz” and „Naostrz” does it differ with the item"
  const holds = (item) =>
    Object.values(chosen("tend", item).held).filter(Boolean);
  assert.deepEqual(holds("bandage"), ["bandage"]);
  assert.deepEqual(holds("poultice"), ["poultice"]);
  assert.deepEqual(
    actions.filter((kind) => PLAYS[kind]?.targets !== undefined),
    ["tend", "sharpen"],
  );
});

// Catches a portion handed over in a movement that holds nothing, or a prop that changes with the food.
test("„Nakarm” hands the portion over in the movement of „Zasil”, the same whatever the food", () => {
  // decision: D-720 "At „Nakarm” the character stands at those fed, faces them and hands the portion over, in a movement it may share."
  for (const food of ["berry", "mushroomsWithBerries"]) {
    const { movement, held } = chosen("feed", food);
    assert.equal(movement, chosen("feedCampfire").movement, food);
    assert.deepEqual(held, { near: "berryBite" }, food);
  }
});

// Catches the pickaxe sharpened as a hatchet, or a whetstone taken from the other hand.
test("„Naostrz” sharpens the pickaxe in the movement of the hatchet, with the whetstone in the other hand", () => {
  const hatchet = chosen("sharpen", "stoneHatchet");
  const pickaxe = chosen("sharpen", "pickaxe");
  assert.equal(pickaxe.movement, hatchet.movement);
  assert.deepEqual(hatchet.held, { near: "hatchet", far: "whetstone" });
  assert.deepEqual(pickaxe.held, { near: "pickaxe", far: "whetstone" });
});

// Catches extraction done with a hammer or over a block of wood, or with its back to the rock.
// decision: D-720 "„Odłup” and „Rozłup” are such actions, done at the prop of their material, which the character faces and works at with the pickaxe of its main hand."
test("„Odłup” and „Rozłup” swing the pickaxe as „Wytwórz” swings its hammer, facing the ore", () => {
  const craft = chosen("craft").movement;
  for (const kind of ["chip", "split"]) {
    const { movement, held, turnsToProp } = chosen(kind, "ore");
    assert.deepEqual(held, { near: "pickaxe" }, kind);
    assert.equal(turnsToProp, true, kind);
    assert.deepEqual(
      [movement.images, movement.beatMs, movement.repeats],
      [craft.images, craft.beatMs, craft.repeats],
      kind,
    );
  }
});
