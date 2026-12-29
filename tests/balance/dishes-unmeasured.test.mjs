import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  existsOnMap,
  isCraftsmanThing,
  isWorkOfAnother,
  rawListOf,
} from "../../balance/craftwork.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import { REFERENCE_PROGRAMS } from "../sim/reference-programs.mjs";

// The dishes of the game (D-1023, D-1025) are no thing of the balance instrument. A dish holds the
// property `dish` and no `recipe`, so the craftsman's things, the raw lists and the programs the
// instrument measures pass it by. The instrument learns to measure dishes in another task (task 5),
// so until then no reference program holds one and a dish changes no result of a measurement.

const DISHES = Object.keys(ITEMS).filter(
  (item) => ITEMS[item].dish !== undefined,
);

// Every string of a value, at any depth, so that an item named anywhere in a program counts.
function stringsOf(value, found = []) {
  if (typeof value === "string") found.push(value);
  else if (value !== null && typeof value === "object")
    for (const each of Object.values(value)) stringsOf(each, found);
  return found;
}

test("the game has its three dishes, each with the property dish and no recipe", () => {
  // Precondition: the three dishes of the cook (D-1023) are the items the rest of the test reads.
  assert.deepEqual(DISHES.sort(), [
    "berrySoup",
    "mossBrew",
    "mushroomsWithBerries",
  ]);
  for (const dish of DISHES) assert.equal(ITEMS[dish].recipe, undefined, dish);
});

test("a dish is a craftsman's thing for no archetype, and no archetype makes it another's work", () => {
  for (const dish of DISHES) {
    assert.equal(isCraftsmanThing(dish), false, dish);
    for (const archetype of Object.keys(ARCHETYPES))
      assert.equal(
        isWorkOfAnother(dish, archetype),
        false,
        `${dish} for ${archetype}`,
      );
  }
});

test("a dish in a raw list stays as it is, and it stands on every map for every archetype", () => {
  for (const dish of DISHES) {
    assert.deepEqual(
      rawListOf([{ item: dish, count: 2 }]),
      [{ item: dish, count: 2 }],
      dish,
    );
    for (const mapId of Object.keys(MAPS))
      for (const archetype of Object.keys(ARCHETYPES))
        assert.equal(
          existsOnMap(dish, mapId, archetype),
          true,
          `${dish} on ${mapId} for ${archetype}`,
        );
  }
});

test("no reference program takes, wears or otherwise names a dish", () => {
  // Catches a program whose trip plan, gear or rules name a dish: the instrument would then measure it,
  // which it cannot do yet, and a dish would change a result that the test expects unchanged.
  for (const id of Object.keys(REFERENCE_PROGRAMS)) {
    const named = [
      ...stringsOf(REFERENCE_PROGRAMS[id]),
      ...stringsOf(needsOf(id)),
    ];
    for (const dish of DISHES)
      assert.equal(named.includes(dish), false, `${id} names ${dish}`);
  }
});
