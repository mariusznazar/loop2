// What the scene shows of the work at a furnace: where the craftsman goes, how it moves there and what the
// scene counts as taking pieces out of the backpack or putting pieces in. Every place is written out here,
// in the pixels of the 336 × 152 frame of the scene.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MOVEMENTS, PLAYS } from "../../dist/browser/sim/data/movements.js";
import { sceneEffect } from "../../dist/browser/view/scene-gathering.js";
import { chooseMovement } from "../../dist/browser/view/scene-movement.js";
import { sceneDrawing } from "../../dist/browser/view/scene-picture.js";
import { doing, sent, withRun } from "./scene-timeline-fixture.mjs";

// The furnace stands at the right of the clearing; the craftsman works 43 px to the left of its left edge,
// facing it, with its feet on the ground line 136.
const AT_THE_FURNACE = {
  kind: "at",
  place: { x: 240, y: 136 },
  faces: "right",
};

/** The state with the character a craftsman, in place of the mage. */
const asCraftsman = (state) => ({
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      archetypeId: "craftsman",
    })),
  },
});

const goalOf = (action) => sceneDrawing(asCraftsman(doing(action))).mage.goal;

const chosen = (kind, target = null, phase = "place") =>
  chooseMovement(MOVEMENTS, PLAYS, { kind, target }, phase, () => false);

// Catches the craftsman left where it stood, far from the fire it lights.
// decision: D-720 "At „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of a thing of the furnace the character goes to the furnace, faces it and works there"
test("a craftsman who lights the furnace goes to it and faces it", () => {
  assert.deepEqual(goalOf({ kind: "lightFurnace" }), AT_THE_FURNACE);
});

test("feeding, rekindling, reforging and the making of a sword lead the craftsman to the furnace too", () => {
  // decision: D-318 "At „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of a thing of the furnace it goes to the furnace"
  const actions = [
    { kind: "feedFurnace", item: "stick" },
    { kind: "rekindleFurnace" },
    { kind: "reforge", item: "sword" },
    { kind: "craft", item: "sword" },
  ];
  for (const action of actions)
    assert.deepEqual(goalOf(action), AT_THE_FURNACE, action.kind);
});

// Catches every „Wytwórz” sent to the furnace.
test("the making of a thing that needs no furnace leaves the craftsman where it stands", () => {
  assert.deepEqual(goalOf({ kind: "craft", item: "bandage" }), {
    kind: "stays",
  });
});

test("„Idź — piec” takes the craftsman to the right edge in the ordinary step, empty-handed", () => {
  // decision: D-720 "„Idź — piec” is shown as „Idź — ognisko” is."
  // decision: D-318 "At „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of a thing of the furnace it goes to the furnace, and with „Idź — piec” to the right edge of the scene."
  assert.deepEqual(
    goalOf({ kind: "walkToFurnace" }),
    goalOf({ kind: "walkToCampfire" }),
  );
  for (const phase of ["way", "place"]) {
    const { movement, held } = chosen("walkToFurnace", null, phase);
    assert.equal(movement, MOVEMENTS.run, phase);
    assert.deepEqual(held, {}, phase);
  }
});

test("at the furnace the character strikes a spark, feeds the fire and hammers", () => {
  // decision: D-720 "At „Rozpal — piec”, „Dołóż do pieca”, „Rozdmuchaj — piec”, „Przekuj” and the making of a thing of the furnace the character goes to the furnace, faces it and works there, in a movement and with a thing in the hand that it may share with other actions, such as those of „Wytwórz”"
  const plays = [
    ["lightFurnace", null, MOVEMENTS.strikeOverHearth],
    ["feedFurnace", "stick", MOVEMENTS.feedFire],
    ["rekindleFurnace", null, MOVEMENTS.feedFire],
    ["reforge", "sword", MOVEMENTS.hammer],
  ];
  for (const [kind, target, movement] of plays)
    assert.equal(chosen(kind, target).movement, movement, kind);
  assert.deepEqual(
    chosen("reforge", "sword").held,
    chosen("craft", "sword").held,
  );
});

/** The state with the sticks the character carries. */
const carrying = (state, stick) =>
  withRun(state, {
    character: {
      ...state.run.character,
      backpack: { ...state.run.character.backpack, stick },
    },
  });

const finished = (action) => ({
  kind: "activityFinished",
  minute: 10,
  activity: { kind: "rule", ruleId: 1, action },
});

// Catches a miss shown for a gathering that hit, where the furnace took the piece gathered.
test("a reading in which the furnace took pieces or gave them back shows no effect of a gathering", () => {
  const gather = finished({ kind: "gather", resource: "stick" });
  const effect = (events) =>
    sceneEffect(carrying(sent(), 1), carrying(sent(), 1), events, 42);
  assert.equal(effect([gather]).kind, "dust", "precondition");
  const actions = [
    { kind: "lightFurnace" },
    { kind: "feedFurnace", item: "stick" },
    { kind: "rekindleFurnace" },
    { kind: "reforge", item: "sword" },
  ];
  for (const action of actions)
    assert.equal(effect([gather, finished(action)]), null, action.kind);
});
