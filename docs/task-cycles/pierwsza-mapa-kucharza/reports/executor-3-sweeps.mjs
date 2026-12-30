// Runs `sweep` of every reference program of forest, forestDeep and slope on seeds 1-100.
// usage (from the repository root): node .runs/executor-3/sweeps.mjs <out dir>
import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import * as ref from "../../tests/sim/reference-programs.mjs";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";

const out = process.argv[2];
mkdirSync(out, { recursive: true });
const overlay = ".runs/executor-3/craftsman-slope.json";
writeFileSync(overlay, JSON.stringify({ MAPS: { slope: { measuredBy: "craftsman" } } }));
const programs = Object.values(ref).find((v) => v && typeof v === "object" && v.forestSettled?.groups);

let failed = 0;
let count = 0;
for (const [name, map] of Object.entries(ref.REFERENCE_PROGRAM_MAPS)) {
  if (!["forest", "forestDeep", "slope"].includes(map)) continue;
  const program = programs[name];
  const needs = ref.REFERENCE_PROGRAM_NEEDS[name] ?? {};
  const kinds = program.groups.flatMap((g) => g.rules.map((r) => r.action.kind));
  const ids = new Set(needs.branches ?? []);
  for (const [id, b] of Object.entries(BRANCHES))
    if (b.effect.kind === "action" && kinds.includes(b.effect.action)) ids.add(id);
  const args = ["balance/cli.mjs", "sweep", "--map", map, "--program", name, "--seeds", "1-100"];
  if (ids.size) args.push("--ranks", [...ids].map((id) => `${id}=${BRANCHES[id].costs.length}`).join(","));
  if (needs.gear) {
    let pocket = 1;
    const slot = { club: "mainHand", pickaxe: "mainHand", hideCarrier: "back", leatherTunic: "torso" };
    args.push("--gear", needs.gear.map((item) => `${slot[item] ?? "pocket" + pocket++}=${item}`).join(","));
  }
  const take = program.tripPlan?.take ?? [];
  if (take.length) args.push("--chest", take.map((t) => `${t.item}=${t.count}`).join(","));
  if (name === "slopeFlintCamp") args.splice(2, 0, "--overlay", overlay);
  args.push("--out", `${out}/${name}.json`);
  const run = spawnSync(process.execPath, args, { encoding: "utf8" });
  count += 1;
  console.log(name, run.status, args.slice(2).join(" "));
  if (run.status !== 0) {
    failed += 1;
    console.log(run.stderr);
  }
}
console.log("sweeps", count, "failed", failed);
process.exit(failed || count === 0 ? 1 : 0);
