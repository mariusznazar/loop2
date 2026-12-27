import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const at = (f) => import(pathToFileURL(`${process.cwd()}/${f}`));
const { measureProgression } = await at("balance/progression.mjs");
const { withThreads } = await at("balance/threads.mjs");
const { takeFingerprint } = await at("balance/fingerprint.mjs");
const { savedRecords } = await at("balance/lines.mjs");
const { REFERENCE_PROGRAMS } = await at("tests/sim/reference-programs.mjs");
REFERENCE_PROGRAMS.slopeGullyNineOre.tripPlan.take.find((e) => e.item === "berry").count = 5;
const saved = process.argv[2];
const { keyOf } = await takeFingerprint();
const log = (name, args, out) => {
  if (!/ttempts/.test(name)) return;
  const c = args.candidate ?? args[0]?.candidate ?? {};

  console.log(name, c.mapId, "feed", c.feed?.mapId, JSON.stringify(c.feed?.target), "\n  takes", JSON.stringify(args.takes ?? args.entries), "\n  ->", JSON.stringify(out));
};
const r = await withThreads({ threads: 2, overlays: [] }, (measure) => measureProgression({ mapIds: ["slopeGully2"], tuningSeeds: [1,2,3,4,5], atOnce: 2,
 quick: { count: async (name, args, ...rest) => { const out = await measure.count(name, args, ...rest); log(name, args, out); return out; }, keyOf, lastBest: JSON.parse(readFileSync(`${saved}/last-best.json`, "utf8")), read: savedRecords(saved) } }));
console.log(r.maps[0].bestProgramId, r.maps[0].bestShare);
