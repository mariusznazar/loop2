// Which conditions of a rule and of its group can never hold together, a condition and its opposite
// among them, and how covering and the threshold of a stock read the direction of a condition (D-305).
import assert from "node:assert/strict";
import { test } from "node:test";
import { newGear } from "../../dist/browser/sim/character.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { ruleConditionFault } from "../../dist/browser/sim/rule-conditions.js";
import {
  faultInSight,
  ruleFaults,
} from "../../dist/browser/sim/rule-faults.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import {
  programOf as sentProgramOf,
  rule as sentRule,
  sent,
  withSticks,
} from "./fault-marks-fixture.mjs";
import { all, any } from "./reference-programs.mjs";
import { newKnowingGame } from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const AWAY = { kind: "awayFromCampfire" };
const HERE = { kind: "awayFromCampfire", opposite: true };
const below = (kind, value, rest = {}) => ({ kind, ...rest, value });
const from = (kind, value, rest = {}) => ({
  ...below(kind, value, rest),
  opposite: true,
});
const empty = (place) => ({ kind: "emptyPlace", place });
const taken = (place) => ({ ...empty(place), opposite: true });
const STICK = { item: "stick" };
const stickBelow = (value) => below("itemBelow", value, STICK);
const stickFrom = (value) => from("itemBelow", value, STICK);

const WANDER = { kind: "wander" };
const GATHER = { kind: "gather", resource: "stick" };
const rule = (condition, action = GATHER) => ({ condition, action });
const wander = (condition) => rule(condition, WANDER);
const group = (condition, ...rules) => ({ condition, rules });

/** A program of the groups given, its rules numbered from 1 in the order they stand. */
function programOf(...groups) {
  let ruleId = 0;
  return {
    groups: groups.map((each, index) => ({
      id: index + 1,
      name: `Grupa ${index + 1}`,
      condition: each.condition,
      rules: each.rules.map((one) => ({ ...one, id: ++ruleId })),
    })),
    tripPlan: { take: [], bring: [] },
    nextGroupId: groups.length + 1,
    nextRuleId: ruleId + 1,
  };
}

const oneGroup = (...rules) => programOf(group(ALWAYS, ...rules));

/** The branch that opens „Czas do możliwej napaści”, bought. */
const SKILLS = { dodging: { practice: 0, ranks: { vigilance: 1 } } };

function reachIn(skills) {
  const state = newKnowingGame();
  const run = { mapId: "forestEdge", character: { id: 0, skills } };
  return reachOf({ ...state, run });
}

const faultOf = (program, ruleId) =>
  ruleConditionFault(program, ruleId, reachIn(SKILLS), SKILLS);

/** A contradiction of the two sides, each a condition with the place it is written in. */
const contradiction = (
  plain,
  opposite,
  plainPlace = "rule",
  oppositePlace = "rule",
) => ({
  kind: "contradictory",
  plain: { condition: plain, place: plainPlace },
  opposite: { condition: opposite, place: oppositePlace },
});

/** Every kind that takes a number, with what its target needs. */
const NUMBERED = [
  ["healthBelow"],
  ["temperatureBelow"],
  ["satietyBelow"],
  ["natureEnergyBelow"],
  ["dishBelow"],
  ["opponentHealthBelow"],
  ["campfireLeftBelow"],
  ["attackPossibleWithin"],
  ["backpackRoomBelow"],
  ["hereBelow", { resource: "stick" }],
  ["itemBelow", STICK],
];

// decision: D-305 "Conditions can never hold together also where a condition stands with its own opposite and no value fulfils both, at every condition that has two directions, with equal and with different numbers"
test("a number below and the opposite from a number contradict unless the first is above the second", async (t) => {
  for (const [kind, rest] of NUMBERED)
    await t.test(kind, () => {
      for (const [low, high] of [
        [30, 50],
        [30, 30],
      ]) {
        const plain = below(kind, low, rest);
        const opposite = from(kind, high, rest);
        assert.deepEqual(
          faultOf(oneGroup(rule(all(opposite, plain))), 1),
          contradiction(plain, opposite),
          `below ${low}, from ${high}`,
        );
      }
      const overlapping = all(below(kind, 50, rest), from(kind, 30, rest));
      assert.equal(faultOf(oneGroup(rule(overlapping)), 1), null);
    });
});

test("the two directions of a condition without a number contradict, of one place of the gear", async (t) => {
  const cases = [
    ["a campfire here", AWAY, HERE],
    ["a place of the gear", empty("pocket"), taken("pocket")],
  ];
  for (const [name, plain, opposite] of cases)
    await t.test(name, () =>
      assert.deepEqual(
        faultOf(oneGroup(rule(all(opposite, plain))), 1),
        contradiction(plain, opposite),
      ),
    );
});

test("conditions that are no pair of one kind and one target contradict nothing", async (t) => {
  const cases = [
    ["two places of the gear", all(empty("pocket"), taken("back"))],
    ["one direction twice", all(taken("pocket"), taken("pocket"))],
    [
      "two resources",
      all(
        below("hereBelow", 1, { resource: "stick" }),
        from("hereBelow", 3, { resource: "berry" }),
      ),
    ],
    ["two kinds", all(below("healthBelow", 30), from("satietyBelow", 50))],
    ["one of „którykolwiek”", any(all(AWAY, HERE), ALWAYS)],
  ];
  for (const [name, condition] of cases)
    await t.test(name, () =>
      assert.equal(faultOf(oneGroup(rule(condition)), 1), null),
    );
});

test("each side names where it is written, the group or the rule", () => {
  const plain = below("healthBelow", 30);
  const opposite = from("healthBelow", 50);
  assert.deepEqual(
    faultOf(programOf(group(opposite, rule(plain))), 1),
    contradiction(plain, opposite, "rule", "group"),
  );
  assert.deepEqual(
    faultOf(programOf(group(all(plain, opposite), rule(ALWAYS))), 1),
    contradiction(plain, opposite, "group", "group"),
  );
});

test("„Zapas” from a number up is the opposite of „Zapas” below a number", () => {
  assert.deepEqual(
    faultOf(oneGroup(rule(all(stickBelow(3), stickFrom(5)))), 1),
    contradiction(stickBelow(3), stickFrom(5)),
  );
});

test("a count from 0 up holds always: it switches no rule off", () => {
  const program = oneGroup(wander(ALWAYS), rule(from("satietyBelow", 0)));
  assert.deepEqual(faultOf(program, 2), { kind: "covered", by: 1 });
  // Nothing is below 0, so such a condition switches its rule off and is no contradiction.
  for (const kind of ["satietyBelow", "dishBelow"]) {
    const off = oneGroup(
      wander(ALWAYS),
      rule(all(below(kind, 0), from(kind, 0))),
    );
    assert.equal(faultOf(off, 2), null, kind);
  }
});

test("a „Wędruj” above covers by the direction of a condition", async (t) => {
  const health = (value) => from("healthBelow", value);
  const cases = [
    ["a lower number from up", health(30), health(50), true],
    ["the same number from up", health(50), health(50), true],
    ["a higher number from up", health(50), health(30), false],
    ["below over from", below("healthBelow", 60), health(50), false],
    ["from over below", health(10), below("healthBelow", 50), false],
    ["a campfire here over none", HERE, AWAY, false],
    ["the same direction", HERE, HERE, true],
    ["a lower stock from up", stickFrom(2), stickFrom(3), true],
  ];
  for (const [name, above, under, covers] of cases)
    await t.test(name, () =>
      assert.deepEqual(
        faultOf(oneGroup(wander(above), rule(under)), 2),
        covers ? { kind: "covered", by: 1 } : null,
      ),
    );
});

/** The faults of a program with an empty backpack and no gear on Skraj lasu. */
function faultsOf(program) {
  const backpack = Object.fromEntries(
    Object.keys(ITEMS).map((item) => [item, 0]),
  );
  return ruleFaults({
    program,
    reach: reachIn({}),
    skills: {},
    mapId: "forestEdge",
    backpack,
    gear: newGear(),
  });
}

test("„Zapas” from a number up asks for pieces and bounds no gathering", () => {
  const campfire = (condition) => rule(condition, { kind: "craftCampfire" });
  const gathering = rule(stickBelow(4));
  assert.deepEqual(faultsOf(oneGroup(gathering, campfire(stickFrom(12))))[2], {
    kind: "threshold",
    item: "stick",
    needed: 12,
    neededBy: "rule",
    gatherer: 1,
    below: 4,
  });
  const unbounded = oneGroup(rule(stickFrom(1)), campfire(ALWAYS));
  assert.deepEqual(faultsOf(unbounded), {});
  const belowOnly = oneGroup(
    gathering,
    rule(stickBelow(8), { kind: "explore" }),
  );
  assert.deepEqual(faultsOf(belowOnly), {});
});

test("the threshold of „Zapas” from a number up is in sight once the gathering has stopped", () => {
  const program = sentProgramOf(
    sentRule(1, GATHER, stickBelow(4)),
    sentRule(2, { kind: "explore" }, stickFrom(6)),
  );
  const state = sent(program);
  for (const [sticks, shows] of [
    [3, false],
    [4, true],
  ]) {
    const { run } = withSticks(state, sticks);
    assert.equal(
      faultInSight(run, program, reachOf(state), 2) !== null,
      shows,
      `${sticks} sticks`,
    );
  }
});
