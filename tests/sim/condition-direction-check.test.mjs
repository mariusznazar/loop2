// The optional key `opposite` of a condition (D-376): the program check takes it, with the value
// `true` alone, on every kind of today but „Zawsze” and „Mam co najmniej”, on an edit and on a
// stored program, the saved game holds it and the reader of saved games carries it. Every value below
// is written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { newGame } from "../../dist/browser/sim/game.js";
import {
  checkJoinedCondition,
  checkProgram,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";

/** One condition of each kind of today that has a second direction. */
const REVERSIBLE = [
  { kind: "hereBelow", resource: "berry", value: 3 },
  { kind: "temperatureBelow", value: 36.5 },
  { kind: "satietyBelow", value: 50 },
  { kind: "natureEnergyBelow", value: 30 },
  { kind: "itemBelow", item: "stick", value: 8 },
  { kind: "campfireLeftBelow", value: 20 },
  { kind: "healthBelow", value: 50 },
  { kind: "opponentHealthBelow", value: 10 },
  { kind: "awayFromCampfire" },
  { kind: "emptyPlace", place: "head" },
  { kind: "attackPossibleWithin", value: 40 },
];

/** The kinds of today with one direction. */
const ONE_WAY = [
  { kind: "always" },
  { kind: "itemAtLeast", item: "stick", value: 1 },
];

/** What a document or an edit could put under the key in place of `true`. */
const NOT_TRUE = [false, null, undefined, 1, "true", {}, []];

const ruled = (condition) =>
  programFromRules({ id: 1, condition, action: { kind: "explore" } });

/** A new game, stamped as a save stamps it, whose one program of the list holds `program`. */
function gameWith(program) {
  const state = newGame();
  return {
    ...state,
    saveTimeMs: 1_000,
    programs: [{ ...state.programs[0], program }],
  };
}

/** The saved document of a game holding `program`, as the JSON text of a save gives it back. */
const documentWith = (program) =>
  JSON.parse(JSON.stringify(savedGame(gameWith(program))));

/** The three checks a condition goes through: a new one, one of an edit and one of a stored program. */
const CHECKS = {
  "a condition the editor builds": (condition) =>
    checkJoinedCondition(condition, null),
  "an edited program": (condition) =>
    checkProgram(ruled(condition), null).groups[0].rules[0].condition,
  "a stored program": (condition) =>
    checkStoredProgram(ruled(condition)).groups[0].rules[0].condition,
};

test("a condition of every kind with two directions keeps `opposite: true`", () => {
  for (const [name, check] of Object.entries(CHECKS))
    for (const condition of REVERSIBLE) {
      const reversed = { ...condition, opposite: true };
      assert.deepEqual(check(reversed), reversed, `${name}: ${condition.kind}`);
      assert.deepEqual(
        check(condition),
        condition,
        `${name}: ${condition.kind} with no key gets none`,
      );
    }
});

test("„Zawsze” and „Mam co najmniej” are refused with `opposite`, whatever its value", () => {
  for (const [name, check] of Object.entries(CHECKS))
    for (const condition of ONE_WAY) {
      assert.deepEqual(check(condition), condition, "precondition");
      for (const value of [true, ...NOT_TRUE])
        assert.throws(
          () => check({ ...condition, opposite: value }),
          ProgramCheckError,
          `${name}: ${condition.kind} with ${String(value)}`,
        );
    }
});

test("a value of `opposite` other than `true` is refused", () => {
  for (const [name, check] of Object.entries(CHECKS))
    for (const condition of REVERSIBLE)
      for (const value of NOT_TRUE)
        assert.throws(
          () => check({ ...condition, opposite: value }),
          ProgramCheckError,
          `${name}: ${condition.kind} with ${String(value)}`,
        );
});

test("the range and the step of a number are the same in both directions", () => {
  // decision: D-376 "A condition that takes a number accepts it from a minimum to a maximum, both included, on a step counted from the minimum, and holds while the value it reads is below the number and not at it: „Temperatura” from 30.0 to 37.0 °C in steps of 0.1, with 36.5 at first; „Sytość” from 0 to 100 %, with 50; „Zapas” and „Tu leży” from 0 to 50 pieces, with 8 and 1; „Czas palenia ogniska” from 0 to 120 minutes, with 20; „Energia natury” from 0 to 100 points, with 30; „Wolne miejsca w plecaku” from 0 to 50 places, with 1; each of these but the first in steps of 1; holding below is the direction „poniżej”, „mniej niż” at „Tu leży”, and in „co najmniej” each condition with a number holds from the number up, with the same range, step and first number."
  const colder = (value) => ({
    kind: "temperatureBelow",
    value,
    opposite: true,
  });
  for (const value of [30, 36.6, 37])
    assert.deepEqual(checkJoinedCondition(colder(value), null), colder(value));
  for (const value of [29.9, 37.1, 36.55])
    assert.throws(
      () => checkJoinedCondition(colder(value), null),
      ProgramCheckError,
      `${value}`,
    );
});

/** A program with a second direction in a group's condition, a bracket in it and a rule. */
const REVERSED_PROGRAM = {
  groups: [
    {
      id: 1,
      name: "Noc",
      condition: {
        connective: "any",
        parts: [
          { kind: "temperatureBelow", value: 35.5, opposite: true },
          {
            connective: "all",
            parts: [
              { kind: "awayFromCampfire", opposite: true },
              { kind: "emptyPlace", place: "pocket", opposite: true },
            ],
          },
        ],
      },
      rules: [
        {
          id: 1,
          condition: { kind: "healthBelow", value: 40, opposite: true },
          action: { kind: "explore" },
        },
      ],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 2,
};

test("a program with second directions is saved and loaded as it was", () => {
  const document = documentWith(REVERSED_PROGRAM);
  const loaded = loadSavedGame(document);
  assert.equal(loaded.ok, true);
  assert.deepEqual(loaded.state.programs[0].program, REVERSED_PROGRAM);
});

test("a saved document holding a wrong direction is refused", () => {
  // invariant: save-version
  assert.equal(
    loadSavedGame(documentWith(ruled({ kind: "always" }))).ok,
    true,
    "precondition: the document loads with a condition of one direction",
  );
  for (const condition of [
    { kind: "always", opposite: true },
    { kind: "itemAtLeast", item: "stick", value: 1, opposite: true },
    { kind: "healthBelow", value: 40, opposite: false },
  ]) {
    const document = documentWith(ruled({ kind: "always" }));
    document.game.programs[0].program.groups[0].rules[0].condition = condition;
    assert.deepEqual(
      loadSavedGame(document),
      { ok: false, reason: "shape" },
      JSON.stringify(condition),
    );
  }
});

test("the reader carries a second direction and makes a wrong one a gone part", () => {
  // invariant: saved-game-reader
  const carried = (condition) => {
    const document = documentWith(ruled({ kind: "always" }));
    document.game.programs[0].program.groups[0].rules[0].condition = condition;
    const answer = carriedSave(document, 1_000);
    assert.equal(answer.kind, "carried");
    return answer.state.programs[0].program.groups[0].rules[0].condition;
  };
  const reversed = { kind: "healthBelow", value: 40, opposite: true };
  assert.deepEqual(carried(reversed), reversed);
  for (const condition of [
    { kind: "always", opposite: true },
    { kind: "healthBelow", value: 40, opposite: false },
  ])
    assert.deepEqual(
      Object.keys(carried(condition)),
      ["gone"],
      JSON.stringify(condition),
    );
});
