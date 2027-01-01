// „Działanie potrawy” (D-376, D-1023, D-988): the minutes left to the working dish, 0 where none works.
// Every expected value below is written out by hand from the decisions, not read from the data.
import assert from "node:assert/strict";
import { test } from "node:test";
import { campView } from "../../dist/browser/sim/camp-pick.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { campCharacter, campEntry, campStore } from "./camp-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";

const dishBelow = (value, opposite) => ({
  kind: "dishBelow",
  value,
  ...(opposite ? { opposite: true } : {}),
});

/** A map run of forest with a working dish of `minutesLeft` minutes, or none when it is null. */
function runWithDish(minutesLeft) {
  const { run } = newMapRun(MAPS.forest, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  });
  const dish = minutesLeft === null ? null : { item: "berrySoup", minutesLeft };
  return { ...run, dish };
}

test("the condition is in the group Ciało, after „Miejsce wyposażenia”, with the numbers 0 to 480 and 1 at first", () => {
  // decision: D-376 "Every character has „Działanie potrawy”: 0 to 480 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  // decision: D-290 "„Ugotuj” and „Ugotuj w garnku” stand in this order right after „Zjedz” in Żywność, and the condition „Działanie potrawy” right after „Miejsce wyposażenia” in Ciało."
  const def = CONDITIONS.dishBelow;
  assert.ok(def, "the data lists the condition");
  assert.equal(def.label, "Działanie potrawy");
  assert.equal(def.group, "body");
  assert.equal(def.place, 6);
  assert.equal(def.target, "none");
  assert.deepEqual(def.directions, {
    plain: "poniżej",
    opposite: "co najmniej",
    first: "plain",
  });
  assert.equal(def.defaultValue, 1);
  assert.equal(def.min, 0);
  assert.equal(def.max, 480);
  assert.equal(def.step, 1);
  assert.equal(def.unit, "min");
});

// Catches a dish that lasts longer than a rule can ask about: a new one, or a longer one, in the data.
test("no dish works longer than the condition reaches", () => {
  // decision: D-376 "Every character has „Działanie potrawy”: 0 to 480 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  const dishes = Object.values(ITEMS).filter((item) => item.dish);
  assert.ok(dishes.length > 0, "the data holds dishes");
  for (const { name, dish } of dishes) {
    assert.ok(dish.effect.minutes <= CONDITIONS.dishBelow.max, name);
  }
});

test("the program takes 0 to 480 minutes in steps of 1 in both directions, and refuses what lies outside", () => {
  // decision: D-376 "The program check refuses a number that is no finite number, lies outside the range or off the step"
  const checked = (value, opposite) =>
    checkProgram(
      programFromRules({
        condition: dishBelow(value, opposite),
        action: { kind: "wander" },
      }),
      null,
    ).groups[0].rules[0].condition;
  for (const value of [0, 1, 241, 480]) {
    assert.deepEqual(checked(value, false), dishBelow(value, false));
    assert.deepEqual(checked(value, true), dishBelow(value, true));
  }
  for (const value of [-1, 481, 0.5, "1"]) {
    assert.throws(() => checked(value, false), undefined, `value ${value}`);
  }
});

test("„poniżej” holds while the working dish has fewer minutes left than the number", () => {
  // decision: D-376 "Every character has „Działanie potrawy”: 0 to 480 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  const holds = (minutesLeft, value) =>
    conditionHolds(runWithDish(minutesLeft), dishBelow(value));
  assert.equal(holds(140, 140), false, "140 minutes left, not below 140");
  assert.equal(holds(139, 140), true, "139 minutes left, below 140");
  assert.equal(holds(1, 2), true);
});

test("„co najmniej” holds from the number up, and is the reverse of „poniżej”", () => {
  // decision: D-376 "A condition that takes a number holds in one of two directions, „poniżej” below the number or „co najmniej” from the number up."
  const holds = (minutesLeft, value) =>
    conditionHolds(runWithDish(minutesLeft), dishBelow(value, true));
  assert.equal(holds(140, 140), true);
  assert.equal(holds(139, 140), false);
});

test("with no working dish the condition reads 0 minutes: „poniżej 1” holds, „co najmniej 1” does not", () => {
  // decision: D-376 "Every character has „Działanie potrawy”: 0 to 480 game minutes in steps of 1, 1 at first, on the minutes left to the working dish (D-1023), 0 where none works."
  const run = runWithDish(null);
  assert.equal(conditionHolds(run, dishBelow(1)), true);
  assert.equal(conditionHolds(run, dishBelow(1, true)), false);
  assert.equal(conditionHolds(run, dishBelow(0, true)), true);
});

test("at the camp the condition reads the dish of the character there", () => {
  // The camp's own working dish is read through the same condition, as the map run's is (D-1023).
  const view = (minutesLeft) =>
    campView(
      campStore([]),
      campCharacter(),
      campEntry({
        dish: minutesLeft === null ? null : { item: "berrySoup", minutesLeft },
      }),
    );
  assert.equal(conditionHolds(view(120), dishBelow(121)), true);
  assert.equal(conditionHolds(view(120), dishBelow(120)), false);
  assert.equal(conditionHolds(view(null), dishBelow(1)), true);
});
