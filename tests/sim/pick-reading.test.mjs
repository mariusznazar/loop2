// The rows of the program as the pick reads them, each with what the pick found, for the animation of
// the pick (D-518), from the one function that picks the rule (the invariant rule-state-from-pick,
// D-308). Expectations are written out from the programs of the cases.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import { readPick } from "../../dist/browser/sim/pick-reading.js";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1_760_000_000_000;
const SENT = { mapId: "forest", characterId: 1 };
const ALWAYS = { kind: "always" };
// No stick lies below 0, so this condition never holds.
const NEVER = { kind: "hereBelow", resource: "stick", value: 0 };
const EXPLORE = { kind: "explore" };
const EAT = { kind: "eat", item: "berry" };

const rule = (id, condition, action) => ({ id, condition, action });
const group = (id, condition, rules) => ({
  id,
  name: `Group ${id}`,
  condition,
  rules,
});
const program = (...groups) => ({
  tripPlan: { take: [], bring: [] },
  groups,
  nextGroupId: 100,
  nextRuleId: 1000,
});

/** A map run at minute 0 of `content`, the Understanding holding everything the data lists. */
function runningWith(content) {
  const team = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  return send(setProgram(team, content).state, SENT, REAL_MS).state;
}

const groupRow = (id, found) => ({ kind: "group", id, found });
const ruleRow = (id, found) => ({ kind: "rule", id, found });

test("the rows come in the order the pick reads them, up to the rule that wins, each with what the pick found", () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  // Group 1 is skipped with its rule unread; in group 2 rule 21 does not hold, rule 22 holds but a
  // berry is not in the backpack, rule 23 wins; rule 24 and group 3 stand after the winner, unread.
  const state = runningWith(
    program(
      group(1, NEVER, [rule(11, ALWAYS, EXPLORE)]),
      group(2, ALWAYS, [
        rule(21, NEVER, EXPLORE),
        rule(22, ALWAYS, EAT),
        rule(23, ALWAYS, EXPLORE),
        rule(24, ALWAYS, EXPLORE),
      ]),
      group(3, ALWAYS, [rule(31, ALWAYS, EXPLORE)]),
    ),
  );
  assert.deepEqual(readPick(state), [
    groupRow(1, "skipped"),
    groupRow(2, "holds"),
    ruleRow(21, "doesNotHold"),
    ruleRow(22, "cannotStart"),
    ruleRow(23, "wins"),
  ]);
});

test("the rule that wins is the one the character carries out", () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  const state = runningWith(
    program(
      group(1, ALWAYS, [rule(1, ALWAYS, EAT)]),
      group(2, ALWAYS, [rule(2, ALWAYS, EXPLORE)]),
    ),
  );
  const rows = readPick(state);
  assert.deepEqual(rows[rows.length - 1], ruleRow(2, "wins"));
  const moving = advanceMinutes(setPaused(state, false).state, 1).state;
  assert.equal(moving.run.current.activity.ruleId, 2);
});

test("where no rule wins the rows end after the last one read, with no winner", () => {
  // decision: D-518 "The animation of the pick lights up the rows of the program of a map run one after another from the top, marking each rule group and program rule it reads with what the pick found for it, up to the rule that wins, each mark taken from the function of the simulation that picks the rule"
  const state = runningWith(
    program(
      group(1, ALWAYS, [rule(11, ALWAYS, EAT)]),
      group(2, NEVER, [rule(21, ALWAYS, EXPLORE)]),
      group(3, ALWAYS, [rule(31, NEVER, EXPLORE)]),
      group(4, ALWAYS, []),
    ),
  );
  assert.equal(ruleSigns(state).judgement.winner, null, "precondition");
  assert.deepEqual(readPick(state), [
    groupRow(1, "holds"),
    ruleRow(11, "cannotStart"),
    groupRow(2, "skipped"),
    groupRow(3, "holds"),
    ruleRow(31, "doesNotHold"),
    groupRow(4, "holds"),
  ]);
});

test("a program with no group gives no row, and one group with no rule gives its row alone", () => {
  assert.deepEqual(readPick(runningWith(program())), []);
  assert.deepEqual(readPick(runningWith(program(group(1, ALWAYS, [])))), [
    groupRow(1, "holds"),
  ]);
});

test("a rule outside the character's repertoire cannot start whether or not its condition holds, and a group whose condition lies outside it is skipped", () => {
  // decision: D-308 "A rule outside the character's repertoire shows amber with that reason whether or not its condition holds, unless the condition of its rule group does not hold: the bar of a rule counts that condition too, so every rule of such a rule group shows dark, with no reason, and a rule group whose condition lies outside the repertoire counts as one whose condition does not hold"
  // A new game knows „Zawsze”, „Eksploruj” and the archetype of the mage alone: „Wędruj” and the
  // condition „Tu leży mniej niż” are not yet discovered.
  const team = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const wander = { kind: "wander" };
  const outside = { kind: "hereBelow", resource: "stick", value: 50 };
  const state = send(
    setProgram(
      team,
      program(
        group(1, outside, [rule(11, ALWAYS, EXPLORE)]),
        group(2, ALWAYS, [
          rule(21, ALWAYS, wander),
          rule(22, NEVER, EXPLORE),
          rule(23, ALWAYS, EXPLORE),
        ]),
      ),
    ).state,
    SENT,
    REAL_MS,
  ).state;
  assert.deepEqual(readPick(state), [
    groupRow(1, "skipped"),
    groupRow(2, "holds"),
    ruleRow(21, "cannotStart"),
    ruleRow(22, "cannotStart"),
    ruleRow(23, "wins"),
  ]);
});

test("the reading follows the copy of the map run, not the program of the list", () => {
  const state = runningWith(program(group(1, ALWAYS, [rule(1, ALWAYS, EAT)])));
  const edited = setProgram(
    state,
    program(group(1, ALWAYS, [rule(1, ALWAYS, EXPLORE)])),
  ).state;
  assert.deepEqual(readPick(edited), [
    groupRow(1, "holds"),
    ruleRow(1, "wins"),
  ]);
});

test("without a map run there is nothing to read", () => {
  assert.equal(readPick(newGame()), null);
});

test("the reading leaves the game it is given as it was", () => {
  const state = runningWith(program(group(1, ALWAYS, [rule(1, ALWAYS, EAT)])));
  const before = structuredClone(state);
  readPick(state);
  assert.deepEqual(state, before);
});
