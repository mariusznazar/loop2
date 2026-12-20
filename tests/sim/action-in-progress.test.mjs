// Invariant action-in-progress: The character's action in progress lasts its full duration
// unless its map run ends first or an attack interrupts it, even where the program changes or the
// condition of another program rule comes to hold before it ends.
//
// The simulation is driven through its public functions of the built game: `createCharacter`,
// `setProgram`, `send` and `advanceMinutes` of `game.js` one game minute at a time, each returning
// `{state, events}`. After every input the check records a copy of the map run. The new game is one
// whose Understanding holds everything the built data modules list, as `newKnowingGame` of
// `understanding-fixture.mjs` gives it, so that the rules of the program stay what the check
// drives.
//
// Reading of the sentence:
// - the character's action in progress: the map run's `current` activity (the action a program
//   rule starts, D-23, D-25); its full duration: its action kind and end minute remain unchanged,
//   its effect occurs only at that end minute, and the next action follows the changed program
//   then. Rule indices and the full activity representation are not requirements;
// - the condition of another program rule comes to hold: a program rule other than the one being
//   carried out whose condition did not hold now holds and whose action can start; in the
//   simulation this check drives, a condition changes only through the program or at the end of an
//   action, so it comes to hold here through a change of the rule's value;
// - the program changes: `setProgram` with a different program;
// - unless its map run ends first: the map runs below pass at most 45 game minutes, and none ends
//   within them; a map run ended in the character's death is the invariant `minute-span-split`'s.
//
// Scenario (map Las, entrance tile at column 1, row 1, which starts unrevealed; exploring lasts 20
// game minutes and a step onto a tile of Las lasts 5, as the data files `actions.ts` and `maps.ts`
// give them, D-18, D-24):
// - program PA: rule 0 "fewer than 0 sticks here → wander" (never holds), rule 1 "always →
//   explore"; at minute 0 the character starts exploring by rule 1, ending at minute 20;
// - at minute 5 the program becomes PA_HOLDS, in which rule 0 reads "fewer than 50 sticks here",
//   which holds on the unrevealed tile, and wandering can start; minutes 5 to 19 must still show
//   the exploration started at minute 0, the tile unrevealed and the character on it;
// - at minute 20 the exploration ends (the tile is revealed) and the next activity follows
//   PA_HOLDS: rule 0, wander, from minute 20 to 25, towards a neighbouring tile;
// - at minute 22 the program becomes PC: rule 0 "always → explore", rule 1 "always → wander";
//   minutes 22 to 24 must still show the step started at minute 20; at minute 25 the character
//   stands on the step's target and the next activity follows PC: rule 0, explore, from 25 to 45.
//
// Controls, so the check can fail — the same send with:
// - PA_HOLDS from the start: at minute 0 the character starts wandering by rule 0 (5 minutes), so
//   a change taking effect at once at minute 5 would show;
// - PA kept: at minute 20 no rule applies and the character waits; so the wandering at minute 20
//   is the changed program's choice, visible as a difference;
// - PA_HOLDS kept through minute 25: at minute 25 the character wanders again by rule 0, so the
//   exploration at minute 25 is PC's choice, visible as a difference.
//
// Does NOT cover: an attack interrupting the action, the invariant's other exception; other
// actions, durations, maps or programs; a change made at the minute an action ends; real time
// (`passRealTime`) as the way minutes pass.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import { fewerSticksThan, programFromRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;

// The entrance of Las, (column 1, row 1), as `maps.ts` gives it (D-24), in the axial coordinates
// of the map run's tiles.
const ENTRANCE = { q: 1, r: 1 };
const ENTRANCE_COLUMN = 1;
const ENTRANCE_ROW = 1;

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

function rule(condition, action) {
  return { condition, action };
}

const PA = programFromRules(
  rule(fewerSticksThan(0), WANDER),
  rule(ALWAYS, EXPLORE),
);
const PA_HOLDS = programFromRules(
  rule(fewerSticksThan(50), WANDER),
  rule(ALWAYS, EXPLORE),
);
const PC = programFromRules(rule(ALWAYS, EXPLORE), rule(ALWAYS, WANDER));

const MAIN = { 0: PA, 5: PA_HOLDS, 22: PC };

/**
 * The map run after the send (game minute 0) and after each of the game minutes 1 to `lastMinute`,
 * by its game minute, in a new game with the program `changes[0]` (PA where there is none) sent
 * to Las. The program `changes[n]` is handed to `setProgram` after n game minutes have passed.
 */
function drive(changes, lastMinute) {
  let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
  state = setProgram(state, structuredClone(changes[0] ?? PA)).state;
  state = send(state, SENT, T).state;
  const byMinute = new Map([[state.run.minute, structuredClone(state.run)]]);
  for (let minute = 1; minute <= lastMinute; minute += 1) {
    const passed = minute - 1;
    if (passed !== 0 && passed in changes) {
      state = setProgram(state, structuredClone(changes[passed])).state;
    }
    state = advanceMinutes(state, 1).state;
    byMinute.set(state.run.minute, structuredClone(state.run));
  }
  return byMinute;
}

function entranceTile(run) {
  return run.tiles.find(
    (tile) => tile.col === ENTRANCE_COLUMN && tile.row === ENTRANCE_ROW,
  );
}

function assertActionUntil(run, kind, endMinute, message) {
  const { current } = run;
  const action = (current.activity.action ?? current.activity).kind;
  assert.equal(action, kind, message);
  assert.equal(current.endMinute, endMinute, message);
}

test("actions last their full duration through program changes", () => {
  // invariant: action-in-progress
  // decision: D-20 "The program chooses again at the next free game minute"
  const runs = drive(MAIN, 25);
  assert.deepEqual(
    [...runs.keys()].sort((a, b) => a - b),
    Array.from({ length: 26 }, (_, minute) => minute),
    "the run did not pass minute by minute",
  );

  assertActionUntil(runs.get(0), "explore", 20, "the exploration at minute 0");
  assert.deepEqual(runs.get(0).character.at, ENTRANCE);
  for (let minute = 1; minute < 20; minute += 1) {
    const run = runs.get(minute);
    assertActionUntil(
      run,
      "explore",
      20,
      `at minute ${minute} the exploration started at minute 0 was replaced, after the program changed at minute 5`,
    );
    assert.equal(
      entranceTile(run).revealed,
      false,
      `the entrance tile is revealed at minute ${minute}, before the exploration's 20 minutes`,
    );
    assert.deepEqual(
      run.character.at,
      ENTRANCE,
      `the character left the entrance at minute ${minute}`,
    );
  }

  const at20 = runs.get(20);
  assert.equal(
    entranceTile(at20).revealed,
    true,
    "the exploration did not end at minute 20",
  );
  assertActionUntil(
    at20,
    "wander",
    25,
    "the activity chosen at minute 20 by the changed program",
  );
  const target = at20.current.stepTo;
  assert.ok(
    target !== null && target !== undefined,
    "the wandering started at minute 20 has no target tile",
  );
  assert.notDeepEqual(target, ENTRANCE);
  for (let minute = 21; minute < 25; minute += 1) {
    const run = runs.get(minute);
    assertActionUntil(
      run,
      "wander",
      25,
      `at minute ${minute} the step started at minute 20 was replaced, after the program changed at minute 22`,
    );
    assert.deepEqual(
      run.character.at,
      ENTRANCE,
      `the character reached its target before minute 25, at ${minute}`,
    );
  }

  const at25 = runs.get(25);
  assert.deepEqual(
    at25.character.at,
    target,
    "the character is not on the step's target at minute 25",
  );
  assertActionUntil(
    at25,
    "explore",
    45,
    "the activity chosen at minute 25 by the changed program",
  );
});

test("control: the changed programs choose otherwise", () => {
  // invariant: action-in-progress
  const holdsFromStart = drive({ 0: PA_HOLDS }, 0);
  assertActionUntil(
    holdsFromStart.get(0),
    "wander",
    5,
    "PA_HOLDS at minute 0 (a change taking effect at once would show)",
  );

  const kept = drive({ 0: PA }, 20);
  assertActionUntil(
    kept.get(20),
    "wait",
    21,
    "PA kept through minute 20 (no rule applies on the revealed tile)",
  );

  const holdsKept = drive({ 0: PA, 5: PA_HOLDS }, 25);
  assertActionUntil(
    holdsKept.get(25),
    "wander",
    30,
    "PA_HOLDS kept through minute 25",
  );
});
