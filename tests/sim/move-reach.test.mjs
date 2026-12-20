// Invariant move-reach: Every move of the character ends with the character on a tile
// neighbouring the tile the move started from.
//
// The map run is driven through the public functions of the built game: `createCharacter`,
// `setProgram`, `send` and `advanceMinutes` one game minute at a time, from a game whose
// Understanding holds everything the data lists and whose first map is solved, so that the rules
// of the program stay what the check drives. After every input the JSON of the map run is
// recorded.
//
// Reading of the sentence:
// - a move: an activity of the map run with a target tile (`current.stepTo` not null) -- wandering
//   and going to a resource -- and, so that no move escapes, any change of the character's tile
//   (`character.at`) from one game minute to the next;
// - ends with the character on a tile neighbouring the tile the move started from: at the move's
//   end minute the character stands on a tile of the map run whose axial coordinates differ from
//   those at its start minute by one of the six offsets written out below; and the character's
//   tile changes only at the end minute of a move.
//
// Scenarios on the map Las (`forest`) with the archetype `elementalMage`, 240 game minutes each:
// "always -> wander" on the seeds of two real times T and T_OTHER, and "always -> go to berry",
// "always -> explore", "always -> wander" on the seed of T.
//
// Controls, so the check can fail: each run must hold more than 30 moves, and the runs together
// go in at least four of the six directions; and the comparison flags made-up records with a move
// ending two tiles away, a move ending on the tile it started from, a move ending off the map, and
// a change of the character's tile in the middle of an exploring.
//
// Does NOT cover: maps other than Las; programs other than those above.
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

// The six neighbours of a hexagonal tile in axial coordinates (q, r).
const NEIGHBOUR_OFFSETS = [
  [1, 0],
  [1, -1],
  [0, -1],
  [-1, 0],
  [-1, 1],
  [0, 1],
];

const ALWAYS = { kind: "always" };

function rule(condition, action) {
  return { condition, action };
}

const P_WANDER = programWithRules([rule(ALWAYS, { kind: "wander" })]);
const P_GO = programWithRules([
  rule(ALWAYS, { kind: "walkTo", resource: "berry" }),
  rule(ALWAYS, { kind: "explore" }),
  rule(ALWAYS, { kind: "wander" }),
]);
const P_EXPLORE = programWithRules([rule(ALWAYS, { kind: "explore" })]);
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

function offset(start, end) {
  return [end.q - start.q, end.r - start.r];
}

function sameTile(one, two) {
  return one.q === two.q && one.r === two.r;
}

function isNeighbourOffset(step) {
  return NEIGHBOUR_OFFSETS.some(([q, r]) => q === step[0] && r === step[1]);
}

/** [what breaks the sentence, the offsets of the moves checked]. */
function violations(runs) {
  const found = [];
  const offsets = [];
  const moveEnds = new Set();
  for (const run of runs) {
    const { current, minute } = run;
    if (current.startMinute !== minute || current.stepTo === null) continue;
    const end = current.endMinute;
    if (end >= runs.length) continue; // ends after the scenario
    moveEnds.add(end);
    const startAt = run.character.at;
    const endAt = runs[end].character.at;
    if (!runs[end].tiles.some((tile) => sameTile(tile.at, endAt))) {
      found.push(
        `the move from minute ${minute} ends off the map, at ${JSON.stringify(endAt)}`,
      );
      continue;
    }
    const step = offset(startAt, endAt);
    offsets.push(step);
    if (!isNeighbourOffset(step)) {
      found.push(
        `the move from minute ${minute} goes from ${JSON.stringify(startAt)} to ${JSON.stringify(endAt)}, which is no neighbour`,
      );
    }
  }
  for (let index = 1; index < runs.length; index += 1) {
    const run = runs[index];
    if (
      !sameTile(run.character.at, runs[index - 1].character.at) &&
      !moveEnds.has(run.minute)
    ) {
      found.push(
        `minute ${run.minute}: the character's tile changes outside the end of a move`,
      );
    }
  }
  return [found, offsets];
}

test("every move of a wandering or going character ends on a tile neighbouring the one it started from", () => {
  // invariant: move-reach
  // decision: D-375 "„Wędruj” takes the character onto a neighbouring tile of the map"
  const directions = new Set();
  for (const [name, program, realMs] of [
    ["wander", P_WANDER, T],
    ["wander", P_WANDER, T_OTHER],
    ["go to berry", P_GO, T],
  ]) {
    const [found, offsets] = violations(drive(program, LONG_MINUTES, realMs));
    assert.deepEqual(found, [], `${name} on the seed of ${realMs}`);
    assert.ok(
      offsets.length > 30,
      `${name} on the seed of ${realMs}: too few moves to mean much`,
    );
    for (const step of offsets) directions.add(step.join(","));
  }
  assert.ok(
    directions.size >= 4,
    `the moves go in only ${[...directions].sort()}`,
  );
});

test("the comparison of moves flags a move of two tiles, one that ends where it started, one off the map and a change of tile outside a move", () => {
  // invariant: move-reach
  const runs = drive(P_WANDER, 100);
  assert.deepEqual(violations(runs)[0], []);
  const start = runs[0];
  const end = start.current.endMinute;
  const startAt = start.character.at;

  function movedTo(at) {
    const changed = structuredClone(runs);
    for (const run of changed.slice(end)) run.character.at = { ...at };
    return changed;
  }

  const twoAway = { q: startAt.q + 2, r: startAt.r };
  assert.ok(
    start.tiles.some((tile) => sameTile(tile.at, twoAway)),
    "the control's tile two away is not on the map",
  );
  assert.ok(
    violations(movedTo(twoAway))[0].length > 0,
    "a move of two tiles goes unseen",
  );
  assert.ok(
    violations(movedTo(startAt))[0].length > 0,
    "a move ending where it started goes unseen",
  );
  assert.ok(
    violations(movedTo({ q: 40, r: 40 }))[0].length > 0,
    "a move ending off the map goes unseen",
  );
  const explore = structuredClone(drive(P_EXPLORE, 20));
  explore[10].character.at = { q: 2, r: 1 };
  assert.ok(
    violations(explore)[0].length > 0,
    "a change of tile outside a move goes unseen",
  );
});
