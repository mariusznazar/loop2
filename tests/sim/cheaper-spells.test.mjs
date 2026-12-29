// The five branches that make a spell cheaper (D-497), and the nature energy each spell asks with them.
// Every number below is written out by hand from the decisions: the tier of each branch from D-496
// (Tańszy płomyk 5, Tańsza iskra 4, Tańszy podmuch 1, Tańsza zawierucha 6, Tańsze wyczucie 6), the
// prices and the amount from D-497 (3, 3, 5, 5 and 3 nature energy less for each rank). A spell of 10
// nature energy (Zapal, Iskra, Wyczuj) falls to 7 and then 4; Podmuch of 20 to 15 and then 10; Zawierucha
// of 30 to 25 and then 20, and only with „Zawierucha” bought, since a branch that acts on another branch's
// action gives nothing without it.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { branchRank } from "../../dist/browser/sim/skills.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import {
  actionPrice,
  natureEnergyCost,
} from "../../dist/browser/sim/action-price.js";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const NEW_BRANCHES = [
  {
    id: "cheaperFlame",
    skill: "flameSpell",
    tier: 5,
    name: "Tańszy płomyk",
    costs: [1, 1],
    description: "Zapalanie kosztuje mniej energii natury",
    effect: {
      kind: "spellEnergy",
      actions: ["lightCampfire", "lightItem"],
      amount: 3,
    },
    preview: { base: 10, step: -3, unit: "energii natury" },
  },
  {
    id: "cheaperSpark",
    skill: "sparkSpell",
    tier: 4,
    name: "Tańsza iskra",
    costs: [1, 1],
    description: "Iskra kosztuje mniej energii natury",
    effect: { kind: "spellEnergy", actions: ["spark"], amount: 3 },
    preview: { base: 10, step: -3, unit: "energii natury" },
  },
  {
    id: "cheaperGust",
    skill: "gustSpell",
    tier: 1,
    name: "Tańszy podmuch",
    costs: [1, 1],
    description: "Podmuch kosztuje mniej energii natury",
    effect: { kind: "spellEnergy", actions: ["gust"], amount: 5 },
    preview: { base: 20, step: -5, unit: "energii natury" },
  },
  {
    id: "cheaperGale",
    skill: "gustSpell",
    tier: 6,
    name: "Tańsza zawierucha",
    costs: [1, 2],
    description: "Zawierucha kosztuje mniej energii natury",
    effect: { kind: "spellEnergy", actions: ["gale"], amount: 5 },
    preview: { base: 30, step: -5, unit: "energii natury" },
  },
  {
    id: "cheaperSense",
    skill: "senseSpell",
    tier: 6,
    name: "Tańsze wyczucie",
    costs: [1, 2],
    description: "Wyczucie kosztuje mniej energii natury",
    effect: { kind: "spellEnergy", actions: ["sense"], amount: 3 },
    preview: { base: 10, step: -3, unit: "energii natury" },
  },
];

test("the five branches stand in their trees with the tier, prices, description, effect and preview of D-496 and D-497", () => {
  // decision: D-497 "Each rank of a branch below lowers the nature energy of the spell named, never below 0, and the ranks of a branch cost the points listed, in order:"
  for (const expected of NEW_BRANCHES) {
    const branch = BRANCHES[expected.id];
    assert.ok(branch, `${expected.id} is in the data`);
    assert.equal(branch.skill, expected.skill, expected.id);
    assert.equal(branch.tier, expected.tier, expected.id);
    assert.equal(branch.name, expected.name, expected.id);
    assert.deepEqual(branch.costs, expected.costs, expected.id);
    assert.equal(branch.description, expected.description, expected.id);
    assert.deepEqual(branch.effect, expected.effect, expected.id);
    assert.deepEqual(branch.preview, expected.preview, expected.id);
  }
});

test("each new branch stands after the branches of its tree of its tier, in the order of the data", () => {
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name:"
  // The order of the data holds the branches of a tree from the lowest tier up, a new one after today's of its tier.
  const orderOf = (skill) =>
    Object.keys(BRANCHES).filter((id) => BRANCHES[id].skill === skill);
  assert.deepEqual(orderOf("flameSpell"), [
    "quickHand",
    "cleanFlame",
    "cheaperFlame",
  ]);
  assert.deepEqual(orderOf("sparkSpell"), [
    "strongerSpark",
    "cheaperSpark",
    "firstBlow",
  ]);
  assert.deepEqual(orderOf("gustSpell"), [
    "cheaperGust",
    "galeOpening",
    "cheaperGale",
  ]);
  assert.deepEqual(orderOf("senseSpell"), [
    "furtherSense",
    "widerSense",
    "summoning",
    "cheaperSense",
  ]);
});

const FLAME_ONCE = { flameSpell: { practice: 6, ranks: { cheaperFlame: 1 } } };
const FLAME_TWICE = {
  flameSpell: { practice: 30, ranks: { cheaperFlame: 2 } },
};
const FLAME_TWICE_CLEAN = {
  flameSpell: { practice: 30, ranks: { cleanFlame: 1, cheaperFlame: 2 } },
};
const SPARK_TWICE = {
  sparkSpell: { practice: 70, ranks: { cheaperSpark: 2 } },
};
const GUST_TWICE = {
  gustSpell: { practice: 90, ranks: { cheaperGust: 2 } },
};
const GALE_CHEAP_ONLY = {
  gustSpell: { practice: 90, ranks: { cheaperGale: 2 } },
};
const GALE_BOTH = {
  gustSpell: { practice: 90, ranks: { galeOpening: 1, cheaperGale: 2 } },
};
const SENSE_TWICE = {
  senseSpell: { practice: 220, ranks: { cheaperSense: 2 } },
};

/** A game whose one character holds `practice` of the tree of „Podmuch” and no rank, with every tree known. */
function gustLearner(practice) {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: { gustSpell: { practice, ranks: {} } },
      })),
    },
  };
}

/** The nature energy of an action of a character of `skills`, through the price of the action. */
const priceOf = (kind, skills, item) =>
  actionPrice(kind, skills, item).natureEnergy;

test("„Tańszy płomyk” lowers „Zapal — ognisko” and „Zapal — {rzecz}” by 3 on a rank, also with „Czysty płomień”, from 10 to 7 to 4", () => {
  // decision: D-497 "Each rank of a branch below lowers the nature energy of the spell named, never below 0, and the ranks of a branch cost the points listed, in order:"
  assert.equal(
    priceOf("lightCampfire", {}),
    10,
    "the data's price with no rank",
  );
  assert.equal(priceOf("lightCampfire", FLAME_ONCE), 7, "one rank: 7");
  assert.equal(priceOf("lightCampfire", FLAME_TWICE), 4, "two ranks: 4");
  assert.equal(
    priceOf("lightItem", FLAME_ONCE, "stick"),
    7,
    "Zapal with the stick: 7",
  );
  assert.equal(
    priceOf("lightItem", FLAME_TWICE, "stick"),
    4,
    "Zapal with the stick: 4",
  );
  assert.equal(
    priceOf("lightCampfire", FLAME_TWICE_CLEAN),
    4,
    "a character with Czysty płomień also pays 4",
  );
  assert.equal(
    priceOf("lightItem", FLAME_TWICE),
    0,
    "the bare Zapal, with no target, still costs no nature energy",
  );
});

test("„Tańsza iskra”, „Tańszy podmuch” and „Tańsze wyczucie” each lower their own spell alone, by 3, 5 and 3 on a rank", () => {
  // decision: D-497 "Each rank of a branch below lowers the nature energy of the spell named, never below 0, and the ranks of a branch cost the points listed, in order:"
  assert.equal(priceOf("spark", SPARK_TWICE), 4, "Iskra: 10 to 4 at two ranks");
  assert.equal(
    priceOf("gust", GUST_TWICE),
    10,
    "Podmuch: 20 to 10 at two ranks",
  );
  assert.equal(
    priceOf("sense", SENSE_TWICE),
    4,
    "Wyczuj: 10 to 4 at two ranks",
  );
  assert.equal(
    priceOf("spark", FLAME_TWICE),
    10,
    "Iskra is not changed by Tańszy płomyk",
  );
  assert.equal(
    priceOf("lightCampfire", SENSE_TWICE),
    10,
    "Zapal is not changed by Tańsze wyczucie",
  );
  assert.equal(
    priceOf("sense", GUST_TWICE),
    10,
    "Wyczuj is not changed by Tańszy podmuch",
  );
});

test("„Tańsza zawierucha” lowers „Zawierucha” only with „Zawierucha” bought, and is bought without it and gives nothing", () => {
  // decision: D-494 "A branch that acts on the action of another branch of its tree, as „Tańsza zawierucha” on „Zawierucha”, is bought without that branch and gives nothing until the character holds it."
  // A branch that acts on another branch's action is bought without that branch and then gives nothing.
  // Practice 90 of the tree is level 6, the tier of „Tańsza zawierucha”, and five points.
  const skillsAfter = (state) => state.team.characters[0].skills;
  const cheap = buyBranch(gustLearner(90), 1, "cheaperGale").state;
  assert.equal(branchRank(skillsAfter(cheap), "cheaperGale"), 1, "bought");
  assert.equal(branchRank(skillsAfter(cheap), "galeOpening"), 0);
  assert.equal(priceOf("gale", skillsAfter(cheap)), 30, "it gives nothing yet");
  const opened = buyBranch(cheap, 1, "galeOpening").state;
  assert.equal(
    priceOf("gale", skillsAfter(opened)),
    25,
    "with „Zawierucha” bought afterwards the rank bought before acts",
  );
  assert.equal(
    priceOf("gale", GALE_CHEAP_ONLY),
    30,
    "two ranks of Tańsza zawierucha with no Zawierucha bought: still 30",
  );
  assert.equal(
    priceOf("gale", GALE_BOTH),
    20,
    "with Zawierucha: 30 to 20 at two ranks",
  );
});

test("the price the rules and the fight read is the one of the same function, natureEnergyCost", () => {
  // One function prices every spell, so the rules, the pick and the fight read the same price.
  assert.equal(
    natureEnergyCost({ kind: "lightItem", item: "stick" }, FLAME_TWICE),
    4,
  );
  assert.equal(natureEnergyCost({ kind: "spark" }, SPARK_TWICE), 4);
  assert.equal(natureEnergyCost({ kind: "sense" }, SENSE_TWICE), 4);
  assert.equal(natureEnergyCost({ kind: "gust" }, GUST_TWICE), 10);
});
