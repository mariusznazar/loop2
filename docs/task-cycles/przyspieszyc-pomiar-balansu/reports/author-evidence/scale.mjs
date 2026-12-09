// Measures how the work of runSeeds chunks scales over N worker threads, with the main thread idle.
import { Worker } from "node:worker_threads";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";
import { buildSkills, seedRange } from "../../balance/engine.mjs";
const n = Number(process.argv[2]);
const perWorker = Number(process.argv[3] ?? 4);
const args = { mapId: "forestEdge", program: REFERENCE_PROGRAMS.forestBest, skills: buildSkills(), gear: {}, chest: {}, seeds: seedRange(1, 25) };
const url = new URL("../../balance/worker.mjs", import.meta.url);
const t0 = performance.now();
let elu0;
await Promise.all(Array.from({ length: n }, () => new Promise((resolve, reject) => {
  const w = new Worker(url, { workerData: { overlays: [] } });
  let left = perWorker;
  w.on("message", () => { left -= 1; if (left === 0) { w.terminate(); resolve(); } else w.postMessage({ name: "runSeeds", args }); });
  w.on("error", reject);
  w.postMessage({ name: "runSeeds", args });
})));
console.log(`threads ${n} chunks ${n * perWorker} wall ${((performance.now() - t0) / 1000).toFixed(1)}s per-chunk-wall ${((performance.now() - t0) / perWorker / 1000).toFixed(2)}s`);
