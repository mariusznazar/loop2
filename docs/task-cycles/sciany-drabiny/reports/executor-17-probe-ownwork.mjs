// Own-work check of Slice 17 (from the probe of Slice 14): the ranks the two programs of Pustkowie buy from the practice of the
// character the mode progression builds for Pustkowie on the game's data, seeds 1-500. Run in the
// worktree's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-17-probe-ownwork.mjs
// About 3 minutes on 19 threads.
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { measureProgression } from "../../../../balance/progression.mjs";
import { needsOf, skillsFor } from "../../../../balance/character.mjs";
import { withThreads } from "../../../../balance/threads.mjs";
import { seedRange } from "../../../../balance/engine.mjs";
import { REFERENCE_PROGRAMS } from "../../../../tests/sim/reference-programs.mjs";

const order = Object.keys(MAPS);
const before = order.slice(0, order.indexOf("wasteland"));
const result = await withThreads({ threads: 18, overlays: [] }, (m) =>
  measureProgression({
    mapIds: before,
    seeds: seedRange(1, 500),
    runProgram: m.measureProgram,
  }),
);
const practice = {};
for (const map of result.maps)
  for (const [skill, value] of Object.entries(map.practicePaid))
    practice[skill] = (practice[skill] ?? 0) + value;
console.log(`practice of the maps before Pustkowie: ${JSON.stringify(practice)}`);
for (const map of result.maps)
  console.log(`${map.mapId} best ${map.bestProgramId} ${map.bestShare} %`);
for (const id of ["wastelandCleanFlame", "wastelandWrap"]) {
  const skills = skillsFor(REFERENCE_PROGRAMS[id], practice, needsOf(id).branches);
  const ranks = Object.assign({}, ...Object.values(skills).map((s) => s.ranks));
  console.log(`${id} names ${needsOf(id).branches} and holds ${JSON.stringify(ranks)}`);
}
