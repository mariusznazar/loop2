// Counts, on real programs, the solved results of each program that the comparison with the opener
// needs, then replays the cut on them for several values of atOnce.
import { measureProgression, measureProgram } from "../../../../balance/progression.mjs";
import { bestShareOf } from "../../../../balance/best-share.mjs";
const maps = process.argv[2].split(","), n = Number(process.argv[3]);
const calls = [], time = { map: 0, opener: 0 };
await measureProgression({
  mapIds: maps, seeds: Array.from({ length: n }, (_, i) => i + 1), atOnce: 1,
  runProgram: async (args) => {
    const from = performance.now();
    const result = measureProgram(args);
    time[args.withOpener ? "opener" : "map"] += performance.now() - from;
    if (args.withOpener && args.seeds[0] === 1) calls.push(args);
    return result;
  },
});
console.log("ms", time);
for (const mapId of maps) {
  const mine = calls.filter((c) => c.mapId === mapId);
  const table = new Map(mine.map((c) => [c.programId, Array.from({ length: n }, (_, i) => measureProgram({ ...c, seeds: [i + 1] }).row.solved)]));
  const line = [];
  for (const atOnce of [1, 2, 4, 19]) {
    let counted = 0;
    await bestShareOf({ programIds: [...table.keys()], seeds: Array.from({ length: n }, (_, i) => i), atOnce,
      countSolved: async (id, seeds) => { counted += seeds.length; await new Promise((r) => setTimeout(r, 1)); return seeds.reduce((s, i) => s + table.get(id)[i], 0); } });
    line.push(`${atOnce}: ${(counted / (n * table.size)).toFixed(2)}`);
  }
  console.log(mapId, [...table].map(([, r]) => Math.round((r.reduce((a, b) => a + b, 0) / n) * 100)).join(" "), "| counted share", line.join("  "));
}
