// What the scene shows of „Ugotuj — {potrawa}” and „Ugotuj w garnku — {potrawa}”: the character walks to the
// campfire and faces it, it stirs the pot with the ladle in the movement the data name, and a reading in
// which a cooking took the pieces of the backpack shows no effect of a gathering. Every expected value is
// written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { COOKING_MOVEMENTS } from "../../dist/browser/sim/data/movements-cooking.js";
import { sceneEffect } from "../../dist/browser/view/scene-gathering.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { doing, sent, withRun } from "./scene-timeline-fixture.mjs";

const COOK_DISH = { kind: "cookDish", item: "berrySoup" };
const COOK_POT = { kind: "cookPot", item: "berrySoup" };

const chosen = (action) =>
  chooseMovement(
    MOVEMENTS,
    PLAYS,
    { ...action, target: null },
    "place",
    () => false,
  );

// Catches a cooking that stands where the character stood, away from the fire it cooks at.
test("„Ugotuj” and „Ugotuj w garnku” lead the character to the campfire, facing it", () => {
  // decision: D-318 "With „Ugotuj” and „Ugotuj w garnku” it goes to the place of the campfire too."
  // decision: D-720 "At an action done at the campfire the character faces the campfire"
  for (const action of [COOK_DISH, COOK_POT]) {
    assert.deepEqual(sceneDrawing(doing(action)).mage.goal, {
      kind: "at",
      place: { x: 80, y: 136 },
      faces: "right",
    });
  }
});

// Catches a cooking that plays a movement of its own, or stirs with a ladle a character does not hold.
test("both cookings stir a pot with a ladle in the movement of the cooking", () => {
  for (const action of [COOK_DISH, COOK_POT]) {
    const { movement, held } = chosen(action);
    assert.equal(movement, COOKING_MOVEMENTS.stir);
    assert.deepEqual(held, { near: "ladle", far: "cookingPot" });
  }
});

/** The state with the sticks the character carries. */
const carrying = (stick) => {
  const state = sent();
  const { character } = state.run;
  return withRun(state, {
    character: {
      ...character,
      backpack: { ...character.backpack, stick },
    },
  });
};

const finished = (action) => ({
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action },
});

// Catches a false miss of a gathering where a cooking took the sticks gathered in the same reading.
test("a reading in which a cooking took pieces out of the backpack shows no effect of a gathering", () => {
  const gather = finished({ kind: "gather", resource: "stick" });
  const effect = (events) => sceneEffect(carrying(2), carrying(1), events, 42);
  assert.equal(effect([gather]).kind, "dust", "precondition");
  assert.equal(effect([gather, finished(COOK_DISH)]), null);
  assert.equal(effect([gather, finished(COOK_POT)]), null);
});
