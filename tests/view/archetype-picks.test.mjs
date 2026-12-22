// The picks of the rule panel's editing in a map run of a craftsman: the actions and the targets the
// Understanding knows and the craftsman does not learn stand greyed with „robi to mag” (D-289), and the
// first target a verb writes into a rule is one that is not greyed (D-289, D-290). The expected values
// are written out from the data: the spells „Otul” and „Wyczuj” (`wrap`, `sense`) are the mage's, „Tłuk”
// (`club`) is a target of „Wytwórz” that only the mage's „Wytwarzanie prostych narzędzi” opens, „Napraw”
// (`repair`) takes only things of that skill, and „Opatrunek” (`bandage`) is a target the craftsman's
// „Opatrywanie małych ran” opens. Outside a map run the picks follow the editor's offer.
import assert from "node:assert/strict";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import {
  actionPickGroups,
  actionTargetStep,
} from "../../dist/browser/view/rule-picks.js";
import {
  offeredResources,
  switchItems,
  withActionKind,
} from "../../dist/browser/view/program-editor.js";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "../sim/understanding-fixture.mjs";

/** The state of a knowing game with a map run of Las going on for a character of `archetype`. */
function inForestAs(archetype) {
  const team = createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ola",
    archetype,
  ).state;
  return send(team, { mapId: "forest", characterId: 1 }, 0).state;
}

/** The cell of a kind in the pick of actions, flat over the six groups. */
function actionCell(state, kind) {
  return actionPickGroups(state, { kind: "explore" })
    .flatMap((group) => group.cells)
    .find((cell) => cell.value === kind);
}

/** The cell of a target in the second step of an action's pick. */
function targetCell(state, action, item) {
  const step = actionTargetStep(state, action);
  assert.equal(step.takesTarget, true, `${action.kind} takes a target`);
  return step.cells.find((cell) => cell.value === item);
}

test("in a map run of a craftsman the spell „Otul” stands greyed with „robi to mag” in the group of spells", () => {
  // decision: D-289 "In a map run an action or a target that the archetype of the map run's character does not teach stands greyed with „robi to {archetyp}”, {archetyp} being the word by which the archetype that teaches it stands in the game's sentences, as „robi to mag”"
  const state = inForestAs("craftsman");
  const cell = actionCell(state, "wrap");
  assert.ok(cell, "the cell of „Otul” stands in the pick");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, "robi to mag");
  const spells = actionPickGroups(state, { kind: "explore" }).find(
    (group) => group.id === "spells",
  );
  assert.ok(spells.cells.some((each) => each.value === "wrap"));
});

test("in a map run of a craftsman the spell „Wyczuj” stands greyed with „robi to mag”, before any other reason", () => {
  // "robi to" stands before every other reason of the cell (D-289).
  const cell = actionCell(inForestAs("craftsman"), "sense");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, "robi to mag");
});

test("in a map run of a craftsman „Wytwórz” stands open, with „Opatrunek” open and „Tłuk” greyed with „robi to mag”", () => {
  // decision: D-289 "The cell of an action that takes an item as its target stands greyed so only where the archetype teaches the action with no target of the game's data; where it teaches the action with any, the cell stays open and the single targets it does not teach stand greyed so."
  const state = inForestAs("craftsman");
  assert.equal(actionCell(state, "craft").greyed, false);
  const bandage = targetCell(
    state,
    { kind: "craft", item: "bandage" },
    "bandage",
  );
  assert.equal(bandage.greyed, false);
  const club = targetCell(state, { kind: "craft", item: "bandage" }, "club");
  assert.ok(club, "„Tłuk” stands among the targets of „Wytwórz”");
  assert.equal(club.greyed, true);
  assert.equal(club.reason, "robi to mag");
});

test("in a map run of a craftsman „Napraw” stands greyed as a whole with „robi to mag”", () => {
  // The craftsman's „Napraw” is a whole action that only the mage teaches, so the cell is greyed as a whole.
  // decision: D-289 "The cell of an action that takes an item as its target stands greyed so only where the archetype teaches the action with no target of the game's data; where it teaches the action with any, the cell stays open and the single targets it does not teach stand greyed so."
  const cell = actionCell(inForestAs("craftsman"), "repair");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, "robi to mag");
});

test("in a map run of a mage no cell of the mage's own actions carries „robi to”", () => {
  // decision: D-289 "In a map run an action or a target that the archetype of the map run's character does not teach stands greyed with „robi to {archetyp}”"
  const state = inForestAs("elementalMage");
  assert.equal(actionCell(state, "wrap").greyed, false);
  // „Napraw” belongs to the branch „Wytwarzanie prostych narzędzi”, which the character has not bought:
  // its reason is the branch's, not the archetype's.
  assert.notEqual(actionCell(state, "repair").reason, "robi to mag");
  assert.equal(actionCell(state, "craft").greyed, false);
});

test("outside a map run the spell „Otul” stands open, the picks following the editor's offer", () => {
  // Outside a map run the picks follow the editor's offer (task 5, point 3).
  const state = {
    ...newGame(),
    understanding: newKnowingGame().understanding,
  };
  const cell = actionCell(state, "wrap");
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("in a map run of a craftsman choosing „Wytwórz” writes „Opatrunek”, the first target not greyed, not „Tłuk”", () => {
  // The switch writes the first target the pick shows open (task 5, point 3); no decision sentence quotes it.
  const state = inForestAs("craftsman");
  const items = switchItems(state, "craft");
  assert.ok(
    !items.includes("club"),
    "„Tłuk” is not among the targets to write",
  );
  assert.ok(items.includes("bandage"), "„Opatrunek” is among them");
  const program = {
    tripPlan: { take: [], bring: [] },
    nextGroupId: 100,
    nextRuleId: 1000,
    groups: [
      {
        id: 1,
        name: "Group 1",
        condition: { kind: "always" },
        rules: [
          {
            id: 1,
            condition: { kind: "always" },
            action: { kind: "explore" },
          },
        ],
      },
    ],
  };
  const written = withActionKind(
    program,
    1,
    0,
    "craft",
    offeredResources(state),
    items,
  );
  assert.deepEqual(written.groups[0].rules[0].action, {
    kind: "craft",
    item: "bandage",
  });
});

/**
 * The state of a map run of Las of `archetype`, whose Understanding is `understanding` instead of the
 * full one: a partial Understanding, as ordinary play gives it.
 */
function inForestWith(archetype, understanding) {
  const base = withEdgeSolved({ ...newKnowingGame(), understanding });
  const team = createCharacter(base, "Ola", archetype).state;
  return send(team, { mapId: "forest", characterId: 1 }, 0).state;
}

test("in a map run of a craftsman „Napraw” known through the mage, with no repairable thing known, stands greyed with „robi to mag”", () => {
  // Finding 1 of the review: the cell of an action the Understanding holds, which the craftsman does not
  // learn, stays in the pick and is greyed with the mage's word, even with no target of it known (D-289).
  const understanding = { ...fullUnderstanding(), items: [] };
  const cell = actionCell(inForestWith("craftsman", understanding), "repair");
  assert.ok(cell, "the cell of „Napraw” stands in the pick");
  assert.equal(cell.greyed, true);
  assert.equal(cell.reason, "robi to mag");
});

test("in a map run of a craftsman „Wytwórz” stays open with a partial Understanding of the forest's things", () => {
  // Finding 2 of the review: the craftsman makes things, so the cell of „Wytwórz” stays open when the
  // Understanding holds only the stick, the stone and the club (D-289: where the archetype teaches the
  // action with any target of the data, the cell stays open).
  const understanding = {
    ...fullUnderstanding(),
    items: ["stick", "stone", "club"],
  };
  const cell = actionCell(inForestWith("craftsman", understanding), "craft");
  assert.ok(cell, "the cell of „Wytwórz” stands in the pick");
  assert.equal(cell.greyed, false);
  assert.equal(cell.reason, null);
});

test("outside a map run, with an Understanding that holds only the craftsman, the mage's spells do not stand open", () => {
  // Finding 3 of the review: outside a map run the pick follows the editor's offer, which holds the
  // archetypes the Understanding holds (D-196), so „Otul” of the mage, which no held archetype teaches,
  // is not open.
  const state = {
    ...newGame(),
    understanding: { ...fullUnderstanding(), archetypes: ["craftsman"] },
  };
  const cell = actionCell(state, "wrap");
  assert.ok(cell === undefined || cell.greyed, "„Otul” is not open");
});
