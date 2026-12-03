// Measures the maps of the chains that open Pustkowie and Martwa strefa, as the mode progression
// does, and writes their summaries as JSON, so variants of the two new maps can be screened without
// measuring the chains again. Run from the worktree's root with dist/ built.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const load = (path) => import(pathToFileURL(resolve(path)).href);
const { measureProgression } = await load("balance/progression.mjs");

const result = measureProgression({
  mapIds: ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"],
});
writeFileSync(process.argv[2], JSON.stringify(result.maps, null, 1));
for (const map of result.maps)
  console.log(map.mapId, map.bestProgramId, map.bestShare, map.manualRuns);
