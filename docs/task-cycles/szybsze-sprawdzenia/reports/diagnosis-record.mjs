// Records the work of `progression` over the first K maps on N seeds, on one thread, one line a piece:
// the attempts of each step of the stocks, the cost of each map run, and, for the comparison with the
// opener, the cost and the outcome of every seed. The costs are milliseconds, used as weights only.
// Usage: node record.mjs <first maps> <seeds> <out.jsonl>, from the root of the tree.
import { appendFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const at = (path) => import(pathToFileURL(`${process.cwd()}/${path}`));
const { measureProgression, programRow, programStocksInput, seedRunsOf } = await at("balance/progression.mjs");
const { STOCK_CHUNKS, stockSteps } = await at("balance/stock.mjs");
const { runSeeds } = await at("balance/engine.mjs");
const { MAPS } = await at("dist/browser/sim/data/maps.js");
const [first, seedCount, out] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]];
writeFileSync(out, "");
const note = (line) => appendFileSync(out, `${JSON.stringify(line)}\n`);
const seeds = Array.from({ length: seedCount }, (_, i) => i + 1);
const kept = new Map();
await measureProgression({
  mapIds: Object.keys(MAPS).slice(0, first),
  seeds,
  runStocks: async (measurement) => {
    const steps = stockSteps(programStocksInput(measurement));
    let step = steps.next();
    const batches = [];
    while (!step.done) {
      const batch = [];
      const results = step.value.map(({ name, args }) => {
        const from = performance.now();
        const result = STOCK_CHUNKS[name](args);
        batch.push({ name, ms: Math.round(performance.now() - from), map: args.candidate.mapId });
        return result;
      });
      batches.push(batch);
      step = steps.next(results);
    }
    note({ kind: "stock", mapId: measurement.mapId, batches });
    return step.value;
  },
  runProgram: async (measurement) => {
    const { mapId, programId, stock, withOpener = false } = measurement;
    const key = `${mapId} ${programId} ${withOpener}`;
    if (!kept.has(key)) {
      const start = seedRunsOf(measurement, stock);
      const ms = [];
      const results = seeds.map((seed) => {
        const from = performance.now();
        const [result] = runSeeds({ ...start, seeds: [seed] });
        ms.push(Number((performance.now() - from).toFixed(2)));
        return result;
      });
      note({ kind: withOpener ? "opener" : "map", mapId, programId, ms, solved: results.map((r) => Number(r.outcome === "solved")).join("") });
      kept.set(key, results);
    }
    const all = kept.get(key);
    return programRow(measurement, stock, measurement.seeds.map((seed) => all[seed - 1]));
  },
});
note({ kind: "end" });
