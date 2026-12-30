// Expectations: D-494 (which branches may be bought), D-496 (the tier of each branch) and D-495
// (the curves of practice) in foundations/decisions.md. The tiers are written out here from D-496,
// not read back from the data; the levels come from the thresholds of D-495.
import assert from "node:assert/strict";
import { test } from "node:test";
import { BRANCHES, SKILLS } from "../../dist/browser/sim/data/skills.js";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import {
  branchRank,
  skillProgress,
  tierReached,
} from "../../dist/browser/sim/skills.js";
import { buyBranch } from "../../dist/browser/sim/branch-ranks.js";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";

const practiced = (skill, practice) => ({
  [skill]: { practice, ranks: {} },
});

// A state with one character whose skill `skill` holds `practice`, and whose other skills hold none,
// with every tree in the Understanding, so that the purchase asks only the tier and the points.
function characterAt(skill, practice) {
  const state = createCharacter(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    "Ola",
  ).state;
  return {
    ...state,
    understanding: fullUnderstanding(),
    team: {
      ...state.team,
      characters: state.team.characters.map((character) => ({
        ...character,
        skills: Object.fromEntries(
          Object.keys(SKILLS).map((id) => [
            id,
            { practice: id === skill ? practice : 0, ranks: {} },
          ]),
        ),
      })),
    },
  };
}

// decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
// The today's branches of each tree with their tiers, in the order the tree stands in the data.
const TIERS = {
  smallItemGathering: [
    ["keenEye", 1],
    ["fullHand", 4],
    ["patrol", 4],
    ["strongBack", 5],
    ["nimbleFingers", 6],
  ],
  campfireCrafting: [
    ["carefulFeeding", 1],
    ["neatConstruction", 2],
    ["dismantling", 4],
    ["quickFeeding", 6],
  ],
  exploration: [
    ["practicedStep", 1],
    ["longStep", 2],
    ["scout", 5],
    ["waryStep", 7],
  ],
  flameSpell: [
    ["quickHand", 1],
    ["cleanFlame", 4],
    ["cheaperFlame", 5],
  ],
  oneHandedCombat: [
    ["strongerStrike", 1],
    ["weaponThrow", 4],
    ["parry", 5],
  ],
  kicking: [
    ["heavierKick", 1],
    ["legSweep", 4],
    ["pawKick", 4],
  ],
  dodging: [
    ["agileDodge", 1],
    ["counter", 4],
    ["vigilance", 4],
  ],
  eating: [
    ["quickMeal", 1],
    ["nourishingMeal", 4],
    ["warmMeal", 4],
  ],
  tending: [
    ["strongerRoll", 1],
    ["deftHand", 1],
    ["pressure", 2],
    ["quickHealing", 4],
  ],
  weaponCrafting: [
    ["strongBinding", 1],
    ["weaponNimbleHands", 1],
    ["repair", 4],
    ["keenEdge", 6],
  ],
  toolCrafting: [
    ["toolNimbleHands", 1],
    ["sturdyTools", 3],
    ["sharpening", 4],
    ["sharperTools", 5],
  ],
  clothingCrafting: [
    ["clothingNimbleHands", 1],
    ["warmWeave", 2],
    ["durableSeams", 4],
    ["patching", 5],
    ["strongShield", 6],
  ],
  fireStriking: [
    ["quickFlint", 1],
    ["slowFlint", 3],
    ["dryTinder", 5],
  ],
  extraction: [
    ["sureBlow", 1],
    ["quickBlow", 1],
    ["lightHand", 3],
    ["splitting", 4],
    ["richVein", 6],
  ],
  // decision: D-496 "„Praca przy piecu” holds „Wprawne kucie” 1, „Oszczędny ogień” 1, „Żar pod popiołem” 3, „Hartowanie” 4 and „Przekucie” 5, in the same data."
  furnaceWork: [
    ["deftForging", 1],
    ["thriftyFire", 1],
    ["embersUnderAsh", 3],
    ["tempering", 4],
    ["reforging", 5],
  ],
  wrapSpell: [
    ["longerWrap", 1],
    ["cheaperWrap", 2],
    ["secondSkin", 4],
    ["enduringWrap", 6],
  ],
  sparkSpell: [
    ["strongerSpark", 1],
    ["cheaperSpark", 4],
    ["firstBlow", 5],
  ],
  gustSpell: [
    ["cheaperGust", 1],
    ["galeOpening", 5],
    ["cheaperGale", 6],
  ],
  senseSpell: [
    ["furtherSense", 1],
    ["widerSense", 3],
    ["summoning", 4],
    ["cheaperSense", 6],
  ],
  renewSpell: [
    ["deeperRenew", 1],
    ["greatRenewing", 4],
    ["quickRenew", 5],
  ],
  emberSpell: [
    ["strongerEmber", 1],
    ["longerEmber", 2],
    ["emberFeeding", 5],
  ],
  frostSpell: [
    ["cheaperFrost", 1],
    ["longerFrost", 2],
    ["brittleIce", 5],
  ],
  enchanting: [
    ["strongerWeaponFlame", 1],
    ["longerClothingWarmth", 2],
    ["weaponEmber", 3],
    ["weaponFrost", 4],
    ["cheaperEnchanting", 5],
  ],
};

test("each branch of today's trees holds the tier of D-496, and a tree stands by tier in today's order", () => {
  // decision: D-494 "A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives"
  for (const [skill, branches] of Object.entries(TIERS)) {
    const inTree = Object.entries(BRANCHES).filter(
      ([, branch]) => branch.skill === skill,
    );
    assert.deepEqual(
      inTree.map(([id]) => id),
      branches.map(([id]) => id),
      `the order of the tree ${skill}`,
    );
    for (const [id, tier] of branches) {
      assert.equal(BRANCHES[id].tier, tier, `the tier of ${id}`);
    }
  }
});

test("every branch of the data holds a whole tier from level 1", () => {
  // decision: D-494 "A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives"
  for (const [id, branch] of Object.entries(BRANCHES)) {
    assert.ok(
      Number.isInteger(branch.tier) && branch.tier >= 1,
      `the tier of ${id} is a whole number from 1`,
    );
  }
});

test("the first tier is reached at practice 0, and a tier opens at the threshold that gives its level", () => {
  // decision: D-494 "The level comes from practice and never from the points spent, a skill whose first threshold the practice has not reached standing at level 1"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  const cases = [
    // [skill, branch, practice, reached]
    ["smallItemGathering", "keenEye", 0, true],
    ["exploration", "longStep", 14, false],
    ["exploration", "longStep", 15, true],
    ["exploration", "scout", 199, false],
    ["exploration", "scout", 200, true],
    ["smallItemGathering", "fullHand", 159, false],
    ["smallItemGathering", "fullHand", 160, true],
    ["tending", "quickHealing", 59, false],
    ["tending", "quickHealing", 60, true],
    ["enchanting", "weaponEmber", 2, false],
    ["enchanting", "weaponEmber", 3, true],
    ["enchanting", "cheaperEnchanting", 9, false],
    ["enchanting", "cheaperEnchanting", 10, true],
  ];
  for (const [skill, branch, practice, reached] of cases) {
    assert.equal(
      tierReached(practiced(skill, practice), branch),
      reached,
      `${branch} at ${practice} practice of ${skill}`,
    );
  }
});

test("a rank of a tier of level 4 is refused at level 3 with the points to pay it, and bought at level 4", () => {
  // decision: D-494 "A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  const atLevelThree = characterAt("tending", 59);
  assert.equal(
    skillProgress(atLevelThree.team.characters[0].skills, "tending").level,
    3,
  );
  assert.equal(
    skillProgress(atLevelThree.team.characters[0].skills, "tending").points,
    2,
  );
  assert.equal(buyBranch(atLevelThree, 1, "quickHealing").state, atLevelThree);

  const atLevelFour = characterAt("tending", 60);
  assert.equal(
    skillProgress(atLevelFour.team.characters[0].skills, "tending").level,
    4,
  );
  const bought = buyBranch(atLevelFour, 1, "quickHealing").state;
  assert.equal(branchRank(bought.team.characters[0].skills, "quickHealing"), 1);
  assert.equal(
    skillProgress(bought.team.characters[0].skills, "tending").points,
    1,
  );
});

test("the purchase refuses a branch whose tier is not reached although its points pay it, and buys it at the tier", () => {
  // decision: D-494 "A character buys a rank of a branch only while its level of the branch's character skill reaches the level of the branch's tier, which D-496 gives, and below that level the game refuses the rank as it refuses one that the points do not pay"
  // decision: D-496 "Each branch stands in the tier of the level of its character skill given after its name"
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  const below = characterAt("exploration", 199);
  assert.equal(
    skillProgress(below.team.characters[0].skills, "exploration").points,
    3,
  );
  assert.equal(buyBranch(below, 1, "scout").state, below);

  const at = characterAt("exploration", 200);
  const bought = buyBranch(at, 1, "scout").state;
  assert.equal(branchRank(bought.team.characters[0].skills, "scout"), 1);
  assert.equal(
    skillProgress(bought.team.characters[0].skills, "exploration").points,
    1,
  );
});

test("at level 3 of „Wydobycie” „Lekka ręka” is bought and „Rozłupanie” refused, and „Bogata żyła” waits for level 6", () => {
  // decision: D-496 "„Wydobycie” holds „Pewny cios” 1, „Szybki cios” 1, „Lekka ręka” 3, „Rozłupanie” 4 and „Bogata żyła” 6, in the same data."
  // decision: D-495 "The twenty-two character skills give a level and a point at each of these amounts of practice"
  const atLevelThree = characterAt("extraction", 10);
  assert.equal(
    skillProgress(atLevelThree.team.characters[0].skills, "extraction").level,
    3,
  );
  const bought = buyBranch(atLevelThree, 1, "lightHand").state;
  assert.equal(branchRank(bought.team.characters[0].skills, "lightHand"), 1);
  assert.equal(buyBranch(atLevelThree, 1, "splitting").state, atLevelThree);
  // Level 5 gives four points, which pay „Bogata żyła”, and its tier of level 6 refuses it.
  const atLevelFive = characterAt("extraction", 32);
  assert.equal(buyBranch(atLevelFive, 1, "richVein").state, atLevelFive);
  assert.equal(tierReached(practiced("extraction", 50), "richVein"), true);
});

test("the points bought in the tree open no tier: the level stays as practice made it", () => {
  // decision: D-494 "The level comes from practice and never from the points spent, a skill whose first threshold the practice has not reached standing at level 1"
  let state = characterAt("smallItemGathering", 160);
  assert.equal(
    skillProgress(state.team.characters[0].skills, "smallItemGathering").level,
    4,
  );
  assert.equal(tierReached(state.team.characters[0].skills, "fullHand"), true);
  state = buyBranch(state, 1, "keenEye").state;
  state = buyBranch(state, 1, "keenEye").state;
  assert.equal(branchRank(state.team.characters[0].skills, "keenEye"), 2);
  assert.equal(
    skillProgress(state.team.characters[0].skills, "smallItemGathering").level,
    4,
  );
  assert.equal(tierReached(state.team.characters[0].skills, "fullHand"), true);
});
