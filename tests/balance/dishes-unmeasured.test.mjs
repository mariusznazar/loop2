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
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_ARCHETYPES,
} from "../sim/reference-programs.mjs";

// The dishes of the game (D-1023, D-1025) are no craftsman's thing for the balance instrument. A dish
// holds the property `dish` and no `recipe`, so the craftsman's things and the raw lists pass it by. Of
// the reference programs the cook's alone name a dish, one he cooks on the map, so a dish changes no
// result of a measurement with another archetype, nor any stock.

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

/** The dishes among the strings of `values`, in the order of `DISHES`. */
function dishesIn(...values) {
  const named = values.flatMap((value) => stringsOf(value));
  return DISHES.filter((dish) => named.includes(dish));
}

test("no reference program but the cook's holds a dish", () => {
  // Catches a dish in the trip plan, the gear or the rules of a program of another archetype, who cooks
  // none, and a program of the cook that lost its dish.
  for (const id of Object.keys(REFERENCE_PROGRAMS)) {
    const expected =
      REFERENCE_PROGRAM_ARCHETYPES[id] === "cook" ? ["berrySoup"] : [];
    assert.deepEqual(
      dishesIn(REFERENCE_PROGRAMS[id], needsOf(id)),
      expected,
      id,
    );
  }
});

test("no reference program asks the stock for a dish", () => {
  // Catches a dish on a list „Zabierz” or in the gear: no map lays one, so the stock would never be full.
  for (const [id, { tripPlan }] of Object.entries(REFERENCE_PROGRAMS))
    assert.deepEqual(dishesIn(tripPlan.take, needsOf(id)), [], id);
});
