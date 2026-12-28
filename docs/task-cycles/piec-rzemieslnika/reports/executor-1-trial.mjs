// The trial of 6 ore for the mage through the instrument itself, on the seeds 1-500: a quick progression
// measurement of two made-up maps of the mage, laid by an overlay behind "slopeGully", each solved by a
// made-up program that carries its ore in. Run from the root of the worktree.
import { mkdirSync, writeFileSync } from "node:fs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { savedRecords } from "../../balance/lines.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { measureProgression, renderProgression } from "../../balance/progression.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  REFERENCE_PROGRAMS, REFERENCE_PROGRAM_ARCHETYPES, REFERENCE_PROGRAM_MAPS,
  always, explore, program, wander,
} from "../../tests/sim/reference-programs.mjs";
import { WARM_MAP } from "../../tests/balance/progression-fixture.mjs";

const threads = Number(process.argv[2]);
const own = Object.keys(MAPS);
const ladder = [...own.slice(0, own.indexOf("slopeGully") + 1), "trialOre6", "trialOre12"];
const overlay = { MAPS: Object.fromEntries([6, 12].map((count) => [`trialOre${count}`, {
  ...WARM_MAP, name: `Trial ${count} ore`, resources: [],
  solving: { streak: 10, backpackItem: { item: "ore", count } },
}])) };
applyOverlay(overlay);
for (const count of [6, 12]) {
  const id = `trialTakes${count}`;
  REFERENCE_PROGRAMS[id] = program({ take: [ ["ore", count] ], groups: [{ name: "Program", rules: [[always, explore], [always, wander]] }] });
  REFERENCE_PROGRAM_MAPS[id] = `trialOre${count}`;
  REFERENCE_PROGRAM_ARCHETYPES[id] = "elementalMage";
}
const saved = ".runs/executor-1/saved";
mkdirSync(saved, { recursive: true });
const { keyOf } = await takeFingerprint();
const result = await withThreads({ threads, overlays: [overlay] }, ({ count }) =>
  measureProgression({
    mapIds: ["slopeGully", "trialOre6", "trialOre12"], ladder, atOnce: threads,
    quick: { count, keyOf, read: savedRecords(saved), write: (name, text) => writeFileSync(`${saved}/${name}`, text) },
  }));
const rows = result.maps.map(({ mapId, bestProgramId, bestShare, manualRuns, stockComplete, stockChest, stockParts }) =>
  ({ mapId, bestProgramId, bestShare, manualRuns, stockComplete, stockChest, stockParts }));
writeFileSync(".runs/executor-1/trial-result.md", `${JSON.stringify(rows, null, 1)}\n\n${renderProgression(result)}`);
console.log("done");
