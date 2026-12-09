// Times each chunk of the stocks of a progression on one thread: its candidate, runs and time.
import { measureProgression, measureProgram, programStocksInput, stockSteps, STOCK_CHUNKS } from "../../balance/progression.mjs";
import { seedRange } from "../../balance/engine.mjs";
const [mapArg, from, to] = process.argv.slice(2);
const runStocks = async (m) => {
  const steps = stockSteps(programStocksInput(m));
  let step = steps.next();
  while (!step.done) {
    const results = step.value.map(({ name, args }) => {
      const t = performance.now();
      const r = STOCK_CHUNKS[name](args);
      const ms = performance.now() - t;
      const runs = name === "stockAttempts" ? Math.max(...r.map((a) => a.runs)) : r.runs;
      console.log(`${m.candidates.length} cands ${name} ${args.candidate.mapId} runs ${runs} ${ms.toFixed(0)}ms lists ${args.takes?.length ?? 1}`);
      return r;
    });
    step = steps.next(results);
  }
  return step.value;
};
await measureProgression({ mapIds: mapArg.split(","), seeds: seedRange(Number(from), Number(to)), runProgram: async (m) => measureProgram(m), runStocks });
