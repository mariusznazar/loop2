// The description of each thing of the game's data: every action, item, creature and condition and
// the campfire hold in their own rows one sentence that is not empty, and an item that is a resource
// takes it from its resource row, as it takes its name.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CAMPFIRE } from "../../dist/browser/sim/data/campfire.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { RESOURCES } from "../../dist/browser/sim/data/resources.js";

/** The rows of `catalog` whose description is missing, no text, or spaces alone, by their keys. */
function withoutDescription(catalog) {
  return Object.entries(catalog)
    .filter(
      ([, row]) =>
        typeof row.description !== "string" || row.description.trim() === "",
    )
    .map(([key]) => key);
}

// Catches a thing added to the data with no description, or with one of spaces alone, which the
// screen Wiedza and the pick of the editing of a rule would show as an empty line.
test("every action, item, resource, creature and condition and the campfire hold a description that is not empty after trimming", () => {
  // decision: D-487 "Each action, item, creature and condition of the game and the campfire hold in their own rows of the game's data a description, one short sentence of what the thing is and what it is for, which holds no number and no origin that another field of the data holds."
  const catalogs = {
    ACTIONS,
    ITEMS,
    RESOURCES,
    CREATURES,
    CONDITIONS,
    CAMPFIRE: { campfire: CAMPFIRE },
  };
  for (const [name, catalog] of Object.entries(catalogs))
    assert.deepEqual(withoutDescription(catalog), [], `${name} lacks none`);
});

// Catches an item that is a resource carrying a description of its own in its item row, so that the
// words of one thing stand in two places and may part.
test("an item that is a resource takes its description from its resource row", () => {
  // decision: D-444 "An item that is a resource takes its words from its resource row, so that no word stands twice"
  const resources = [
    "stick",
    "berry",
    "moss",
    "fiber",
    "stone",
    "mushroom",
    "herb",
  ];
  for (const id of resources)
    assert.equal(ITEMS[id].description, RESOURCES[id].description, id);
});
