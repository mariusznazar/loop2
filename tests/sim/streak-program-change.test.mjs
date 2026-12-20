// Invariant streak-program-change: A change, in a map run that has not ended, of the program rules
// or rule groups of the copy it carries out, and every switch of the character to another program
// during that map run, to one holding the same rules included, sets the streak of that map run to
// zero, on every map.
//
// The simulation is driven through its public functions of the built game: `newGame`,
// `createCharacter`, `setProgram`, `send`, `advanceMinutes` and `setPaused` of `game.js`, and
// `createProgram`, `editProgram` and `switchProgram` of `programs.js`, each returning
// `{state, events}`. After every step the check reads the streak, the pause and the death of the
// map run. The new game is one whose Understanding holds everything the built data modules list,
// as `newKnowingGame` of `understanding-fixture.mjs` gives it, so that the rules of the program
// stay what the check drives.
//
// Reading of the sentence:
// - a change of the program rules or rule groups: an edit that hands `setProgram` a program
//   differing from the copy the map run carries out (D-131). Here: a rule added, a rule deleted,
//   two rules swapped (also two of the same content, which are two rules told apart by identity),
//   the condition of a rule changed, the action of a rule changed, the name of a group changed,
//   the condition of a group changed. An edit that hands back the same program, such as "↑" on
//   the first rule, changes nothing and leaves the streak;
// - of the copy a map run carries out: the map run holds its own copy of the program it was sent
//   with, and within a map run `setProgram` edits that copy (D-164). The rule the game writes at
//   the first chill does not go through `setProgram` and is not driven here;
// - every switch of the character to another program during the map run: `switchProgram` to a
//   program of the list other than the one the copy belongs to, in a map run that runs and in one
//   that is paused. Here: program 2, which holds other rules than the copy, and program 3, which
//   holds the very rules of the copy; both set the streak to zero (the sentence says "to one
//   holding the same rules included");
// - sets the streak to zero: read at once after the step, from a streak of 10 on the map Las
//   (`forest`), reached by 10 game minutes in which the character explores and loses no health; a
//   streak of 10 is the control's expected value, so the zero is the step's doing;
// - during a map run and in a pause: each step is driven in a map run that runs and in one that is
//   paused by `setPaused`; the pause stays as it was;
// - a map run ended in death keeps its streak: the check gives the map run a death and a streak of
//   7 by replacing those two fields of the state's map run, since a character that dies holds a
//   streak of 0 on its own, and an edit then leaves the 7. A switch is refused in such a map run
//   and is not driven there.
//
// Controls, so the check can fail: the same scenario with the program handed back unchanged (a
// copy with every field equal, rules in the same order), running and paused, leaves the streak at
// 10; and a map run ended in death leaves its 7 where the edit differs.
//
// Does NOT cover: a program of an earning loop's copy; the discard of the copy's changes
// (tests/sim/copy-actions.test.mjs); maps other than Las; real time (`passRealTime`) as the way
// minutes pass.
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

const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

const STREAK_BEFORE = 10;
const DEAD_STREAK = 7;

function rule(condition, action) {
  return { condition, action };
}

// Rule 1 never holds; rule 2 explores for 20 game minutes, which covers the first 10.
const BASE = programFromRules(
  rule(fewerSticksThan(0), WANDER),
  rule(ALWAYS, EXPLORE),
);
// Two rules of the same content, told apart by identity (1 and 2).
const TWINS = programFromRules(rule(ALWAYS, EXPLORE), rule(ALWAYS, EXPLORE));

// (name, the program before, the program the edit hands over)
const DIFFERING = [
  ["a rule added", BASE, editedProgram(BASE, addRule)],
  ["a rule deleted", BASE, editedProgram(BASE, deleteFirstRule)],
  ["two rules reordered", BASE, editedProgram(BASE, swapFirstTwoRules)],
  [
    "two rules of the same content swapped",
    TWINS,
    editedProgram(TWINS, swapFirstTwoRules),
  ],
  [
    "the condition of a rule changed",
    BASE,
    editedProgram(BASE, changeFirstRuleCondition),
  ],
  [
    "the action of a rule changed",
    BASE,
    editedProgram(BASE, changeSecondRuleAction),
  ],
  ["a group renamed", BASE, editedProgram(BASE, renameFirstGroup)],
  [
    "the condition of a group changed",
    BASE,
    editedProgram(BASE, changeFirstGroupCondition),
  ],
];

function record(state) {
  return {
    streak: state.run.streak,
    paused: state.paused,
    death: state.run.death !== null,
  };
}

/**
 * The records of the state before `step` and after it, in a map run that has passed STREAK_BEFORE
 * game minutes. `prepare` takes the new game with its character and gives the state to send;
 * `step` takes the state and gives `{state}`. With `ended` the map run is then given a death and
 * a streak of DEAD_STREAK, as a character that died would not hold the streak it had.
 */
function aroundStep({ prepare, sent, step, paused = false, ended = false }) {
  let state = game.createCharacter(
    withEdgeSolved(newKnowingGame()),
    "Ala",
  ).state;
  state = prepare(state);
  state = game.send(state, sent, T).state;
  state = game.advanceMinutes(state, STREAK_BEFORE).state;
  if (paused) state = game.setPaused(state, true).state;
  if (ended) {
    state = {
      ...state,
      run: {
        ...state.run,
        death: { minute: STREAK_BEFORE, cause: "cold" },
        streak: DEAD_STREAK,
      },
    };
  }
  const before = record(state);
  return [before, record(step(state).state)];
}

/** The record before and after `setProgram(handedOver)` in a map run under the program `base`. */
function afterEdit(base, handedOver, paused = false, ended = false) {
  return aroundStep({
    prepare: (state) => game.setProgram(state, structuredClone(base)).state,
    sent: SENT,
    step: (state) => game.setProgram(state, structuredClone(handedOver)),
    paused,
    ended,
  });
}

/**
 * The records before the switch to program `target` and after it, in a map run sent with program 1
 * holding BASE. Program 2 is made by `createProgram` and holds the empty group (other rules);
 * program 3 holds BASE, the very rules of the copy.
 */
function afterSwitch(target, paused = false) {
  return aroundStep({
    prepare: (state) => {
      let prepared = game.setProgram(state, structuredClone(BASE)).state;
      prepared = programs.createProgram(prepared).state;
      prepared = programs.createProgram(prepared).state;
      return programs.editProgram(prepared, 3, structuredClone(BASE)).state;
    },
    sent: { ...SENT, programId: 1 },
    step: (state) => programs.switchProgram(state, target),
    paused,
  });
}

test("precondition: the streak stands at ten before the edit", () => {
  const [before] = afterEdit(BASE, BASE);
  assert.equal(
    before.streak,
    STREAK_BEFORE,
    "the map run does not hold a streak of 10 after 10 game minutes of exploring, so the zero below would prove nothing",
  );
});

test("an edit that changes the program zeroes the streak", () => {
  // invariant: streak-program-change
  for (const paused of [false, true]) {
    for (const [name, base, handedOver] of DIFFERING) {
      const [before, after] = afterEdit(base, handedOver, paused);
      assert.equal(before.streak, STREAK_BEFORE, name);
      assert.equal(after.streak, 0, `${name}: the streak was not set to zero`);
      assert.equal(after.paused, paused, `${name}: the pause changed`);
    }
  }
});

test("control: an edit that hands back the same program leaves the streak", () => {
  // invariant: streak-program-change
  // decision: D-131 "Of the edits of the copy a map run carries out, an edit after which the copy's rules or rule groups differ from those before it, the discard of the copy's unsaved changes included, sets the streak and the number of beaten attacks of the map run in progress to zero — adding, deleting or reordering a program rule, changing its condition or action, and changing a rule group — also while the map run is paused; an act of the program editor after which the copy is the same as before it, an edit or discard changing the trip plan alone, a save of the copy and an edit of a saved program leave the streak as it stands, together with the number of beaten attacks"
  for (const paused of [false, true]) {
    for (const [name, base] of [
      ["the same program", BASE],
      ["twin rules", TWINS],
    ]) {
      const [, after] = afterEdit(base, base, paused);
      assert.equal(
        after.streak,
        STREAK_BEFORE,
        `${name} handed back changed the streak (paused ${paused})`,
      );
    }
  }
});

test("a map run ended in death keeps its streak", () => {
  // invariant: streak-program-change
  for (const [name, base, handedOver] of DIFFERING) {
    const [before, after] = afterEdit(base, handedOver, false, true);
    assert.ok(before.death, "the map run did not end in death");
    assert.equal(
      after.streak,
      DEAD_STREAK,
      `${name}: an ended map run lost its streak`,
    );
  }
});

test("a switch to another program zeroes the streak", () => {
  // invariant: streak-program-change
  for (const paused of [false, true]) {
    for (const [target, name] of [
      [2, "a program of other rules"],
      [3, "a program of the same rules"],
    ]) {
      const [before, after] = afterSwitch(target, paused);
      assert.equal(before.streak, STREAK_BEFORE, name);
      assert.equal(
        after.streak,
        0,
        `the switch to ${name} did not set the streak to zero`,
      );
      assert.equal(
        after.paused,
        paused,
        `the switch to ${name} changed the pause`,
      );
    }
  }
});
