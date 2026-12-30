// The condition „Wytrzymałość” (D-151): what a program may hold of it, what it reads in each turn of
// a fight and outside one, what the marks of the rules say of it, and what brings it into the
// Understanding.
import assert from "node:assert/strict";
import { test } from "node:test";
import { programTakesCondition } from "../../dist/browser/sim/camp-programs.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  createCharacter,
  newGame,
  passRealTime,
  send,
} from "../../dist/browser/sim/game.js";
import { newCondition } from "../../dist/browser/sim/new-condition.js";
import { pieceOfKind } from "../../dist/browser/sim/pieces.js";
import {
  checkProgram,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import { ruleConditionFault } from "../../dist/browser/sim/rule-conditions.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { reachOf } from "../../dist/browser/sim/understanding.js";
import { programFromRules, programWithRules } from "./program-fixture.mjs";
import {
  completeUnderstanding,
  newKnowingGame,
} from "./understanding-fixture.mjs";

const ALWAYS = { kind: "always" };
const KICK = { kind: "kick" };
const DODGE = { kind: "dodge" };
const CLUB = { kind: "strike", item: "club" };
const below = (value) => ({ kind: "staminaBelow", value });
const atLeast = (value) => ({ ...below(value), opposite: true });
const rule = (condition, action) => ({ condition, action });

/** A map run of Las at minute 0. */
function aRun() {
  return newMapRun(MAPS.forest, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  }).run;
}

/** A turn of a fight of a character with `stamina`; a mage's has none. */
const turn = (stamina) => ({ health: 100, opponentHealth: 20, stamina });

test("a new condition asks for less than 50 stamina", () => {
  assert.deepEqual(newCondition("staminaBelow", [], []), below(50));
});

test("the condition compares the stamina of the turn with its number in both directions", () => {
  // decision: D-151 "The condition „Wytrzymałość” compares the character's stamina (D-1260) with a number from 0 to 100 in steps of 1, 50 at first, in both directions, and holds in neither outside a fight nor for a character without stamina."
  const run = aRun();
  const holds = (condition, stamina) =>
    conditionHolds(run, condition, turn(stamina));
  assert.equal(holds(below(50), 49), true);
  assert.equal(holds(below(50), 50), false);
  assert.equal(holds(atLeast(50), 50), true);
  assert.equal(holds(atLeast(50), 49), false);
});

test("the condition holds in neither direction outside a fight and for a character without stamina", () => {
  // decision: D-151 "The condition „Wytrzymałość” compares the character's stamina (D-1260) with a number from 0 to 100 in steps of 1, 50 at first, in both directions, and holds in neither outside a fight nor for a character without stamina."
  const run = aRun();
  for (const condition of [below(100), atLeast(0)]) {
    assert.equal(conditionHolds(run, condition), false);
    assert.equal(conditionHolds(run, condition, turn(undefined)), false);
  }
});

/** A fight with a fox of a character of stamina with a club, by `rules`. */
function fight(...rules) {
  const program = programFromRules(...rules);
  const { run } = newMapRun(
    MAPS.forest,
    1,
    program,
    { mapId: "forest", characterId: 1 },
    { skills: {}, hasNatureEnergy: false },
  );
  const character = {
    ...run.character,
    gear: { ...run.character.gear, mainHand: "club" },
    gearPieces: {
      ...run.character.gearPieces,
      mainHand: pieceOfKind("club"),
    },
  };
  const activeCombat = {
    creatureId: "fox",
    attackMinute: 200,
    resolveMinute: 205,
  };
  return resolveCombat({ ...run, character, activeCombat }, "fox", program)
    .exchanges;
}

test("the creature's turn reads the stamina left after the character paid for its action", () => {
  // decision: D-151 "A condition read in the creature's turn reads the state after the character's turn (D-1263)."
  // „Uderz” takes 40 of the 100 a fight starts with.
  const defence = (value) =>
    fight(rule(below(value), DODGE), rule(ALWAYS, CLUB))[0].creatureAction
      .defence?.kind ?? null;
  assert.equal(defence(61), "dodge");
  assert.equal(defence(60), null);
});

test("the character's turn reads the stamina as that turn finds it", () => {
  // „Uderz” takes 40 and a round gives 20 back, so the second turn finds 80 of 100.
  const [first, second] = fight(rule(atLeast(81), CLUB), rule(ALWAYS, KICK));
  assert.equal(first.characterAction.action.kind, "strike");
  assert.equal(second.characterAction.action.kind, "kick");
});

// invariant: saved-game-reader
test("the program check takes a number from 0 to 100 in both directions and refuses the rest and a camp program", () => {
  for (const condition of [below(0), below(100), atLeast(50)]) {
    const program = programWithRules([rule(condition, KICK)]);
    assert.deepEqual(checkProgram(program, null), program);
    assert.deepEqual(checkStoredProgram(program), program);
  }
  // A stored program keeps a number outside the range or off the step; an offered one may not.
  const offered = (program) => checkProgram(program, null);
  const refused = [
    [{ kind: "staminaBelow" }, [offered, checkStoredProgram]],
    [below("50"), [offered, checkStoredProgram]],
    [{ ...below(50), opposite: false }, [offered, checkStoredProgram]],
    [below(-1), [offered]],
    [below(101), [offered]],
    [below(0.5), [offered]],
  ];
  for (const [condition, checks] of refused)
    for (const check of checks)
      assert.throws(
        () => check(programWithRules([rule(condition, KICK)])),
        ProgramCheckError,
        JSON.stringify(condition),
      );
  assert.equal(programTakesCondition("camp", "staminaBelow"), false);
  const camp = programWithRules([rule(below(50), { kind: "wander" })]);
  assert.throws(() => checkStoredProgram(camp, "camp"), ProgramCheckError);
});

test("opposite numbers that leave no stamina contradict, and a strong blow with a defence does not", () => {
  const reach = reachOf(newKnowingGame());
  const fault = (...parts) =>
    ruleConditionFault(
      programWithRules([rule({ connective: "all", parts }, KICK)]),
      1,
      reach,
    )?.kind ?? null;
  assert.equal(fault(atLeast(50), below(30)), "contradictory");
  assert.equal(fault(atLeast(30), below(50)), null);
  assert.equal(
    fault(
      { kind: "opponentPrepares", move: "strongBlow" },
      { kind: "opponentPrepares", move: "guard" },
    ),
    null,
  );
});

// A real generator state whose next draw is a hit of an attack, as in tests/sim/encounters.test.mjs.
const HIT = 35;

test("the first attack of a creature brings the condition into the Understanding of a mage", () => {
  // decision: D-143 "The first attack of any creature brings the condition „Wytrzymałość” (D-151) into the Understanding too, to every character."
  const created = createCharacter(
    { ...newGame(), solvedMaps: ["forest"] },
    "Ala",
  ).state;
  const sent = send(created, { mapId: "forestDeep", characterId: 1 }, 1000);
  const before = {
    ...sent.state,
    understanding: completeUnderstanding({
      actions: ["explore"],
      conditions: ["always"],
    }),
    run: { ...sent.state.run, minute: 180, attackRandom: HIT, current: null },
  };
  const { state } = passRealTime(before, 1000);
  assert.ok(state.discovery?.conditions.includes("staminaBelow"));
});
