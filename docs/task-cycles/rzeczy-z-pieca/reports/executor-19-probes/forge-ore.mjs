// slopeForge with the character the instrument builds and the ore the runs of an earlier ore map bring out,
// each run started with the stock that map's own measurement brought out, as D-956 does for the mage.
import { partedStocks } from "../../balance/extraction-stock.mjs";
import { measureProgression } from "../../balance/progression.mjs";
import { savedRecords } from "../../balance/lines.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { withThreads } from "../../balance/threads.mjs";
import { sweep, seedRange } from "../../balance/engine.mjs";
import { slopeForgeArms } from "../../tests/sim/reference-programs.mjs";
const f = await takeFingerprint(); const feds = {}, runs = [];
const keyOf = (name, args, ...r) => {
  if (name === "fedAttempts" && ["slopeGully", "slopeGully2"].includes(args.candidate.mapId)) feds[args.candidate.mapId] ??= structuredClone(args);
  if (name === "runSeeds" && args.mapId === "slopeForge" && JSON.stringify(args.program) === JSON.stringify(slopeForgeArms) && !runs.some((x) => x.skills.exploration.practice === args.skills.exploration.practice)) runs.push(structuredClone(args));
  return f.keyOf(name, args, ...r); };
await withThreads({ threads: 1, overlays: [] }, (m) => measureProgression({ mapIds: ["slopeForge"], tuningSeeds: seedRange(1, 100), atOnce: 1, quick: { count: m.count, keyOf, lastBest: {}, read: savedRecords(".runs/pomiary/saved of the main checkout") } }));
for (const [id, a] of Object.entries(feds)) {
  const { target } = a.candidate.feed;
  const [s] = partedStocks({ takes: [ [{ item: "ore", count: 12 }] ], candidates: [], practice: a.practice, gear: {}, extractionSources: [{ ...a.candidate, feed: null, supplies: { list: target, runs: 29 } }] });
  console.log("ore from", id, "complete", s.complete, "runs with supplies", s.runs, "of them supplies", s.parts?.extracted.supplyRuns, "ore", s.chest.ore);
}
for (const a of runs) for (const seeds of [ [1, 100], [1, 500] ]) for (const ore of [0, 12]) {
  const chest = { ...a.chest, ore };
  const { summary: s } = sweep({ mapId: a.mapId, program: a.program, archetype: a.archetype, skills: a.skills, gear: a.gear, gearPieces: a.gearPieces, chest, chestPieces: a.chestPieces, seeds: seedRange(...seeds) });
  console.log("practice of exploration", a.skills.exploration.practice, "seeds", seeds.join("-"), "ore", ore, "solved", s.solved, "/", s.runs, "median", s.solveMinute?.median ?? "-", JSON.stringify(Object.fromEntries(Object.entries(s.deaths).map(([k, v]) => [k, v.n]))));
}
