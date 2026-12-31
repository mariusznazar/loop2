// „Gotowanie” (D-1026, D-479, D-495, D-496, D-1024, D-1017): what grows the cook's tree, its levels,
// its prices and tiers, what its branches give, the minutes of a cooking by rank, and how the tree
// enters the Understanding at the meeting of the cook. Every expected value is written out here by
// hand: a cooking takes 15 game minutes and a pot 25.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  actionMinutes,
  branchActionAvailable,
  practiced,
  skillBonus,
  skillProgress,
  skillsGrowing,
} from "../../dist/browser/sim/skills.js";
import { programFromRules } from "./program-fixture.mjs";
import { fullUnderstanding } from "./understanding-fixture.mjs";

const T0 = 1_760_000_000_000;
const EXPLORE = programFromRules({
  condition: { kind: "always" },
  action: { kind: "explore" },
});

/** The skills of a cook that has `practice` in „Gotowanie” and the ranks `ranks` of its branches. */
const cooking = (practice, ranks = {}) => ({ cooking: { practice, ranks } });

test("each finished cooking grows „Gotowanie”, whatever its portions, and no other action grows it", () => {
  // decision: D-479 "Each finished „Ugotuj” or „Ugotuj w garnku” grows „Gotowanie” (D-1026), whatever the number of portions, and not „Jedzenie”."
  assert.ok(SKILLS.cooking, "the tree is in the data");
  assert.equal(SKILLS.cooking.name, "Gotowanie");
  assert.deepEqual(SKILLS.cooking.grownBy, [
    { action: "cookDish" },
    { action: "cookPot" },
  ]);
  assert.deepEqual(practiced({}, "cookDish", "berrySoup"), { cooking: 1 });
  assert.deepEqual(practiced({}, "cookPot", "mossBrew"), { cooking: 1 });
  assert.deepEqual(practiced({}, "eat", "berrySoup"), { eating: 1 });
  assert.deepEqual(skillsGrowing("cookPot", "berrySoup"), ["cooking"]);
});

test("the levels of „Gotowanie” come at 3, 8, 15, 25, 40, 60, 85 and 115 practice, and its 8 points buy two thirds of its 12", () => {
  // decision: D-495 "A twenty-fourth character skill, „Gotowanie” (D-1026), gives a level and a point at 3, 8, 15, 25, 40, 60, 85 and 115, in the same data."
  assert.ok(SKILLS.cooking, "the tree is in the data");
  assert.deepEqual(SKILLS.cooking.thresholds, [3, 8, 15, 25, 40, 60, 85, 115]);
  const costs = Object.values(BRANCHES)
    .filter((branch) => branch.skill === "cooking")
    .flatMap((branch) => branch.costs);
  assert.equal(
    costs.reduce((sum, cost) => sum + cost, 0),
    12,
  );
  const full = skillProgress(cooking(115), "cooking");
  assert.equal(full.level, 9);
  assert.equal(full.points, 8);
  assert.equal(skillProgress(cooking(2), "cooking").level, 1);
});

test("the four branches of „Gotowanie” stand in the tiers 1, 2, 4 and 5 at the prices of D-1026", () => {
  // decision: D-496 "„Gotowanie” holds „Szybkie gotowanie” 1, „Dodatkowa porcja” 2, „Duży garnek” 4 and „Gotowanie na żarze” 5, in the same data."
  // decision: D-1026 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.deepEqual(
    Object.entries(BRANCHES)
      .filter(([, branch]) => branch.skill === "cooking")
      .map(([id, branch]) => [id, branch.name, branch.tier, branch.costs]),
    [
      ["quickCooking", "Szybkie gotowanie", 1, [1, 1, 1]],
      ["extraPortion", "Dodatkowa porcja", 2, [1, 2]],
      ["bigPot", "Duży garnek", 4, [3]],
      ["embersCooking", "Gotowanie na żarze", 5, [3]],
    ],
  );
});

test("each rank of „Szybkie gotowanie” takes 2 minutes off every cooking, and no other action", () => {
  // decision: D-1026 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const quick = (ranks) => cooking(3, { quickCooking: ranks });
  // A cooking is 15 minutes and a pot 25; a cook with two ranks cooks a soup in 11 minutes (D-1026).
  assert.equal(actionMinutes(15, "cookDish", quick(0), "berrySoup"), 15);
  assert.equal(actionMinutes(15, "cookDish", quick(2), "berrySoup"), 11);
  assert.equal(actionMinutes(25, "cookPot", quick(2), "mossBrew"), 21);
  assert.equal(actionMinutes(15, "cookDish", quick(3), "berrySoup"), 9);
  assert.equal(actionMinutes(40, "craft", quick(3), "sword"), 40);
  assert.equal(actionMinutes(5, "eat", quick(3), "berrySoup"), 5);
});

test("each rank of „Dodatkowa porcja” adds 15 percentage points to the chance of one portion more", () => {
  // decision: D-1026 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  const extra = (ranks) => cooking(8, { extraPortion: ranks });
  assert.equal(skillBonus(extra(0), "extraPortion"), 0);
  assert.ok(Math.abs(skillBonus(extra(1), "extraPortion") - 0.15) < 1e-9);
  assert.ok(Math.abs(skillBonus(extra(2), "extraPortion") - 0.3) < 1e-9);
});

test("„Duży garnek” opens „Ugotuj w garnku” for a cook that bought it, and „Ugotuj” needs no branch", () => {
  // decision: D-1026 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.equal(branchActionAvailable(cooking(15), "cookPot"), false);
  assert.equal(
    branchActionAvailable(cooking(15, { bigPot: 1 }), "cookPot"),
    true,
  );
  assert.equal(branchActionAvailable(cooking(15), "cookDish"), true);
});

test("„Gotowanie na żarze” is the branch of one try on the embers", () => {
  // decision: D-1026 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  assert.deepEqual(BRANCHES.embersCooking.effect, { kind: "embers" });
});

test("„Gotowanie” stands among the cook's predispositions alone, the last tree of the data but that of the dressing", () => {
  // decision: D-1026 "„Gotowanie”, a character skill among the predispositions of the cook alone that grows as D-479 gives, has one tree, whose levels D-495 gives and whose tiers D-496 gives."
  // decision: D-479 "„Gotowanie” stands among the predispositions of the cook alone and not among those of the mage or the craftsman"
  assert.ok(ARCHETYPES.cook.predispositions.includes("cooking"));
  assert.equal(
    ARCHETYPES.elementalMage.predispositions.includes("cooking"),
    false,
  );
  assert.equal(ARCHETYPES.craftsman.predispositions.includes("cooking"), false);
  assert.deepEqual(Object.keys(SKILLS).slice(-2), ["cooking", "dressing"]);
});

test("the meeting of the cook brings the cooking, both dishes and the tree „Gotowanie” into the Understanding, and not before", () => {
  // decision: D-1017 "The meeting brings the cooking too, „Ugotuj”, the two dishes known from the start, „Zupa jagodowa” and „Gorący wywar z mchu”, and the condition „Działanie potrawy”, and with „Ugotuj” comes its tree „Gotowanie” (D-195)."
  const understanding = {
    ...fullUnderstanding(),
    archetypes: ["elementalMage"],
    trees: Object.keys(SKILLS).filter((id) => id !== "cooking"),
    actions: Object.keys(ACTIONS).filter(
      (kind) => kind !== "cookDish" && kind !== "cookPot",
    ),
    conditions: fullUnderstanding().conditions.filter(
      (kind) => kind !== "dishBelow",
    ),
    items: fullUnderstanding().items.filter(
      (id) => id !== "berrySoup" && id !== "mossBrew",
    ),
  };
  const solved = {
    ...newGame(),
    solvedMaps: ["forestEdge", "forest", "forestDeep"],
  };
  const state = {
    ...setProgram(createCharacter(solved, "Ala").state, EXPLORE).state,
    understanding,
  };
  const sent = send(state, { mapId: "forestDeep", characterId: 1 }, T0).state;
  const before = advanceMinutes(sent, 19).state;
  assert.equal(before.understanding.trees.includes("cooking"), false);
  assert.equal(before.understanding.conditions.includes("dishBelow"), false);
  const met = advanceMinutes(sent, 20).state;
  assert.deepEqual(met.discovery.archetypes, ["cook"]);
  assert.ok(met.understanding.trees.includes("cooking"));
  assert.ok(met.understanding.conditions.includes("dishBelow"));
  for (const kind of ["cookDish", "cookPot"])
    assert.ok(met.understanding.actions.includes(kind), kind);
  for (const item of ["berrySoup", "mossBrew"])
    assert.ok(met.understanding.items.includes(item), item);
});
