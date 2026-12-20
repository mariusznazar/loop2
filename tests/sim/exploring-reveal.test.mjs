// Invariant exploring-reveal: A program rule that explores reveals the tile the character stands
// on when the exploring ends, and the character cannot carry it out on a revealed tile.
//
// The map run is driven through the public functions of the built game: `createCharacter`,
// `setProgram`, `send` and `advanceMinutes` one game minute at a time, from a game whose
// Understanding holds everything the data lists and whose first map is solved, so that the rules
// of the program stay what the check drives. After every input the JSON of the map run is
// recorded.
//
// Reading of the sentence:
// - a program rule that explores, carried out: the map run's `current` activity is a rule whose
//   action is `explore`, from its `startMinute` to its `endMinute`;
// - reveals the tile the character stands on when the exploring ends: at the end minute the tile
//   under the character is `revealed`, and it was not revealed at the minute before;
// - cannot carry it out on a revealed tile: no exploring starts at a minute at which the tile
//   under the character is revealed -- checked with programs in which exploring is the first rule
//   and its condition always holds, so that only this clause keeps it from starting.
//
// Scenarios on the map Las (`forest`) with the archetype `elementalMage`; the entrance of Las is
// at column 1, row 1, axial (1, 1), as the data file `maps.js` gives it, and exploring lasts 20
// game minutes, as `actions.js` gives it (both written out below):
// - P_ONLY: "always -> explore" alone: exploring at the entrance from minute 0 to 20, the entrance
//   not revealed at minute 19 and revealed at minute 20, and at minutes 20 to 25 nothing started,
//   since the only rule cannot be carried out on the revealed entrance;
// - P_ROAM: "always -> explore", "always -> wander", 240 game minutes on the seeds of two real
//   times T and T_OTHER, and P_GO: "always -> explore", "always -> go to berry", "always ->
//   wander", 240 game minutes: every exploring must reveal the tile under the character at its
//   end, and none may start on a revealed tile.
//
// Controls, so the check can fail: the long runs must hold more than 5 explorings and more than 5
// free minutes on a revealed tile at which exploring, the first rule, did not start; and the
// comparison flags made-up records with an exploring that ends with the tile not revealed, one
// that reveals the tile before its end, and one that starts on a revealed tile.
//
// Does NOT cover: exploring by a rule whose condition can fail; maps other than Las.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it, and the character sent: the first one a new game
// creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const T = 1760000000000;
const T_OTHER = 1760000123456;

const ENTRANCE = { q: 1, r: 1 }; // maps.js: forest entrance, column 1, row 1
const EXPLORE_MINUTES = 20; // actions.js: explore

const ALWAYS = { kind: "always" };
const EXPLORE = { kind: "explore" };
const WANDER = { kind: "wander" };

function rule(condition, action) {
  return { condition, action };
}

const P_ONLY = programWithRules([rule(ALWAYS, EXPLORE)]);
const P_ROAM = programWithRules([rule(ALWAYS, EXPLORE), rule(ALWAYS, WANDER)]);
const P_GO = programWithRules([
  rule(ALWAYS, EXPLORE),
  rule(ALWAYS, { kind: "walkTo", resource: "berry" }),
  rule(ALWAYS, WANDER),
]);
const LONG_MINUTES = 240;

/** The map run after the send and after each of `minutes` game minutes, by minute. */
function drive(program, minutes, realMs = T) {
  let state = withEdgeSolved(newKnowingGame());
  state = game.createCharacter(state, "Ala").state;
  state = game.setProgram(state, program).state;
  state = game.send(state, SENT, realMs).state;
  const runs = [JSON.parse(JSON.stringify(state.run))];
  for (let minute = 1; minute <= minutes; minute += 1) {
    state = game.advanceMinutes(state, 1).state;
    runs.push(JSON.parse(JSON.stringify(state.run)));
  }
  assert.deepEqual(
    runs.map((run) => run.minute),
    runs.map((_, index) => index),
    "the map run did not pass one game minute per input",
  );
  return runs;
}

function tileAt(run, at) {
  return run.tiles.find((tile) => tile.at.q === at.q && tile.at.r === at.r);
}

function isExploring(current) {
  const activity = current.activity;
  return activity.kind === "rule" && activity.action?.kind === "explore";
}

/**
 * [what breaks the sentence, number of explorings checked, number of free minutes on a revealed
 * tile].
 */
function violations(runs) {
  const found = [];
  let explorings = 0;
  let refused = 0;
  for (const run of runs) {
    const { current, minute } = run;
    if (current.startMinute !== minute) continue;
    const here = tileAt(run, run.character.at);
    if (!isExploring(current)) {
      if (here.revealed) refused += 1;
      continue;
    }
    if (here.revealed) {
      found.push(
        `minute ${minute}: exploring starts on the revealed tile ${JSON.stringify(here.at)}`,
      );
      continue;
    }
    const end = current.endMinute;
    if (end >= runs.length) continue; // ends after the scenario
    explorings += 1;
    const before = runs[end - 1];
    const atEnd = runs[end];
    if (!tileAt(atEnd, atEnd.character.at).revealed) {
      found.push(
        `minute ${end}: the exploring from ${minute} ends with the tile under the character not revealed`,
      );
    }
    if (tileAt(before, before.character.at).revealed) {
      found.push(
        `minute ${end - 1}: the exploring from ${minute} revealed the tile before its end`,
      );
    }
  }
  return [found, explorings, refused];
}

test("exploring at the entrance reveals it at the end of 20 minutes and cannot start again on it", () => {
  // invariant: exploring-reveal
  const runs = drive(P_ONLY, 25);
  assert.deepEqual(runs[0].character.at, ENTRANCE);
  assert.ok(isExploring(runs[0].current));
  assert.equal(runs[0].current.startMinute, 0);
  assert.equal(runs[0].current.endMinute, EXPLORE_MINUTES);
  assert.equal(
    tileAt(runs[19], ENTRANCE).revealed,
    false,
    "the entrance is revealed before the exploring ends",
  );
  assert.equal(
    tileAt(runs[20], ENTRANCE).revealed,
    true,
    "the exploring ended without revealing the entrance",
  );
  for (let minute = 20; minute <= 25; minute += 1) {
    assert.deepEqual(runs[minute].character.at, ENTRANCE);
    assert.equal(
      isExploring(runs[minute].current),
      false,
      `minute ${minute}: exploring again on the revealed entrance`,
    );
    assert.deepEqual(runs[minute].current.activity, { kind: "wait" });
  }
});

test("over 240 minutes every exploring reveals the tile under the character at its end and none starts on a revealed tile", () => {
  // invariant: exploring-reveal
  for (const [name, program, realMs] of [
    ["explore, wander", P_ROAM, T],
    ["explore, wander", P_ROAM, T_OTHER],
    ["explore, go to berry, wander", P_GO, T],
  ]) {
    const [found, explorings, refused] = violations(
      drive(program, LONG_MINUTES, realMs),
    );
    const label = `${name} on the seed of ${realMs}`;
    assert.deepEqual(found, [], label);
    assert.ok(explorings > 5, `${label}: too few explorings to mean much`);
    assert.ok(refused > 5, `${label}: too few free minutes on a revealed tile`);
  }
});

test("the comparison of explorings flags one that ends unrevealed, one that reveals early and one that starts on a revealed tile", () => {
  // invariant: exploring-reveal
  const runs = drive(P_ROAM, 120);
  assert.deepEqual(violations(runs)[0], []);
  // An exploring that ends without revealing: the tile of minute 20 kept unrevealed.
  const unrevealed = structuredClone(runs);
  for (const run of unrevealed.slice(20)) {
    tileAt(run, ENTRANCE).revealed = false;
  }
  assert.ok(
    violations(unrevealed)[0].length > 0,
    "an exploring ending unrevealed goes unseen",
  );
  const early = structuredClone(runs);
  tileAt(early[19], ENTRANCE).revealed = true;
  assert.ok(
    violations(early)[0].length > 0,
    "a reveal before the end goes unseen",
  );
  const again = structuredClone(runs);
  again[20].current = {
    activity: { kind: "rule", action: EXPLORE },
    startMinute: 20,
    endMinute: 40,
    stepTo: null,
  };
  again[20].character.at = ENTRANCE;
  assert.ok(
    violations(again)[0].length > 0,
    "exploring on a revealed tile goes unseen",
  );
});

// Catches an exploring that lands on a tile already revealed and gives a practice or reveals a
// neighbour all the same. The game's own picks never start it so, but a saved game state the load
// admits can hold such an exploring under way (D-213).
test("an exploring that lands on a revealed tile reveals nothing and gives no practice", () => {
  // decision: D-25 "Exploring reveals the tile the character stands on, cannot be repeated on a revealed tile and brings no item"
  // decision: D-193 "An action ending in effect adds one practice to the character skill its pair of verb and target grows, in the game minute of that effect, even if the effect includes several pieces or tiles."
  let state = withEdgeSolved(newKnowingGame());
  state = game.createCharacter(state, "Ala").state;
  state = game.setProgram(state, P_ONLY).state;
  state = game.send(state, SENT, T).state;
  const run = state.run;
  const landing = {
    ...state,
    run: {
      ...run,
      tiles: run.tiles.map((tile) =>
        tile.at.q === ENTRANCE.q && tile.at.r === ENTRANCE.r
          ? { ...tile, revealed: true }
          : tile,
      ),
      current: { ...run.current, endMinute: run.minute + 1 },
    },
  };
  assert.ok(isExploring(landing.run.current), "precondition: exploring");
  const result = game.advanceMinutes(landing, 1);
  assert.deepEqual(
    result.events.filter((event) => event.kind === "tileRevealed"),
    [],
  );
  assert.deepEqual(
    result.state.run.tiles.map((tile) => tile.revealed),
    landing.run.tiles.map((tile) => tile.revealed),
  );
  assert.deepEqual(result.state.run.practice, landing.run.practice);
});
