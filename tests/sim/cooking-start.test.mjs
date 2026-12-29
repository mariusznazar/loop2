// The start of a cooking: why „Ugotuj” and „Ugotuj w garnku” cannot start, what a cooking takes, and
// which target the program check takes for them. Expectations come from D-1024 (a cooking starts only
// where a campfire burns on the character's tile in that game minute, and a burning stick or torch is
// no campfire; the reason about the fire stands first), D-1026 (the portions of the pot are three times
// those of the bare cooking, so its pieces are three times the dish's) and D-289 and D-290 (the two
// actions and their target: a dish of the data). Every expected value is written out here.
//
// The check of a program takes a cooking only with a dish as its target, and refuses any other value
// as an item that is not a target of the action kind.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  cookingPieces,
  cookingRefusal,
} from "../../dist/browser/sim/cooking.js";
import {
  checkProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { programFromRules } from "./program-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const forest = MAPS.forest;

/**
 * The map run of Las at minute 0 with its backpack holding `pieces` and nothing else, and the campfires
 * `campfires` standing in it; the character stands on its own tile.
 */
function runWith(pieces, campfires) {
  const { run } = newMapRun(forest, 1, programFromRules(), ids);
  return {
    ...run,
    campfires,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, ...pieces },
    },
  };
}

/** A tile next to the character's, where no campfire of the test stands. */
const neighbourTile = (run) => ({
  q: run.character.at.q + 1,
  r: run.character.at.r,
});

const cookDish = (item) => ({ kind: "cookDish", item });
const cookPot = (item) => ({ kind: "cookPot", item });

test("„Ugotuj” and „Ugotuj w garnku” are foods' actions that take a dish, for 15 and 25 minutes, and make one and three portions", () => {
  // decision: D-1026 "„Ugotuj — {potrawa}”, which the cook alone carries out with no pot of its own, lasts 15 game minutes and gives one portion, and „Ugotuj w garnku” takes three times its ingredients, lasts 25 game minutes and gives 3 portions."
  assert.deepEqual(
    {
      label: ACTIONS.cookDish.label,
      group: ACTIONS.cookDish.group,
      minutes: ACTIONS.cookDish.minutes,
      itemTargets: ACTIONS.cookDish.itemTargets,
      cooks: ACTIONS.cookDish.cooks,
      addsToBackpack: ACTIONS.cookDish.addsToBackpack,
    },
    {
      label: "Ugotuj",
      group: "food",
      minutes: 15,
      itemTargets: { property: "dish" },
      cooks: { portions: 1 },
      addsToBackpack: "makes",
    },
  );
  assert.deepEqual(
    {
      label: ACTIONS.cookPot.label,
      group: ACTIONS.cookPot.group,
      minutes: ACTIONS.cookPot.minutes,
      itemTargets: ACTIONS.cookPot.itemTargets,
      cooks: ACTIONS.cookPot.cooks,
      addsToBackpack: ACTIONS.cookPot.addsToBackpack,
    },
    {
      label: "Ugotuj w garnku",
      group: "food",
      minutes: 25,
      itemTargets: { property: "dish" },
      cooks: { portions: 3 },
      addsToBackpack: "makes",
    },
  );
});

test("„Ugotuj” takes three berries for the soup and three moss for the brew, one portion", () => {
  // decision: D-1026 "„Ugotuj — {potrawa}”, which the cook alone carries out with no pot of its own, lasts 15 game minutes and gives one portion, and „Ugotuj w garnku” takes three times its ingredients, lasts 25 game minutes and gives 3 portions."
  assert.deepEqual(cookingPieces("cookDish", "berrySoup"), {
    item: "berry",
    count: 3,
  });
  assert.deepEqual(cookingPieces("cookDish", "mossBrew"), {
    item: "moss",
    count: 3,
  });
});

test("„Ugotuj w garnku” takes three times the pieces of the bare cooking, nine of each dish's stuff", () => {
  // decision: D-1026 "„Ugotuj — {potrawa}”, which the cook alone carries out with no pot of its own, lasts 15 game minutes and gives one portion, and „Ugotuj w garnku” takes three times its ingredients, lasts 25 game minutes and gives 3 portions."
  assert.deepEqual(cookingPieces("cookPot", "berrySoup"), {
    item: "berry",
    count: 9,
  });
  assert.deepEqual(cookingPieces("cookPot", "mossBrew"), {
    item: "moss",
    count: 9,
  });
});

test("a cooking starts with a campfire burning on the character's tile and the pieces in the backpack", () => {
  const run = runWith({ berry: 3 }, [
    { at: runWith({}, []).character.at, minutesLeft: 30 },
  ]);
  assert.equal(cookingRefusal(run, cookDish("berrySoup")), null);
});

// decision: D-1024 "A cooking starts only where a campfire burns in that game minute on the character's tile, at the camp the common campfire, asked anew at each cooking, and a burning stick or torch is no campfire."
test("no campfire on the tile refuses a cooking with „tu nie płonie ognisko”", () => {
  const run = runWith({ berry: 3 }, []);
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("an extinguished campfire on the tile refuses a cooking with „tu nie płonie ognisko”", () => {
  const run = runWith({ berry: 3 }, [
    { at: runWith({}, []).character.at, minutesLeft: 0 },
  ]);
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("a burning stick or torch lying on the character's tile is no campfire, so the cooking is refused as no fire burns", () => {
  const base = runWith({ berry: 3 }, []);
  const at = base.character.at;
  const run = {
    ...base,
    burningItems: [
      { item: "stick", at, minutesLeft: 30 },
      { item: "torch", at, minutesLeft: 30 },
    ],
  };
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("a burning campfire on another tile refuses a cooking with „tu nie płonie ognisko”", () => {
  const base = runWith({ berry: 3 }, []);
  const run = {
    ...base,
    campfires: [{ at: neighbourTile(base), minutesLeft: 30 }],
  };
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
});

test("missing pieces with a burning fire name the pieces the backpack lacks", () => {
  const run = runWith({ berry: 1 }, [
    { at: runWith({}, []).character.at, minutesLeft: 30 },
  ]);
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "brakuje 2 × jagoda",
  );
});

test("the pot's nine pieces missing name the lack of nine, not of three", () => {
  const run = runWith({ berry: 3 }, [
    { at: runWith({}, []).character.at, minutesLeft: 30 },
  ]);
  assert.equal(cookingRefusal(run, cookPot("berrySoup")), "brakuje 6 × jagoda");
});

test("no fire and no pieces at once name the fire first", () => {
  // decision: D-380 "Among the reasons of the world and the backpack that refuse the action of a program rule, one about the state of things stands before one about a lack in the backpack."
  const run = runWith({}, []);
  assert.equal(
    cookingRefusal(run, cookDish("berrySoup")),
    "tu nie płonie ognisko",
  );
  assert.equal(
    cookingRefusal(run, cookPot("mossBrew")),
    "tu nie płonie ognisko",
  );
});

test("the program check takes a cooking whose target is a dish, and refuses a target that is no dish", () => {
  const run = runWith({}, []);
  const rule = (action) =>
    programFromRules({ condition: { kind: "always" }, action });
  assert.deepEqual(
    checkProgram(rule(cookDish("berrySoup")), run).groups[0].rules[0].action,
    cookDish("berrySoup"),
  );
  assert.deepEqual(
    checkProgram(rule(cookPot("mossBrew")), run).groups[0].rules[0].action,
    cookPot("mossBrew"),
  );
  for (const action of [
    cookDish("berry"),
    cookPot("berry"),
    cookDish("bandage"),
    cookDish("nothing"),
  ]) {
    assert.throws(
      () => checkProgram(rule(action), run),
      (error) => {
        assert.ok(error instanceof ProgramCheckError);
        assert.match(
          error.message,
          /is not a target of the action kind cook(Dish|Pot)$/,
        );
        return true;
      },
    );
  }
});
