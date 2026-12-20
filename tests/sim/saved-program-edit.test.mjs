// Invariant saved-program-edit: An edit of a saved program during a map run leaves the copy the map
// run carries out, the map run's streak and the firing counts of the copy's program rules as they
// were.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram`, `send`, `advanceMinutes` and `setPaused` of `game.js`, and
// `createProgram` and `editProgram` of `programs.js`, each returning `{state, events}`. The new game
// is one whose Understanding holds everything the built data modules list, as `newKnowingGame` of
// `understanding-fixture.mjs` gives it, so that the rules of the program stay what the check
// drives. The map run is on the map Las (`forest`), sent with program 1 after 10 game minutes in
// which the character explores, so the streak stands at 10 and the counts at `{1: 0, 2: 1}`.
//
// Reading of the sentence:
// - an edit of a saved program: `editProgram` with the number of a program on the list and a
//   content that differs from the program's. Cases: the program the copy was taken from (program
//   1), whose content the edit changes in each way of the sibling check `streak-program-change` (a
//   rule added, a rule deleted, two rules reordered, the condition of a rule changed, the action of
//   a rule changed, a group renamed, the condition of a group changed), and another program
//   (program 2, made by `createProgram`);
// - the copy the map run carries out: `state.run.copy`, the whole record, before and after the
//   edit;
// - the map run's streak: `state.run.streak`, and with it the beaten attacks,
//   `state.run.defeatedAttacks`;
// - the firing counts of the copy's program rules: `state.ruleCounts`, before and after;
// - during a map run: each edit is driven in a map run that runs and in one that is paused by
//   `setPaused`; the pause stays as it was.
//
// Controls, so the check can fail: in the same scenario `setProgram`, the edit of the copy, handed
// the same differing content, sets the streak to zero (the 10 of the scenario is its start) and,
// for the edits that change the action of the rule the counts stand beside, starts that rule's
// count again at zero, `{1: 0, 2: 0}`; and the saved program's content really becomes the edit's
// content, so the edit was made.
//
// Does NOT cover: the counts that stand beside a saved program after „Zakończ”
// (tests/sim/program-list.test.mjs); the save of the copy into its program (invariant `copy-save`);
// maps other than Las; real time (`passRealTime`) as the way minutes pass.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import * as programs from "../../dist/browser/sim/programs.js";
import {
  addRule,
  changeFirstGroupCondition,
  changeFirstRuleCondition,
  changeSecondRuleAction,
  deleteFirstRule,
  editedProgram,
  fewerSticksThan,
  programFromRules,
  renameFirstGroup,
  swapFirstTwoRules,
} from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

const SENT = { mapId: "forest", characterId: 1, programId: 1 };
const T = 1760000000000;

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

const STREAK_BEFORE = 10;
const COUNTS_BEFORE = { 1: 0, 2: 1 };

function rule(condition, action) {
  return { condition, action };
}

// Rule 1 never holds; rule 2 explores for 20 game minutes, which covers the first 10.
const BASE = programFromRules(
  rule(fewerSticksThan(0), WANDER),
  rule(ALWAYS, EXPLORE),
);

// (name, the content the edit hands over, the counts the edit of the copy leaves)
const DIFFERING = [
  ["a rule added", editedProgram(BASE, addRule), { 1: 0, 2: 1, 3: 0 }],
  ["a rule deleted", editedProgram(BASE, deleteFirstRule), { 2: 1 }],
  [
    "two rules reordered",
    editedProgram(BASE, swapFirstTwoRules),
    { 1: 0, 2: 1 },
  ],
  [
    "the condition of a rule changed",
    editedProgram(BASE, changeFirstRuleCondition),
    { 1: 0, 2: 1 },
  ],
  [
    "the action of a rule changed",
    editedProgram(BASE, changeSecondRuleAction),
    { 1: 0, 2: 0 },
  ],
  ["a group renamed", editedProgram(BASE, renameFirstGroup), { 1: 0, 2: 1 }],
  [
    "the condition of a group changed",
    editedProgram(BASE, changeFirstGroupCondition),
    { 1: 0, 2: 1 },
  ],
];

function record(state) {
  return structuredClone({
    streak: state.run.streak,
    defeatedAttacks: state.run.defeatedAttacks,
    paused: state.paused,
    copy: state.run.copy,
    counts: state.ruleCounts,
    saved: state.programs.map((entry) => entry.program),
  });
}

/**
 * The records of the state before `edit` and after it, in a map run that has passed STREAK_BEFORE
 * game minutes sent with program 1 holding BASE; program 2 is made by `createProgram` and holds
 * the empty group. `edit` takes the state and gives `{state}`.
 */
function afterEdit(edit, paused = false) {
  let state = withEdgeSolved(newKnowingGame());
  state = game.createCharacter(state, "Ala").state;
  state = game.setProgram(state, structuredClone(BASE)).state;
  state = programs.createProgram(state).state;
  state = game.send(state, SENT, T).state;
  state = game.advanceMinutes(state, STREAK_BEFORE).state;
  if (paused) state = game.setPaused(state, true).state;
  const before = record(state);
  return [before, record(edit(state).state)];
}

function editSaved(programId, content) {
  return (state) =>
    programs.editProgram(state, programId, structuredClone(content));
}

function editCopy(content) {
  return (state) => game.setProgram(state, structuredClone(content));
}

test("precondition: the map run stands at ten with its counts", () => {
  const [before] = afterEdit(editSaved(1, BASE));
  assert.equal(
    before.streak,
    STREAK_BEFORE,
    "the map run does not hold a streak of 10 after 10 game minutes of exploring, so what is left unchanged below would prove nothing",
  );
  assert.deepEqual(before.counts, COUNTS_BEFORE);
  assert.equal(before.copy.programId, 1);
});

test("an edit of a saved program leaves the copy, the streak and the counts", () => {
  // invariant: saved-program-edit
  for (const paused of [false, true]) {
    for (const [programId, owner] of [
      [1, "the program the copy came from"],
      [2, "another program"],
    ]) {
      for (const [name, handedOver] of DIFFERING) {
        const where = `${owner}, ${name}, paused ${paused}`;
        const [before, after] = afterEdit(
          editSaved(programId, handedOver),
          paused,
        );
        assert.equal(before.streak, STREAK_BEFORE, where);
        assert.deepEqual(after.copy, before.copy, `${where}: the copy changed`);
        assert.equal(
          after.streak,
          STREAK_BEFORE,
          `${where}: the streak changed`,
        );
        assert.equal(
          after.defeatedAttacks,
          before.defeatedAttacks,
          `${where}: the beaten attacks changed`,
        );
        assert.deepEqual(
          after.counts,
          COUNTS_BEFORE,
          `${where}: the firing counts changed`,
        );
        assert.equal(after.paused, paused, `${where}: the pause changed`);
      }
    }
  }
});

test("control: the edit was made to the saved program", () => {
  // invariant: saved-program-edit
  for (const programId of [1, 2]) {
    for (const [name, handedOver] of DIFFERING) {
      const [before, after] = afterEdit(editSaved(programId, handedOver));
      assert.notDeepEqual(
        after.saved[programId - 1],
        before.saved[programId - 1],
        `program ${programId}, ${name}: the saved program did not change`,
      );
      assert.deepEqual(
        after.saved[2 - programId],
        before.saved[2 - programId],
        `program ${programId}, ${name}: the other saved program changed`,
      );
    }
  }
});

test("control: the edit of the copy zeroes the streak and restarts changed counts", () => {
  // invariant: saved-program-edit
  for (const paused of [false, true]) {
    for (const [name, handedOver, counts] of DIFFERING) {
      const where = `${name}, paused ${paused}`;
      const [before, after] = afterEdit(editCopy(handedOver), paused);
      assert.equal(before.streak, STREAK_BEFORE, where);
      assert.equal(
        after.streak,
        0,
        `${where}: the edit of the copy kept the streak`,
      );
      assert.deepEqual(
        after.counts,
        counts,
        `${where}: the counts after the edit of the copy`,
      );
      assert.notDeepEqual(after.copy, before.copy, where);
    }
  }
});
