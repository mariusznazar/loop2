// The work of one chunk of map runs beside the cost of sending its result between threads, and the start of 4 threads.
import { serialize, deserialize } from "node:v8";
import { seedRunsOf } from "../../../../balance/progression.mjs";
import { runSeeds, seedRange } from "../../../../balance/engine.mjs";
import { withThreads } from "../../../../balance/threads.mjs";
const stock = { runs: 0, complete: true, chest: {}, chestPieces: [], mapId: null };
for (const size of [25, 10]) {
  const start = seedRunsOf({ mapId: "forest", programId: "forestBest", practiceIn: {}, gear: {} }, stock);
  runSeeds({ ...start, seeds: seedRange(1, 25) });
  let from = performance.now(); const result = runSeeds({ ...start, seeds: seedRange(1, size) }); const work = performance.now() - from;
  from = performance.now(); let bytes = 0;
  for (let i = 0; i < 100; i += 1) { const sent = serialize(result); bytes = sent.length; deserialize(sent); }
  const back = (performance.now() - from) / 100;
  console.log(`${size} runs: work ${work.toFixed(0)} ms, result ${bytes} bytes, there and back ${back.toFixed(3)} ms`);
}
const from = performance.now();
await withThreads({ threads: 4 }, (m) => Promise.all([1, 2, 3, 4].map((i) => m.measureProgram({ mapId: "forest", programId: "forestBest", practiceIn: {}, gear: {}, labels: {}, stock, seeds: [i] }))));
console.log(`4 threads started, one run each, ended: ${(performance.now() - from).toFixed(0)} ms`);
