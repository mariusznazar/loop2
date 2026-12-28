// The actions and the conditions of the furnace in the rule panel's picks: what the two conditions suggest,
// who sees the work of the furnace greyed, the prices at the cells and the targets, and the notes under
// the targets of „Dołóż do pieca”. The picks ask for no map with a furnace.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import { suggestedBy } from "../../dist/browser/view/action-suggestion.js";
import {
  actionPickGroups,
  actionTargetStep,
} from "../../dist/browser/view/rule-picks.js";
import {
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** A map run of Las for a new character, a mage unless `archetype` names another. */
function inForest(...archetype) {
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    ...archetype,
  ).state;
  return send(team, { mapId: "forest", characterId: 1 }, 0).state;
}

/** `state` with the character of its map run changed by `changes`; `state` stays unchanged. */
function withCharacter(state, changes) {
  const character = { ...state.run.character, ...changes };
  return { ...state, run: { ...state.run, character } };
}

function cellOf(state, kind) {
  return actionPickGroups(state, { kind: "explore" })
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === kind);
}

function targetOf(state, action) {
  return actionTargetStep(state, action).cells.find(
    (cell) => cell.value === action.item,
  );
}

test("the two conditions of the furnace suggest the group „Ogień” as those of the campfire do", () => {
  const state = inForest("craftsman");
  const fire = { open: "fire" };
  for (const condition of [
    { kind: "furnaceLeftBelow", value: 20 },
    { kind: "campfireLeftBelow", value: 20 },
    { kind: "awayFromFurnace" },
    { kind: "awayFromFurnace", opposite: true },
    { kind: "awayFromCampfire" },
    { kind: "awayFromCampfire", opposite: true },
  ])
    assert.deepEqual(
      suggestedBy(state, condition),
      fire,
      JSON.stringify(condition),
    );
  for (const kind of ["furnaceLeftBelow", "campfireLeftBelow"])
    assert.equal(
      suggestedBy(state, { kind, value: 20, opposite: true }),
      null,
      kind,
    );
});

// Breaks: the walk to the furnace closed to the mage, or its work open to it.
test("the mage sees the work of the furnace greyed with „robi to rzemieślnik” and walks to it itself", () => {
  const state = inForest();
  for (const kind of [
    "lightFurnace",
    "feedFurnace",
    "rekindleFurnace",
    "reforge",
  ])
    assert.equal(cellOf(state, kind).reason, "robi to rzemieślnik", kind);
  assert.equal(cellOf(state, "walkToFurnace").greyed, false);
});

test("the craftsman sees the two actions of the furnace's branches greyed until the branch is bought", () => {
  const state = inForest("craftsman");
  for (const kind of ["rekindleFurnace", "reforge"])
    assert.equal(cellOf(state, kind).reason, "gałąź niewykupiona", kind);
  for (const kind of ["walkToFurnace", "lightFurnace", "feedFurnace"])
    assert.equal(cellOf(state, kind).greyed, false, kind);
});

// Breaks: a price of the furnace that follows the branches of the campfire's fire.
test("„Rozpal — piec” and „Rozdmuchaj — piec” show their prices at their cells, „Sucha hubka” and „Oszczędne krzesanie” changing nothing", () => {
  // decision: D-999 "„Rozpal — piec (2 patyki, 1 użycie krzesiwa)” and „Rozdmuchaj — piec (2 patyki)” show their price as D-363 gives, the first the same for a character with „Oszczędne krzesanie” or „Sucha hubka”, which do nothing at a furnace (D-994)."
  const plain = inForest("craftsman");
  const skilled = withCharacter(plain, {
    skills: {
      fireStriking: { practice: 0, ranks: { dryTinder: 1, slowFlint: 1 } },
    },
  });
  for (const state of [plain, skilled]) {
    assert.equal(
      cellOf(state, "lightFurnace").label,
      "Rozpal — piec (2 patyki, 1 użycie krzesiwa)",
    );
    assert.equal(
      cellOf(state, "rekindleFurnace").label,
      "Rozdmuchaj — piec (2 patyki)",
    );
    assert.equal(cellOf(state, "feedFurnace").label, "Dołóż do pieca");
  }
});

test("a target of „Dołóż do pieca”, „Przekuj” and „Wytwórz — miecz” shows the price of the action with it", () => {
  // decision: D-999 "The target gives the price of „Dołóż do pieca — Patyk (1 patyk)”, of „Przekuj — Miecz (1 miecz)” and of „Wytwórz — Miecz (6 rud, 1 sznur)”."
  const state = inForest("craftsman");
  for (const [kind, item, label] of [
    ["feedFurnace", "stick", "Patyk (1 patyk)"],
    ["reforge", "sword", "Miecz (1 miecz)"],
    ["craft", "sword", "Miecz (6 rud, 1 sznur)"],
  ])
    assert.equal(targetOf(state, { kind, item }).label, label, kind);
});

test("a fuel of „Dołóż do pieca” carries the note of what the backpack holds, as one of „Zasil” does", () => {
  // decision: D-306 "In the second step of the pick of an action each target that may be picked stands with a note under its name of what the map run holds of it"
  const state = inForest("craftsman");
  const held = withCharacter(state, {
    backpack: { ...state.run.character.backpack, stick: 3 },
  });
  for (const kind of ["feedFurnace", "feedCampfire"]) {
    assert.equal(
      targetOf(held, { kind, item: "stick" }).note,
      "3 w plecaku",
      kind,
    );
    assert.equal(
      targetOf(held, { kind, item: "firewood" }).note,
      "brak w plecaku — reguła poczeka",
      kind,
    );
  }
});
