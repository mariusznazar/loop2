// The groups whose rules share one condition, which the advice of a common condition speaks of (D-810),
// and whether carrying the advice out leaves the winner of each situation as it was.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { judgeProgram } from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { sharedConditions } from "../../dist/browser/sim/shared-condition.js";
import { REFERENCE_PROGRAMS } from "./reference-programs.mjs";

const ALWAYS = { kind: "always" };
const STICKS_BELOW_4 = { kind: "itemBelow", item: "stick", value: 4 };
const STICKS_BELOW_6 = { kind: "itemBelow", item: "stick", value: 6 };
const GATHER = { kind: "gather", resource: "stick" };
const WANDER = { kind: "wander" };
const EXPLORE = { kind: "explore" };

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  nextGroupId: 100,
  nextRuleId: 1000,
  groups,
});

/** Map runs of the forest at two seeds, each with 0 to 8 sticks in the backpack: the situations judged. */
function situations() {
  const runs = [];
  for (const seed of [3, 5]) {
    const { run } = newMapRun(
      MAPS.forest,
      seed,
      program(group(1, ALWAYS, [rule(1, ALWAYS, WANDER)])),
      { mapId: "forest", characterId: 1 },
    );
    for (let sticks = 0; sticks <= 8; sticks += 1) {
      runs.push({
        ...run,
        character: {
          ...run.character,
          backpack: { ...run.character.backpack, stick: sticks },
        },
      });
    }
  }
  return runs;
}

/** The winner of the program in each situation, by its id; null where no rule starts. */
function winnersOf(judged, runs) {
  return runs.map((run) => judgeProgram(run, judged).winner?.id ?? null);
}

/** The player's edit that carries the advice out (D-810), as the advice says it: rules moved, condition written. */
function carriedOut(judged, advice) {
  const copy = structuredClone(judged);
  const index = copy.groups.findIndex((one) => one.id === advice.groupId);
  const source = copy.groups[index];
  if (advice.place === "whole") {
    source.condition = advice.condition;
    for (const one of source.rules) one.condition = ALWAYS;
    return copy;
  }
  const count = advice.count;
  const fromStart = advice.place === "start";
  const moved = fromStart
    ? source.rules.slice(0, count)
    : source.rules.slice(source.rules.length - count);
  const kept = fromStart
    ? source.rules.slice(count)
    : source.rules.slice(0, source.rules.length - count);
  const added = {
    id: copy.nextGroupId,
    name: "Common",
    condition: advice.condition,
    rules: moved.map((one) => ({ ...one, condition: ALWAYS })),
  };
  copy.nextGroupId += 1;
  source.rules = kept;
  copy.groups.splice(fromStart ? index : index + 1, 0, added);
  return copy;
}

/** Checks that the advice of `judged` gives `expected`, and that carrying it out keeps every winner. */
function assertAdviceKeepsWinners(judged, expected) {
  const advice = sharedConditions(judged);
  assert.deepEqual(advice, [expected]);
  const runs = situations();
  const before = winnersOf(judged, runs);
  const after = winnersOf(carriedOut(judged, advice[0]), runs);
  assert.ok(
    new Set(before).size > 1,
    "the situations tell the rules apart, so the check is not empty",
  );
  assert.deepEqual(after, before);
}

// Three rules with one condition at the start of a group „Zawsze”: the advice puts a group above it.
const START = program(
  group(1, ALWAYS, [
    rule(1, STICKS_BELOW_4, GATHER),
    rule(2, STICKS_BELOW_4, WANDER),
    rule(3, STICKS_BELOW_4, EXPLORE),
    rule(4, ALWAYS, WANDER),
  ]),
);

// Three rules with one condition at the end of a group „Zawsze”: the advice puts a group below it.
const END = program(
  group(1, ALWAYS, [
    rule(1, STICKS_BELOW_6, EXPLORE),
    rule(2, STICKS_BELOW_4, GATHER),
    rule(3, STICKS_BELOW_4, WANDER),
    rule(4, STICKS_BELOW_4, EXPLORE),
  ]),
);

// Every rule of a group „Zawsze” with one condition: the advice writes it in the group's own condition.
const WHOLE = program(
  group(1, ALWAYS, [
    rule(1, STICKS_BELOW_4, GATHER),
    rule(2, STICKS_BELOW_4, WANDER),
    rule(3, STICKS_BELOW_4, EXPLORE),
  ]),
);

test("three rules with one condition at the start of a group give the advice of the start", () => {
  // decision: D-810 "The advice says where the condition goes so that the program, once the advice is carried out, acts as before, the same rule winning in the same situation"
  assertAdviceKeepsWinners(START, {
    groupId: 1,
    place: "start",
    count: 3,
    firstRuleId: 1,
    condition: STICKS_BELOW_4,
  });
});

test("three rules with one condition at the end of a group give the advice of the end", () => {
  assertAdviceKeepsWinners(END, {
    groupId: 1,
    place: "end",
    count: 3,
    firstRuleId: 2,
    condition: STICKS_BELOW_4,
  });
});

test("rules with one condition that fill a group „Zawsze” give the advice of the whole group", () => {
  assertAdviceKeepsWinners(WHOLE, {
    groupId: 1,
    place: "whole",
    count: 3,
    firstRuleId: 1,
    condition: STICKS_BELOW_4,
  });
});

test("rules with one condition split by another rule give no advice", () => {
  // decision: D-810 "When an editing of a program rule or of a rule group closes (D-288), a step of the tutorial (D-482) advises writing in the condition of a rule group the condition that at least three program rules standing directly one after another share"
  const judged = program(
    group(1, ALWAYS, [
      rule(1, STICKS_BELOW_4, GATHER),
      rule(2, STICKS_BELOW_4, WANDER),
      rule(3, STICKS_BELOW_6, EXPLORE),
      rule(4, STICKS_BELOW_4, WANDER),
      rule(5, STICKS_BELOW_4, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), []);
});

test("two rules with one condition at the start of a group give no advice", () => {
  const judged = program(
    group(1, ALWAYS, [
      rule(1, STICKS_BELOW_4, GATHER),
      rule(2, STICKS_BELOW_4, WANDER),
      rule(3, STICKS_BELOW_6, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), []);
});

test("rules in the middle of a group give no advice", () => {
  // decision: D-810 "At rules in the middle of a rule group the game says nothing and the advice is not used up"
  const judged = program(
    group(1, ALWAYS, [
      rule(1, STICKS_BELOW_6, EXPLORE),
      rule(2, STICKS_BELOW_4, GATHER),
      rule(3, STICKS_BELOW_4, WANDER),
      rule(4, STICKS_BELOW_4, EXPLORE),
      rule(5, ALWAYS, WANDER),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), []);
});

test("the condition „Zawsze” does not count as a shared condition", () => {
  const judged = program(
    group(1, ALWAYS, [
      rule(1, ALWAYS, GATHER),
      rule(2, ALWAYS, WANDER),
      rule(3, ALWAYS, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), []);
});

test("a condition with a part that no longer works does not count", () => {
  const gone = { gone: "stary warunek" };
  const judged = program(
    group(1, ALWAYS, [
      rule(1, gone, GATHER),
      rule(2, gone, WANDER),
      rule(3, gone, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), []);
});

test("a group whose own condition is not „Zawsze” gives no advice", () => {
  const judged = program(
    group(1, STICKS_BELOW_6, [
      rule(1, STICKS_BELOW_4, GATHER),
      rule(2, STICKS_BELOW_4, WANDER),
      rule(3, STICKS_BELOW_4, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), []);
});

test("where both the start and the end fit, the start is given with its own count", () => {
  const judged = program(
    group(1, ALWAYS, [
      rule(1, STICKS_BELOW_4, GATHER),
      rule(2, STICKS_BELOW_4, WANDER),
      rule(3, STICKS_BELOW_4, EXPLORE),
      rule(4, STICKS_BELOW_6, WANDER),
      rule(5, STICKS_BELOW_6, GATHER),
      rule(6, STICKS_BELOW_6, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), [
    {
      groupId: 1,
      place: "start",
      count: 3,
      firstRuleId: 1,
      condition: STICKS_BELOW_4,
    },
  ]);
});

test("the count is all rules of the run at the start, not three", () => {
  const judged = program(
    group(1, ALWAYS, [
      rule(1, STICKS_BELOW_4, GATHER),
      rule(2, STICKS_BELOW_4, WANDER),
      rule(3, STICKS_BELOW_4, EXPLORE),
      rule(4, STICKS_BELOW_4, WANDER),
      rule(5, ALWAYS, EXPLORE),
    ]),
  );
  assert.deepEqual(sharedConditions(judged), [
    {
      groupId: 1,
      place: "start",
      count: 4,
      firstRuleId: 1,
      condition: STICKS_BELOW_4,
    },
  ]);
});

test("the groups that fit are listed from the top", () => {
  const judged = program(
    group(1, ALWAYS, [
      rule(1, STICKS_BELOW_4, GATHER),
      rule(2, STICKS_BELOW_4, WANDER),
      rule(3, STICKS_BELOW_4, EXPLORE),
    ]),
    group(2, ALWAYS, [rule(4, ALWAYS, WANDER)]),
    group(3, ALWAYS, [
      rule(5, STICKS_BELOW_6, GATHER),
      rule(6, STICKS_BELOW_6, WANDER),
      rule(7, STICKS_BELOW_6, EXPLORE),
    ]),
  );
  assert.deepEqual(
    sharedConditions(judged).map((one) => one.groupId),
    [1, 3],
  );
});

test("the reference programs give the advice where the context of the task says", () => {
  const placeOf = (id) =>
    sharedConditions(REFERENCE_PROGRAMS[id]).map((one) => one.place);
  assert.deepEqual(placeOf("forestDecent"), ["start"]);
  assert.deepEqual(placeOf("wastelandWrap"), ["end"]);
  assert.deepEqual(placeOf("wastelandDenFight"), ["end"]);
  assert.deepEqual(placeOf("wastelandDenGust"), ["end"]);
  assert.deepEqual(placeOf("forestDeepNaive"), []);
});
