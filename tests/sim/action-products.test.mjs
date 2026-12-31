// What an action makes and how many pieces of it: the answer the camp asks before it lets a making, a
// cooking or a dressing start. „Opraw” stands in tests/sim/dressing.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { madeBy } from "../../dist/browser/sim/action-products.js";

test("a making gives one piece of its target, a cooking one portion of its dish and the big pot three", () => {
  // decision: D-1026 "„Ugotuj — {potrawa}”, which the cook alone carries out with no pot of its own, lasts 15 game minutes and gives one portion, and „Ugotuj w garnku” takes three times its ingredients, lasts 25 game minutes and gives 3 portions."
  assert.deepEqual(madeBy({ kind: "craft", item: "driedMeat" }), {
    item: "driedMeat",
    count: 1,
  });
  assert.deepEqual(madeBy({ kind: "cookDish", item: "berrySoup" }), {
    item: "berrySoup",
    count: 1,
  });
  assert.deepEqual(madeBy({ kind: "cookPot", item: "berrySoup" }), {
    item: "berrySoup",
    count: 3,
  });
});

test("an action that makes nothing gives no thing", () => {
  assert.equal(madeBy({ kind: "explore" }), null);
});
