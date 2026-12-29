// Gone parts (D-547) in the simulation: a record holding a former name stands where an element the
// game no longer has stood. A program check refuses one, so each program here is written by hand and
// put straight into the state, as the load of a carried game will put it.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  restart,
  send,
} from "../../dist/browser/sim/game.js";
import {
  goneParts,
  goneRuleReason,
  isGonePart,
  workingEntries,
} from "../../dist/browser/sim/gone-parts.js";
import {
  chooseActivity,
  chooseCombatRule,
  judgeProgram,
} from "../../dist/browser/sim/program.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { tripEntryCut } from "../../dist/browser/sim/trip.js";
import {
  joinedConditionInRepertoire,
  outsideCondition,
  programInRepertoire,
  repertoireOf,
} from "../../dist/browser/sim/understanding.js";
import { all, any } from "./reference-programs.mjs";
import {
  fullUnderstanding,
  newKnowingGame,
  withEdgeSolved,
} from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };
const KICK = { kind: "kick" };
const DODGE = { kind: "dodge" };
// A map run starts with an empty backpack, so this one does not hold.
const NO = { kind: "itemBelow", item: "stick", value: 1, opposite: true };
const GONE_ACTION = { gone: "Wytwórz — tłuk" };
const GONE_STOCK = { gone: "Zapas poniżej 8 szt. · tłuk" };
const GONE_CONNECTIVE = { gone: "na przemian" };
const reason = (name) => `nie działa w tej wersji: ${name}`;

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Grupa ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  groups,
  nextGroupId: 100,
  nextRuleId: 1000,
});

/** A game with one character and Las open, whose Understanding is `understanding`. */
function created(understanding = fullUnderstanding()) {
  return createCharacter(
    { ...withEdgeSolved(newKnowingGame()), understanding },
    "Ala",
  ).state;
}

const SENT = { mapId: "forest", characterId: 1 };

/** A map run at minute 0 whose copy is `carried`, its first activity still the one of the send. */
function carrying(carried, understanding) {
  const state = send(created(understanding), SENT, 23).state;
  return {
    ...state,
    run: { ...state.run, copy: { ...state.run.copy, program: carried } },
  };
}

/** The rule the character starts in its first free minute after the send, carrying `carried`. */
function picked(carried) {
  const state = carrying(carried);
  return advanceMinutes(state, state.run.current?.endMinute ?? 1).state.run
    .current.activity.ruleId;
}

test("a program whose first rule joins a gone part with „Zawsze” by „którykolwiek” passes to its second rule", () => {
  // decision: D-547 "The simulation counts it as outside every character's repertoire, so it passes over whole a rule that holds one in its action or anywhere in its condition (D-126) and a rule group that holds one in its own condition"
  const carried = program(
    group(1, ALWAYS, [
      rule(11, any(GONE_STOCK, ALWAYS), WANDER),
      rule(12, ALWAYS, EXPLORE),
    ]),
  );
  assert.equal(picked(carried), 12);
  const { run } = carrying(carried);
  assert.equal(chooseActivity(run, carried).ruleId, 12);
});

test("a rule with a gone part in its action, in a bracket or as a whole list is passed over, and so is a group with one in its condition", () => {
  const passedOver = {
    "a gone action": group(1, ALWAYS, [rule(11, ALWAYS, GONE_ACTION)]),
    "a gone part in a bracket": group(1, ALWAYS, [
      rule(11, any(ALWAYS, all(ALWAYS, any(GONE_STOCK, ALWAYS))), WANDER),
    ]),
    "a list whose connective is gone": group(1, ALWAYS, [
      rule(11, GONE_CONNECTIVE, WANDER),
    ]),
    "a gone part in the condition of the group": group(
      1,
      any(GONE_STOCK, ALWAYS),
      [rule(11, ALWAYS, WANDER)],
    ),
  };
  const { run } = carrying(program());
  for (const [name, first] of Object.entries(passedOver)) {
    const carried = program(
      first,
      group(2, ALWAYS, [rule(21, ALWAYS, EXPLORE)]),
    );
    assert.equal(chooseActivity(run, carried).ruleId, 21, name);
  }
});

test("a combat turn passes over a rule with a gone part", () => {
  const carried = program(
    group(1, ALWAYS, [
      rule(11, any(GONE_STOCK, ALWAYS), KICK),
      rule(12, ALWAYS, DODGE),
    ]),
  );
  const { run } = carrying(carried);
  assert.equal(chooseCombatRule(run, carried, 100, 30).id, 12);
});

test("a rule with a gone part is amber with its reason whether or not the rest of its condition holds, before every other reason", () => {
  // decision: D-310 "A rule with an element that does not work in this version (D-547) in its action or anywhere in its condition names the reason „nie działa w tej wersji: {name}”, before every other reason of this decision."
  const full = fullUnderstanding();
  const understanding = {
    ...full,
    items: full.items.filter((item) => item !== "moss"),
  };
  const undiscovered = { kind: "itemBelow", item: "moss", value: 5 };
  const carried = program(
    group(1, ALWAYS, [
      rule(11, all(NO, GONE_STOCK), WANDER),
      rule(12, undiscovered, GONE_ACTION),
      rule(13, all(ALWAYS, GONE_STOCK), KICK),
    ]),
  );
  const { judgement } = ruleSigns(carrying(carried, understanding));
  assert.deepEqual(judgement.rules, {
    11: { bar: "blocked", reason: reason("Zapas poniżej 8 szt. · tłuk") },
    12: { bar: "blocked", reason: reason("Wytwórz — tłuk") },
    13: { bar: "blocked", reason: reason("Zapas poniżej 8 szt. · tłuk") },
  });
  assert.equal(judgement.groups[1], "blocked");
});

test("a rule with several gone parts names the first in reading order, its condition before its action", () => {
  // decision: D-310 "Where it holds several, the first in reading order, the condition before the action, gives the name."
  assert.equal(
    goneRuleReason(rule(1, GONE_CONNECTIVE, GONE_ACTION)),
    reason("na przemian"),
  );
  assert.equal(
    goneRuleReason(
      rule(1, all(ALWAYS, any(NO, GONE_STOCK), GONE_CONNECTIVE), GONE_ACTION),
    ),
    reason("Zapas poniżej 8 szt. · tłuk"),
  );
  assert.equal(
    goneRuleReason(rule(1, any(ALWAYS), GONE_ACTION)),
    reason("Wytwórz — tłuk"),
  );
  assert.equal(goneRuleReason(rule(1, any(ALWAYS), EXPLORE)), null);
});

test("a rule of a group that does not hold, or whose own condition is gone, is dark with no reason", () => {
  const carried = program(
    group(1, NO, [rule(11, ALWAYS, GONE_ACTION)]),
    group(2, any(ALWAYS, GONE_STOCK), [
      rule(21, ALWAYS, WANDER),
      rule(22, GONE_STOCK, GONE_ACTION),
    ]),
  );
  const { judgement } = ruleSigns(carrying(carried));
  const dark = { bar: "unmet", reason: null };
  assert.deepEqual(judgement.groups, { 1: "unmet", 2: "unmet" });
  assert.deepEqual(judgement.rules, { 11: dark, 21: dark, 22: dark });
  assert.equal(judgement.winner, null);
});

test("a gone part of a condition is marked as one that does not hold", () => {
  const carried = program(
    group(1, ALWAYS, [rule(11, any(GONE_STOCK, ALWAYS), WANDER)]),
  );
  const { run } = carrying(carried);
  assert.deepEqual(judgeProgram(run, carried).marks.rules[11], {
    parts: [false, true],
  });
});

test("a gone part lies outside every repertoire, so the program reduced to one leaves its rules and groups out", () => {
  // decision: D-491 "In a program carried from a saved game state a condition, a part of a list or a whole list whose connective the data no longer hold can stand as an element that does not work in this version (D-547)"
  const repertoire = repertoireOf(fullUnderstanding(), ["exploration"]);
  assert.equal(joinedConditionInRepertoire(repertoire, GONE_STOCK), false);
  assert.equal(
    joinedConditionInRepertoire(repertoire, any(ALWAYS, GONE_STOCK)),
    false,
  );
  assert.equal(
    outsideCondition(
      { repertoire, known: repertoire, taught: repertoire },
      all(ALWAYS, GONE_CONNECTIVE),
    ).reason,
    "nie działa w tej wersji: na przemian",
  );
  const kept = rule(14, ALWAYS, EXPLORE);
  const carried = program(
    group(1, GONE_STOCK, [rule(11, ALWAYS, EXPLORE)]),
    group(2, ALWAYS, [
      rule(12, ALWAYS, GONE_ACTION),
      rule(13, any(ALWAYS, GONE_STOCK), EXPLORE),
      kept,
    ]),
  );
  assert.deepEqual(programInRepertoire(carried, repertoire).groups, [
    group(2, ALWAYS, [kept]),
  ]);
});

/** A send whose take list and bring list each begin with a gone position, the chest holding sticks. */
function sentWithGoneTrip() {
  const state = created();
  const tripPlan = {
    take: [
      { gone: "tłuk", count: 3 },
      { item: "stick", count: 2 },
    ],
    bring: [
      { gone: "tłuk", count: 3 },
      { item: "berry", count: 4 },
    ],
  };
  const carried = { ...program(), tripPlan };
  return send(
    {
      ...state,
      team: { ...state.team, chest: { pieces: { stick: 5 } } },
      programs: [{ ...state.programs[0], program: carried }],
    },
    SENT,
    23,
  ).state;
}

test("a gone position is neither taken nor brought, at a send and at a restart", () => {
  // decision: D-547 "The simulation counts it as outside every character's repertoire, so it passes over whole a rule that holds one in its action or anywhere in its condition (D-126) and a rule group that holds one in its own condition, and neither takes nor brings such an item of the trip plan."
  for (const state of [sentWithGoneTrip(), restart(sentWithGoneTrip()).state]) {
    assert.equal(state.run.character.backpack.stick, 2);
    assert.deepEqual(state.run.bringPlan, [{ item: "berry", count: 4 }]);
    assert.deepEqual(Object.keys(state.team.chest.pieces), ["stick"]);
  }
});

test("a gone position raises no warning that the map cuts the plan", () => {
  const plan = {
    take: [
      { gone: "tłuk", count: 3 },
      { item: "stick", count: 2 },
    ],
    bring: [],
  };
  assert.equal(tripEntryCut(plan, 20, { carryIn: 4 }), false);
  assert.equal(tripEntryCut(plan, 20, { carryIn: 1 }), true);
});

test("a gone part is a record with a former name, in a trip list with its count", () => {
  assert.equal(isGonePart(GONE_ACTION), true);
  assert.equal(isGonePart({ gone: "tłuk", count: 2 }), true);
  for (const value of [EXPLORE, any(ALWAYS), {}, { gone: 3 }, null, "gone"])
    assert.equal(isGonePart(value), false, JSON.stringify(value));
  assert.deepEqual(
    workingEntries([
      { item: "stick", count: 1 },
      { gone: "tłuk", count: 2 },
      { item: "moss", count: 3 },
    ]),
    [
      { item: "stick", count: 1 },
      { item: "moss", count: 3 },
    ],
  );
});

test("the gone parts of a program are read by the kind of their place", () => {
  const carried = program(
    group(1, any(ALWAYS, { gone: "warunek grupy" }), [
      rule(11, all(GONE_STOCK, GONE_CONNECTIVE), GONE_ACTION),
      rule(12, ALWAYS, EXPLORE),
    ]),
    group(2, ALWAYS, [rule(21, ALWAYS, GONE_ACTION)]),
  );
  carried.tripPlan = {
    take: [{ gone: "tłuk", count: 3 }],
    bring: [
      { item: "stick", count: 1 },
      { gone: "krzemień", count: 1 },
    ],
  };
  assert.deepEqual(goneParts(carried), {
    actions: ["Wytwórz — tłuk", "Wytwórz — tłuk"],
    conditions: ["warunek grupy", "Zapas poniżej 8 szt. · tłuk", "na przemian"],
    take: ["tłuk"],
    bring: ["krzemień"],
  });
});
