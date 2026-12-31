// Meat is discovered by every animal that leaves a carcass (D-121). The animals are read from the loot
// of the game's data, so an animal added with a carcass is asked the same with no change here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import {
  discover,
  newUnderstanding,
} from "../../dist/browser/sim/understanding.js";
import { programFromRules } from "./program-fixture.mjs";

/** The items a new player learns in the minute in which an encounter with `creature` resolves beaten. */
function itemsOfBeating(creature) {
  const { run } = newMapRun(MAPS.forest, 1, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  });
  const after = { ...run, lastCombat: { creatureId: creature } };
  const beaten = [{ kind: "combatEnded", outcome: "creatureDefeated" }];
  return discover(newUnderstanding(), run, after, beaten)?.revealed.items ?? [];
}

test("beating any animal that leaves a carcass brings its carcass, what the carcass is dressed into and the food „Wytwórz” makes of that", () => {
  // decision: D-121 "A first beaten wolf or bear brings its carcass, meat and dried meat."
  const animals = Object.entries(CREATURES).flatMap(([creature, { loot }]) =>
    loot
      .filter(({ item }) => ITEMS[item].dressing !== undefined)
      .map(({ item }) => ({ creature, carcass: item })),
  );
  assert.ok(animals.length > 0, "precondition: an animal leaves a carcass");
  for (const { creature, carcass } of animals) {
    const meat = ITEMS[carcass].dressing.item;
    // A dish holds `dish` in place of `recipe`, so no dish of the meat is asked for.
    const food = Object.keys(ITEMS).filter(
      (item) =>
        ITEMS[item].food !== undefined &&
        ITEMS[item].recipe?.uses.some((used) => used.item === meat),
    );
    assert.ok(food.length > 0, `precondition: food is made of ${meat}`);
    const brought = itemsOfBeating(creature);
    for (const item of [carcass, meat, ...food])
      assert.ok(brought.includes(item), `${creature} does not bring ${item}`);
  }
});
