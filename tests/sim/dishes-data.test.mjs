import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { chestRefusal } from "../../dist/browser/sim/camp-pick.js";
import {
  lackingFirst,
  newBackpack,
  takenFrom,
} from "../../dist/browser/sim/character.js";
import { BALANCE } from "../../dist/browser/sim/data/balance.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";

/** A made-up list of two entries, whose counts differ from those of any dish of the data. */
const TWO_ENTRIES = [
  { item: "berry", count: 2 },
  { item: "moss", count: 3 },
];

const store = (pieces, leaveAtLeast = {}) => ({
  chest: { pieces },
  leaveAtLeast,
});

/** `count` portions to be made, of a dish that takes one place each. */
const soups = (count) => ({ berrySoup: count });

test("a backpack short of a list of pieces names the first entry it lacks", () => {
  const holding = (pieces) => ({ ...newBackpack(), ...pieces });
  assert.equal(lackingFirst(holding({ berry: 2, moss: 3 }), TWO_ENTRIES), null);
  assert.equal(lackingFirst(holding({}), TWO_ENTRIES), "brakuje 2 × jagoda");
  assert.equal(
    lackingFirst(holding({ berry: 2, moss: 1 }), TWO_ENTRIES),
    "brakuje 2 × mech",
  );
});

test("a list of pieces leaves the backpack whole or not at all", () => {
  const holding = (pieces) => ({ ...newBackpack(), ...pieces });
  const backpack = holding({ berry: 5, moss: 3, stick: 1 });
  assert.deepEqual(
    takenFrom(backpack, TWO_ENTRIES),
    holding({ berry: 3, stick: 1 }),
  );
  assert.deepEqual(backpack, holding({ berry: 5, moss: 3, stick: 1 }));
  assert.equal(takenFrom(holding({ berry: 5, moss: 2 }), TWO_ENTRIES), null);
});

test("the chest refuses a list of pieces by the first entry it lacks", () => {
  assert.equal(
    chestRefusal(store({ berry: 2, moss: 3 }), TWO_ENTRIES, soups(1)),
    null,
  );
  assert.deepEqual(chestRefusal(store({}), TWO_ENTRIES, soups(1)), {
    kind: "missing",
    item: "berry",
  });
  assert.deepEqual(chestRefusal(store({ berry: 2 }), TWO_ENTRIES, soups(1)), {
    kind: "missing",
    item: "moss",
  });
});

test("an entry the player leaves in the chest is named before an earlier entry that is missing", () => {
  assert.deepEqual(
    chestRefusal(
      store({ berry: 1, moss: 3 }, { moss: 1 }),
      TWO_ENTRIES,
      soups(1),
    ),
    { kind: "leave", item: "moss" },
  );
});

test("the room of the chest counts the places of every entry that leaves it", () => {
  // A full chest: the five pieces of the list leave it and free five places, so five portions fit and six do not.
  const full = store({ berry: 2, moss: 3, stick: BALANCE.chestCapacity - 5 });
  assert.equal(chestRefusal(full, TWO_ENTRIES, soups(5)), null);
  assert.deepEqual(chestRefusal(full, TWO_ENTRIES, soups(6)), { kind: "full" });
});

test("the soup is a counted food of 3 berries, with 50 satiety in 5 minutes and satiety slower by 50 % for 180 minutes", () => {
  // decision: D-1023 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower"
  // decision: D-1023 "Either is eaten in 5 game minutes"
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
  const row = ITEMS.berrySoup;
  assert.deepEqual(
    {
      name: row.name,
      gender: row.gender,
      accusative: row.accusative,
      instrumental: row.instrumental,
      group: row.group,
      keeping: row.keeping,
      food: row.food,
      dish: row.dish,
      icon: row.icon,
      revealedBy: row.revealedBy,
    },
    {
      name: "zupa jagodowa",
      gender: "feminine",
      accusative: "zupę jagodową",
      instrumental: "zupą jagodową",
      group: "food",
      keeping: "counted",
      food: { satiety: 50, minutes: 5 },
      dish: {
        of: [{ item: "berry", count: 3 }],
        effect: { kind: "slows", need: "satiety", percent: 50, minutes: 180 },
        note: "zupa",
      },
      icon: "berry-soup",
      revealedBy: { kind: "met", archetype: "cook" },
    },
  );
});

test("the brew is a counted food of 3 pieces of moss, with 10 satiety in 5 minutes and cooling slower by 25 % for 240 minutes", () => {
  // decision: D-1023 "„Gorący wywar z mchu” is cooked of 3 pieces of moss, gives 10 satiety, and for 240 game minutes the body cools 25 % slower"
  // decision: D-1023 "Either is eaten in 5 game minutes"
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
  const row = ITEMS.mossBrew;
  assert.deepEqual(
    {
      name: row.name,
      gender: row.gender,
      accusative: row.accusative,
      instrumental: row.instrumental,
      group: row.group,
      keeping: row.keeping,
      food: row.food,
      dish: row.dish,
      icon: row.icon,
      revealedBy: row.revealedBy,
    },
    {
      name: "gorący wywar z mchu",
      gender: "masculine",
      accusative: "gorący wywar z mchu",
      instrumental: "gorącym wywarem z mchu",
      group: "food",
      keeping: "counted",
      food: { satiety: 10, minutes: 5 },
      dish: {
        of: [{ item: "moss", count: 3 }],
        effect: { kind: "slows", need: "cooling", percent: 25, minutes: 240 },
        note: "wywar",
      },
      icon: "moss-brew",
      revealedBy: { kind: "met", archetype: "cook" },
    },
  );
});

test("a dish holds no number of its own beyond its food and its dish, so no branch of a cook changes it", () => {
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own, so the branches of the cook change the cooking and not the dish"
  for (const id of [
    "berrySoup",
    "mossBrew",
    "mushroomsWithBerries",
    "stew",
    "pemmican",
    "herbBroth",
  ]) {
    assert.deepEqual(Object.keys(ITEMS[id]).sort(), [
      "accusative",
      "description",
      "dish",
      "food",
      "gender",
      "group",
      "icon",
      "instrumental",
      "keeping",
      "name",
      "plural",
      "revealedBy",
    ]);
  }
});

test("the mushrooms with berries are a counted food of 2 mushrooms and 1 berry, with 45 satiety in 5 minutes and nature energy back twice as fast for 180 minutes", () => {
  // decision: D-1023 "„Grzyby z jagodami” is cooked of 2 mushrooms and 1 berry, gives 45 satiety and is eaten in 5 game minutes, and for 180 game minutes nature energy comes back twice as fast (D-377), all of them starting values of the game's data too."
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
  const row = ITEMS.mushroomsWithBerries;
  assert.deepEqual(
    {
      name: row.name,
      gender: row.gender,
      accusative: row.accusative,
      instrumental: row.instrumental,
      plural: row.plural,
      group: row.group,
      keeping: row.keeping,
      food: row.food,
      dish: row.dish,
      icon: row.icon,
      revealedBy: row.revealedBy,
    },
    {
      name: "grzyby z jagodami",
      gender: "plural",
      accusative: "grzyby z jagodami",
      instrumental: "grzybami z jagodami",
      plural: {
        one: "porcja grzybów z jagodami",
        oneAccusative: "porcję grzybów z jagodami",
        few: "porcje grzybów z jagodami",
        many: "porcji grzybów z jagodami",
      },
      group: "food",
      keeping: "counted",
      food: { satiety: 45, minutes: 5 },
      dish: {
        of: [
          { item: "mushroom", count: 2 },
          { item: "berry", count: 1 },
        ],
        effect: {
          kind: "hastens",
          what: "natureEnergy",
          percent: 100,
          minutes: 180,
        },
        note: "grzyby",
      },
      icon: "mushrooms-with-berries",
      revealedBy: { kind: "recipeGiven", item: "mushroomsWithBerries" },
    },
  );
});

test("the stew is a counted food of 2 meat and 1 mushroom, with 60 satiety in 5 minutes and „Uderz” 4 stronger for 180 minutes", () => {
  // decision: D-1023 "„Gulasz”, the first dish of meat, is cooked of 2 pieces of meat and 1 mushroom, gives 60 satiety and is eaten in 5 game minutes."
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
  // decision: D-1006 "The recipe of „gulasz” is the one that „Las — wykrot” gives, at its first completion by hand."
  const row = ITEMS.stew;
  assert.deepEqual(
    {
      name: row.name,
      gender: row.gender,
      accusative: row.accusative,
      instrumental: row.instrumental,
      group: row.group,
      keeping: row.keeping,
      food: row.food,
      dish: row.dish,
      icon: row.icon,
      revealedBy: row.revealedBy,
    },
    {
      name: "gulasz",
      gender: "masculine",
      accusative: "gulasz",
      instrumental: "gulaszem",
      group: "food",
      keeping: "counted",
      food: { satiety: 60, minutes: 5 },
      dish: {
        of: [
          { item: "meat", count: 2 },
          { item: "mushroom", count: 1 },
        ],
        effect: {
          kind: "strengthens",
          action: "strike",
          damage: 4,
          minutes: 180,
        },
        note: "gulasz",
      },
      icon: "stew",
      revealedBy: { kind: "recipeGiven", item: "stew" },
    },
  );
});

test("„pemikan” is a counted food of 2 meat and 3 berries, with 80 satiety in 5 minutes and satiety slower by 75 % for 480 minutes", () => {
  // decision: D-1023 "„Pemikan” is cooked of 2 pieces of meat and 3 berries, gives 80 satiety and is eaten in 5 game minutes, and for 480 game minutes satiety falls 75 % slower, at the camp as on a map"
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
  const row = ITEMS.pemmican;
  assert.deepEqual(
    {
      name: row.name,
      gender: row.gender,
      accusative: row.accusative,
      instrumental: row.instrumental,
      group: row.group,
      keeping: row.keeping,
      food: row.food,
      dish: row.dish,
      icon: row.icon,
      revealedBy: row.revealedBy,
    },
    {
      name: "pemikan",
      gender: "masculine",
      accusative: "pemikan",
      instrumental: "pemikanem",
      group: "food",
      keeping: "counted",
      food: { satiety: 80, minutes: 5 },
      dish: {
        of: [
          { item: "meat", count: 2 },
          { item: "berry", count: 3 },
        ],
        effect: { kind: "slows", need: "satiety", percent: 75, minutes: 480 },
        note: "pemikan",
      },
      icon: "pemmican",
      revealedBy: { kind: "recipeGiven", item: "pemmican" },
    },
  );
});

test("the herb broth is a counted food of 2 herbs and 1 mushroom, with 30 satiety in 5 minutes and health back five times as fast for 240 minutes", () => {
  // decision: D-1023 "„Polewka ziołowa” is cooked of 2 herbs and 1 mushroom, gives 30 satiety and is eaten in 5 game minutes, and for 240 game minutes health comes back five times as fast as it does by itself (D-387), in the game minutes in which it comes back at all (D-60)"
  // decision: D-1025 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
  const row = ITEMS.herbBroth;
  assert.deepEqual(
    {
      name: row.name,
      gender: row.gender,
      accusative: row.accusative,
      instrumental: row.instrumental,
      group: row.group,
      keeping: row.keeping,
      food: row.food,
      dish: row.dish,
      icon: row.icon,
      revealedBy: row.revealedBy,
    },
    {
      name: "polewka ziołowa",
      gender: "feminine",
      accusative: "polewkę ziołową",
      instrumental: "polewką ziołową",
      group: "food",
      keeping: "counted",
      food: { satiety: 30, minutes: 5 },
      dish: {
        of: [
          { item: "herb", count: 2 },
          { item: "mushroom", count: 1 },
        ],
        effect: { kind: "hastens", what: "health", percent: 400, minutes: 240 },
        note: "polewka",
      },
      icon: "herb-broth",
      revealedBy: { kind: "recipeGiven", item: "herbBroth" },
    },
  );
});

test("„Wytwórz” offers no dish: no dish has a recipe, and the targets of craft hold neither", () => {
  // The task's requirement: `dish` stands beside `recipe` and is not one, so „Wytwórz” does not offer a dish.
  assert.equal(ITEMS.berrySoup.recipe, undefined);
  assert.equal(ITEMS.mossBrew.recipe, undefined);
  assert.equal(ITEMS.mushroomsWithBerries.recipe, undefined);
  assert.equal(ITEMS.stew.recipe, undefined);
  assert.equal(ITEMS.pemmican.recipe, undefined);
  assert.equal(ITEMS.herbBroth.recipe, undefined);
  const crafts = itemTargets("craft");
  assert.ok(!crafts.includes("berrySoup"));
  assert.ok(!crafts.includes("mossBrew"));
  assert.ok(!crafts.includes("mushroomsWithBerries"));
  assert.ok(!crafts.includes("stew"));
  assert.ok(!crafts.includes("pemmican"));
  assert.ok(!crafts.includes("herbBroth"));
});

test("„Zjedz” takes every dish as any food", () => {
  // decision: D-1023 "Either is eaten in 5 game minutes"
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const eats = itemTargets("eat");
  assert.ok(eats.includes("berrySoup"));
  assert.ok(eats.includes("mossBrew"));
  assert.ok(eats.includes("mushroomsWithBerries"));
  assert.ok(eats.includes("stew"));
  assert.ok(eats.includes("pemmican"));
  assert.ok(eats.includes("herbBroth"));
});
