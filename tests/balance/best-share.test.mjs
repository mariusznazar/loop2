import assert from "node:assert/strict";
import { test } from "node:test";
import { bestShareOf } from "../../balance/best-share.mjs";
import {
  measureProgram,
  measureProgression,
} from "../../balance/progression.mjs";
import { seedRange } from "../../balance/engine.mjs";

// The best share of a map found without counting to the end the programs that can no longer have it:
// the number has to be the one that counting every program on every seed gives.

/** The twelve seeds of the made-up programs, and the seeds each of them solves. */
const SEEDS = seedRange(1, 12);
const SOLVED = {
  fades: [1, 2, 3, 4, 5, 6, 7],
  never: [],
  startsBadly: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  steady: [1, 2, 3, 5, 6, 7, 9, 10, 11],
};

/** A `countSolved` of the made-up programs that keeps the seeds each program was counted on. */
function counter(solved) {
  const countedOn = Object.fromEntries(
    Object.keys(solved).map((programId) => [programId, []]),
  );
  const countSolved = async (programId, seeds) => {
    countedOn[programId].push(...seeds);
    return seeds.filter((seed) => solved[programId].includes(seed)).length;
  };
  return { countedOn, countSolved };
}

// Catches a program dropped for its first failures though it can still pass the others, a share taken
// from the seeds counted instead of all of them, and a program counted to the end though it is out.
test("the best share is that of the program that solves the most seeds, one that fails the first of them included, and a program that can no longer have it is not counted to the end", async () => {
  const { countedOn, countSolved } = counter(SOLVED);
  const share = await bestShareOf({
    programIds: Object.keys(SOLVED),
    seeds: SEEDS,
    countSolved,
    step: 2,
  });
  // Ten seeds of twelve: 83.33 %, given with one decimal.
  assert.equal(share, 83.3);
  assert.deepEqual(countedOn.startsBadly, SEEDS);
  assert.ok(countedOn.never.length < SEEDS.length);
  assert.ok(countedOn.fades.length < SEEDS.length);
});

test("the best share is 0 where no program solves a seed, and 100 where one solves them all", async () => {
  const shareOf = (solved) =>
    bestShareOf({
      programIds: Object.keys(solved),
      seeds: SEEDS,
      countSolved: counter(solved).countSolved,
      step: 5,
    });
  assert.equal(await shareOf({ never: [], neither: [] }), 0);
  assert.equal(await shareOf({ never: [], always: SEEDS }), 100);
});

// Catches an answer that comes late and is left out of the result, a seed counted twice or passed over
// where several parts are counted at once, and more parts at once than were allowed.
// invariant: balance-instrument-threads
test("the best share is the same with several parts counted at once whose answers come in another order, and no more parts wait than were allowed", async () => {
  for (const atOnce of [1, 2, 3, 7]) {
    const { countedOn, countSolved } = counter(SOLVED);
    const waiting = [];
    let most = 0;
    const share = bestShareOf({
      programIds: Object.keys(SOLVED),
      seeds: SEEDS,
      atOnce,
      step: 2,
      countSolved: (programId, seeds) =>
        new Promise((resolve) => {
          waiting.push(() => resolve(countSolved(programId, seeds)));
          most = Math.max(most, waiting.length);
        }),
    });
    // The answer asked for last comes first, one after another, until nothing waits any more.
    while (waiting.length > 0) {
      waiting.pop()();
      await new Promise((resolve) => setImmediate(resolve));
    }
    assert.equal(await share, 83.3, `${atOnce} at once`);
    assert.equal(most, atOnce, `${atOnce} at once`);
    for (const [programId, seeds] of Object.entries(countedOn))
      assert.equal(new Set(seeds).size, seeds.length, programId);
  }
});

// Catches many parts counted at once that run every program to its end before its failures are known,
// so that a measurement on many threads saves nothing.
test("a program that solves nothing is not counted to the end either when more parts may be counted at once than the programs have", async () => {
  const seeds = seedRange(1, 100);
  const { countedOn, countSolved } = counter({
    never: [],
    neither: [],
    good: seeds.filter((seed) => seed % 5 > 0),
  });
  const share = await bestShareOf({
    programIds: ["never", "neither", "good"],
    seeds,
    atOnce: 50,
    step: 5,
    countSolved: async (programId, some) => {
      await new Promise((resolve) => setImmediate(resolve));
      return countSolved(programId, some);
    },
  });
  assert.equal(share, 80);
  assert.equal(countedOn.good.length, seeds.length);
  // 21 failures of a hundred seeds rule a program out; a step more than that may be on its way.
  assert.ok(countedOn.never.length <= 30, `${countedOn.never.length}`);
  assert.ok(countedOn.neither.length <= 30, `${countedOn.neither.length}`);
});

// Catches a program that cannot be run hidden by another that has already solved every seed.
test("a program that cannot be counted rejects the best share with its error, even beside one that solves every seed", async () => {
  await assert.rejects(
    bestShareOf({
      programIds: ["always", "broken"],
      seeds: SEEDS,
      step: SEEDS.length,
      countSolved: async (programId, seeds) => {
        if (programId === "broken") throw new Error("no such action");
        return seeds.length;
      },
    }),
    /no such action/,
  );
});

// Catches the comparison with the opener counting a hopeless program on every seed, and the rows of the
// first table, which show every program's own figures, cut short with it.
test("with the opener's character a program that solves nothing is not counted on every seed, while its row of the table still stands on all of them", async () => {
  const seeds = seedRange(1, 24);
  const withOpener = {};
  const { rows, maps } = await measureProgression({
    mapIds: ["forest"],
    seeds,
    programIds: ["forestBest", "emptyProgram"],
    runProgram: async (measurement) => {
      if (measurement.withOpener) {
        withOpener[measurement.programId] ??= [];
        withOpener[measurement.programId].push(...measurement.seeds);
      }
      return measureProgram(measurement);
    },
  });
  assert.ok(maps[0].withOpenerShare > 50, "precondition: one program is good");
  assert.deepEqual(withOpener.forestBest, seeds);
  assert.ok(withOpener.emptyProgram.length < seeds.length);
  assert.deepEqual(
    rows.map((row) => row.runs),
    [24, 24],
  );
});
