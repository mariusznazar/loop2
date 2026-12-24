import assert from "node:assert/strict";
import { stockSteps as oldSteps, STOCK_CHUNKS as OLD } from "./old-stock.mjs";
import { stockSteps, stockAttempts } from "../../balance/stock.mjs";
import * as S from "../../balance/stock.mjs";
import { programStocksInput } from "../../balance/progression.mjs";
import { withThreads, countChunk } from "../../balance/threads.mjs";
import { openLines, batchThrough } from "../../balance/lines.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { needsOf } from "../../balance/program-needs.mjs";
import * as R from "../../tests/sim/reference-programs.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
const ids = Object.keys(R.REFERENCE_PROGRAMS), order = Object.keys(MAPS);
const of = (m) => ids.filter((p) => R.REFERENCE_PROGRAM_MAPS[p] === m).at(-1);
const { keyOf } = await takeFingerprint();
for (const at of [6, 14]) {
  const candidates = order.slice(0, at).filter(of).map((m) => ({ mapId: m, program: R.REFERENCE_PROGRAMS[of(m)], branches: needsOf(of(m)).branches, feed: null }));
  const input = programStocksInput({ programIds: ids, mapId: order[at], practiceIn: { smallItemGathering: 400 }, candidates, gear: {} });
  const batch = oldSteps(input).next().value;
  const old = [], tOld = [], tNew = [], tLines = [];
  for (let round = 0; round < 2; round += 1) {
    let t = performance.now();
    const o = batch.map(({ args }) => OLD.stockAttempts(args)); tOld.push(Math.round(performance.now() - t));
    t = performance.now();
    const n = S.stocksFor(input); tNew.push(Math.round(performance.now() - t));
    const lines = openLines({ keyOf, count: async (name, args, { played }) => countChunk({ name, args, played }) });
    t = performance.now();
    await S.stocksBy(input, (b) => batchThrough(b, (name, args) => lines.of(name, args), 0)); tLines.push(Math.round(performance.now() - t));
  }
  // the lists some candidate completes: here cutting can end the lines
  const done = input.takes.filter((_, i) => S.stocksFor({ ...input, takes: [input.takes[i]] })[0].complete);
  const some = { ...input, takes: done };
  let t = performance.now(); oldSteps(some).next().value?.map(({ args }) => OLD.stockAttempts(args)); const a = performance.now() - t;
  t = performance.now(); S.stocksFor(some); const b = performance.now() - t;
  console.log(order[at], "all lists: old", tOld, "new", tNew, "lines", tLines, "| completable lists", done.length, "old", Math.round(a), "new", Math.round(b));
}
