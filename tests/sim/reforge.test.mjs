// „Przekuj — miecz” (D-995, D-380): which sword it takes, when it starts and what it leaves. Every
// number is written out by hand: the work takes 20 minutes, a rank of „Wprawne kucie” takes 4 of them
// off, a sword of 40 blows has lost half at 20, one of 41 blows at 21, and the reforging gives 3 ores.
import assert from "node:assert/strict";
import { test } from "node:test";
import { backpackCap, newGear } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { finishUse } from "../../dist/browser/sim/landing.js";
import { countMadeHere } from "../../dist/browser/sim/made-here.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { ruleFaults } from "../../dist/browser/sim/rule-faults.js";
import { pickActivity, stepMinute } from "../../dist/browser/sim/run.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { laidRun } from "./order-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

// The cases compose their own map with a furnace.
const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);
const beside = offsetToAxial(0, 3);
const REFORGE = { kind: "reforge", item: "sword" };
const IDLE = programFromRules();
const REFORGING = programFromRules({
  condition: { kind: "always" },
  action: REFORGE,
});
const BOUGHT = {
  furnaceWork: { practice: 1000, ranks: { reforging: 1 } },
};

const sword = (wear, { blows = 40, ...more } = {}) => ({
  kind: "sword",
  numbers: { damage: 18, blows },
  wear,
  ...more,
});

/** A run of a craftsman with `swords` in the backpack, on `here`, by a furnace with `minutesLeft`. */
function at({
  swords = [sword(20)],
  minutesLeft = 20,
  here = furnaceAt,
  skills = BOUGHT,
  items = {},
  gearPieces,
  counts,
}) {
  const run = laidRun({
    map: withFurnace,
    backpackPieces: swords,
    items,
    gearPieces,
    counts,
  });
  return {
    ...run,
    furnace: { ...run.furnace, minutesLeft },
    character: { ...run.character, at: here, skills },
  };
}

/** `run` after it picks „Przekuj — miecz” and carries it to its end, with the minutes it lasted. */
function reforged(run) {
  let current = pickActivity(run, REFORGING).run;
  assert.deepEqual(current.current.activity.action, REFORGE, "precondition");
  const { startMinute, endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, withFurnace, IDLE).run;
  return { run: current, minutes: endMinute - startMinute };
}

test("of three swords the second, the first worn by half, is turned into 3 ores", () => {
  // decision: D-995 "It takes the first such sword of the backpack, one brought into the map run too, its enchantment is lost, and the action does not start where the backpack, with the sword gone from it, has no room for all the ore."
  const made = reforged(at({ swords: [sword(19), sword(20), sword(30)] }));
  assert.equal(made.minutes, 20);
  assert.equal(made.run.furnace.minutesLeft, 0);
  assert.deepEqual(made.run.character.backpackPieces, [sword(19), sword(30)]);
  assert.equal(made.run.character.backpack.sword, 2);
  assert.equal(made.run.character.backpack.ore, 3);
  assert.equal(made.run.practice.furnaceWork, 1);
});

test("a sword of 41 blows has lost half at 21 and not at 20", () => {
  // decision: D-995 "„Przekuj — miecz” turns a sword of the backpack that has lost at least half of its blows into 3 ores"
  assert.equal(
    actionRefusal(at({ swords: [sword(20, { blows: 41 })] }), REFORGE),
    "za małe zużycie: 20 z 21 ciosów",
  );
  assert.equal(
    actionRefusal(at({ swords: [sword(21, { blows: 41 })] }), REFORGE),
    null,
  );
});

test("the enchantment of the reforged sword is gone with it", () => {
  const enchantment = { kind: "flame", value: 4 };
  const made = reforged(at({ swords: [sword(25, { enchantment })] }));
  assert.deepEqual(made.run.character.backpackPieces, []);
  assert.equal(made.run.character.backpack.ore, 3);
});

test("„Przekuj — miecz” names the furnace, then the sword, then its wear, then the room", () => {
  // decision: D-380 "„Przekuj — miecz” names after the furnace „brakuje 1 × miecz”, then „za małe zużycie: {n} z {m} ciosów” of the most worn sword of the backpack, then „za mało miejsca w plecaku: {n} z 3”."
  const reason = (given) => actionRefusal(at(given), REFORGE);
  const none = { swords: [] };
  assert.equal(reason({ ...none, here: beside }), "nie ma tu pieca");
  assert.equal(reason({ ...none, minutesLeft: 0 }), "piec jest zimny");
  assert.equal(
    reason({ ...none, minutesLeft: 19 }),
    "piec zgaśnie za wcześnie",
  );
  assert.equal(reason(none), "brakuje 1 × miecz");
  assert.equal(
    reason({ swords: [sword(3), sword(17), sword(8)] }),
    "za małe zużycie: 17 z 20 ciosów",
  );
});

test("the sword in the hand is never taken", () => {
  const run = at({ swords: [], gearPieces: { mainHand: sword(39) } });
  assert.equal(actionRefusal(run, REFORGE), "brakuje 1 × miecz");
  assert.equal(finishUse(run, REFORGE, BOUGHT, []), run);
});

test("„Przekuj — miecz” reads and takes no worn piece that is not a sword", () => {
  const flint = {
    kind: "flint",
    numbers: { shortening: 0, uses: 60 },
    wear: 50,
  };
  const made = reforged(at({ swords: [flint, sword(20)] }));
  assert.deepEqual(made.run.character.backpackPieces, [flint]);
  assert.equal(
    actionRefusal(at({ swords: [flint, sword(3)] }), REFORGE),
    "za małe zużycie: 3 z 20 ciosów",
  );
});

test("the room for the ore is counted with the sword gone from the backpack", () => {
  // decision: D-995 "It takes the first such sword of the backpack, one brought into the map run too, its enchantment is lost, and the action does not start where the backpack, with the sword gone from it, has no room for all the ore."
  const cap = backpackCap(at({}).character);
  // The backpack holds the sword and sticks, `free` places short of the cap before the work.
  const withFree = (free) => at({ items: { stick: cap - 1 - free } });
  assert.equal(
    actionRefusal(withFree(1), REFORGE),
    "za mało miejsca w plecaku: 2 z 3",
  );
  assert.equal(
    finishUse(withFree(1), REFORGE, BOUGHT, []).furnace.minutesLeft,
    20,
  );
  assert.equal(reforged(withFree(2)).run.character.backpack.ore, 3);
});

test("„Wprawne kucie” shortens the work, and the furnace needs the shortened time alone", () => {
  const skills = {
    furnaceWork: {
      practice: 1000,
      ranks: { reforging: 1, deftForging: 1 },
    },
  };
  assert.equal(
    actionRefusal(at({ skills, minutesLeft: 15 }), REFORGE),
    "piec zgaśnie za wcześnie",
  );
  assert.equal(reforged(at({ skills, minutesLeft: 16 })).minutes, 16);
});

test("without „Przekucie” the reforging does not start", () => {
  const skills = { furnaceWork: { practice: 1000, ranks: {} } };
  assert.equal(actionRefusal(at({ skills }), REFORGE), "gałąź niewykupiona");
});

test("a reforging that cannot take hold at its end changes nothing", () => {
  for (const [name, given] of [
    ["away from the furnace", { here: beside }],
    ["no sword worn by half", { swords: [sword(19)] }],
  ]) {
    const run = at(given);
    assert.equal(finishUse(run, REFORGE, BOUGHT, []), run, name);
  }
});

test("„Przekuj” turns the iron pickaxe worn by half into 2 ores and the breastplate into 3", () => {
  // decision: D-995 "„Wprawne kucie”, „Hartowanie” and „Przekucie” act on every thing made at the furnace as they act on the sword, and no branch of „Wytwarzanie narzędzi” or of „Wytwarzanie ubrań” acts at the making of one."
  const pickaxe = (wear) => ({
    kind: "ironPickaxe",
    numbers: { uses: 50 },
    wear,
  });
  const breastplate = (wear) => ({
    kind: "breastplate",
    numbers: { reduction: 2, insulation: 10, blows: 40 },
    wear,
  });
  for (const [piece, half, ore, unit] of [
    [pickaxe, 25, 2, "użyć"],
    [breastplate, 20, 3, "ciosów"],
  ]) {
    const item = piece(0).kind;
    const action = { kind: "reforge", item };
    assert.equal(
      actionRefusal(at({ swords: [piece(half - 1)] }), action),
      `za małe zużycie: ${half - 1} z ${half} ${unit}`,
    );
    const after = finishUse(at({ swords: [piece(half)] }), action, BOUGHT, []);
    assert.equal(after.character.backpack[item], 0, item);
    assert.equal(after.character.backpack.ore, ore, item);
  }
});

test("the ore of a sword does not count as extracted on the map", () => {
  // decision: D-995 "The ore counts as brought in and never as extracted there (D-136)."
  const made = reforged(at({ items: { ore: 2 }, counts: { ore: 2 } }));
  assert.equal(made.run.character.backpack.ore, 5);
  assert.equal(
    countMadeHere(made.run.character, made.run.madeHereCounts, "ore"),
    2,
  );
});

test("a rule asking for ore that „Przekuj” gives back has no fault of its threshold", () => {
  // decision: D-305 "Where the game is not certain it shows no mark"
  const chip = {
    condition: { kind: "itemBelow", item: "ore", value: 2 },
    action: { kind: "chip", resource: "ore" },
  };
  const forge = {
    condition: { kind: "always" },
    action: { kind: "craft", item: "sword" },
  };
  const reforge = { condition: { kind: "always" }, action: REFORGE };
  const faultOfForge = (...rules) => {
    const program = programFromRules(...rules);
    const state = createCharacter(newKnowingGame(), "Ala", "craftsman").state;
    const { id } = state.team.characters.at(-1);
    const run = { mapId: "forest", character: { id, skills: BOUGHT } };
    return ruleFaults({
      program,
      reach: reachOf({ ...state, run }),
      skills: BOUGHT,
      mapId: "forest",
      backpack: Object.fromEntries(Object.keys(ITEMS).map((id) => [id, 0])),
      gear: newGear(),
    })[2]?.kind;
  };
  assert.equal(faultOfForge(chip, forge), "threshold");
  assert.equal(faultOfForge(chip, forge, reforge), undefined);
  // The sword gives back ore and no other item.
  const gatherFiber = {
    condition: { kind: "itemBelow", item: "fiber", value: 2 },
    action: { kind: "gather", resource: "fiber" },
  };
  const rope = {
    condition: { kind: "always" },
    action: { kind: "craft", item: "rope" },
  };
  assert.equal(faultOfForge(gatherFiber, rope, reforge), "threshold");
});

test("the room for the ore is counted in the places of the ore", (t) => {
  // decision: D-64 "A piece takes the places its item's data give"
  ITEMS.ore.places = 5;
  t.after(() => delete ITEMS.ore.places);
  const cap = backpackCap(at({}).character);
  // 5 free places once the sword is gone: one piece of ore of the 3.
  assert.equal(
    actionRefusal(at({ items: { stick: cap - 5 } }), REFORGE),
    "za mało miejsca w plecaku: 1 z 3",
  );
});
