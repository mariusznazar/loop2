// Runs four runSeeds chunks in this process, as one copy of the process test.
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";
import { buildSkills, runSeeds, seedRange } from "../../balance/engine.mjs";
const args = { mapId: "forestEdge", program: REFERENCE_PROGRAMS.forestBest, skills: buildSkills(), gear: {}, chest: {}, seeds: seedRange(1, 25) };
const t = performance.now();
for (let i = 0; i < 4; i += 1) runSeeds(args);
console.log(((performance.now() - t) / 1000).toFixed(2));
