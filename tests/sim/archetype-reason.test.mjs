// The program editor's offer outside a map run and the reason „robi to {archetyp}” that a rule shows when
// the archetype of the map run's character does not teach its action (D-196, D-310, D-289). The expected
// values are written out from the data: the spells „Iskra” and „Podmuch” (`spark`, `gust`) are the mage's,
// the things of the craftsman's skills, such as „Wytwórz — club” (`craft`, `club`) and „Wytwórz — rope”
// (`craft`, `rope`), are the craftsman's, and „Wytwórz — bandage” is opened by „Opatrywanie małych ran”,
// which the craftsman has.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import {
  actionOutsideReason,
  editorRepertoire,
} from "../../dist/browser/sim/understanding.js";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000000;
const ALWAYS = { kind: "always" };
const SATIETY = { kind: "satietyBelow", value: 50 };
const GUST = { kind: "gust" };
const EMBER = { kind: "ember" };
const FROST = { kind: "frost" };
const SPARK = { kind: "spark" };
const CRAFT_CLUB = { kind: "craft", item: "club" };
const CRAFT_ROPE = { kind: "craft", item: "rope" };
const CRAFT_BANDAGE = { kind: "craft", item: "bandage" };
const REPAIR_CLUB = { kind: "repair", item: "club" };
const GALE = { kind: "gale" };

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

/** The offer of the program editor outside a map run, in a new game whose Understanding holds `archetypes`. */
function offerOutside(archetypes) {
  const state = {
    ...newGame(),
    understanding: { ...fullUnderstanding(), archetypes },
  };
  return editorRepertoire(state).actions;
}

/** The game sent to the forest with one character of `archetype` and the program `groups`. */
function sentAs(archetype, groups, understanding = fullUnderstanding()) {
  let state = withEdgeSolved({ ...newGame(), understanding });
  state = setProgram(state, program(...groups)).state;
  state = createCharacter(state, "Ala", archetype).state;
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

/** The reason the pick shows for the rule `id` of a sent game. */
function reasonOf(state, id) {
  return ruleSigns(state).judgement.rules[id].reason;
}

test("outside a map run the offer is the predispositions of every archetype the Understanding holds, taken together", () => {
  // decision: D-196 "Outside a map run the program editor offers the repertoire computed from the Understanding through the predispositions of every archetype the Understanding holds, all of them together; bought branches contribute no actions to that editor's offer."
  const mage = offerOutside(["elementalMage"]);
  const craftsman = offerOutside(["craftsman"]);
  const both = offerOutside(["elementalMage", "craftsman"]);

  assert.ok(mage.includes("gust"), "the mage offers „Podmuch”");
  assert.ok(mage.includes("craft"), "the mage offers „Wytwórz”");

  assert.ok(
    craftsman.includes("craft"),
    "the craftsman alone offers „Wytwórz”",
  );
  assert.ok(craftsman.includes("tend"), "the craftsman alone offers „Opatrz”");
  assert.equal(
    craftsman.includes("gust"),
    false,
    "the craftsman alone does not offer the mage's spell „Podmuch”",
  );
  assert.equal(
    craftsman.includes("spark"),
    false,
    "the craftsman alone does not offer the mage's spell „Iskra”",
  );

  assert.equal(
    mage.includes("flintItem"),
    false,
    "the mage has no flint and offers no „Skrzesaj” (D-560)",
  );
  assert.equal(
    craftsman.includes("flintItem"),
    true,
    "the craftsman offers „Skrzesaj”",
  );
  assert.deepEqual(
    [...both].sort(),
    [...new Set([...mage, ...craftsman])].sort(),
    "the mage and the craftsman together offer what either offers alone",
  );
  assert.equal(
    both.includes("gust"),
    true,
    "with both archetypes „Podmuch” is offered",
  );
});

test("a rule whose action the craftsman's archetype does not teach gives the reason „robi to mag”, the data's word of the archetype that teaches it", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const state = sentAs("craftsman", [
    group(1, ALWAYS, [
      rule(1, ALWAYS, GUST),
      rule(2, ALWAYS, SPARK),
      rule(3, ALWAYS, EMBER),
      rule(4, ALWAYS, FROST),
    ]),
  ]);
  assert.equal(reasonOf(state, 1), "robi to mag");
  assert.equal(reasonOf(state, 2), "robi to mag");
  assert.equal(reasonOf(state, 3), "robi to mag");
  assert.equal(reasonOf(state, 4), "robi to mag");
});

test("a mage's rule whose thing the craftsman makes names „robi to rzemieślnik” from the first thing it makes, before the Understanding holds the craftsman", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const mageOnly = { ...fullUnderstanding(), archetypes: ["elementalMage"] };
  const state = sentAs(
    "elementalMage",
    [
      group(1, ALWAYS, [
        rule(1, ALWAYS, CRAFT_ROPE),
        rule(2, ALWAYS, REPAIR_CLUB),
      ]),
    ],
    mageOnly,
  );
  assert.equal(reasonOf(state, 1), "robi to rzemieślnik");
  assert.equal(reasonOf(state, 2), "robi to rzemieślnik");

  // The thing itself not yet known, the reason is the thing's, as before.
  const noRope = {
    ...mageOnly,
    items: mageOnly.items.filter((id) => id !== "rope"),
  };
  const unknown = sentAs(
    "elementalMage",
    [group(1, ALWAYS, [rule(1, ALWAYS, CRAFT_ROPE)])],
    noRope,
  );
  assert.match(reasonOf(unknown, 1), /^jeszcze nieodkryte: /);
});

test("the reason of an action the mage's map run teaches is not „robi to mag”", () => {
  const state = sentAs("elementalMage", [
    group(1, ALWAYS, [rule(1, ALWAYS, GUST)]),
  ]);
  assert.notEqual(reasonOf(state, 1), "robi to mag");
});

test("„robi to {archetyp}” stands after „jeszcze nieodkryte: {name}” and before „gałąź niewykupiona”", () => {
  // decision: D-310 "A rule outside the repertoire for more than one of these causes names the first of „jeszcze nieodkryte: {name}”, „robi to {archetyp}”, „gałąź niewykupiona” and „wygaszone na tej mapie”, in that order."
  const withoutSatiety = fullUnderstanding();
  withoutSatiety.conditions = withoutSatiety.conditions.filter(
    (kind) => kind !== "satietyBelow",
  );
  const unknown = sentAs(
    "craftsman",
    [group(1, ALWAYS, [rule(1, SATIETY, GUST)])],
    withoutSatiety,
  );
  assert.match(reasonOf(unknown, 1), /^jeszcze nieodkryte: /);

  const known = sentAs("craftsman", [
    group(1, ALWAYS, [rule(1, SATIETY, GUST)]),
  ]);
  assert.equal(reasonOf(known, 1), "robi to mag");

  // The craftsman has bought no branch either, and „robi to mag” still stands before „gałąź niewykupiona”.
  const gale = sentAs("craftsman", [group(1, ALWAYS, [rule(1, ALWAYS, GALE)])]);
  assert.equal(reasonOf(gale, 1), "robi to mag");

  // The mage teaches „Zawierucha” and has bought no branch of it, so the reason is the branch's.
  const mageGale = sentAs("elementalMage", [
    group(1, ALWAYS, [rule(1, ALWAYS, GALE)]),
  ]);
  assert.equal(reasonOf(mageGale, 1), "gałąź niewykupiona");
});

test("the action of a cell names the same reason for an action with a target and for an action with every target", () => {
  const state = sentAs("craftsman", [group(1, ALWAYS, [])]);
  // With a spell the craftsman does not learn.
  assert.equal(actionOutsideReason(state, GUST), "robi to mag");
  assert.equal(actionOutsideReason(state, SPARK), "robi to mag");
  // With targets the craftsman learns, and with every target of „Wytwórz”, which it learns with firewood: no reason.
  assert.equal(actionOutsideReason(state, CRAFT_CLUB), null);
  assert.equal(actionOutsideReason(state, CRAFT_BANDAGE), null);
  assert.equal(actionOutsideReason(state, { kind: "craft" }), null);
  // The mage's map run teaches the spell.
  const mage = sentAs("elementalMage", [group(1, ALWAYS, [])]);
  assert.equal(actionOutsideReason(mage, SPARK), null);
});
