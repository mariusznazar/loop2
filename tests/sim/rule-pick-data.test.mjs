import assert from "node:assert/strict";
import { test } from "node:test";
import { conditionTarget } from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import {
  CONDITIONS,
  CONDITION_GROUPS,
} from "../../dist/browser/sim/data/conditions.js";

/** A map from the id of each row of a table to the value of one field of that row. */
function fieldOf(table, field) {
  return Object.fromEntries(
    Object.entries(table).map(([id, row]) => [id, row[field]]),
  );
}

test("the pick of a condition sets the conditions in four named groups, in this order", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups"
  assert.deepEqual(
    Object.entries(CONDITION_GROUPS).map(([id, group]) => [id, group.label]),
    [
      ["body", "Ciało"],
      ["backpack", "Plecak"],
      ["terrain", "Teren"],
      ["other", "Inne"],
    ],
  );
});

test("each condition names the group of the pick it stands in", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups: Ciało — Temperatura, Sytość, Zdrowie, Energia natury, Miejsce wyposażenia; Plecak — Zapas, Wolne miejsca w plecaku; Teren — Tu leży, Czas palenia ogniska, Ognisko tutaj; and Inne — Zawsze, Zdrowie przeciwnika."
  assert.deepEqual(fieldOf(CONDITIONS, "group"), {
    always: "other",
    hereBelow: "terrain",
    temperatureBelow: "body",
    satietyBelow: "body",
    fedSatietyBelow: "body",
    natureEnergyBelow: "body",
    staminaBelow: "body",
    itemBelow: "backpack",
    backpackRoomBelow: "backpack",
    campfireLeftBelow: "terrain",
    healthBelow: "body",
    opponentHealthBelow: "other",
    opponentPrepares: "other",
    awayFromCampfire: "terrain",
    furnaceLeftBelow: "terrain",
    awayFromFurnace: "terrain",
    emptyPlace: "body",
    dishBelow: "body",
    // D-290 places the condition „Czas do możliwej napaści” in „Inne”, last of that group.
    attackPossibleWithin: "other",
    // D-290 places the three conditions of a journey at the end of „Teren”.
    campDistanceBelow: "terrain",
    farthestBelow: "terrain",
    inLand: "terrain",
  });
});

test("each condition names what it points at: a resource, an item, a place of the gear, a kind of a move or nothing, read through conditionTarget", () => {
  // decision: D-290 "The pick of a condition sets the conditions in four named groups"
  // „Miejsce wyposażenia” points at a place of the gear the player picks, not at an item or a resource.
  const expected = {
    always: "none",
    hereBelow: "resource",
    temperatureBelow: "none",
    satietyBelow: "none",
    fedSatietyBelow: "none",
    natureEnergyBelow: "none",
    staminaBelow: "none",
    itemBelow: "item",
    backpackRoomBelow: "none",
    campfireLeftBelow: "none",
    healthBelow: "none",
    opponentHealthBelow: "none",
    opponentPrepares: "move",
    awayFromCampfire: "none",
    furnaceLeftBelow: "none",
    awayFromFurnace: "none",
    emptyPlace: "gear",
    dishBelow: "none",
    attackPossibleWithin: "none",
    campDistanceBelow: "none",
    farthestBelow: "none",
    inLand: "land",
  };
  assert.deepEqual(fieldOf(CONDITIONS, "target"), expected);
  for (const [id, target] of Object.entries(expected)) {
    assert.equal(conditionTarget(id), target, `conditionTarget(${id})`);
  }
});

test("the thirty-two actions that take a target hold the question of step 2 of the pick, and no other action holds one", () => {
  // decision: D-290 "The pick of an action sets the actions in seven named groups"
  // The question of step „2” is the data's own text; a slice of the view repeats none of it.
  const expected = {
    walkTo: "Dokąd iść?",
    gather: "Co zebrać?",
    patrol: "Co zebrać obchodem?",
    chip: "Co odłupać?",
    split: "Co rozłupać?",
    drop: "Co wyrzucić?",
    lightItem: "Co zapalić?",
    flintItem: "Co zapalić?",
    feedCampfire: "Czym zasilić?",
    feed: "Czym nakarmić?",
    feedFurnace: "Co dołożyć?",
    reforge: "Co przekuć?",
    eat: "Co zjeść?",
    cookDish: "Co ugotować?",
    cookPot: "Co ugotować?",
    dress: "Co oprawić?",
    tend: "Czym opatrzyć?",
    strike: "Czym uderzyć?",
    pressure: "Czym ucisnąć ranę?",
    equip: "Co założyć?",
    craft: "Co wytworzyć?",
    repair: "Co naprawić?",
    sharpen: "Co naostrzyć?",
    patch: "Co załatać?",
    renew: "Co odnowić?",
    sense: "Co wyczuć?",
    throwWeapon: "Czym rzucić?",
    summon: "Co przywołać?",
    enchantFlame: "Co zakląć?",
    enchantEmber: "Co zakląć?",
    enchantFrost: "Co zakląć?",
    enchantWarmth: "Co zakląć?",
  };
  const held = Object.fromEntries(
    Object.entries(ACTIONS)
      .filter(([, def]) => def.question !== undefined)
      .map(([id, def]) => [id, def.question]),
  );
  assert.deepEqual(held, expected);
});
