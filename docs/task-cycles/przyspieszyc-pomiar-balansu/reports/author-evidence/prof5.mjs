// Logs, on the pool of threads, when each map's stocks and programs end, from the start.
import { measureProgression } from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { seedRange } from "../../balance/engine.mjs";
const [mapArg, from, to, threads] = process.argv.slice(2);
const t0 = performance.now();
const at = () => ((performance.now() - t0) / 1000).toFixed(1);
const pending = {};
await withThreads({ threads: Number(threads) }, (measure) =>
  measureProgression({
    mapIds: mapArg.split(","),
    seeds: seedRange(Number(from), Number(to)),
    runStocks: async (m) => { const s0 = at(); const r = await measure.programStocks(m); console.log(`stocks ${m.candidates.length} cands ${s0}->${at()}`); return r; },
    runProgram: async (m) => {
      const key = `${m.mapId}${m.stock === undefined ? "" : "/given"}`;
      pending[key] = (pending[key] ?? 0) + 1;
      const r = await measure.measureProgram(m);
      pending[key] -= 1;
      if (pending[key] === 0) console.log(`programs ${key} done ${at()}`);
      return r;
    },
  }),
);
console.log(`total ${at()}`);
