// The data of a map that asks for pieces extracted on it (D-136): the requirement of one material and a
// number, a rung that takes it from the map that opens it, and whether a character could ever extract the
// material there (D-120, D-327). The cases lay one on Las or make rows of their
// own, apart from the maps of the game that ask for ore. Every number is written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import {
  composeMaps,
  composeRung,
  MAPS,
} from "../../dist/browser/sim/data/maps.js";
import { askedItems } from "../../dist/browser/sim/made-here.js";
import { couldEverExtract } from "../../dist/browser/sim/understanding.js";
import { withLaidMap } from "./laid-map.mjs";

const MAGE = ARCHETYPES.elementalMage.predispositions;
const CRAFTSMAN = ARCHETYPES.craftsman.predispositions;
const ORE = { item: "ore", count: 8 };

/** Las asking for `solving` in place of its own condition. */
const asking = (solving) => ({ ...MAPS.forest, solving });

/** A rung's row, opened by `opensAfter`, that gives `solving` and nothing else of its own. */
const rowOf = (solving, opensAfter = "forest") => ({
  opensAfter,
  solving,
  solvingText: "",
  goalText: "",
  completionText: "",
});

test("a map that asks for ore asks for that item, and a map that asks for no piece made or extracted on it asks for none", () => {
  assert.deepEqual(askedItems(asking({ streak: 480, extractedHere: ORE })), [
    "ore",
  ]);
  assert.deepEqual(askedItems(asking({ streak: 480 })), []);
});

test("a map whose condition holds made pieces and extracted pieces is refused, naming the map", () => {
  // decision: D-133 "A solving condition asks for pieces made on the map or for pieces extracted there, never for both."
  const both = asking({
    madeHere: { items: [{ item: "rope", count: 1 }] },
    extractedHere: ORE,
  });
  assert.throws(() => composeMaps({ quarry: both }), /quarry .*both/);
});

test("a map that asks for extracted pieces of an item no extraction takes is refused, naming the map and the item", () => {
  const sticks = asking({ extractedHere: { item: "stick", count: 8 } });
  assert.throws(() => composeMaps({ quarry: sticks }), /quarry .*stick/);
});

test("a rung takes the extracted pieces of its opener with a number of its own, and keeps the opener's where it says nothing", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  const composed = composeMaps({
    quarry: asking({ streak: 480, extractedHere: ORE }),
    quarry2: rowOf({ extractedHere: { item: "ore", count: 11 } }, "quarry"),
    quarry3: rowOf({ streak: 540 }, "quarry2"),
  });
  assert.deepEqual(composed.quarry2.solving, {
    streak: 480,
    extractedHere: { item: "ore", count: 11 },
  });
  assert.deepEqual(composed.quarry3.solving, {
    streak: 540,
    extractedHere: { item: "ore", count: 11 },
  });
});

test("a rung's row that asks for another material than its opener, or adds extracted pieces, is refused, naming the rung", () => {
  // decision: D-464 "A rung has the same resources in the same order, the same attackers and the same kinds of solving condition as the map that opens it, which its row matches by identifier and by kind and changes in their numbers alone"
  assert.throws(
    () =>
      composeRung(
        asking({ extractedHere: ORE }),
        rowOf({ extractedHere: { item: "stick", count: 8 } }),
        "Las II",
      ),
    /Las II .*stick/,
  );
  assert.throws(
    () => composeRung(MAPS.forest, rowOf({ extractedHere: ORE }), "Las II"),
    /Las II .*extractedHere, which its opener lacks/,
  );
});

test("the craftsman could extract ore and the mage not, and an item no extraction takes nobody could", () => {
  // decision: D-327 "Where the character picked in the card „Wyślij na wyprawę” cannot make one of them, the card says so in `warning`, as „Mag nie robi toporków, więc tej mapy nie rozwiąże.”, from what the character can do and not from the name of its archetype."
  assert.equal(couldEverExtract("ore", CRAFTSMAN, "forest"), true);
  assert.equal(couldEverExtract("ore", MAGE, "forest"), false);
  assert.equal(couldEverExtract("ore", ["extraction"], "forest"), true);
  assert.equal(couldEverExtract("stick", CRAFTSMAN, "forest"), false);
});

test("a map that suppresses the skill of extraction leaves the craftsman unable to extract ore, and another map does not", () => {
  // decision: D-120 "On a map whose data list a character skill as suppressed, a character in a map run there uses neither the actions of that skill nor its branches, though it has them, as if the skill did not stand among the predispositions of its archetype"
  withLaidMap("forest", { suppresses: ["extraction"] }, () => {
    assert.equal(couldEverExtract("ore", CRAFTSMAN, "forest"), false);
    assert.equal(couldEverExtract("ore", CRAFTSMAN, "forestEdge"), true);
  });
});
