// The pick of the lantern's actions in the rule panel (D-560, D-479, D-992): in a map run „Rozpal
// latarenką — ognisko” stands greyed with „robi to kucharz” for the mage and open for the craftsman and
// the cook; „Wytwórz — Latarenka” stands greyed with „robi to mag” for the craftsman and open for the
// mage. A camp program names no character and so shows neither reason. The expected values are written
// out from the data: the lighting with the lantern is the cook's and the craftsman's (no nature energy),
// the making of the lantern is the mage's (the skill „Rzucanie czaru Płomyk”).
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, send } from "../../dist/browser/sim/game.js";
import {
  actionPickGroups,
  actionTargetStep,
} from "../../dist/browser/view/rule-picks.js";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** The state of a map run of Las going on for a character of `archetype`. */
function inForestAs(archetype) {
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    archetype,
  ).state;
  return send(team, { mapId: "forest", characterId: 1 }, 0).state;
}

/** The cell of a kind in the pick of actions, flat over the groups of the program. */
function actionCell(state, kind, programKind = "map") {
  return actionPickGroups(state, { kind: "explore" }, programKind)
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === kind);
}

/** The cell of a target in the second step of an action's pick. */
function targetCell(state, action, item) {
  const step = actionTargetStep(state, action);
  assert.equal(step.takesTarget, true, `${action.kind} takes a target`);
  return step.cells.find((cell) => cell.value === item);
}

test("in a map run of a mage „Rozpal latarenką — ognisko” stands greyed with „robi to kucharz”", () => {
  const cell = actionCell(inForestAs("elementalMage"), "lanternCampfire");
  assert.ok(
    cell,
    "the cell of „Rozpal latarenką — ognisko” stands in the pick",
  );
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, "robi to kucharz");
});

test("in a map run of a craftsman „Rozpal latarenką — ognisko” stands open", () => {
  const cell = actionCell(inForestAs("craftsman"), "lanternCampfire");
  assert.ok(
    cell,
    "the cell of „Rozpal latarenką — ognisko” stands in the pick",
  );
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("in a map run of a cook „Rozpal latarenką — ognisko” stands open", () => {
  const cell = actionCell(inForestAs("cook"), "lanternCampfire");
  assert.ok(
    cell,
    "the cell of „Rozpal latarenką — ognisko” stands in the pick",
  );
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("in a map run of a craftsman „Wytwórz — Latarenka” stands greyed with „robi to mag”", () => {
  const state = inForestAs("craftsman");
  const cell = targetCell(state, { kind: "craft", item: "lantern" }, "lantern");
  assert.ok(cell, "„Latarenka” stands among the targets of „Wytwórz”");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, "robi to mag");
});

test("in a map run of a mage „Wytwórz — Latarenka” stands open", () => {
  const state = inForestAs("elementalMage");
  const cell = targetCell(state, { kind: "craft", item: "lantern" }, "lantern");
  assert.ok(cell, "„Latarenka” stands among the targets of „Wytwórz”");
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("in a camp program „Rozpal latarenką — ognisko” shows neither „robi to” nor any reason", () => {
  // The camp program names no character, so no archetype's reason stands on the cell (D-289).
  const state = { ...newKnowingGame(), understanding: fullUnderstanding() };
  const cell = actionCell(state, "lanternCampfire", "camp");
  assert.ok(
    cell,
    "the cell of „Rozpal latarenką — ognisko” stands in the camp's pick",
  );
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});
