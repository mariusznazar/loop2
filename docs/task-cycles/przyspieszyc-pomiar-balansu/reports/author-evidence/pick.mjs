// Finds tuning seeds whose chain gives Las another practice than the chain on seeds 1-8.
import { measureProgression } from "../../balance/progression.mjs";
import { seedRange } from "../../balance/engine.mjs";
const FEW = ["forestBest", "forestLoopWithStock", "emptyProgram"];
const base = (await measureProgression({ mapIds: ["forestEdge"], seeds: seedRange(1, 8), programIds: FEW })).maps[0];
for (const [a, b] of [[1, 2], [1, 3], [1, 4], [9, 11], [2, 4]]) {
  const m = (await measureProgression({ mapIds: ["forestEdge"], seeds: seedRange(a, b), programIds: FEW })).maps[0];
  console.log(a, b, JSON.stringify(m.practicePaid), JSON.stringify(base.practicePaid), m.bestShare);
}
