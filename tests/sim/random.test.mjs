import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dodgeDraw,
  mixSeed,
  nextRandom,
  nextSeed,
  streamState,
} from "../../dist/browser/sim/random.js";

function sequence(state, count) {
  const values = [];
  for (let i = 0; i < count; i += 1) {
    const step = nextRandom(state);
    values.push(step.value);
    state = step.state;
  }
  return values;
}

test("the same state gives the same sequence", () => {
  assert.deepEqual(sequence(12345, 50), sequence(12345, 50));
});

test("values lie in [0, 1) and the state stays a uint32", () => {
  let state = 987654321;
  for (let i = 0; i < 2000; i += 1) {
    const step = nextRandom(state);
    assert.ok(step.value >= 0 && step.value < 1);
    assert.ok(
      Number.isInteger(step.state) &&
        step.state >= 0 &&
        step.state <= 0xffffffff,
    );
    state = step.state;
  }
});

test("nextRandom does not change its input and advances the state", () => {
  const step = nextRandom(7);
  assert.notEqual(step.state, 7);
  assert.deepEqual(nextRandom(7), step);
});

test("different states give different sequences", () => {
  assert.notDeepEqual(sequence(1, 10), sequence(2, 10));
});

test("streams of one seed differ", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  assert.notEqual(streamState(1, "layout"), streamState(1, "wander"));
  assert.notDeepEqual(
    sequence(streamState(1, "layout"), 10),
    sequence(streamState(1, "wander"), 10),
  );
});

test("a stream state is deterministic and changes with the seed", () => {
  assert.equal(streamState(5, "layout"), streamState(5, "layout"));
  assert.notEqual(streamState(5, "layout"), streamState(6, "layout"));
  assert.ok(Number.isInteger(streamState(5, "wander")));
});

test("mixSeed is deterministic and changes with either argument", () => {
  const base = mixSeed(1, 1000);
  assert.equal(mixSeed(1, 1000), base);
  assert.notEqual(mixSeed(2, 1000), base);
  assert.notEqual(mixSeed(1, 1001), base);
  assert.ok(Number.isInteger(base) && base >= 0 && base <= 0xffffffff);
});

test("mixSeed uses the high part of a large realMs", () => {
  assert.notEqual(mixSeed(1, 5), mixSeed(1, 5 + 2 ** 32));
});

// Adding the fifth stream, for the next seed of an earning loop (D-22), changes no stream that
// existed: these are the states the four streams gave before it was added (an independent
// computation of the same two published hash steps), so a stream of the same seed still starts
// where it did.
test("adding the fifth stream changes no state of the four streams before it", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them"
  const before = [
    [1, "layout", 615540736],
    [1, "wander", 2190006448],
    [1, "gather", 1276593949],
    [1, "attack", 3749833116],
    [12345, "layout", 3017758333],
    [12345, "wander", 4087383320],
    [12345, "gather", 301122398],
    [12345, "attack", 3224370889],
    [4294967295, "layout", 1337064981],
    [4294967295, "wander", 4169035890],
    [4294967295, "gather", 2440979857],
    [4294967295, "attack", 938460452],
  ];
  for (const [seed, stream, state] of before)
    assert.equal(streamState(seed, stream), state, `${stream} of ${seed}`);
});

test("the fifth stream starts from the seed at a state of its own, none of the other four's", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  for (const seed of [1, 12345, 4294967295]) {
    const others = ["layout", "wander", "gather", "attack"].map((stream) =>
      streamState(seed, stream),
    );
    assert.ok(!others.includes(streamState(seed, "next")));
  }
});

// The expected draws are worked out by hand-checkable steps in an independent implementation of
// mulberry32 over the fmix32 state of the stream: the first draw of the fifth stream, as a uint32.
test("the next seed is the first draw of the fifth stream of the seed, as a uint32", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  assert.equal(nextSeed(1), 3392212447);
  assert.equal(nextSeed(12345), 2555624278);
  assert.equal(nextSeed(4294967295), 1338111422);
});

test("the next seed is deterministic, a uint32, differs with the seed and from the seed itself", () => {
  assert.equal(nextSeed(77), nextSeed(77));
  assert.notEqual(nextSeed(77), nextSeed(78));
  for (const seed of [0, 1, 2, 4294967295, 1946377216]) {
    const next = nextSeed(seed);
    assert.ok(Number.isInteger(next) && next >= 0 && next <= 0xffffffff);
    assert.notEqual(next, seed);
  }
});

// The sixth stream, for the numbers of a piece of an item kept piece by piece (D-22), changes no
// stream that existed: these are the states the five streams gave before it was added (an
// independent computation of the same two published hash steps), so a stream of the same seed still
// starts where it did.
test("adding the sixth stream changes no state of the five streams before it", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw — attacks, gathering, the map's layout and wandering among them"
  const before = [
    [1, "next", 943841071],
    [12345, "next", 3705660803],
    [4294967295, "next", 4094975850],
  ];
  for (const [seed, stream, state] of before)
    assert.equal(streamState(seed, stream), state, `${stream} of ${seed}`);
});

test("the sixth stream starts from the seed at a state of its own, none of the other five's", () => {
  // decision: D-22 "The draw of the numbers of a piece of an item kept piece by piece, at its making or winning (D-470), is a kind of draw of its own, with a generator of its own seeded by the seed of the map run"
  const expected = [
    [1, 2889763956],
    [12345, 1107601039],
    [4294967295, 607949323],
  ];
  for (const [seed, state] of expected) {
    assert.equal(streamState(seed, "piece"), state, `piece of ${seed}`);
    const others = ["layout", "wander", "gather", "attack", "next"].map(
      (stream) => streamState(seed, stream),
    );
    assert.ok(!others.includes(streamState(seed, "piece")));
  }
});

test("the piece stream is deterministic and changes with the seed", () => {
  assert.equal(streamState(9, "piece"), streamState(9, "piece"));
  assert.notEqual(streamState(9, "piece"), streamState(10, "piece"));
});

// The expected states are an independent computation of the same two published hash steps.
test("the stream of extraction starts from the seed at a state of its own, none of the other streams'", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  const expected = [
    [1, 2907158556],
    [12345, 3117194337],
    [4294967295, 1279747361],
  ];
  for (const [seed, state] of expected) {
    assert.equal(
      streamState(seed, "extraction"),
      state,
      `extraction of ${seed}`,
    );
    const others = [
      "layout",
      "wander",
      "gather",
      "attack",
      "next",
      "piece",
      "sparing",
    ].map((stream) => streamState(seed, stream));
    assert.ok(!others.includes(streamState(seed, "extraction")));
  }
});

// The expected states are an independent computation of the same two published hash steps.
test("the stream of a dodge starts at a state of its own and moves none of the other streams", () => {
  // decision: D-22 "The draw of a dodge in a fight (D-1261) is a kind of draw of its own, made anew from the seed of the map run, the minute of the attack, the round and the side that dodges, and it moves no other draw."
  const expected = [
    [1, 3200806871, 2907158556, 3673320258, 1607218299],
    [12345, 447780952, 3117194337, 1989525260, 3173251826],
    [4294967295, 2174950585, 1279747361, 2962247009, 425572847],
  ];
  for (const [seed, sparing, extraction, cooking, dodge] of expected) {
    assert.equal(streamState(seed, "sparing"), sparing);
    assert.equal(streamState(seed, "extraction"), extraction);
    assert.equal(streamState(seed, "cooking"), cooking);
    assert.equal(streamState(seed, "dodge"), dodge);
  }
});

// The expected states are an independent computation of the same two published hash steps.
test("the stream of dressing starts at a state of its own and moves none of the other streams", () => {
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  const expected = [
    [1, 2438147404, 1607218299, 3673320258],
    [12345, 71219768, 3173251826, 1989525260],
    [4294967295, 1846183072, 425572847, 2962247009],
  ];
  for (const [seed, dressing, dodge, cooking] of expected) {
    assert.equal(streamState(seed, "dressing"), dressing);
    assert.equal(streamState(seed, "dodge"), dodge);
    assert.equal(streamState(seed, "cooking"), cooking);
  }
});

test("a dodge draws the same number for the same seed, minute, round and side, whatever was drawn before", () => {
  // decision: D-1261 "Whether a dodge succeeds depends on the seed of the map run, the minute of the attack, the round and the side that dodges, and not on the program or on the draws before it."
  const first = dodgeDraw(12345, 70, 3, "character");
  dodgeDraw(12345, 70, 4, "creature");
  dodgeDraw(1, 5, 1, "character");
  assert.equal(dodgeDraw(12345, 70, 3, "character"), first);
});

test("a dodge draws another number for another seed, minute, round or side", () => {
  // decision: D-1261 "Whether a dodge succeeds depends on the seed of the map run, the minute of the attack, the round and the side that dodges, and not on the program or on the draws before it."
  const base = dodgeDraw(12345, 70, 3, "character");
  assert.notEqual(dodgeDraw(12346, 70, 3, "character"), base);
  assert.notEqual(dodgeDraw(12345, 71, 3, "character"), base);
  assert.notEqual(dodgeDraw(12345, 70, 4, "character"), base);
  assert.notEqual(dodgeDraw(12345, 70, 3, "creature"), base);
  assert.notEqual(
    dodgeDraw(12345, 3, 70, "character"),
    base,
    "the minute and the round do not stand for each other",
  );
});

test("the draws of dodges lie in [0, 1) and fall under a chance about as often as it says", () => {
  let under = 0;
  for (let round = 1; round <= 2000; round += 1) {
    const value = dodgeDraw(7, 40, round, "creature");
    assert.ok(value >= 0 && value < 1);
    if (value < 0.3) under += 1;
  }
  assert.ok(under > 500 && under < 700, `${under} of 2000 under 0.3`);
});
