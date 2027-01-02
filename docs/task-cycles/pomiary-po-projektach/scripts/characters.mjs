// The practice each map's best program is measured with, and a check that the best programs found on a full
// measurement are the best ones here too: the quick measurement of the balance instrument over every map,
// narrowed to those programs, each of which keeps its place as the best of its map.
// node characters.mjs <root of a built copy> <best-programs.json> <out.json> [threads]
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const [, , rootArg, bestFile, outFile, threads = "8"] = process.argv;
const at = (p) => import(pathToFileURL(resolve(rootArg, p)).href);
const { measureProgression } = await at("balance/progression.mjs");
const { withThreads } = await at("balance/threads.mjs");
const { takeFingerprint } = await at("balance/fingerprint.mjs");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
const best = JSON.parse(readFileSync(bestFile, "utf8"));
// The craftsman on Zbocze and the cook on Las - glebiej and Las - wataha, measured beside the mage.
const wanted = new Set([
  ...Object.values(best).map(({ programId }) => programId),
  "slopeFlintCamp", "forestDeepSoup", "forestPackCook",
]);
const programIds = Object.keys(REFERENCE_PROGRAMS).filter((id) => wanted.has(id));
const fingerprint = await takeFingerprint();
const start = performance.now();
const result = await withThreads({ threads: Number(threads) }, (measure) =>
  measureProgression({
    programIds,
    atOnce: Number(threads),
    quick: { count: measure.count, keyOf: fingerprint.keyOf, lastBest: Object.fromEntries(Object.entries(best).map(([id, b]) => [id, b.programId])) },
  }));
const characters = {};
let differ = 0;
for (const { mapId, bestProgramId, bestShare, practiceIn } of result.maps) {
  const same = bestProgramId === best[mapId].programId && bestShare === best[mapId].share;
  if (!same) { differ += 1; console.log("DIFFERS", mapId, bestProgramId, bestShare, best[mapId]); }
  characters[mapId] = { programId: bestProgramId, share: bestShare, practiceIn };
}
writeFileSync(outFile, JSON.stringify(characters, null, 1));
console.log(`${programIds.length} programs, ${result.maps.length} maps, ${differ} differ, ${((performance.now() - start) / 1000).toFixed(0)} s`);
