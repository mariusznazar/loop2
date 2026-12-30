// What the game says of a program looks inside its functions (D-1141): the signs of the rules,
// „Teraz” and „Potem”, the reading of a choice, the marks of a rule that will not start, a judging,
// and the plain program an earning loop plays.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  send,
} from "../../dist/browser/sim/game.js";
import { standingMarks } from "../../dist/browser/sim/fault-marks.js";
import {
  contentFingerprint,
  markOfRecord,
} from "../../dist/browser/sim/judging-record.js";
import {
  judgeAndRecord,
  judgeOnSeeds,
} from "../../dist/browser/sim/judging.js";
import { startLoop } from "../../dist/browser/sim/loop.js";
import { readPick } from "../../dist/browser/sim/pick-reading.js";
import { checkStoredProgram } from "../../dist/browser/sim/program-check.js";
import {
  expandedProgram,
  innerRuleId,
  useCount,
  useJudgement,
} from "../../dist/browser/sim/program-functions.js";
import { nowAndNext, ruleSigns } from "../../dist/browser/sim/run-readouts.js";
import {
  ALWAYS,
  EXPLORE,
  REAL_MS,
  SENT,
  WANDER,
  marks,
  programOf,
  ready,
  rule,
} from "./fault-marks-fixture.mjs";

const KICK = { kind: "kick" };
const HOLDS = { kind: "itemBelow", item: "stick", value: 4 };
const NEVER = { kind: "itemBelow", item: "stick", value: 6, opposite: true };
const EAT = { kind: "eat", item: "berry" };

/** A function numbered `id` whose rules are numbered from 1 in their order. */
function functionOf(id, ...rules) {
  return {
    id,
    name: `Funkcja ${id}`,
    kind: "map",
    rules: rules.map(([condition, action], index) =>
      rule(index + 1, action, condition),
    ),
    nextRuleId: rules.length + 1,
  };
}

/** Ala with `program` and `functions`, not sent yet. */
const prepared = (program, functions) => ({
  ...ready(program),
  functions,
  nextFunctionId: 100,
});

const sentWith = (program, functions) =>
  send(prepared(program, functions), SENT, REAL_MS).state;

/** The number of rule `inner` of the function used by rule `user`. */
const inside = (user, inner) => innerRuleId({ user, inner });

const judgedUse = (state, user) =>
  useJudgement(
    user,
    expandedProgram(state.run.copy.program, state.run.copy.functions),
    ruleSigns(state).judgement,
  );

// Rule 1 of the function cannot go where it holds, rule 2 does not hold, rule 3 wanders.
const MIXED = functionOf(5, [ALWAYS, KICK], [NEVER, EXPLORE], [HOLDS, WANDER]);
const USES_MIXED = programOf(rule(1, { use: 5 }));

test("the signs, „Teraz”, „Potem” and the reading of a choice name the rule inside the function", () => {
  // decision: D-292 "A program rule of a function bears in each use the number of the rule that uses the function and its own number in it, such as „3.1.2”, and „Teraz”, „Potem”, the chronicle and the window of the end of a map run give the number and the action of that rule inside the function."
  const state = sentWith(USES_MIXED, [MIXED]);

  const { judgement } = ruleSigns(state);
  assert.equal(judgement.winner.id, inside(1, 3));
  assert.equal(judgement.rules[inside(1, 1)].bar, "blocked");
  assert.equal(judgement.rules[inside(1, 2)].bar, "unmet");
  assert.deepEqual(readPick(state), [
    { kind: "group", id: 1, found: "holds" },
    { kind: "rule", id: inside(1, 1), found: "cannotStart" },
    { kind: "rule", id: inside(1, 2), found: "doesNotHold" },
    { kind: "rule", id: inside(1, 3), found: "wins" },
  ]);
  const rows = nowAndNext(advanceMinutes(state, 1).state);
  assert.equal(rows.now.ruleId, inside(1, 3));
  assert.equal(rows.next.ruleId, inside(1, 3));
});

test("a use reads as going where one of its rules can, whatever stands above", () => {
  assert.deepEqual(judgedUse(sentWith(USES_MIXED, [MIXED]), 1), {
    bar: "go",
    reason: null,
  });
});

test("a use none of whose rules can go gives the reason of the first whose condition holds", () => {
  // decision: D-310 "A folded row of a rule with a function none of whose rules can start names the reason of the first of its rules from the top whose condition holds (D-1147)."
  // Rule 1 has a reason of its own and a condition that does not hold.
  const stuck = functionOf(5, [NEVER, KICK], [HOLDS, EAT], [ALWAYS, KICK]);
  // The condition of the use is a list, so that of each rule is a list of lists.
  const either = { connective: "any", parts: [NEVER, HOLDS] };
  const state = sentWith(programOf(rule(1, { use: 5 }, either)), [stuck]);
  const { rules } = ruleSigns(state).judgement;

  const judged = judgedUse(state, 1);

  assert.deepEqual(judged, rules[inside(1, 2)]);
  assert.equal(judged.bar, "blocked");
  // Precondition: the two reasons differ.
  assert.notEqual(judged.reason, rules[inside(1, 3)].reason);
});

test("a use reads as unmet where its condition does not hold or no rule of the function does", () => {
  const unmet = { bar: "unmet", reason: null };
  const eats = functionOf(5, [ALWAYS, EAT]);
  const noneHolds = functionOf(5, [NEVER, EXPLORE]);
  for (const [name, program, fn] of [
    ["the use", programOf(rule(1, { use: 5 }, NEVER)), eats],
    ["every rule of the function", USES_MIXED, noneHolds],
    ["an empty function", USES_MIXED, functionOf(5)],
  ])
    assert.deepEqual(judgedUse(sentWith(program, [fn]), 1), unmet, name);
});

test("the count of a use is the sum of the counts of its rules alone", () => {
  const counts = {
    2: 50,
    [inside(1, 1)]: 3,
    [inside(1, 2)]: 4,
    [inside(2, 1)]: 9,
  };
  assert.equal(useCount(counts, 1), 7);
  assert.equal(useCount(counts, 2), 9);
});

test("a rule of a function that will not start is marked, judged with the condition of the use", () => {
  // decision: D-1147 "The player unfolds the row into all rules of the function, numbered as D-292 gives, with the signs and the mark of D-305 of a plain rule, judged with the condition of the rule that uses the function"
  // „Zapas co najmniej 6” of the function contradicts „Zapas poniżej 4” of the use and nothing else.
  const fn = functionOf(5, [NEVER, EXPLORE]);
  const program = programOf(rule(1, { use: 5 }, HOLDS), rule(2, WANDER));
  const fifteenSeconds = 200;

  const begun = sentWith(program, [fn]);
  assert.deepEqual(Object.keys(marks(begun)), [String(inside(1, 1))]);

  const state = advanceMinutes(begun, fifteenSeconds).state;
  assert.equal(
    standingMarks(state, { kind: "copy" })[inside(1, 1)]?.kind,
    "contradictory",
  );
  // The same beside the saved program once the map run is gone.
  const saved = { ...state, run: null, countsProgram: 1 };
  const outing = { map: SENT.mapId, character: SENT.characterId };
  const beside = { ...saved, ruleFaults: { ...saved.ruleFaults, outing } };
  assert.equal(
    standingMarks(beside, { kind: "saved", programId: 1 })[inside(1, 1)]?.kind,
    "contradictory",
  );
});

test("an earning loop plays a plain program that no change of a function reaches", () => {
  const program = programOf(
    rule(1, { use: 5 }),
    rule(2, WANDER),
    rule(3, { use: 5 }, HOLDS),
  );
  const fn = functionOf(5, [ALWAYS, EXPLORE], [ALWAYS, KICK]);
  const start = (content) => {
    const state = prepared(content, [fn]);
    const [character] = state.team.characters;
    const completed = { ...character, completedMaps: [SENT.mapId] };
    const team = { ...state.team, characters: [completed] };
    return startLoop({ ...state, team }, SENT, REAL_MS).state.loops[1];
  };

  const carried = start(program).program;

  // Five rules under numbers of the program's own, which the check of a stored program takes.
  const { rules } = carried.groups[0];
  assert.deepEqual(
    rules.map(({ action }) => action),
    [EXPLORE, KICK, WANDER, EXPLORE, KICK],
  );
  assert.equal(new Set(rules.map(({ id }) => id)).size, 5);
  assert.doesNotThrow(() => checkStoredProgram(carried, "map"));

  const plain = programOf(rule(1, WANDER));
  assert.equal(start(plain).program, plain);
});

test("a judging plays the program with the rules of its functions", () => {
  // decision: D-439 "A judging runs a program with the functions it uses."
  // decision: D-1141 "Whatever the game reads from the program rules of a program, it reads from the rules of the functions the program uses too, such as a judging, the sentences of the card that sends a character on the rules it will not carry out and the things an earning loop waits for."
  const ids = { ...SENT, mapId: "forestDeep", programId: 1 };
  const judged = (program, functions) => {
    const state = prepared(program, functions);
    return judgeOnSeeds(
      { ...state, solvedMaps: ["forestEdge", "forest"] },
      ids,
    );
  };

  const used = judged(USES_MIXED, [functionOf(5, [ALWAYS, KICK])]);
  const twin = judged(programOf(rule(1, KICK)), []);

  // Precondition: the kick is what hurts the creature.
  assert.ok(twin.creatureDamage.some((damage) => damage > 0));
  assert.deepEqual(used, twin);
});

test("a change of a function's rules drops a remembered judging and a change of its name does not", () => {
  // decision: D-440 "A saved change of the program rules of a function erases the judgings remembered for every program that uses it, and a change of its name erases none."
  const ids = { ...SENT, programId: 1 };
  const fn = functionOf(5, [ALWAYS, EXPLORE], [ALWAYS, WANDER]);
  const state = prepared(USES_MIXED, [fn]);
  const { record } = judgeAndRecord(state, ids);
  const after = (changed) =>
    markOfRecord({ ...state, functions: [changed] }, ids, record);

  assert.notEqual(after(fn), null);
  assert.notEqual(after({ ...fn, name: "Inna" }), null);
  assert.equal(after({ ...fn, rules: [...fn.rules].reverse() }), null);
});

test("a program without functions keeps the fingerprint of its own content", () => {
  const program = programOf(rule(1, EXPLORE));
  const state = createCharacter(prepared(program, []), "Ola").state;
  const { record } = judgeAndRecord(state, { ...SENT, programId: 1 });

  assert.equal(record.contentFingerprint, contentFingerprint(program));
});

// Catches a use that takes the reason of a rule whose condition does not hold: a rule outside the
// repertoire is blocked whatever its condition says.
test("a use passes over a blocked rule whose condition does not hold, a list of it included", () => {
  // decision: D-310 "A folded row of a rule with a function none of whose rules can start names the reason of the first of its rules from the top whose condition holds (D-1147)."
  const cook = { kind: "cookDish", item: "berrySoup" };
  const both = { connective: "all", parts: [HOLDS, NEVER] };
  for (const [name, condition] of [
    ["one condition", NEVER],
    ["„wszystkie” of a list", both],
  ]) {
    const stuck = functionOf(5, [condition, cook], [HOLDS, EAT]);
    const state = sentWith(USES_MIXED, [stuck]);
    const { rules } = ruleSigns(state).judgement;
    const [outside, hungry] = [rules[inside(1, 1)], rules[inside(1, 2)]];
    // Precondition: both are blocked, each with a reason of its own.
    assert.equal(outside.bar, "blocked", name);
    assert.notEqual(outside.reason, hungry.reason, name);

    assert.deepEqual(judgedUse(state, 1), hungry, name);
    const alone = sentWith(USES_MIXED, [functionOf(5, [condition, cook])]);
    assert.deepEqual(judgedUse(alone, 1), { bar: "unmet", reason: null }, name);
  }
});
