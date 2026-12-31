// The condition of a kind a program gets when the player picks it, made from the data: its first
// number and its first target.
import assert from "node:assert/strict";
import { test } from "node:test";
import { newCondition } from "../../dist/browser/sim/new-condition.js";

test("a kind that points at nothing takes its first number, where it takes one", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first"
  assert.deepEqual(newCondition("always", [], []), { kind: "always" });
  assert.deepEqual(newCondition("temperatureBelow", [], []), {
    kind: "temperatureBelow",
    value: 36.5,
  });
});

test("a kind that points at a resource takes the first one given, and none where none is given", () => {
  assert.deepEqual(newCondition("hereBelow", ["stone", "stick"], []), {
    kind: "hereBelow",
    resource: "stone",
    value: 1,
  });
  assert.equal(newCondition("hereBelow", [], ["stick"]), null);
});

test("„Zapas” takes Patyk where it is given, otherwise the first item given", () => {
  // decision: D-423 "A new condition „Zapas” starts with the item the game's data names as its default, Patyk, beside its default number 8, where the character knows that item."
  assert.deepEqual(newCondition("itemBelow", [], ["berry", "stick"]), {
    kind: "itemBelow",
    item: "stick",
    value: 8,
  });
  // decision: D-423 "Where the character does not know it, the condition starts with the first item the character knows"
  assert.deepEqual(newCondition("itemBelow", [], ["berry", "mushroom"]), {
    kind: "itemBelow",
    item: "berry",
    value: 8,
  });
  assert.equal(newCondition("itemBelow", ["stick"], []), null);
});

test("„Miejsce wyposażenia” takes a place of the gear and no number", () => {
  assert.deepEqual(newCondition("emptyPlace", [], []), {
    kind: "emptyPlace",
    place: "mainHand",
  });
});
