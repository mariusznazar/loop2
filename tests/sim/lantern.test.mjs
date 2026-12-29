// The lantern the mage makes (D-1016): its price with the nature energy, the refusal and the end of
// „Wytwórz”, the piece it gives and the skill its making grows (D-479). Every number below is written
// out by hand: 6 sticks, 2 fibres, 10 game minutes, 40 nature energy and 360 minutes of the lantern.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import {
  createCharacter,
  newGame,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { drawPiece, wearLimit } from "../../dist/browser/sim/pieces.js";
import {
  actionPrice,
  natureEnergyCost,
} from "../../dist/browser/sim/action-price.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { actionMinutes } from "../../dist/browser/sim/skills.js";
import { discover } from "../../dist/browser/sim/understanding.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const forest = MAPS.forest;
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const IDLE = programFromRules();
const MAKE = { kind: "craft", item: "lantern" };
// Ranks of every branch of „Płomyk” that shortens or cheapens a spell.
const RANKS = { ranks: { quickHand: 3, cheaperFlame: 2 } };

/** A run of the mage at minute 0 with the given sticks, fibres and nature energy. */
function at({ sticks = 6, fibres = 2, energy = 40 } = {}) {
  const { run } = newMapRun(forest, 3, IDLE, {
    mapId: "forest",
    characterId: 1,
  });
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    natureEnergy: energy,
    character: {
      ...run.character,
      at: entrance,
      backpack: { ...empty, stick: sticks, fiber: fibres },
      backpackPieces: [],
    },
  };
}

/** The run after the minute that ends its making of the lantern. */
function madeAfter(run) {
  return stepMinute(
    {
      ...run,
      current: {
        activity: ruleActivity(MAKE),
        startMinute: run.minute - 9,
        endMinute: run.minute + 1,
        stepTo: null,
      },
    },
    forest,
    IDLE,
  );
}

test("the price of the lantern is 6 sticks, 2 fibres and 40 nature energy, and no branch changes it or its 10 minutes", () => {
  // decision: D-1016 "The lantern is a thing the mage makes for 6 sticks, 2 fibres and nature energy, and with which a character that has no nature energy lights campfires while it has minutes left."
  for (const skills of [
    { practice: {}, ranks: {} },
    { practice: {}, ...RANKS },
  ]) {
    const price = actionPrice("craft", skills, "lantern");
    assert.deepEqual(price.pieces, [
      { item: "stick", count: 6 },
      { item: "fiber", count: 2 },
    ]);
    assert.equal(price.natureEnergy, 40);
    assert.equal(natureEnergyCost(MAKE, skills), 40);
    assert.equal(actionMinutes(10, "craft", skills, "lantern"), 10);
  }
  assert.equal(natureEnergyCost({ kind: "craft", item: "rope" }, {}), 0);
});

test("„Wytwórz — Latarenka” starts only with the whole price, the lack of energy read as at a spell", () => {
  assert.equal(actionRefusal(at(), MAKE), null);
  assert.equal(
    actionRefusal(at({ energy: 39.5 }), MAKE),
    "brak energii natury: 39 z 40",
  );
  assert.notEqual(actionRefusal(at({ sticks: 5 }), MAKE), null);
});

test("the making of a lantern lasts 10 game minutes", () => {
  const program = programFromRules({
    condition: { kind: "always" },
    action: MAKE,
  });
  const { run } = newMapRun(
    forest,
    3,
    program,
    { mapId: "forest", characterId: 1 },
    { backpack: at().character.backpack },
  );
  assert.deepEqual(run.current.activity.action, MAKE, "precondition");
  assert.equal(run.current.endMinute - run.current.startMinute, 10);
});

test("the end of the making takes the pieces and the energy together and gives a lantern of 360 minutes", () => {
  // decision: D-479 "The making of the lantern (D-1016) grows „Rzucanie czaru Płomyk”, so the mage alone makes it."
  const run = at({ energy: 50 });
  const { run: after } = madeAfter(run);
  assert.equal(after.character.backpack.lantern, 1);
  assert.equal(after.character.backpack.stick, 0);
  assert.equal(after.character.backpack.fiber, 0);
  assert.deepEqual(after.character.backpackPieces, [
    { kind: "lantern", numbers: { minutes: 360 }, wear: 0 },
  ]);
  // The minute regains a little energy, far less than the 40 taken.
  assert.ok(after.natureEnergy < 12, `energy left: ${after.natureEnergy}`);
  assert.equal(after.pieceRandom, run.pieceRandom);
  assert.equal(after.practice.flameSpell, 1);
});

test("where a part of the price is lacking at the end, nothing is made and nothing is taken", () => {
  for (const lack of [{ energy: 20 }, { sticks: 5 }, { fibres: 1 }]) {
    const run = at(lack);
    const { run: after } = madeAfter(run);
    assert.equal(after.character.backpack.lantern, 0);
    assert.deepEqual(after.character.backpack, run.character.backpack);
    assert.ok(after.natureEnergy >= run.natureEnergy);
  }
});

test("a lantern is drawn with no step of chance and no bonus of a maker's level", () => {
  // decision: D-471 "Every number the game's data give a kind kept piece by piece is a number of the piece, drawn at its making or winning from its maker and chance (D-470), such as the damage of a blow and the blows a weapon withstands, save a number the data mark as fixed (D-472), such as the minutes of a lantern, which are the same for every new lantern whoever made it."
  const maker = { practice: { flameSpell: 1000 }, ...RANKS };
  const { piece, state } = drawPiece("lantern", maker, 1234);
  assert.deepEqual(piece, {
    kind: "lantern",
    numbers: { minutes: 360 },
    wear: 0,
  });
  assert.equal(state, 1234);
  assert.equal(wearLimit(piece), 360);
});

test("the craftsman and the cook read „robi to mag” at the making of the lantern, and the mage does not", () => {
  // decision: D-479 "The making of the lantern (D-1016) grows „Rzucanie czaru Płomyk”, so the mage alone makes it."
  const reasonOf = (archetype) => {
    let state = withEdgeSolved({
      ...newGame(),
      understanding: fullUnderstanding(),
    });
    state = setProgram(state, {
      tripPlan: { take: [], bring: [] },
      nextGroupId: 100,
      nextRuleId: 1000,
      groups: [
        {
          id: 1,
          name: "Latarenka",
          condition: { kind: "always" },
          rules: [{ id: 1, condition: { kind: "always" }, action: MAKE }],
        },
      ],
    }).state;
    state = createCharacter(state, "Ala", archetype).state;
    state = send(
      state,
      { mapId: "forest", characterId: 1 },
      1_760_000_000_000,
    ).state;
    return ruleSigns(state).judgement.rules[1].reason;
  };
  assert.equal(reasonOf("craftsman"), "robi to mag");
  assert.equal(reasonOf("cook"), "robi to mag");
  assert.notEqual(reasonOf("elementalMage"), "robi to mag");
});

test("the meeting of the cook reveals the lantern", () => {
  // decision: D-1017 "The meeting of the cook (D-541) brings the lantern (D-1016)"
  const run = at();
  const { understanding } = newKnowingGame();
  const unknown = {
    ...understanding,
    items: understanding.items.filter((item) => item !== "lantern"),
    archetypes: understanding.archetypes.filter((id) => id !== "cook"),
  };
  const met = { ...run, figure: { at: entrance, archetype: "cook" } };
  const found = discover(unknown, run, met, [
    { kind: "tileRevealed", at: entrance, minute: 1 },
    {
      kind: "activityFinished",
      activity: ruleActivity({ kind: "explore" }),
      minute: 1,
    },
  ]);
  assert.ok(found?.revealed.items.includes("lantern"));
});
