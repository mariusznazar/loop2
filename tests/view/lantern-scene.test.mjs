// What the scene shows of „Rozpal latarenką — ognisko”: the movement of striking over a hearth with the
// lantern in place of the steel, the way to the campfire and the pieces the end takes out of the
// backpack. Every expected value is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { sceneEffect } from "../../dist/browser/view/scene-gathering.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { doing, sent, withRun } from "./scene-timeline-fixture.mjs";

const LIGHT = { kind: "lanternCampfire" };

const chosen = (kind) =>
  chooseMovement(
    MOVEMENTS,
    PLAYS,
    { kind, target: null },
    "place",
    () => false,
  );

// Catches a lighting that only stands, or that strikes with the steel a character without one has not.
test("„Rozpal latarenką” moves as „Skrzesaj” does, with the lantern in the near hand in place of the steel", () => {
  const { movement, held } = chosen("lanternCampfire");
  assert.equal(movement, MOVEMENTS.strikeOverHearth);
  assert.deepEqual(held, { near: "lantern", far: "dryGrass" });
  assert.deepEqual(chosen("flintCampfire").held, {
    near: "fireSteel",
    far: "dryGrass",
  });
});

test("the lantern is held in a drawing of its own, straight and slanted", () => {
  const { picture, straight, slanted } = THINGS.lantern ?? {};
  assert.deepEqual(
    [picture?.file, picture?.width, picture?.height, picture?.frames],
    ["held-lantern.png", 14, 13, 2],
  );
  assert.deepEqual([straight.cell, slanted.cell], [0, 1]);
});

// Catches the character left where it stood, far from the hearth it lights.
test("„Rozpal latarenką” leads the character to the campfire, facing it", () => {
  // decision: D-318 "So it does with „Rozpal latarenką — ognisko”."
  // decision: D-318 "The character walks to the place its current action leads it to"
  assert.deepEqual(sceneDrawing(doing(LIGHT)).mage.goal, {
    kind: "at",
    place: { x: 80, y: 136 },
    faces: "right",
  });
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

// Catches a false miss of a gathering where the lighting took the sticks gathered in the same reading.
test("a reading in which the lighting with the lantern took sticks shows no effect of a gathering", () => {
  const gather = finished({ kind: "gather", resource: "stick" });
  const effect = (events) => sceneEffect(carrying(2), carrying(1), events, 42);
  assert.equal(effect([gather]).kind, "dust", "precondition");
  assert.equal(effect([gather, finished(LIGHT)]), null);
});
