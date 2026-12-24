import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { batchThrough, openLines } from "../../balance/lines.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { stockAttempts, stocksBy, stocksFor } from "../../balance/stock.mjs";
import { countChunk, withThreads } from "../../balance/threads.mjs";
import {
  always,
  craft,
  explore,
  gather,
  itemBelow,
  program,
  walkTo,
  wander,
} from "../sim/reference-programs.mjs";

// The lines of manual runs that bring out a stock, given up for a list once they can no longer win it
// (D-982), on made-up maps laid by an overlay apart from the game's maps. All are warm and ask a streak
// too short for hunger. First, Second and Third are alike and lay sticks; how many a run brings out is
// set by the program of the candidate, so twelve sticks take 6 runs at two a run, 4 at three and 3 at
// four. Loom lays moss; Forge lays stone, and its program makes a bandage of moss brought from Loom. No
// map lays the bandage.

const MADE_UP_MAP = {
  region: "Las",
  width: 4,
  height: 4,
  entrance: { col: 1, row: 1 },
  ambientTemperature: 36,
  stepMinutes: 5,
  solving: { streak: 100 },
  solvingText: "bez utraty zdrowia",
  goalText: "Przetrwać.",
  completionText: "Rozwiązana",
};
const laying = (name, id) => ({
  ...MADE_UP_MAP,
  name,
  resources: [{ id, density: 1, stock: 12, renewMinutes: 30 }],
});
const OVERLAY = {
  MAPS: {
    cutFirst: laying("First", "stick"),
    cutSecond: laying("Second", "stick"),
    cutThird: laying("Third", "stick"),
    cutLoom: laying("Loom", "moss"),
    cutForge: laying("Forge", "stone"),
  },
};

/** A program that brings out `count` of `item` in a run. */
const bringing = (item, count) =>
  program({
    bring: [[item, count]],
    groups: [
      {
        name: "Program",
        rules: [
          [itemBelow(item, count), gather(item)],
          [itemBelow(item, count), walkTo(item)],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  });
const sticksOn = (mapId, count) => ({
  mapId,
  program: bringing("stick", count),
  branches: [],
  feed: null,
});
const SLOW = sticksOn("cutFirst", 2);
const MIDDLE = sticksOn("cutThird", 3);
const FAST = sticksOn("cutSecond", 4);
const AS_FAST = sticksOn("cutThird", 4);
const FORGE = {
  mapId: "cutForge",
  program: program({
    take: [["moss", 2]],
    bring: [["bandage", 1]],
    groups: [
      {
        name: "Program",
        rules: [
          [itemBelow("bandage", 1), craft("bandage")],
          [always, explore],
          [always, wander],
        ],
      },
    ],
  }),
  branches: [],
  feed: {
    mapId: "cutLoom",
    program: bringing("moss", 2),
    branches: [],
    target: [{ item: "moss", count: 2 }],
  },
};

const TWELVE_STICKS = [{ item: "stick", count: 12 }];
const FOUR_STICKS = [{ item: "stick", count: 4 }];
const BANDAGE = [{ item: "bandage", count: 1 }];
// No candidate brings moss, so nobody completes this list.
const STICKS_AND_MOSS = [...FOUR_STICKS, { item: "moss", count: 1 }];
/** The bound of stock runs of the cases, above the runs any of them needs. */
const BOUND = 8;

const choice = (candidates, takes = [TWELVE_STICKS]) => ({
  takes,
  candidates,
  practice: {},
  gear: {},
  maxRuns: BOUND,
});

/** Runs `work` with the made-up maps laid, and restores the data once it has ended. */
async function withMaps(work) {
  const restore = applyOverlay(OVERLAY);
  try {
    return await work();
  } finally {
    restore();
  }
}

/**
 * The lines of one measurement with its records in `records`, a Map by file name: `stocks` gives the
 * stocks of a choice, and `runs` the manual runs counted so far, by map, those of fed attempts aside.
 */
async function measurement({ records, count = hereAtOnce } = {}) {
  const { keyOf } = await takeFingerprint();
  const runs = {};
  const lines = openLines({
    keyOf,
    count: async (name, args, request) => {
      const answer = await count(name, args, request);
      if (name === "stockAttempts") {
        const { mapId } = args.candidate;
        const made = answer.result.from.runs - (args.from?.runs ?? 0);
        runs[mapId] = (runs[mapId] ?? 0) + made;
      }
      return answer;
    },
    ...(records && {
      read: (file) => records.get(file),
      write: (file, text) => records.set(file, text),
    }),
  });
  const used = new Set();
  const lineOf = (name, args) => {
    const line = lines.of(name, args);
    used.add(line);
    return line;
  };
  return {
    lines,
    runs,
    async stocks(options) {
      const stocks = await stocksBy(options, (batch) =>
        batchThrough(batch, lineOf, 0),
      );
      for (const line of used) await line.save();
      return stocks;
    },
  };
}

/** Counts a chunk in this thread, under the watch over the maps it does not play. */
async function hereAtOnce(name, args, { played }) {
  return countChunk({ name, args, played });
}

/** Counts one chunk at a time, of those that wait always the one whose map stands first in `order`. */
function inOrder(order) {
  const waiting = [];
  const countNext = () => {
    const placeOf = ({ args }) => order.indexOf(args.candidate.mapId);
    waiting.sort((a, b) => placeOf(a) - placeOf(b));
    const { name, args, request, resolve, reject } = waiting.shift();
    hereAtOnce(name, args, request).then(resolve, reject);
  };
  return (name, args, request) =>
    new Promise((resolve, reject) => {
      waiting.push({ name, args, request, resolve, reject });
      setImmediate(countNext);
    });
}

/** The attempt of a candidate on one list with its runs uncut. */
const uncut = ({ mapId, program: content, branches }, take) =>
  stockAttempts({
    ...choice([], [take]),
    candidate: { mapId, program: content, branches },
  }).attempts[0];

// Catches a line counted on to the bound or to its own end though another candidate holds the list in
// fewer runs, and one cut that changes the stock.
// decision: D-982 "The balance instrument gives up an attempt at a stock from an empty chest (D-477) once the attempt needs more runs than another candidate's that holds the whole list, and the stock stays the one of attempts run to their end."
test("a candidate that cannot win makes no more runs than the best complete attempt, and the stock is the one of uncut runs", () =>
  withMaps(async () => {
    const slow = uncut(SLOW, TWELVE_STICKS);
    assert.deepEqual([slow.runs, slow.complete], [6, true], "precondition");
    const { stocks, runs, lines } = await measurement();
    const [stock] = await stocks(choice([FAST, SLOW, FORGE]));
    assert.equal(stock.runs, 3);
    assert.equal(stock.mapId, "cutSecond");
    assert.deepEqual(stock.chest, { stick: 12 });
    assert.deepEqual(stock, uncut(FAST, TWELVE_STICKS));
    assert.deepEqual(runs, { cutFirst: 3, cutSecond: 3, cutForge: 3 });
    assert.equal(lines.numbers().attempts.unsaved, 0, "no step is marked");
  }));

// The runs of Slow are told by the reads of its map, since nothing stands here to listen to its steps.
test("the stocks brought out in one thread without lines, as the full measurement does, are cut the same", () =>
  withMaps(() => {
    const map = MAPS.cutFirst;
    const readsOf = (work) => {
      let reads = 0;
      MAPS.cutFirst = new Proxy(map, {
        get(target, field) {
          reads += 1;
          return target[field];
        },
      });
      work();
      MAPS.cutFirst = map;
      return reads;
    };
    const { mapId, program: content, branches } = SLOW;
    const readsIn = (maxRuns) =>
      readsOf(() =>
        stockAttempts({
          ...choice([], [TWELVE_STICKS]),
          candidate: { mapId, program: content, branches },
          maxRuns,
        }),
      );
    assert.ok(readsIn(3) < readsIn(4), "precondition: each run reads the map");
    let stock;
    const reads = readsOf(() => {
      [stock] = stocksFor(choice([SLOW, FORGE, FAST]));
    });
    assert.ok(reads < readsIn(4), "Slow makes no fourth run");
    assert.deepEqual(stock, uncut(FAST, TWELVE_STICKS));
  }));

// Catches a draw cut, an earlier candidate that loses a draw to one whose answers came first, a list
// nobody completes cut or its nearest attempt changed, and a fed attempt left out or made otherwise.
// decision: D-982 "The balance instrument gives up an attempt at a stock from an empty chest (D-477) once the attempt needs more runs than another candidate's that holds the whole list, and the stock stays the one of attempts run to their end."
// decision: D-982 "An attempt that can still draw with the best complete one runs on, and a list that no attempt completes has none of its attempts given up."
// invariant: balance-instrument-threads
test("the stocks are those of uncut runs with a draw, a list nobody completes and a fed attempt, in whatever order the answers come and on three threads, and measured again count nothing", () =>
  withMaps(async () => {
    const options = choice(
      [SLOW, FAST, AS_FAST, FORGE],
      [TWELVE_STICKS, STICKS_AND_MOSS, BANDAGE],
    );
    assert.equal(uncut(AS_FAST, TWELVE_STICKS).runs, 3, "precondition: a draw");
    const check = (stocks, message) => {
      const [sticks, nobody, fed] = stocks;
      assert.deepEqual(sticks, uncut(FAST, TWELVE_STICKS), message);
      assert.deepEqual(nobody, uncut(SLOW, STICKS_AND_MOSS), message);
      assert.deepEqual([nobody.runs, nobody.complete], [BOUND, false]);
      assert.deepEqual(
        [fed.runs, fed.complete, fed.mapId, fed.feederMapId],
        [2, true, "cutForge", "cutLoom"],
        message,
      );
      assert.equal(fed.chest.bandage, 1, message);
    };
    check(stocksFor(options), "without lines");
    const forward = ["cutFirst", "cutSecond", "cutThird", "cutForge"];
    const orders = [
      forward,
      forward.toReversed(),
      ["cutThird", "cutFirst", "cutSecond", "cutForge"],
      ["cutSecond", "cutForge", "cutThird", "cutFirst"],
    ];
    for (const order of orders) {
      const records = new Map();
      const first = await measurement({ records, count: inOrder(order) });
      check(await first.stocks(options), order.join());
      for (const later of orders) {
        const again = await measurement({ records, count: inOrder(later) });
        check(await again.stocks(options), `${order} and then ${later}`);
        assert.deepEqual(again.runs, {}, `${order} and then ${later}`);
        assert.equal(again.lines.numbers().attempts.counted, 0);
      }
    }
    await withThreads(
      { threads: 3, overlays: [OVERLAY] },
      async ({ count }) => {
        const { stocks } = await measurement({ count });
        check(await stocks(options), "three threads");
      },
    );
  }));

test("a saved complete attempt is learned before the first step of any candidate", () =>
  withMaps(async () => {
    const records = new Map();
    await (await measurement({ records })).stocks(choice([FAST]));
    const { stocks, runs } = await measurement({
      records,
      count: inOrder(["cutFirst", "cutSecond"]),
    });
    const [stock] = await stocks(choice([SLOW, FAST]));
    assert.equal(stock.mapId, "cutSecond");
    assert.deepEqual(runs, { cutFirst: 3 });
  }));

test("a list given up is taken from its record under no larger limit, and else is counted anew and saved in place of it", () =>
  withMaps(async () => {
    const records = new Map();
    const stockFrom = async (candidates) => {
      const { stocks, runs } = await measurement({ records });
      const [stock] = await stocks(choice(candidates));
      return { runs, stock: [stock.mapId, stock.runs, stock.complete] };
    };
    await stockFrom([MIDDLE]);
    await stockFrom([FAST, SLOW]);
    // Slow is known not to hold the list within 3 runs, and Middle holds it in 4.
    const middle = { stock: ["cutThird", 4, true] };
    assert.deepEqual(await stockFrom([SLOW, MIDDLE]), {
      ...middle,
      runs: { cutFirst: 4 },
    });
    assert.deepEqual(await stockFrom([SLOW, MIDDLE]), { ...middle, runs: {} });
    assert.deepEqual(await stockFrom([SLOW, FAST]), {
      stock: ["cutSecond", 3, true],
      runs: {},
    });
    const alone = { stock: ["cutFirst", 6, true] };
    assert.deepEqual(await stockFrom([SLOW]), {
      ...alone,
      runs: { cutFirst: 6 },
    });
    assert.deepEqual(await stockFrom([SLOW]), { ...alone, runs: {} });
  }));

// Slow is known only as given up, and the candidate that ruled it out is a new one, so nothing says at the
// start that Slow loses again.
test("a list given up in a record costs no run where a candidate counted anew rules it out again", () =>
  withMaps(async () => {
    const records = new Map();
    await (await measurement({ records })).stocks(choice([FAST, SLOW]));
    const { stocks, runs } = await measurement({ records });
    const [stock] = await stocks(choice([SLOW, AS_FAST]));
    assert.equal(stock.mapId, "cutThird");
    assert.deepEqual(runs, { cutThird: 3 });
  }));

// Slow rules Forge out after 6 runs and Middle after 4, while Middle itself is known as given up only.
test("a list given up again after fewer runs leaves what was known of it", () =>
  withMaps(async () => {
    const records = new Map();
    const { stocks, runs } = await measurement({ records });
    await stocks(choice([SLOW, FORGE]));
    await stocks(choice([FAST, MIDDLE]));
    assert.equal(runs.cutForge, 6);
    await stocks(choice([MIDDLE, FORGE]));
    assert.equal(runs.cutForge, 6 + 4, "precondition: given up again");
    const again = await measurement({ records });
    await again.stocks(choice([SLOW, FORGE]));
    assert.deepEqual(again.runs, {});
  }));

test("of two choices that share a line at once, the one with no faster candidate gets the attempt the other gave up", () =>
  withMaps(async () => {
    const { stocks } = await measurement();
    const [[fast], [slow]] = await Promise.all([
      stocks(choice([SLOW, FAST])),
      stocks(choice([SLOW])),
    ]);
    assert.equal(fast.mapId, "cutSecond");
    assert.deepEqual(slow, uncut(SLOW, TWELVE_STICKS));
  }));

// decision: D-981 "What the fingerprint does not cover is counted anew."
test("a line saves nothing that ends in a marked step or after it, a list given up among it, and keeps what ended before", () =>
  withMaps(async () => {
    const takes = [FOUR_STICKS, TWELVE_STICKS, STICKS_AND_MOSS];
    /** What the record of Slow holds of the lists after a measurement whose steps from `marks` runs are marked. */
    const savedWith = async (marks) => {
      const records = new Map();
      const { stocks } = await measurement({
        records,
        count: async (name, args, request) => {
          const answer = await hereAtOnce(name, args, request);
          const marked =
            args.from === null ? marks === 0 : args.from.runs === marks;
          return { ...answer, marked };
        },
      });
      await stocks(choice([FAST, SLOW], takes));
      return records;
    };
    const countedAfter = async (records) => {
      const { stocks, runs, lines } = await measurement({ records });
      const [four, twelve] = await stocks(choice([FAST, SLOW], takes));
      assert.deepEqual([four.runs, twelve.runs], [1, 3]);
      return { runs, taken: lines.numbers().attempts.taken };
    };
    assert.equal((await savedWith(0)).size, 0, "the first step is marked");
    // Four sticks end in run 1 of Fast, and Slow is given up on them after its own run 1; twelve end
    // in run 3 of Fast, and Slow is given up on them after its run 3.
    const partly = await countedAfter(await savedWith(1));
    assert.equal(partly.taken, 2, "the lists that ended in the first step");
    assert.deepEqual(partly.runs, { cutFirst: BOUND, cutSecond: BOUND });
    const before = await countedAfter(await savedWith(3));
    assert.equal(before.taken, 4, "all but the list nobody completes");
    const whole = await countedAfter(await savedWith(BOUND));
    assert.deepEqual(whole, { runs: {}, taken: 6 }, "no step is marked");
  }));
