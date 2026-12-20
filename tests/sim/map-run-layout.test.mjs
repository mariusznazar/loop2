// Invariant map-run-layout: two map runs of one game map on one seed have the same kinds of
// resource present on each tile, whatever their amounts, at every game minute, whatever programs
// they run under.
//
// The map runs are driven through the public functions of the built game: `createCharacter`,
// `setProgram`, `send`, `restart` and `advanceMinutes` one game minute at a time, from a game whose
// Understanding holds everything the data lists and whose first map is solved, so that the rules of
// the program stay what the check drives. After every input the JSON of the map run is recorded.
//
// Reading of the sentence:
// - the resources on a tile: which resources the tile's `stock` holds (its keys, a resource held
//   with a stock of 0 counted as held), not how much; a tile is named by its column and row, and
//   the two map runs must have the same tiles;
// - one seed: the map run's `seed`; two map runs on one seed come about in two ways, and both are
//   checked: two games each sent to the map at the same real time (the first send of a game mixes
//   the same last seed with the same real time), and one map run followed by a map run restart
//   under a changed program (a restart keeps its seed); that the two seeds are equal is checked
//   before the runs are compared;
// - every game minute: the same minute of each map run, from 0 (the send or the restart) to 240;
// - whatever programs: each pair runs under two different programs written out below, so that the
//   characters reveal and walk differently; one of each pair is changed mid-run.
//
// The sentence compares two runs of the product with each other, so neither side is written out:
// the expected side is the other run.
//
// Pairs, each on the seeds of the real times T, T_OTHER and MORE, on the map Las (`forest`) with
// the first character a new game creates: EXPLORE ("always -> explore", "always -> wander") with
// WANDER ("always -> wander", which never reveals a tile); GOING ("always -> go to berry",
// "always -> explore", "always -> wander") with EXPLORE; EMPTY (no rule: the character only waits)
// with GOING; the second program of each pair is replaced by the first at minute 150.
//
// Controls, so the check can fail: in each pair the two characters stand on different tiles, or
// the two runs have different tiles revealed, at some minute (the programs made a difference);
// every run's tiles hold some resource; two sends at different real times give map runs whose
// resources differ on some tile (the comparison is not of empty or fixed layouts); and the
// comparison flags made-up records with a resource taken off, or put on, one tile at one minute of
// one run.
//
// Does NOT cover: how much of a resource a tile holds; maps other than Las; real time
// (`passRealTime`) as the way minutes pass.
import assert from "node:assert/strict";
import { test } from "node:test";
import * as game from "../../dist/browser/sim/game.js";
import { programWithRules } from "./program-fixture.mjs";
import { newKnowingGame, withEdgeSolved } from "./understanding-fixture.mjs";

// The map sent to, as the data files name it, and the character sent: the first one a new game
// creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const CREATE = ["createCharacter", "Ala"];
const T = 1760000000000;
const T_OTHER = 1760000123456;
const MORE = [1760000200000, 1760000300000, 1760000400000];
const REAL_TIMES = [T, T_OTHER, ...MORE];
const MINUTES = 240;
const CHANGE_AT = 150;

const ALWAYS = { kind: "always" };

function rule(condition, action) {
  return { condition, action };
}

const EXPLORE = programWithRules([
  rule(ALWAYS, { kind: "explore" }),
  rule(ALWAYS, { kind: "wander" }),
]);
const WANDER = programWithRules([rule(ALWAYS, { kind: "wander" })]);
const GOING = programWithRules([
  rule(ALWAYS, { kind: "walkTo", resource: "berry" }),
  rule(ALWAYS, { kind: "explore" }),
  rule(ALWAYS, { kind: "wander" }),
]);
const EMPTY = programWithRules([]);
const PAIRS = [
  ["EXPLORE", EXPLORE, "WANDER", WANDER],
  ["GOING", GOING, "EXPLORE", EXPLORE],
  ["EMPTY", EMPTY, "GOING", GOING],
];

/** Steps passing `count` game minutes one at a time, `then` replacing the program at CHANGE_AT. */
function minutes(then, count = MINUTES) {
  const steps = [];
  for (let minute = 1; minute <= count; minute += 1) {
    if (minute === CHANGE_AT) steps.push(["setProgram", then]);
    steps.push(["advanceMinutes", 1]);
  }
  return steps;
}

/**
 * The map runs the steps bring about, each as its list of states by minute: a new list begins at
 * every send or restart.
 */
function drive(steps) {
  let state;
  const runs = [];
  for (const [name, ...args] of steps) {
    state =
      name === "newGame"
        ? withEdgeSolved(newKnowingGame())
        : game[name](state, ...args).state;
    const run = JSON.parse(JSON.stringify(state.run));
    if (name === "send" || name === "restart") runs.push([run]);
    else if (name === "advanceMinutes") runs.at(-1).push(run);
  }
  for (const run of runs) {
    assert.deepEqual(
      run.map((state) => state.minute),
      run.map((_, index) => index),
      "a map run did not pass one game minute per input",
    );
  }
  return runs;
}

/** Two games, each sent at `realMs`: one under `first`, one under `second` (replaced by `first`). */
function twoSends(first, second, realMs) {
  const one = drive([
    ["newGame"],
    CREATE,
    ["setProgram", first],
    ["send", SENT, realMs],
    ...minutes(first),
  ]);
  const two = drive([
    ["newGame"],
    CREATE,
    ["setProgram", second],
    ["send", SENT, realMs],
    ...minutes(first),
  ]);
  return [one[0], two[0]];
}

/** One game: a map run under `first`, then a restart under `second` (replaced by `first`). */
function restarted(first, second, realMs) {
  const runs = drive([
    ["newGame"],
    CREATE,
    ["setProgram", first],
    ["send", SENT, realMs],
    ...minutes(first),
    ["setProgram", second],
    ["restart"],
    ...minutes(first),
  ]);
  assert.equal(runs.length, 2, "the steps did not bring about 2 map runs");
  return [runs[0], runs[1]];
}

/** {"col,row": the resources the tile holds} of one state of a map run. */
function layout(state) {
  return Object.fromEntries(
    state.tiles.map((tile) => [
      `${tile.col},${tile.row}`,
      Object.keys(tile.stock).sort(),
    ]),
  );
}

/** Where two map runs, minute by minute, differ in the resources on a tile. */
function differences(one, two) {
  const found = [];
  if (one[0].seed !== two[0].seed) {
    found.push(
      `the two map runs are on different seeds: ${one[0].seed}, ${two[0].seed}`,
    );
    return found;
  }
  if (one.length !== two.length) {
    found.push(`the map runs last ${one.length} and ${two.length} minutes`);
  }
  for (let index = 0; index < Math.min(one.length, two.length); index += 1) {
    const first = layout(one[index]);
    const second = layout(two[index]);
    const tilesOne = Object.keys(first).sort();
    const tilesTwo = Object.keys(second).sort();
    if (tilesOne.join(";") !== tilesTwo.join(";")) {
      found.push(
        `minute ${one[index].minute}: the map runs have different tiles`,
      );
      continue;
    }
    for (const tile of tilesOne) {
      if (first[tile].join(",") !== second[tile].join(",")) {
        found.push(
          `minute ${one[index].minute}: tile ${tile} holds [${first[tile]}] in one map run and [${second[tile]}] in the other`,
        );
      }
    }
  }
  return found;
}

function madeADifference(one, two) {
  return one.some((a, index) => {
    const b = two[index];
    return (
      JSON.stringify(a.character.at) !== JSON.stringify(b.character.at) ||
      JSON.stringify(a.tiles.map((tile) => tile.revealed)) !==
        JSON.stringify(b.tiles.map((tile) => tile.revealed))
    );
  });
}

function checkPair(one, two, label) {
  assert.deepEqual(differences(one, two), [], label);
  assert.ok(
    madeADifference(one, two),
    `${label}: the two programs made no difference, so the pair shows nothing`,
  );
  for (const run of [one, two]) {
    assert.ok(
      run[0].tiles.some((tile) => Object.keys(tile.stock).length > 0),
      `${label}: no tile holds any resource`,
    );
  }
}

test("two sends on one seed under two programs have one layout at every game minute", () => {
  // invariant: map-run-layout
  for (const [nameOne, first, nameTwo, second] of PAIRS) {
    for (const realMs of REAL_TIMES) {
      const [one, two] = twoSends(first, second, realMs);
      checkPair(one, two, `${nameOne} and ${nameTwo} sent at ${realMs}`);
    }
  }
});

test("a restart under another program has the same layout as the map run before it", () => {
  // invariant: map-run-layout
  for (const [nameOne, first, nameTwo, second] of PAIRS) {
    for (const realMs of REAL_TIMES) {
      const [one, two] = restarted(first, second, realMs);
      checkPair(
        one,
        two,
        `${nameOne}, restarted under ${nameTwo}, sent at ${realMs}`,
      );
    }
  }
});

test("the comparison of layouts flags a resource taken off or put on a tile and a different seed", () => {
  // invariant: map-run-layout
  const [one, two] = twoSends(EXPLORE, WANDER, T);
  assert.deepEqual(differences(one, two), []);
  const other = twoSends(EXPLORE, EXPLORE, T_OTHER)[0];
  const otherSeed = other.map((state) => ({ ...state, seed: one[0].seed }));
  assert.ok(
    differences(one, otherSeed).length > 0,
    "map runs sent at different real times have one layout, so the comparison shows nothing",
  );
  const holding = one[0].tiles.find(
    (tile) => Object.keys(tile.stock).length > 0,
  );
  const resource = Object.keys(holding.stock).sort()[0];
  const taken = structuredClone(two);
  const takenTile = taken[100].tiles.find(
    (tile) => tile.col === holding.col && tile.row === holding.row,
  );
  delete takenTile.stock[resource];
  assert.ok(
    differences(one, taken).length > 0,
    "a resource taken off a tile goes unseen",
  );
  const lacking = one[0].tiles.find((tile) =>
    ["stick", "berry", "moss", "fiber"].some((name) => !(name in tile.stock)),
  );
  const absent = ["stick", "berry", "moss", "fiber"].find(
    (name) => !(name in lacking.stock),
  );
  const put = structuredClone(two);
  const putTile = put[MINUTES].tiles.find(
    (tile) => tile.col === lacking.col && tile.row === lacking.row,
  );
  putTile.stock[absent] = 0;
  assert.ok(
    differences(one, put).length > 0,
    "a resource put on a tile with a stock of 0 goes unseen",
  );
});
