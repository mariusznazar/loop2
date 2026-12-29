// „Praca przy piecu” (D-995, D-479, D-495, D-496, D-998): what grows the skill, what its branches
// with a number give and how the tree enters the Understanding. Every number is written out by
// hand: a sword is 18 damage and 40 blows with the widths 4 and 6 and the bonuses 1 and 2 a level, a
// stick burns 20 minutes and firewood 40, a lighting 60, and the making of the sword takes 40
// minutes and „Przekuj” 20.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { drawPiece } from "../../dist/browser/sim/pieces.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  actionMinutes,
  practiced,
  skillProgress,
} from "../../dist/browser/sim/skills.js";
import { programFromRules, ruleActivity } from "./program-fixture.mjs";
import { withEdgeSolved } from "./understanding-fixture.mjs";

const furnaceSkill = (practice, ranks = {}) => ({
  furnaceWork: { practice, ranks },
});

/** The numbers of the swords `maker` makes from the seeds 1 to 200. */
function swords(maker) {
  return Array.from(
    { length: 200 },
    (_, seed) => drawPiece("sword", maker, seed + 1).piece.numbers,
  );
}

const range = (values) => [Math.min(...values), Math.max(...values)];

test("a sword of a maker of level 4 with two ranks of „Hartowanie” takes the level and 10 blows more", () => {
  // decision: D-479 "Everything done at a furnace — the lighting, the feeding, the making of the sword and the actions the branches of its tree open — grows „Praca przy piecu” alone"
  const maker = furnaceSkill(20, { tempering: 2 });
  assert.equal(skillProgress(maker, "furnaceWork").level, 4, "precondition");
  const made = swords(maker);
  // 18 and 40, moved up by 3 levels, 1 and 2 a level, and the 5 blows of each rank.
  assert.deepEqual(range(made.map((sword) => sword.damage)), [19, 23]);
  assert.deepEqual(range(made.map((sword) => sword.blows)), [53, 59]);
});

test("„Hartowanie” adds 5 uses a rank to the iron pickaxe and 5 blows to the breastplate, and the branches of the other trees add nothing", () => {
  // decision: D-995 "„Wprawne kucie”, „Hartowanie” and „Przekucie” act on every thing made at the furnace as they act on the sword, and no branch of „Wytwarzanie narzędzi” or of „Wytwarzanie ubrań” acts at the making of one."
  const others = {
    toolCrafting: { practice: 0, ranks: { sturdyTools: 3 } },
    clothingCrafting: {
      practice: 0,
      ranks: { warmWeave: 3, durableSeams: 2, strongShield: 1 },
    },
  };
  for (const [item, name] of [
    ["ironPickaxe", "uses"],
    ["breastplate", "blows"],
  ]) {
    const made = (skills) => drawPiece(item, skills, 7).piece.numbers;
    const hardened = furnaceSkill(0, { tempering: 2 });
    assert.equal(made(hardened)[name], made({})[name] + 10, item);
    assert.deepEqual(made(others), made({}), item);
    // Level 4 moves the drawn number by 2 for each of the 3 levels above the first.
    assert.equal(made(furnaceSkill(20))[name], made({})[name] + 6, item);
  }
});

test("„Hartowanie” raises no blows of another weapon", () => {
  const hardened = furnaceSkill(20, { tempering: 2 });
  assert.deepEqual(
    drawPiece("fangKnife", hardened, 7).piece,
    drawPiece("fangKnife", {}, 7).piece,
  );
});

const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const IDLE = programFromRules();

/**
 * The furnace after the action of a craftsman of `skills` on its tile ends in the next minute, the
 * furnace holding `minutesLeft` before that minute.
 */
function furnaceAfter(action, skills, minutesLeft) {
  const { run } = newMapRun(
    withFurnace,
    3,
    IDLE,
    { mapId: "forest", characterId: 1 },
    { skills, hasNatureEnergy: false },
  );
  const flint = {
    kind: "flint",
    numbers: { shortening: 0, uses: 20 },
    wear: 0,
  };
  const ready = {
    ...run,
    furnace: { ...run.furnace, minutesLeft },
    character: {
      ...run.character,
      at: offsetToAxial(2, 1),
      backpack: { ...run.character.backpack, stick: 2, firewood: 1, flint: 1 },
      backpackPieces: [flint],
    },
    current: {
      activity: ruleActivity(action),
      startMinute: run.minute - 4,
      endMinute: run.minute + 1,
      stepTo: null,
    },
  };
  return stepMinute(ready, withFurnace, IDLE).run.furnace;
}

test("two ranks of „Oszczędny ogień” add 10 minutes to each piece of fuel and nothing to a lighting", () => {
  const thrifty = furnaceSkill(20, { thriftyFire: 2 });
  const feed = (item) =>
    furnaceAfter({ kind: "feedFurnace", item }, thrifty, 11);
  // 11 minutes, less the one of the step, and the piece: 20 or 40, each with 10 more.
  assert.equal(feed("stick").minutesLeft, 40);
  assert.equal(feed("firewood").minutesLeft, 60);
  assert.equal(
    furnaceAfter({ kind: "lightFurnace" }, thrifty, 0).minutesLeft,
    60,
  );
});

test("the branch of the fuel of the campfire does not reach the furnace", () => {
  const skills = {
    campfireCrafting: { practice: 1000, ranks: { carefulFeeding: 3 } },
  };
  const fed = furnaceAfter({ kind: "feedFurnace", item: "stick" }, skills, 11);
  assert.equal(fed.minutesLeft, 30);
});

test("two ranks of „Wprawne kucie” take 8 minutes off the sword and off „Przekuj” alone", () => {
  const deft = furnaceSkill(20, { deftForging: 2 });
  assert.equal(actionMinutes(40, "craft", deft, "sword"), 32);
  assert.equal(actionMinutes(20, "reforge", deft, "sword"), 12);
  for (const item of ["ironPickaxe", "breastplate"]) {
    assert.equal(actionMinutes(40, "craft", deft, item), 32, item);
    assert.equal(actionMinutes(20, "reforge", deft, item), 12, item);
  }
  assert.equal(actionMinutes(10, "craft", deft, "fangKnife"), 10);
  assert.equal(actionMinutes(5, "feedFurnace", deft, "stick"), 5);
});

test("what is done at a furnace practises „Praca przy piecu” alone", () => {
  // decision: D-479 "Everything done at a furnace — the lighting, the feeding, the making of the sword and the actions the branches of its tree open — grows „Praca przy piecu” alone"
  // decision: D-560 "No branch of „Krzesanie ognia” acts on it, and it does not grow that skill (D-479)."
  for (const [action, item] of [
    ["lightFurnace"],
    ["feedFurnace", "stick"],
    ["craft", "sword"],
    ["rekindleFurnace"],
    ["reforge", "sword"],
    ["craft", "ironPickaxe"],
    ["reforge", "ironPickaxe"],
    ["craft", "breastplate"],
    ["reforge", "breastplate"],
  ])
    assert.deepEqual(practiced({}, action, item), { furnaceWork: 1 }, action);
});

test("the first minute on a map with a furnace brings the tree and the actions of its branches", () => {
  // decision: D-998 "The first game minute passed on a map whose data place a furnace brings the furnace, „Idź — piec”, „Rozpal — piec” and the conditions „Czas palenia pieca” and „Piec tutaj”, whichever character passes it, and with „Rozpal — piec” come its tree, „Praca przy piecu”, and the actions of the branches of that tree, „Rozdmuchaj — piec” and „Przekuj” (D-195)."
  MAPS.forest.furnace = { col: 2, row: 1 };
  try {
    let state = withEdgeSolved(newGame(0));
    state = createCharacter(state, "Ala").state;
    state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
    const { understanding } = advanceMinutes(state, 1).state;
    assert.ok(understanding.trees.includes("furnaceWork"));
    for (const action of ["lightFurnace", "rekindleFurnace", "reforge"])
      assert.ok(understanding.actions.includes(action), action);
    assert.ok(!understanding.actions.includes("feedFurnace"));
  } finally {
    delete MAPS.forest.furnace;
  }
});
