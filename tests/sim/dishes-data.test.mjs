import assert from "node:assert/strict";
import { test } from "node:test";
import { itemTargets } from "../../dist/browser/sim/action-targets.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";

test("the soup is a counted food of 3 berries, with 50 satiety in 5 minutes and satiety slower by 50 % for 180 minutes", () => {
  // decision: D-1019 "„Zupa jagodowa” is cooked of 3 berries, gives 50 satiety, and for 180 game minutes satiety falls 50 % slower"
  // decision: D-1019 "Either is eaten in 5 game minutes"
  // decision: D-1021 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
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
      iconTitle: row.iconTitle,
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
        of: { item: "berry", count: 3 },
        slows: { need: "satiety", percent: 50, minutes: 180 },
        note: "zupa",
      },
      icon: "cauldron",
      iconTitle: "Cauldron icon",
      revealedBy: { kind: "met", archetype: "cook" },
    },
  );
});

test("the brew is a counted food of 3 pieces of moss, with 10 satiety in 5 minutes and cooling slower by 25 % for 240 minutes", () => {
  // decision: D-1019 "„Gorący wywar z mchu” is cooked of 3 pieces of moss, gives 10 satiety, and for 240 game minutes the body cools 25 % slower"
  // decision: D-1019 "Either is eaten in 5 game minutes"
  // decision: D-1021 "A dish is counted in pieces, each taking one place, and holds no numbers of its own"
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
      iconTitle: row.iconTitle,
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
        of: { item: "moss", count: 3 },
        slows: { need: "cooling", percent: 25, minutes: 240 },
        note: "wywar",
      },
      icon: "teapot-leaves",
      iconTitle: "Teapot leaves icon",
      revealedBy: { kind: "met", archetype: "cook" },
    },
  );
});

test("a dish holds no number of its own beyond its food and its dish, so no branch of a cook changes it", () => {
  // decision: D-1021 "A dish is counted in pieces, each taking one place, and holds no numbers of its own, so the branches of the cook change the cooking and not the dish"
  for (const id of ["berrySoup", "mossBrew"]) {
    assert.deepEqual(Object.keys(ITEMS[id]).sort(), [
      "accusative",
      "description",
      "dish",
      "food",
      "gender",
      "group",
      "icon",
      "iconTitle",
      "instrumental",
      "keeping",
      "name",
      "plural",
      "revealedBy",
    ]);
  }
});

test("„Wytwórz” offers no dish: neither dish has a recipe, and the targets of craft hold neither", () => {
  // The task's requirement: `dish` stands beside `recipe` and is not one, so „Wytwórz” does not offer a dish.
  assert.equal(ITEMS.berrySoup.recipe, undefined);
  assert.equal(ITEMS.mossBrew.recipe, undefined);
  const crafts = itemTargets("craft");
  assert.ok(!crafts.includes("berrySoup"));
  assert.ok(!crafts.includes("mossBrew"));
});

test("„Zjedz” takes both dishes as any food", () => {
  // decision: D-1019 "Either is eaten in 5 game minutes"
  // decision: D-443 "An action is a verb with a target, and the targets a verb takes follow from the properties of the items in the game's data"
  const eats = itemTargets("eat");
  assert.ok(eats.includes("berrySoup"));
  assert.ok(eats.includes("mossBrew"));
});
