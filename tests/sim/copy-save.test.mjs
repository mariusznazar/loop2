// Invariant copy-save: „Zapisz w programie” and „Zapisz jako nowy program” leave the content of the
// copy a map run carries out and the map run's streak as they were, and „Zapisz jako nowy program”
// is no switch of the character to another program.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram`, `send`, `advanceMinutes` and `setPaused` of `game.js`, and
// `createProgram`, `editProgram`, `saveCopyIntoProgram`, `saveCopyAsNewProgram` and
// `switchProgram` of `programs.js`, each returning `{state, events}`. The new game is one whose
// Understanding holds everything the built data modules list, as `newKnowingGame` of
// `understanding-fixture.mjs` gives it, so that the rules of the program stay what the check
// drives. The map run is on the map Las (`forest`), sent with program 1; its copy is edited at once
// to differ from the program, and 10 game minutes in which the character explores follow, so the
// streak stands at 10.
//
// Reading of the sentence:
// - „Zapisz w programie”: `saveCopyIntoProgram` on a copy that differs from its program, after
//   each of three edits of the copy (a rule added, a group renamed, the condition of a rule
//   changed);
// - „Zapisz jako nowy program”: `saveCopyAsNewProgram` with the name „Nocna”, after the same edits;
// - the content of the copy: `state.run.copy.program`, before and after the save;
// - the map run's streak: `state.run.streak`;
// - is no switch: a switch sets the streak, the beaten attacks and the rule counts to zero, so a
//   save that left them as they were is none; the copy's program number is checked besides: it
//   stays program 1 for the save into the program and becomes the new program's number for the
//   save as a new program;
// - in a map run that runs and in one that is paused by `setPaused`; the pause stays as it was.
//
// Controls, so the check can fail: in the same scenario `switchProgram` to program 2, made by
// `createProgram`, sets the streak to zero (the 10 of the scenario is its start), also where
// program 2 holds the very rules of the copy; and the saves were made: the program 1 holds the
// copy's content after the first, and the list holds a new program with it after the second.
//
// Does NOT cover: the counts of the copy (tests/sim/copy-actions.test.mjs); a save after death or
// a completion; maps other than Las; real time (`passRealTime`) as the way minutes pass.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import * as programs from "../../dist/browser/sim/programs.js";
import {
  addRule,
  changeFirstRuleCondition,
  editedProgram,
  fewerSticksThan,
  programFromRules,
  renameFirstGroup,
} from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1, programId: 1 };
const T = 1760000000000;

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

const STREAK_BEFORE = 10;

function rule(condition, action) {
  return { condition, action };
}

// Rule 1 never holds; rule 2 explores for 20 game minutes, which covers the first 10.
const BASE = programFromRules(
  rule(fewerSticksThan(0), WANDER),
  rule(ALWAYS, EXPLORE),
);

// (name, the content the copy is edited to)
const EDITS = [
  ["a rule added", editedProgram(BASE, addRule)],
  ["a group renamed", editedProgram(BASE, renameFirstGroup)],
  [
    "the condition of a rule changed",
    editedProgram(BASE, changeFirstRuleCondition),
  ],
];

function record(state) {
  return structuredClone({
    streak: state.run.streak,
    paused: state.paused,
    copy: state.run.copy,
    saved: state.programs.map((entry) => ({
      id: entry.id,
      name: entry.name,
      kind: "map",
      program: entry.program,
    })),
  });
}

/**
 * The records of the state before `step` and after it, in a map run sent with program 1 holding
 * BASE, whose copy is edited to `edit` and has passed STREAK_BEFORE game minutes since; program 2
 * is made by `createProgram` and holds `other`, the empty group where that is null. `step` takes
 * the state and gives `{state}`.
 */
function aroundStep(edit, step, paused = false, other = null) {
  let state = game.createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  state = game.setProgram(state, structuredClone(BASE)).state;
  state = programs.createProgram(state).state;
  if (other !== null) {
    state = programs.editProgram(state, 2, structuredClone(other)).state;
  }
  state = game.send(state, SENT, T).state;
  state = game.setProgram(state, structuredClone(edit)).state;
  state = game.advanceMinutes(state, STREAK_BEFORE).state;
  if (paused) state = game.setPaused(state, true).state;
  const before = record(state);
  return [before, record(step(state).state)];
}

const saveIntoProgram = (state) => programs.saveCopyIntoProgram(state);
const saveAsNewProgram = (state) =>
  programs.saveCopyAsNewProgram(state, "Nocna");

test("precondition: the streak stands at ten before the save", () => {
  const [before] = aroundStep(EDITS[0][1], saveIntoProgram);
  assert.equal(
    before.streak,
    STREAK_BEFORE,
    "the map run does not hold a streak of 10 after 10 game minutes of exploring, so what is left unchanged below would prove nothing",
  );
  assert.notDeepEqual(
    before.copy.program,
    before.copy.base,
    "the copy does not differ from its program, so there is nothing to save",
  );
});

test("a save into the program leaves the copy and the streak", () => {
  // invariant: copy-save
  for (const paused of [false, true]) {
    for (const [name, edit] of EDITS) {
      const where = `${name}, paused ${paused}`;
      const [before, after] = aroundStep(edit, saveIntoProgram, paused);
      assert.deepEqual(
        after.copy.program,
        before.copy.program,
        `${where}: the content of the copy changed`,
      );
      assert.equal(after.streak, STREAK_BEFORE, `${where}: the streak changed`);
      assert.equal(
        after.copy.programId,
        1,
        `${where}: the copy moved to another program`,
      );
      assert.equal(after.paused, paused, `${where}: the pause changed`);
    }
  }
});

test("a save as a new program leaves the copy and the streak and is no switch", () => {
  // invariant: copy-save
  for (const paused of [false, true]) {
    for (const [name, edit] of EDITS) {
      const where = `${name}, paused ${paused}`;
      const [before, after] = aroundStep(edit, saveAsNewProgram, paused);
      assert.deepEqual(
        after.copy.program,
        before.copy.program,
        `${where}: the content of the copy changed`,
      );
      assert.equal(after.streak, STREAK_BEFORE, `${where}: the streak changed`);
      assert.equal(
        after.copy.programId,
        3,
        `${where}: the copy does not belong to the new program`,
      );
      assert.equal(after.paused, paused, `${where}: the pause changed`);
    }
  }
});

test("control: the saves were made", () => {
  // invariant: copy-save
  for (const [name, edit] of EDITS) {
    let [before, after] = aroundStep(edit, saveIntoProgram);
    assert.deepEqual(
      after.saved[0].program,
      before.copy.program,
      `${name}: program 1 does not hold the copy`,
    );
    [before, after] = aroundStep(edit, saveAsNewProgram);
    assert.deepEqual(
      after.saved.map((saved) => saved.id),
      [1, 2, 3],
    );
    assert.equal(after.saved[2].name, "Nocna");
    assert.deepEqual(
      after.saved[2].program,
      before.copy.program,
      `${name}: the new program does not hold the copy`,
    );
    assert.deepEqual(
      after.saved[0],
      before.saved[0],
      `${name}: program 1 changed`,
    );
  }
});

test("control: a switch in the same scenario zeroes the streak", () => {
  // invariant: copy-save
  for (const paused of [false, true]) {
    for (const [name, edit] of EDITS) {
      for (const [program, other] of [
        ["other rules", null],
        ["the rules of the copy", edit],
      ]) {
        const where = `${name}, ${program}, paused ${paused}`;
        const [before, after] = aroundStep(
          edit,
          (state) => programs.switchProgram(state, 2),
          paused,
          other,
        );
        assert.equal(before.streak, STREAK_BEFORE, where);
        assert.equal(after.streak, 0, `${where}: the switch kept the streak`);
        assert.equal(after.copy.programId, 2, where);
      }
    }
  }
});
