// The condition „Przeciwnik szykuje” (D-1242): what a program may hold of it, when it holds in the pick
// of a turn, what the marks of the rules say of two kinds, and what brings it into the Understanding.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedPrograms } from "../../dist/browser/sim/carried-programs.js";
import * as creatures from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  passRealTime,
  send,
} from "../../dist/browser/sim/game.js";
import { newCondition } from "../../dist/browser/sim/new-condition.js";
import {
  checkProgram,
  checkStoredFunctionContent,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { expandedProgram } from "../../dist/browser/sim/program-functions.js";
import {
  chooseActivity,
  chooseCombatRule,
  conditionHolds,
} from "../../dist/browser/sim/program.js";
import { ruleConditionFault } from "../../dist/browser/sim/rule-conditions.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import {
  completeUnderstanding,
  newKnowingGame,
} from "./understanding-fixture.mjs";

const KINDS = ["blow", "strongBlow", "guard"];
const ALWAYS = { kind: "always" };
const KICK = { kind: "kick" };
const DODGE = { kind: "dodge" };
const prepares = (move) => ({ kind: "opponentPrepares", move });
const rule = (condition, action) => ({ condition, action });

/** A map run of Las at minute 0. */
function aRun() {
  return newMapRun(MAPS.forest, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  }).run;
}

/** A turn of a round in which the creature announced the kind `announced`, or that it `defends`. */
const turn = (announced, defends = false) => ({
  health: 100,
  opponentHealth: 20,
  announced,
  defends,
});

test("the pick names the kinds of a move in order, and a new condition asks for an ordinary blow", () => {
  assert.deepEqual(
    Object.entries(creatures.MOVE_KINDS ?? {}).map(([id, { label }]) => [
      id,
      label,
    ]),
    [
      ["blow", "zwykły cios"],
      ["strongBlow", "mocny cios"],
      ["guard", "obronę"],
    ],
  );
  assert.deepEqual(newCondition("opponentPrepares", [], []), prepares("blow"));
});

test("the condition holds in a turn for the announced blow and for a creature that can defend", () => {
  // decision: D-1242 "The condition „Przeciwnik szykuje” asks for the kind of the blow the creature announced in the round, an ordinary blow or a strong blow, or for „obronę”, which holds while the creature has the stamina to defend, and not for a particular move or creature."
  const run = aRun();
  const holding = (announced, defends) =>
    KINDS.filter((move) =>
      conditionHolds(run, prepares(move), turn(announced, defends)),
    );
  assert.deepEqual(holding("blow", false), ["blow"]);
  assert.deepEqual(holding("strongBlow", false), ["strongBlow"]);
  assert.deepEqual(holding("blow", true), ["blow", "guard"]);
  assert.deepEqual(holding("strongBlow", true), ["strongBlow", "guard"]);
});

test("the condition holds for no kind outside a fight and in a turn with no announced move", () => {
  // decision: D-1242 "It is false for each of the three outside a fight and in a turn the creature loses."
  const run = aRun();
  for (const move of KINDS) {
    assert.equal(conditionHolds(run, prepares(move)), false, move);
    assert.equal(
      conditionHolds(run, prepares(move), turn(undefined)),
      false,
      move,
    );
  }
  const program = programWithRules([
    rule(prepares("blow"), { kind: "wander" }),
  ]);
  assert.deepEqual(chooseActivity(run, program), { kind: "wait" });
});

test("each turn takes the rule of the announced kind that works in it, and none where no move is announced", () => {
  const run = aRun();
  const program = programWithRules([
    rule(prepares("strongBlow"), DODGE),
    rule(prepares("guard"), KICK),
    rule(ALWAYS, { kind: "gale" }),
  ]);
  const picked = (announced, more) =>
    chooseCombatRule(run, program, 100, 20, announced, more)?.id;
  const withEnergy = { ...run, natureEnergy: 100, hasNatureEnergy: true };
  assert.equal(picked("strongBlow", { turn: "creature" }), 1);
  assert.equal(picked("strongBlow", { defends: true }), 2);
  assert.equal(picked("blow", { turn: "creature" }), undefined);
  assert.equal(
    chooseCombatRule(withEnergy, program, 100, 20)?.id,
    3,
    "no move",
  );
});

/** A function whose one rule dodges a strong blow. */
const DODGING = {
  id: 1,
  name: "Unik",
  kind: "map",
  rules: [{ id: 1, ...rule(prepares("strongBlow"), DODGE) }],
  nextRuleId: 2,
};

test("the condition stands in a function and is judged where the function is used", () => {
  const program = programWithRules([
    { condition: ALWAYS, action: { use: 1 } },
    rule(ALWAYS, KICK),
  ]);
  const checked = checkProgram(program, null, null, "map", [DODGING]);
  assert.deepEqual(
    checkStoredFunctionContent(DODGING, "map").rules,
    DODGING.rules,
  );
  const expanded = expandedProgram(checked, [DODGING]);
  const action = (announced, turn) =>
    chooseCombatRule(aRun(), expanded, 100, 20, announced, { turn })?.action;
  assert.deepEqual(action("strongBlow", "creature"), DODGE);
  assert.equal(action("blow", "creature"), undefined);
  assert.deepEqual(action("strongBlow", "character"), KICK);
});

// invariant: saved-game-reader
test("the program check takes each kind and refuses another, a second direction and a camp program", () => {
  for (const move of KINDS) {
    const program = programWithRules([rule(prepares(move), KICK)]);
    assert.deepEqual(checkProgram(program, null), program);
    assert.deepEqual(checkStoredProgram(program), program);
  }
  const refused = [
    { kind: "opponentPrepares" },
    prepares("leap"),
    prepares("toString"),
    prepares(1),
    { ...prepares("blow"), opposite: true },
  ];
  for (const condition of refused)
    for (const check of [
      (program) => checkProgram(program, null),
      checkStoredProgram,
    ])
      assert.throws(
        () => check(programWithRules([rule(condition, KICK)])),
        ProgramCheckError,
        JSON.stringify(condition),
      );
  const camp = programWithRules([rule(prepares("blow"), { kind: "wander" })]);
  assert.throws(() => checkStoredProgram(camp, "camp"), ProgramCheckError);
});

// invariant: saved-game-reader
test("the reader of an old document keeps the kind of the condition, and names a kind it does not know as gone", () => {
  const carried = (condition) =>
    carriedPrograms(
      [
        {
          id: 1,
          name: "Las",
          program: programWithRules([rule(condition, KICK)]),
        },
      ],
      2,
    ).programs[0].program.groups[0].rules[0].condition;
  assert.deepEqual(carried(prepares("guard")), prepares("guard"));
  assert.deepEqual(carried(prepares("leap")), { gone: "Przeciwnik szykuje" });
});

test("two kinds of a move are no contradiction and cover each other in nothing", () => {
  const reach = reachOf(newKnowingGame());
  const faultOf = (...rules) =>
    ruleConditionFault(programWithRules(rules), 2, reach);
  const both = {
    connective: "all",
    parts: [prepares("blow"), prepares("guard")],
  };
  assert.equal(
    ruleConditionFault(programWithRules([rule(both, KICK)]), 1, reach),
    null,
  );
  const wander = { kind: "wander" };
  const gather = { kind: "gather", resource: "stick" };
  assert.equal(
    faultOf(rule(prepares("blow"), wander), rule(prepares("guard"), gather)),
    null,
  );
  assert.deepEqual(
    faultOf(rule(prepares("blow"), wander), rule(prepares("blow"), gather)),
    { kind: "covered", by: 1 },
  );
});

// A real generator state whose next draw is a hit of an attack, as in tests/sim/encounters.test.mjs.
const HIT = 35;

test("the first attack of a creature brings the condition into the Understanding", () => {
  // decision: D-143 "The first attack of any creature brings the condition „Przeciwnik szykuje” (D-1242) into the"
  const created = createCharacter(
    { ...newGame(), solvedMaps: ["forest"] },
    "Ala",
  ).state;
  const sent = send(created, { mapId: "forestDeep", characterId: 1 }, 1000);
  const understanding = completeUnderstanding({
    actions: ["explore"],
    conditions: ["always"],
  });
  const before = {
    ...sent.state,
    understanding,
    run: { ...sent.state.run, minute: 180, attackRandom: HIT, current: null },
  };
  const { state } = passRealTime(before, 1000);
  assert.ok(state.discovery?.conditions.includes("opponentPrepares"));
});
