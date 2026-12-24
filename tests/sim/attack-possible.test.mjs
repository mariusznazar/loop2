// „Napaść możliwa za mniej niż {n} min” (D-376, D-142): the game minutes left to the first minute in
// which the map can draw an attack. Every number below is written out by hand: a map with 180 minutes
// of quiet draws first in minute 181 of the quiet, one with 29 after a flight by „Podmuch” first in
// minute 15.
import assert from "node:assert/strict";
import { test } from "node:test";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import {
  checkProgram,
  checkStoredProgram,
} from "../../dist/browser/sim/program-check.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { withConditionKind } from "../../dist/browser/view/condition-edits.js";
import { programFromRules } from "./program-fixture.mjs";

const within = (value) => ({ kind: "attackPossibleWithin", value });
const ALWAYS = { kind: "always" };
// This real generator state draws 0.0074537..., below the chance of an attack on forestDeep.
const HIT = 35;

/** A map run of `mapId` with the given fields replaced, its quiet counted from minute `start`. */
function runOf(mapId, fields = {}) {
  const { run } = newMapRun(MAPS[mapId], 3, programFromRules(), {
    mapId,
    characterId: 1,
  });
  return { ...run, ...fields };
}

/** A run whose latest encounter ended in minute `start` with `outcome`. */
const after = (mapId, start, outcome, minute) =>
  runOf(mapId, {
    minute,
    attackCooldownStart: start,
    lastCombat: {
      creatureId: "wolf",
      attackMinute: start - 5,
      resolveMinute: start,
      result: { outcome },
    },
  });

const holds = (run, value) => conditionHolds(run, within(value));

test("the condition holds while fewer minutes than its number are left to the first minute of a draw", () => {
  // decision: D-376 "„Napaść możliwa za mniej niż” takes from 1 to 240 game minutes in steps of 1, with 40 at first, and reads the game minutes left to the first minute in which the map can draw an attack (D-142), the fewest among the creatures of the map: it says when an attack becomes possible and never when one comes"
  const at = (minute) => runOf("forestDeep", { minute });
  assert.equal(holds(at(141), 40), false, "40 minutes left");
  assert.equal(holds(at(142), 40), true, "39 minutes left");
  assert.equal(holds(at(0), 180), false, "181 minutes left");
  assert.equal(holds(at(2), 180), true, "179 minutes left");
});

test("with 1 the condition holds from the first minute in which an attack is possible", () => {
  // decision: D-376 "It goes on holding from then until an encounter, and it holds neither in combat nor on a map with no attacks"
  const at = (minute) => runOf("forestDeep", { minute });
  assert.equal(holds(at(180), 1), false);
  assert.equal(holds(at(181), 1), true);
  assert.equal(holds(at(900), 1), true);
});

test("the quiet is counted anew from the end of an encounter", () => {
  const at = (minute) => after("forestDeep", 300, "creatureDeparted", minute);
  assert.equal(holds(at(441), 40), false, "40 minutes left");
  assert.equal(holds(at(442), 40), true);
});

test("after a flight by „Podmuch” the quiet is half the map's, the minute of an odd one too", () => {
  const long = (minute) => after("forestDeep", 300, "characterFled", minute);
  assert.equal(holds(long(351), 40), false, "40 minutes left of 90");
  assert.equal(holds(long(352), 40), true);
  // More than 14.5 minutes have passed in the fifteenth.
  const odd = (minute) => after("deadZone", 300, "characterFled", minute);
  assert.equal(holds(odd(314), 1), false);
  assert.equal(holds(odd(315), 1), true);
});

test("a map with no attacks never meets the condition", () => {
  assert.equal(holds(runOf("forest", { minute: 5000 }), 240), false);
});

test("of several creatures the shortest quiet counts", () => {
  const kept = MAPS.forestDeep.attackers;
  MAPS.forestDeep.attackers = [
    { id: "wolf", chancePerMinute: 0.01, cooldownMinutes: 180 },
    { id: "bear", chancePerMinute: 0.01, cooldownMinutes: 50 },
  ];
  try {
    const at = (minute) => runOf("forestDeep", { minute });
    assert.equal(holds(at(11), 40), false, "40 minutes left to the bear");
    assert.equal(holds(at(12), 40), true);
  } finally {
    MAPS.forestDeep.attackers = kept;
  }
});

test("the condition never holds in the turns of a fight", () => {
  const program = programFromRules(
    { condition: within(240), action: { kind: "kick" } },
    { condition: ALWAYS, action: { kind: "dodge" } },
  );
  let run = runOf("forestDeep", { minute: 180, attackRandom: HIT });
  run = stepMinute(run, MAPS.forestDeep, program).run;
  assert.equal(run.lastCombat.attackMinute, 181, "precondition: attacked");
  assert.equal(holds(run, 240), false, "while the turns are under way");
  while (run.activeCombat) run = stepMinute(run, MAPS.forestDeep, program).run;
  const kinds = run.lastCombat.result.exchanges
    .map((exchange) => exchange.characterAction?.action.kind)
    .filter(Boolean);
  assert.ok(kinds.length > 0, "precondition: the character acted");
  assert.deepEqual([...new Set(kinds)], ["dodge"]);
});

test("the condition draws nothing: one seed meets the same attacks with it and without it", () => {
  const wander = { kind: "wander" };
  const course = (rules) => {
    let run = runOf("forestDeep");
    const program = programFromRules(...rules);
    const attacks = [];
    // The body is kept whole, so the cold ends no run before the attacks come.
    const body = run.body;
    for (let minute = 0; minute < 700; minute += 1) {
      const step = stepMinute(run, MAPS.forestDeep, program);
      run = { ...step.run, body };
      for (const event of step.events)
        if (event.kind === "attacked") attacks.push(event.minute);
    }
    return { attacks, attackRandom: run.attackRandom };
  };
  const without = course([{ condition: ALWAYS, action: wander }]);
  const with40 = course([
    { condition: within(40), action: wander },
    { condition: ALWAYS, action: wander },
  ]);
  assert.ok(without.attacks.length > 0, "precondition: an attack came");
  assert.deepEqual(with40, without);
});

test("the program takes the numbers 1 to 240 in steps of 1 and a stored one keeps its number", () => {
  // decision: D-376 "„Napaść możliwa za mniej niż” takes from 1 to 240 game minutes in steps of 1, with 40 at first, and reads the game minutes left to the first minute in which the map can draw an attack (D-142), the fewest among the creatures of the map: it says when an attack becomes possible and never when one comes"
  const program = (value) =>
    programFromRules({ condition: within(value), action: { kind: "wander" } });
  const condition = (checked) => checked.groups[0].rules[0].condition;
  for (const value of [1, 40, 240])
    assert.deepEqual(
      condition(checkProgram(program(value), null)),
      within(value),
    );
  for (const value of [0, 241, 1.5, "40"])
    assert.throws(() => checkProgram(program(value), null));
  assert.deepEqual(condition(checkStoredProgram(program(900))), within(900));
  assert.throws(() => checkStoredProgram(program("40")));
});

test("a rule switched to the condition starts with 40, and it stands last in „Inne”", () => {
  const program = programFromRules({
    condition: ALWAYS,
    action: { kind: "wander" },
  });
  const [group] = program.groups;
  const changed = withConditionKind(
    program,
    group.id,
    0,
    "attackPossibleWithin",
    [],
    [],
  );
  assert.deepEqual(changed.groups[0].rules[0].condition, within(40));
  const other = Object.entries(CONDITIONS)
    .filter(([, def]) => def.group === "other")
    .sort(([, a], [, b]) => a.place - b.place)
    .map(([id]) => id);
  assert.equal(other.at(-1), "attackPossibleWithin");
});
