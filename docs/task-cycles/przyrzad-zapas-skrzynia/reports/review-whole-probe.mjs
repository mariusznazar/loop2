// Shows that breaks the tests let through change a stock: the same lists brought out by the head's
// balance/stock.mjs and by copies of it with one part of D-952 broken.
// Run from the root of a worktree of the head, built and with its packages:
//   node <this file> <root of that worktree>
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.argv[2];
if (!root) throw new Error("give the root of the worktree");
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const { applyOverlay } = await load("balance/overlay.mjs");
const P = await load("tests/sim/reference-programs.mjs");
const { WARM_MAP } = await load("tests/balance/progression-fixture.mjs");
const source = readFileSync(path.join(root, "balance/stock.mjs"), "utf8");

const BREAKS = {
  head: [],
  noTakeInSecond: ["needOf(take, taken)", "needOf(take)"],
  noTakeOfSupplier: [
    "needOf(take, feed.target, feed.program.tripPlan.take)",
    "needOf(take, feed.target)",
  ],
  candidateBringsAll: [
    "ready: ready(source),\n      need,",
    "ready: ready(source),\n      need: source === candidate ? undefined : need,",
  ],
  secondThoughFirstCompletes: ["!firstBest[at].complete &&", ""],
};

const map = {
  ...WARM_MAP,
  name: "Probe",
  solving: { streak: 240 },
  resources: [
    { id: "stick", density: 1, stock: 12, renewMinutes: 30 },
    { id: "berry", density: 1, stock: 8, renewMinutes: 40 },
  ],
};
const quarry = {
  ...map,
  name: "Quarry",
  opensAfter: "probeA",
  solving: { streak: 100 },
  resources: [
    { id: "stone", density: 1, stock: 12, renewMinutes: 30 },
    { id: "stick", density: 1, stock: 12, renewMinutes: 30 },
  ],
};
// Asks a streak longer than a character lives through without food.
const long = { ...quarry, name: "Long", solving: { streak: 320 } };
const gatherer = (take, bring, sticks = 8) =>
  P.program({
    take,
    bring,
    groups: [
      {
        name: "Program",
        rules: [
          [P.satietyBelow(50), P.eat],
          [P.itemBelow("stick", sticks), P.gather("stick")],
          [P.itemBelow("berry", 7), P.gather("berry")],
          [P.itemBelow("stick", sticks), P.walkTo("stick")],
          [P.itemBelow("berry", 7), P.walkTo("berry")],
          [P.always, P.explore],
          [P.always, P.wander],
        ],
      },
    ],
  });
const stones = P.program({
  take: [ ["berry", 5] ],
  bring: [ ["stone", 2] ],
  groups: [
    {
      name: "Program",
      rules: [
        [P.itemBelow("stone", 2), P.gather("stone")],
        [P.itemBelow("stone", 2), P.walkTo("stone")],
        [P.always, P.explore],
        [P.always, P.wander],
      ],
    },
  ],
});
const A = (take, bring, sticks) => ({
  mapId: "probeA",
  program: gatherer(take, bring, sticks),
  feed: null,
});
const list = (counts) =>
  Object.entries(counts).map(([item, count]) => ({ item, count }));

const taking = A([ ["stick", 4] ], [ ["stick", 12], ["berry", 5] ], 12);
// The program of the candidate brings sticks of its own besides the stone, more than any list asks.
const stonesAndSticks = P.program({
  take: [ ["berry", 5] ],
  bring: [ ["stick", 12], ["stone", 2] ],
  groups: [
    {
      name: "Program",
      rules: [
        [P.satietyBelow(50), P.eat],
        [P.itemBelow("stone", 2), P.gather("stone")],
        [P.itemBelow("stick", 12), P.gather("stick")],
        [P.itemBelow("stone", 2), P.walkTo("stone")],
        [P.itemBelow("stick", 12), P.walkTo("stick")],
        [P.always, P.explore],
        [P.always, P.wander],
      ],
    },
  ],
});
const berries = A([], [ ["berry", 5] ]);
const fedB = (supplier, program, mapId = "probeB") => ({
  mapId,
  program,
  feed: { ...supplier, target: [{ item: "berry", count: 5 }] },
});
const CASES = {
  "second attempt, the program takes 4 sticks": {
    take: { berry: 40 },
    candidates: [taking],
  },
  "fed attempt, the supplier takes 4 sticks": {
    take: { stone: 2, berry: 5 },
    candidates: [taking, fedB(taking, stones)],
  },
  "fed attempt, the candidate's runs bring sticks no list asks": {
    take: { stone: 20, berry: 5 },
    candidates: [berries, fedB(berries, stonesAndSticks, "probeLong")],
  },
  "a slow map completes, a quick one fills its chest with sticks": {
    take: { berry: 20 },
    candidates: [
      A([], [ ["berry", 1] ], 1),
      { ...A([], [ ["stick", 30], ["berry", 5] ], 12) },
    ],
  },
};

const restore = applyOverlay({ MAPS: { probeA: map, probeB: quarry, probeLong: long } });
try {
  for (const [name, change] of Object.entries(BREAKS)) {
    const file = `balance/probe-${name}.mjs`;
    if (change.length > 0 && !source.includes(change[0]))
      throw new Error(`no place for ${name}`);
    writeFileSync(
      path.join(root, file),
      change.length > 0 ? source.replace(change[0], () => change[1]) : source,
    );
    try {
      const { stockFor } = await load(file);
      for (const [title, { take, candidates }] of Object.entries(CASES)) {
        const s = stockFor({
          take: list(take),
          candidates,
          practice: {},
          maxRuns: 40,
        });
        console.log(
          `${name} | ${title} | runs ${s.runs} complete ${s.complete} fed ${s.feederMapId ?? "-"} ${JSON.stringify(s.chest)}`,
        );
      }
    } finally {
      rmSync(path.join(root, file));
    }
  }
} finally {
  restore();
}
