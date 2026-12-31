import assert from "node:assert/strict";
import { test } from "node:test";
import {
  advanceMinutes,
  end,
  send,
  setProgram,
} from "../../dist/browser/sim/game.js";
import {
  DEFAULT_CAP_MINUTES,
  makeState,
  seedRange,
} from "../../balance/engine.mjs";
import { LOOP_START_MS } from "../../balance/loop.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import {
  measureProgression,
  renderProgression,
  skillsFor,
  stockFor,
  stocksFor,
} from "../../balance/progression.mjs";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
  always,
  craft,
  eat,
  explore,
  gather,
  itemBelow,
  patrol,
  program,
  satietyBelow,
  walkTo,
  wander,
} from "../sim/reference-programs.mjs";
import { WARM_MAP } from "./progression-fixture.mjs";

// The stock of a take list fed by the supplier of a candidate (D-477), on made-up maps laid by an
// overlay apart from the game's maps. All of them are warm, so a character dies of hunger alone.
// Larder holds sticks and berries and is solved from an empty chest; each solved run brings out what
// the bring list of its program names, which the character gathers in full before the completion.
// Quarry alone lays stone, beside sticks, and asks a longer streak than a character lives through
// without food: its program, which takes berries and patrols for stone with the rank of the branch
// „Obchód” that a practice of gathering of 160 buys, solves no map run from an empty chest and
// every one with five berries. Shallow lays stone alone and asks a streak short enough to need no
// food. Pit lays stone and berries and is solved from an empty chest. Barren is Quarry with its stone
// at a density of 0. Store is Larder opened by Pit, which stands among the maps that open neither
// Quarry nor Larder.

const MADE_UP_MAP = { ...WARM_MAP, solving: { streak: 320 } };
const STICKS = { id: "stick", density: 1, stock: 12, renewMinutes: 30 };
const BERRIES = { id: "berry", density: 1, stock: 8, renewMinutes: 40 };
const STONES = { id: "stone", density: 1, stock: 12, renewMinutes: 30 };
const FEED_MAPS = {
  feedLarder: {
    ...MADE_UP_MAP,
    name: "Larder",
    resources: [STICKS, BERRIES],
    solving: { streak: 240 },
  },
  feedQuarry: {
    ...MADE_UP_MAP,
    name: "Quarry",
    resources: [STONES, STICKS],
    opensAfter: "feedLarder",
  },
  feedShallow: {
    ...MADE_UP_MAP,
    name: "Shallow",
    resources: [STONES],
    solving: { streak: 100 },
  },
  feedPit: {
    ...MADE_UP_MAP,
    name: "Pit",
    resources: [STONES, BERRIES],
    solving: { streak: 240 },
  },
  feedStore: {
    ...MADE_UP_MAP,
    name: "Store",
    resources: [STICKS, BERRIES],
    solving: { streak: 240 },
    opensAfter: "feedPit",
  },
  feedBarren: {
    ...MADE_UP_MAP,
    name: "Barren",
    resources: [{ ...STONES, density: 0 }],
  },
  feedWall: {
    ...MADE_UP_MAP,
    name: "Wall",
    resources: [STICKS, BERRIES],
    solving: { streak: 240 },
  },
  feedLoom: {
    ...MADE_UP_MAP,
    name: "Loom",
    resources: [{ id: "moss", density: 1, stock: 6, renewMinutes: 60 }, STICKS],
    solving: { streak: 100 },
  },
  feedForge: {
    ...MADE_UP_MAP,
    name: "Forge",
    resources: [STONES, STICKS],
    solving: { streak: 100 },
  },
  feedMill: {
    ...MADE_UP_MAP,
    name: "Mill",
    resources: [
      STICKS,
      BERRIES,
      STONES,
      { id: "fiber", density: 1, stock: 6, renewMinutes: 60 },
    ],
    solving: { streak: 240 },
  },
  feedDen: {
    ...MADE_UP_MAP,
    name: "Den",
    resources: [{ id: "moss", density: 1, stock: 6, renewMinutes: 60 }],
  },
};
const PRACTICE = { smallItemGathering: 160 };
/** The bound of stock runs the cases give, far below the instrument's own, where no case reaches it. */
const BOUND = 8;

/**
 * A program that takes what `take` names, keeps of each item of `keep` as many as its pair gives, which
 * it gets by the action `get` names for the item, else by gathering, and brings out what `bring` names.
 */
function keeping({ take = [], bring, keep, get = {} }) {
  return program({
    take,
    bring,
    groups: [
      {
        name: "Program",
        rules: [
          [satietyBelow(50), eat],
          ...keep.map(([item, count]) => [
            itemBelow(item, count),
            (get[item] ?? gather)(item),
          ]),
          ...keep.map(([item, count]) => [
            itemBelow(item, count),
            walkTo(item),
          ]),
          [always, explore],
          [always, wander],
        ],
      },
    ],
  });
}

/** A program of Larder: it keeps seven berries and eight sticks, which it gets by `getStick`, and brings out what `bring` names. */
function larderProgram(bring, getStick = gather) {
  return keeping({
    bring,
    keep: [
      ["stick", 8],
      ["berry", 7],
    ],
    get: { stick: getStick },
  });
}

/** A program of Quarry: it takes what `take` names, gets stone by `getStone`, a patrol where none is given, and brings out what `bring` names. */
function quarryProgram({
  take = [["berry", 5]],
  bring = [["stone", 2]],
  getStone = patrol,
} = {}) {
  return keeping({
    take,
    bring,
    keep: [["stone", 4]],
    get: { stone: getStone },
  });
}

/** A program of Pit: it brings out one stone and five berries. */
const PIT_PROGRAM = program({
  bring: [
    ["stone", 1],
    ["berry", 5],
  ],
  groups: [
    {
      name: "Program",
      rules: [
        [satietyBelow(50), eat],
        [itemBelow("stone", 1), gather("stone")],
        [itemBelow("berry", 7), gather("berry")],
        [itemBelow("stone", 1), walkTo("stone")],
        [itemBelow("berry", 7), walkTo("berry")],
        [always, explore],
        [always, wander],
      ],
    },
  ],
});

/** A list as the trip plan writes it, from `{ item: count }`. */
function listOf(counts) {
  return Object.entries(counts).map(([item, count]) => ({ item, count }));
}

/** Larder as a candidate: it takes nothing, so it has no feed. */
function larder(bring) {
  return { mapId: "feedLarder", program: larderProgram(bring), feed: null };
}

/** A candidate fed by `supplier` up to what `target` names ({ item: count }). */
function fedBy(supplier, mapId, candidateProgram, target) {
  return {
    mapId,
    program: candidateProgram,
    feed: {
      mapId: supplier.mapId,
      program: supplier.program,
      target: listOf(target),
    },
  };
}

/** Runs `work` with the made-up maps laid on the game's data, and restores the data after it. */
function withFeedMaps(work) {
  const restore = applyOverlay({ MAPS: FEED_MAPS });
  try {
    return work();
  } finally {
    restore();
  }
}

/** The stock of `take` ({ item: count }) from `candidates`, on the made-up maps. */
function stockOf(take, candidates, maxRuns = BOUND) {
  return withFeedMaps(() =>
    stockFor({
      take: listOf(take),
      candidates,
      practice: PRACTICE,
      maxRuns,
    }),
  );
}

// decision: D-477 "Only where no such attempt holds the whole list does a candidate get one fed attempt too, where its map lays, at a density above 0, an item of the list that the attempt holding the most pieces of the list holds fewer of than the list asks"
test("an item laid only on a map whose best program cannot live through it from an empty chest reaches the stock by a fed attempt", () => {
  const supplier = larder([
    ["stick", 3],
    ["berry", 5],
  ]);
  const quarry = quarryProgram({
    take: [
      ["berry", 5],
      ["stick", 3],
    ],
  });
  const take = { stone: 2, berry: 5, stick: 3 };
  const unfed = stockOf(take, [
    supplier,
    { mapId: "feedQuarry", program: quarry, feed: null },
  ]);
  assert.equal(unfed.complete, false, "precondition: no empty chest gives it");
  assert.equal(unfed.chest.stone ?? 0, 0, "precondition");
  const stock = stockOf(take, [
    supplier,
    fedBy(supplier, "feedQuarry", quarry, { berry: 5, stick: 3 }),
  ]);
  // A run of Larder brings five berries and three sticks, the run of Quarry takes them and brings two
  // stone, and the run of Larder after it brings both back.
  assert.equal(stock.runs, 3);
  assert.equal(stock.complete, true);
  assert.deepEqual(stock.chest, { stone: 2, berry: 5, stick: 3 });
  assert.deepEqual(stock.chestPieces, []);
  assert.equal(stock.mapId, "feedQuarry");
  assert.equal(stock.feederMapId, "feedLarder");
});

// Loom lays moss and Forge stone and sticks, and both are solved by a streak short enough to need no
// food. The program of Loom gathers two pieces of moss and brings them out. The program of Forge takes
// them, makes a bandage of them, gathers two stones, and brings the bandage and the stones out: from an
// empty chest it brings stone and no bandage, since no map it runs on lays moss. No map lays the
// bandage.
const LOOM_PROGRAM = program({
  bring: [["moss", 2]],
  groups: [
    {
      name: "Program",
      rules: [
        [itemBelow("moss", 2), gather("moss")],
        [itemBelow("moss", 2), walkTo("moss")],
        [always, explore],
        [always, wander],
      ],
    },
  ],
});
const FORGE_PROGRAM = program({
  take: [["moss", 2]],
  bring: [
    ["bandage", 1],
    ["stone", 2],
  ],
  groups: [
    {
      name: "Program",
      rules: [
        [itemBelow("bandage", 1), craft("bandage")],
        [itemBelow("stone", 2), gather("stone")],
        [itemBelow("stone", 2), walkTo("stone")],
        [always, explore],
        [always, wander],
      ],
    },
  ],
});

// Catches a fed attempt left out where the item missing is one no map lays, which the candidate's runs
// make from what its supplier brings, while those runs bring the item of its map from an empty chest.
// decision: D-477 "An item of the list that no map of the game's data lays, at a density above 0, and that the list „Wynieś” of a candidate's best program names is an own item of that candidate too"
test("an item no map lays, which a candidate's best program makes and brings out, reaches the stock by a fed attempt, though the candidate's runs from an empty chest bring the item of its map", () => {
  const loom = { mapId: "feedLoom", program: LOOM_PROGRAM, feed: null };
  const take = { stone: 1, bandage: 1 };
  const unfed = stockOf(take, [
    loom,
    { mapId: "feedForge", program: FORGE_PROGRAM, feed: null },
  ]);
  assert.ok(unfed.chest.stone >= 1, "precondition: Forge's runs bring stone");
  assert.equal(unfed.chest.bandage ?? 0, 0, "precondition: and no bandage");
  const stock = stockOf(take, [
    loom,
    fedBy(loom, "feedForge", FORGE_PROGRAM, { moss: 2 }),
  ]);
  // A run of Loom brings two pieces of moss, and the run of Forge makes the bandage of them and brings
  // it out with two stones.
  assert.equal(stock.complete, true);
  assert.equal(stock.runs, 2);
  assert.equal(stock.mapId, "feedForge");
  assert.equal(stock.feederMapId, "feedLoom");
  assert.equal(stock.chest.bandage, 1);
});

// Catches a fed attempt whose state opens only the maps that open the candidate, so that the game
// refuses a run of a supplier that is not one of them and the whole measurement throws.
// decision: D-477 "A fed attempt runs in one game state with one chest that starts empty: while the chest holds fewer of an own item of the candidate than the list asks, runs of the supplier by its best program fill the chest up to what the candidate's own stock held of each item its best program takes, and a run of the candidate by its best program follows, and after them a closing fill by the supplier brings each other item of the measured list up to the count the list asks."
test("a supplier that is none of the maps that open the candidate, itself opened by a map that opens neither, feeds it", () => {
  const supplier = {
    mapId: "feedStore",
    program: larderProgram([
      ["stick", 3],
      ["berry", 5],
    ]),
    feed: null,
  };
  const quarry = quarryProgram({
    take: [
      ["berry", 5],
      ["stick", 3],
    ],
  });
  const stock = stockOf({ stone: 2, berry: 5, stick: 3 }, [
    supplier,
    fedBy(supplier, "feedQuarry", quarry, { berry: 5, stick: 3 }),
  ]);
  // A run of Store brings five berries and three sticks, the run of Quarry takes them and brings two
  // stone, and the run of Store after it brings both back.
  assert.equal(stock.runs, 3);
  assert.deepEqual(stock.chest, { stone: 2, berry: 5, stick: 3 });
  assert.equal(stock.mapId, "feedQuarry");
  assert.equal(stock.feederMapId, "feedStore");
});

// decision: D-477 "A fed attempt runs in one game state with one chest that starts empty: while the chest holds fewer of an own item of the candidate than the list asks, runs of the supplier by its best program fill the chest up to what the candidate's own stock held of each item its best program takes, and a run of the candidate by its best program follows, and after them a closing fill by the supplier brings each other item of the measured list up to the count the list asks."
test("a fill goes on until the chest holds the fill target, and the closing fill until it holds the measured list's count of each other item", () => {
  const supplier = larder([
    ["berry", 2],
    ["stick", 1],
  ]);
  // The candidate takes no stick, so only the closing fill asks for the six of the list.
  const stock = stockOf({ stone: 2, berry: 5, stick: 6 }, [
    supplier,
    fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 }),
  ]);
  // The fill: three runs of Larder, 6 berries and 3 sticks. The run of Quarry takes 5 berries and
  // brings 2 stone: 1 berry. The closing fill: three runs, to 7 berries and 6 sticks.
  assert.equal(stock.runs, 7);
  assert.deepEqual(stock.chest, { berry: 7, stick: 6, stone: 2 });
  assert.equal(stock.complete, true);
});

test("a run of the candidate follows another with no fill between where the chest still holds the fill target", () => {
  const supplier = larder([
    ["berry", 5],
    ["stick", 3],
  ]);
  // The candidate takes three sticks, which it uses for nothing and brings back out.
  const shallow = quarryProgram({
    take: [["stick", 3]],
    bring: [
      ["stone", 2],
      ["stick", 3],
    ],
  });
  const stock = stockOf({ stone: 4, berry: 5 }, [
    supplier,
    fedBy(supplier, "feedShallow", shallow, { stick: 3 }),
  ]);
  // One run of Larder and two runs of Shallow, two stone each.
  assert.equal(stock.runs, 3);
  assert.deepEqual(stock.chest, { berry: 5, stick: 3, stone: 4 });
  assert.equal(stock.feederMapId, "feedLarder");
});

test("the closing fill makes no run where the chest already holds the rest of the list", () => {
  const supplier = larder([["berry", 5]]);
  const stock = stockOf({ stone: 2 }, [
    supplier,
    fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 }),
  ]);
  assert.equal(stock.runs, 2);
  assert.deepEqual(stock.chest, { berry: 0, stone: 2 });
});

test("an item of the list that the candidate's map lays but an empty chest already gave enough of is no own item, and the closing fill brings it back", () => {
  const supplier = larder([
    ["berry", 5],
    ["stick", 3],
  ]);
  const quarry = quarryProgram({
    take: [
      ["berry", 5],
      ["stick", 3],
    ],
  });
  const stock = stockOf({ stone: 2, stick: 3 }, [
    supplier,
    fedBy(supplier, "feedQuarry", quarry, { berry: 5, stick: 3 }),
  ]);
  assert.equal(stock.runs, 3);
  assert.equal(stock.complete, true);
  assert.equal(stock.chest.stone, 2);
  assert.equal(stock.chest.stick, 3);
});

// decision: D-477 "The runs of the candidate, each fill and the closing fill each stay within the bound of stock runs, a fill that does not reach its target ends the runs of the candidate, and the runs of a supplier are never fed themselves, so a fed attempt is one level deep."
test("a fill that does not reach its target within the bound ends the runs of the candidate, and the closing fill still follows", () => {
  const supplier = larder([["berry", 1]]);
  const stock = stockOf(
    { stone: 2, berry: 5 },
    [supplier, fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 })],
    4,
  );
  // Four runs of Larder bring 4 berries, short of the target, so no run of Quarry is made, and one
  // run of the closing fill brings the fifth: more pieces of the list than the 4 of Larder alone.
  assert.equal(stock.runs, 5);
  assert.equal(stock.complete, false);
  assert.deepEqual(stock.chest, { berry: 5 });
  assert.equal(stock.mapId, "feedQuarry");
});

test("the closing fill stops at the bound where the supplier never brings what the list asks", () => {
  const supplier = larder([["berry", 5]]);
  const stock = stockOf(
    { stone: 2, berry: 5, moss: 1 },
    [supplier, fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 })],
    4,
  );
  // One run of Larder, one of Quarry, and four of the closing fill, none of which finds moss.
  assert.equal(stock.runs, 6);
  assert.equal(stock.complete, false);
  // The runs bring the berries up to the five of the list and the five of the fill target.
  assert.deepEqual(stock.chest, { berry: 10, stone: 2 });
});

test("the runs of the candidate stop at the bound, and the closing fill follows them", () => {
  const supplier = larder([["berry", 5]]);
  const stock = stockOf(
    { stone: 20, berry: 5 },
    [supplier, fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 })],
    3,
  );
  // Three times a run of Larder and a run of Quarry, and one run of Larder to close.
  assert.equal(stock.runs, 7);
  assert.equal(stock.complete, false);
  assert.deepEqual(stock.chest, { berry: 5, stone: 6 });
});

// decision: D-477 "The stock is then the best of all the attempts, one that holds the whole list first, then fewer runs, else more pieces of the list, the attempts from an empty chest standing first, so a fed attempt is taken only where it is strictly better."
test("a list that one map completes from an empty chest takes the same stock, with the same runs, though a fed attempt would take fewer", () => {
  const supplier = larder([["berry", 5]]);
  const pit = { mapId: "feedPit", program: PIT_PROGRAM, feed: null };
  const quarry = quarryProgram({ bring: [["stone", 4]] });
  const take = { stone: 4, berry: 5 };
  const unfed = stockOf(take, [
    supplier,
    pit,
    { mapId: "feedQuarry", program: quarry, feed: null },
  ]);
  assert.equal(unfed.runs, 4, "precondition: Pit gives one stone a run");
  assert.equal(unfed.complete, true, "precondition");
  const fed = fedBy(supplier, "feedQuarry", quarry, { berry: 5 });
  const alone = stockOf(take, [supplier, fed]);
  assert.equal(alone.runs, 3, "precondition: the fed attempt takes fewer");
  assert.deepEqual(stockOf(take, [supplier, pit, fed]), unfed);
  assert.equal(Object.hasOwn(unfed, "feederMapId"), false);
});

test("a candidate whose map lays a missing item at a density of 0 alone gets no fed attempt", () => {
  const supplier = larder([["berry", 6]]);
  const stock = stockOf(
    { stone: 1, berry: 40 },
    [supplier, fedBy(supplier, "feedBarren", quarryProgram(), { berry: 5 })],
    4,
  );
  // Four runs of Larder from an empty chest, 6 berries each.
  assert.equal(stock.runs, 4);
  assert.deepEqual(stock.chest, { berry: 24 });
  assert.equal(stock.mapId, "feedLarder");
});

test("a fed attempt that holds no more of the list than an attempt from an empty chest leaves that attempt in place", () => {
  // The candidate takes nothing to Quarry, so no run of it is solved, fed or not.
  const supplier = larder([["berry", 5]]);
  const stock = stockOf(
    { stone: 2, berry: 5 },
    [supplier, fedBy(supplier, "feedQuarry", quarryProgram({ take: [] }), {})],
    3,
  );
  assert.equal(stock.mapId, "feedLarder");
  assert.equal(stock.runs, 3);
  assert.equal(Object.hasOwn(stock, "feederMapId"), false);
});

// Catches runs that bring out all their program names, so that sticks no list asks fill the chest
// before the berries of the list are in it, and no second attempt from an empty chest.
// decision: D-952 "Where no first attempt from an empty chest holds the whole list, each candidate whose chest at the end of its attempt has no free place under the cap of the chest of the game (D-50) gets a second attempt from an empty chest, and the fed attempts come only after these."
test("a candidate whose chest came to be full of what the list does not ask gets a second attempt that brings out only the list, and holds it whole", () => {
  const stock = stockOf(
    { berry: 40 },
    [
      larder([
        ["stick", 8],
        ["berry", 5],
      ]),
    ],
    12,
  );
  // No run brings a stick, so the berries fill the chest up to the list.
  assert.equal(stock.complete, true);
  assert.deepEqual(stock.chest, { berry: 40 });
});

// Catches the runs of a fed attempt that bring out all their program names.
// decision: D-952 "Each run of a second attempt brings out only what the chest lacks, once the run's program has taken its things out of it, of the list and of that program's list „Zabierz” taken together, and each run of a fed attempt only what the chest lacks of the list, of what a fill brings it to and of the list „Zabierz” of the supplier's program taken together, so that the rest stays on the map."
test("a fed attempt whose chest the supplier's other things would fill holds the whole list, and none of those things", () => {
  const supplier = larder([
    ["stick", 8],
    ["berry", 5],
  ]);
  const stock = stockOf(
    { stone: 20, berry: 5 },
    [supplier, fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 })],
    12,
  );
  assert.equal(stock.complete, true);
  assert.equal(stock.feederMapId, "feedLarder");
  assert.equal(stock.chest.stone, 20);
  assert.equal(stock.chest.stick ?? 0, 0);
});

// Catches the runs of the candidate of a fed attempt that bring out all their program names.
// decision: D-952 "Each run of a second attempt brings out only what the chest lacks, once the run's program has taken its things out of it, of the list and of that program's list „Zabierz” taken together, and each run of a fed attempt only what the chest lacks of the list, of what a fill brings it to and of the list „Zabierz” of the supplier's program taken together, so that the rest stays on the map."
test("a run of the candidate of a fed attempt brings out none of the things no list asks, so the chest does not fill with them", () => {
  const supplier = larder([["berry", 5]]);
  const sticky = keeping({
    take: [["berry", 5]],
    bring: [
      ["stick", 12],
      ["stone", 2],
    ],
    keep: [
      ["stone", 2],
      ["stick", 12],
    ],
  });
  const stock = stockOf(
    { stone: 20, berry: 5 },
    [supplier, fedBy(supplier, "feedQuarry", sticky, { berry: 5 })],
    40,
  );
  assert.equal(stock.complete, true);
  assert.equal(stock.feederMapId, "feedLarder");
  assert.equal(stock.chest.stick ?? 0, 0);
});

// Catches a fed attempt whose needs leave out the list „Zabierz” of the supplier's program.
// decision: D-952 "Each run of a second attempt brings out only what the chest lacks, once the run's program has taken its things out of it, of the list and of that program's list „Zabierz” taken together, and each run of a fed attempt only what the chest lacks of the list, of what a fill brings it to and of the list „Zabierz” of the supplier's program taken together, so that the rest stays on the map."
test("the runs of a fed attempt bring back what the supplier's program takes", () => {
  const supplier = {
    mapId: "feedLarder",
    program: keeping({
      take: [["stick", 4]],
      bring: [
        ["stick", 12],
        ["berry", 5],
      ],
      keep: [
        ["stick", 12],
        ["berry", 7],
      ],
    }),
    feed: null,
  };
  const stock = stockOf(
    { stone: 2, berry: 5 },
    [supplier, fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 })],
    40,
  );
  assert.equal(stock.complete, true);
  assert.equal(stock.feederMapId, "feedLarder");
  assert.equal(stock.chest.stick, 4);
});

// Catches a second attempt whose needs leave out the list „Zabierz” of its program.
// decision: D-952 "Each run of a second attempt brings out only what the chest lacks, once the run's program has taken its things out of it, of the list and of that program's list „Zabierz” taken together, and each run of a fed attempt only what the chest lacks of the list, of what a fill brings it to and of the list „Zabierz” of the supplier's program taken together, so that the rest stays on the map."
test("the runs of a second attempt bring back what their program takes", () => {
  const taking = {
    mapId: "feedLarder",
    program: keeping({
      take: [["stick", 4]],
      bring: [
        ["stick", 12],
        ["berry", 5],
      ],
      keep: [
        ["stick", 12],
        ["berry", 7],
      ],
    }),
    feed: null,
  };
  const stock = stockOf({ berry: 40 }, [taking], 40);
  assert.equal(stock.complete, true);
  assert.deepEqual(stock.chest, { stick: 4, berry: 40 });
});

// Catches a second attempt made though a first one holds the list, which would replace it with fewer
// runs, and first attempts cut to what the chest lacks, which would leave no chest full.
// decision: D-952 "The runs of a first attempt bring out all that their program names."
// decision: D-952 "Where no first attempt from an empty chest holds the whole list, each candidate whose chest at the end of its attempt has no free place under the cap of the chest of the game (D-50) gets a second attempt from an empty chest, and the fed attempts come only after these."
test("no candidate gets a second attempt where a first attempt holds the whole list", () => {
  const sticks = {
    mapId: "feedLarder",
    program: keeping({
      bring: [
        ["stick", 30],
        ["berry", 5],
      ],
      keep: [
        ["stick", 12],
        ["berry", 7],
      ],
    }),
    feed: null,
  };
  const stock = stockOf({ berry: 20 }, [larder([["berry", 1]]), sticks], 40);
  // One berry a run.
  assert.equal(stock.complete, true);
  assert.equal(stock.runs, 20);
});

// Catches fed attempts tried beside the second ones and not after them, which would replace a second
// attempt that holds the list with a fed one of fewer runs.
// decision: D-952 "Where no first attempt from an empty chest holds the whole list, each candidate whose chest at the end of its attempt has no free place under the cap of the chest of the game (D-50) gets a second attempt from an empty chest, and the fed attempts come only after these."
test("a list that a second attempt holds whole gets no fed attempt, though one would take fewer runs", () => {
  const slow = {
    mapId: "feedMill",
    program: keeping({
      bring: [
        ["stick", 30],
        ["stone", 1],
        ["berry", 5],
      ],
      keep: [
        ["stick", 12],
        ["stone", 1],
        ["berry", 7],
      ],
    }),
    feed: null,
  };
  const supplier = larder([["berry", 20]]);
  const fed = fedBy(
    supplier,
    "feedQuarry",
    quarryProgram({ bring: [["stone", 4]] }),
    {
      berry: 5,
    },
  );
  const take = { stone: 20, berry: 5 };
  const alone = stockOf(take, [fed], 40);
  assert.equal(alone.complete, true, "precondition: a fed attempt holds it");
  const stock = stockOf(take, [slow, fed], 40);
  assert.ok(alone.runs < stock.runs, "precondition: in fewer runs");
  assert.equal(stock.mapId, "feedMill");
  assert.equal(Object.hasOwn(stock, "feederMapId"), false);
});

// Catches needs counted as the largest of them and not as their sum: the candidate's run would then take
// the berries the list asks, and the closing fill would need a run more.
// decision: D-952 "Each run of a second attempt brings out only what the chest lacks, once the run's program has taken its things out of it, of the list and of that program's list „Zabierz” taken together, and each run of a fed attempt only what the chest lacks of the list, of what a fill brings it to and of the list „Zabierz” of the supplier's program taken together, so that the rest stays on the map."
test("a fill brings the chest the list and the fill target together, so the candidate's run does not use up what the list asks", () => {
  const supplier = larder([["berry", 20]]);
  const stock = stockOf({ stone: 2, berry: 2 }, [
    supplier,
    fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 }),
  ]);
  // The run of Larder brings the seven berries it gathers, of the ten the list and the target ask, and
  // the run of Quarry takes five of them: two are left.
  assert.equal(stock.complete, true);
  assert.equal(stock.runs, 2);
  assert.deepEqual(stock.chest, { berry: 2, stone: 2 });
});

// Catches a closing fill that leaves out the own items of the candidate that the supplier's map lays:
// here the candidate takes every stick to its runs and brings none back.
// decision: D-952 "The closing fill of a fed attempt brings, beside the other items of the measured list, each own item of the candidate that the supplier's map lays at a density above 0, up to the count the list asks."
test("the closing fill brings back an item of the candidate's own that the supplier's map lays too", () => {
  const supplier = larder([
    ["berry", 5],
    ["stick", 3],
  ]);
  const quarry = quarryProgram({
    take: [
      ["berry", 5],
      ["stick", 3],
    ],
  });
  const stock = stockOf(
    { stone: 20, stick: 3 },
    [fedBy(supplier, "feedQuarry", quarry, { berry: 5 })],
    3,
  );
  // Three times a run of Larder and a run of Quarry, and one run of Larder to close: the stone, which
  // Larder's map lays none of, stays short.
  assert.equal(stock.complete, false);
  assert.equal(stock.runs, 7);
  assert.equal(stock.chest.stick, 3);
  assert.equal(stock.chest.stone, 6);
});

// Catches the stocks of several lists brought out together where a list's attempt ends at a run other
// than its own, takes another list's chest, or is fed with the closing fill of another list that shares
// its own items. The first three lists share their own item, two stones, and differ in what the closing
// fill brings; the fourth asks more stone than the bound of the candidate's runs gives; the fifth, empty,
// and the sixth, more than the chest holds, need no run.
test("the stocks of several lists brought out together are each the stock of its list brought out alone, fed attempts that share their own items included", () => {
  const supplier = larder([["berry", 5]]);
  const candidates = [
    supplier,
    fedBy(supplier, "feedQuarry", quarryProgram(), { berry: 5 }),
  ];
  const takes = [
    { stone: 2 },
    { stone: 2, berry: 5 },
    { stone: 2, berry: 5, moss: 1 },
    { stone: 20, berry: 5 },
    {},
    { berry: 61 },
  ];
  const together = withFeedMaps(() =>
    stocksFor({
      takes: takes.map(listOf),
      candidates,
      practice: PRACTICE,
      maxRuns: 4,
    }),
  );
  assert.deepEqual(
    together.map((stock) => stock.feederMapId ?? null),
    ["feedLarder", "feedLarder", "feedLarder", "feedLarder", null, null],
    "precondition: the first four lists are fed",
  );
  assert.deepEqual(
    together,
    takes.map((take) => stockOf(take, candidates, 4)),
  );
});

// Catches a fill target that asks for no raw ingredient of a thing of the candidate, so that the
// thing is never made, and a run of the candidate made without the thing made from the chest.
// decision: D-477 "A fed attempt runs in one game state with one chest that starts empty: while the chest holds fewer of an own item of the candidate than the list asks, runs of the supplier by its best program fill the chest up to what the candidate's own stock held of each item its best program takes, and a run of the candidate by its best program follows, and after them a closing fill by the supplier brings each other item of the measured list up to the count the list asks."
test("a candidate's run in a fed attempt goes with the thing its program wears, made of what its supplier brought up to the raw ingredients of the candidate's own stock", async () => {
  const programs = {
    // Berries for the candidate, and one stone, stick and fibre a run.
    feedMillProgram: program({
      bring: [
        ["berry", 5],
        ["stone", 1],
        ["stick", 1],
        ["fiber", 1],
      ],
      groups: [
        {
          name: "Program",
          rules: [
            [satietyBelow(50), eat],
            [itemBelow("stone", 1), gather("stone")],
            [itemBelow("stick", 1), gather("stick")],
            [itemBelow("fiber", 1), gather("fiber")],
            [itemBelow("berry", 7), gather("berry")],
            [itemBelow("stone", 1), walkTo("stone")],
            [itemBelow("stick", 1), walkTo("stick")],
            [itemBelow("fiber", 1), walkTo("fiber")],
            [itemBelow("berry", 7), walkTo("berry")],
            [always, explore],
            [always, wander],
          ],
        },
      ],
    }),
    feedDenProgram: program({
      take: [["berry", 5]],
      bring: [["moss", 1]],
      groups: [
        {
          name: "Program",
          rules: [
            [satietyBelow(50), eat],
            [itemBelow("moss", 1), gather("moss")],
            [itemBelow("moss", 1), walkTo("moss")],
            [always, explore],
            [always, wander],
          ],
        },
      ],
    }),
    feedMossProgram: program({
      take: [["moss", 1]],
      groups: [{ name: "Program", rules: [[satietyBelow(50), eat]] }],
    }),
  };
  const restore = applyOverlay({ MAPS: FEED_MAPS });
  Object.assign(REFERENCE_PROGRAMS, programs);
  for (const id of Object.keys(programs))
    REFERENCE_PROGRAM_MAPS[id] = "feedLarder";
  REFERENCE_PROGRAM_NEEDS.feedDenProgram = { gear: ["club"] };
  let result;
  try {
    result = await measureProgression({
      mapIds: ["feedWall"],
      ladder: ["feedMill", "feedDen", "feedWall"],
      seeds: [1],
      programIds: Object.keys(programs),
    });
  } finally {
    restore();
    delete REFERENCE_PROGRAM_NEEDS.feedDenProgram;
    for (const id of Object.keys(programs)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
    }
  }
  const { stock } = result.rows.find(
    (row) => row.programId === "feedMossProgram",
  );
  assert.equal(stock.feederMapId, "feedMill");
  // Three runs of Mill, up to the three fibres of the club's rope, and the run of Den.
  assert.equal(stock.runs, 4);
  assert.equal(stock.chest.fiber, 0);
  assert.equal(stock.chest.moss, 1);
});

/** One manual map run of the n-th seed by `runProgram`, played with the game's own functions. */
function played(state, mapId, runProgram, seed) {
  const [character] = state.team.characters;
  const skilled = {
    ...state,
    lastSeed: seed,
    team: {
      ...state.team,
      characters: [{ ...character, skills: skillsFor(runProgram, PRACTICE) }],
    },
  };
  const sent = send(
    setProgram(skilled, runProgram).state,
    { mapId, characterId: character.id },
    LOOP_START_MS,
  ).state;
  return end(advanceMinutes(sent, DEFAULT_CAP_MINUTES).state).state;
}

// Catches the runs of the two maps seeded apart, a run with the program or the ranks of the other
// map, and a chest that is not the one the runs of the game leave. Here the supplier patrols for
// sticks, which takes the rank of „Obchód”, and the candidate, which gathers its stone, buys no rank.
// decision: D-477 "In its mode `progression` the balance instrument brings out the stock of a program's list „Zabierz” by manual runs of solved candidate maps through the game's own functions:"
test("a fed attempt leaves the chest the game leaves after the same runs from one state, each with the program and ranks of its map and seeded by its place", () => {
  const supplier = {
    mapId: "feedLarder",
    program: larderProgram(
      [
        ["stick", 1],
        ["berry", 15],
      ],
      patrol,
    ),
    feed: null,
  };
  const quarry = quarryProgram({ getStone: gather });
  const stock = stockOf({ stone: 2, berry: 14 }, [
    supplier,
    fedBy(supplier, "feedQuarry", quarry, { berry: 5 }),
  ]);
  let places = 3;
  const chest = withFeedMaps(() => {
    let state = makeState({ solvedMaps: ["feedLarder", "feedQuarry"] });
    const berries = () => state.team.chest.pieces.berry ?? 0;
    // The list asks 14 berries and the fill target 5, so a run of Larder brings out no more berries
    // than the chest lacks of 19, and no stick.
    const supplied = (seed) =>
      played(
        state,
        "feedLarder",
        larderProgram([["berry", Math.min(15, 19 - berries())]], patrol),
        seed,
      );
    state = supplied(1);
    assert.ok(berries() < 5, "precondition: one run is short of the target");
    state = supplied(2);
    assert.ok(berries() >= 5, "precondition: two runs reach it");
    state = played(state, "feedQuarry", quarry, 3);
    assert.equal(state.team.chest.pieces.stone, 2, "precondition");
    while (berries() < 14) {
      places += 1;
      assert.ok(places <= 16, "precondition: the closing fill ends");
      state = supplied(places);
    }
    return state.team.chest.pieces;
  });
  assert.deepEqual(stock.chest, chest);
  assert.equal(stock.runs, places);
});

const MEASURED = {
  feedLarderProgram: larderProgram([
    ["berry", 5],
    ["stick", 3],
  ]),
  // No map lays moss, so no stock of this program holds any and its fill target asks none.
  feedQuarryProgram: quarryProgram({
    take: [
      ["berry", 5],
      ["moss", 1],
    ],
  }),
  feedWallProgram: program({
    take: [
      ["stone", 2],
      ["berry", 5],
    ],
    bring: [],
    groups: [{ name: "Program", rules: [[satietyBelow(50), eat]] }],
  }),
};

/**
 * The promise of the measurement of the made-up wall, which no map opens and which stands after Larder
 * and Quarry in the order of the maps given, with the program that takes stone as the thing program, and
 * its text; the made-up maps stay laid until the measurement has ended.
 */
async function measuredWall() {
  Object.assign(REFERENCE_PROGRAMS, MEASURED);
  // Each made-up program is written for Larder, the first made-up map, so it counts on every one (D-438).
  for (const id of Object.keys(MEASURED))
    REFERENCE_PROGRAM_MAPS[id] = "feedLarder";
  const restore = applyOverlay({ MAPS: FEED_MAPS });
  try {
    const result = await measureProgression({
      mapIds: ["feedWall"],
      ladder: ["feedLarder", "feedQuarry", "feedWall"],
      seeds: seedRange(1, 2),
      programIds: Object.keys(MEASURED),
      practice: PRACTICE,
      thingProgramId: "feedWallProgram",
    });
    return { result, text: renderProgression(result) };
  } finally {
    restore();
    for (const id of Object.keys(MEASURED)) {
      delete REFERENCE_PROGRAMS[id];
      delete REFERENCE_PROGRAM_MAPS[id];
    }
  }
}

// Catches a measurement that takes the candidates of a map from the maps that open it alone, so that the
// wall, which no map opens, would take no stock, and a comparison with other candidates than the check.
// decision: D-438 "The maps before a map are those that stand before it in the order of the rows of the game maps' data, whether they open it or not."
// decision: D-468 "The function that takes the stock brings out a candidate's supply by manual runs of the map that supplied the candidate's own stock where no one map completes the list „Zabierz” (D-477)."
test("a measurement feeds a candidate by the map its own measurement took its best program's stock from, up to what that stock held, and the sentence under the comparison names both maps", async () => {
  const { result, text } = await measuredWall();
  const row = result.rows.find((each) => each.programId === "feedWallProgram");
  assert.equal(row.stock.complete, true);
  assert.equal(row.stock.mapId, "feedQuarry");
  assert.equal(row.stock.feederMapId, "feedLarder");
  // Larder, Quarry and Larder again, as the fill target holds the berries and no moss.
  assert.equal(row.stock.runs, 3);
  assert.equal(row.stock.chest.stone, 2);
  assert.equal(row.stock.chest.berry, 5);
  assert.ok(
    result.maps[0].practiceIn.smallItemGathering > PRACTICE.smallItemGathering,
    "the wall is measured with the practice of the gathering on the maps before it",
  );
  assert.deepEqual(result.comparisons[0].candidates, [
    "feedLarder",
    "feedQuarry",
  ]);
  assert.deepEqual(
    result.comparisons[0].rows[1],
    row,
    "the comparison's row with the thing is the one its check gave",
  );
  const sentence = text.trimEnd().split("\n\n").at(-1);
  const [, runs] = sentence.split("the stock from Larder, Quarry:");
  assert.ok(runs.includes("Quarry") && runs.includes("Larder"), sentence);
  assert.equal(sentence.match(/\./g).length, 1, "one sentence");
});
