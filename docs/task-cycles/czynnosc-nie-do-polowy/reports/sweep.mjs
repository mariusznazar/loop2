// node sweep.mjs <side directory> <before|after>: sweep of every reference program, seeds 1-500.
import { execFile } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const [, , root, side] = process.argv;
const at = (p) => import(pathToFileURL(join(root, p)).href);
const R = await at("tests/sim/reference-programs.mjs");
const { BRANCHES } = await at("dist/browser/sim/data/skills.js");
const { ITEMS } = await at("dist/browser/sim/data/items.js");
mkdirSync(join(root, ".runs/sweep"), { recursive: true });
writeFileSync(join(root, ".runs/craftsman-slope.json"), JSON.stringify({ MAPS: { slope: { measuredBy: "craftsman" } } }));
const jobs = Object.entries(R.REFERENCE_PROGRAMS).map(([id, program]) => {
  const map = R.REFERENCE_PROGRAM_MAPS[id];
  const need = R.REFERENCE_PROGRAM_NEEDS[id] ?? {};
  const kinds = new Set(program.groups.flatMap((g) => g.rules.map((r) => r.action.kind)));
  const names = new Set(need.branches ?? []);
  for (const [b, d] of Object.entries(BRANCHES))
    if (d.effect.kind === "action" && kinds.has(d.effect.action)) names.add(b);
  const ranks = [...names].map((b) => `${b}=${BRANCHES[b].costs.length}`);
  let pocket = 0;
  const gear = (need.gear ?? []).map((i) => {
    const fits = ITEMS[i].fits;
    return `${fits === "pocket" ? `pocket${(pocket += 1)}` : fits}=${i}`;
  });
  const chest = program.tripPlan.take.map((t) => `${t.item}=${t.count}`);
  const args = ["balance/cli.mjs", "sweep"];
  if (id === "slopeFlintCamp") args.push("--overlay", ".runs/craftsman-slope.json");
  args.push("--map", map, "--program", id, "--seeds", "1-500");
  if (ranks.length) args.push("--ranks", ranks.join(","));
  if (gear.length) args.push("--gear", gear.join(","));
  if (chest.length) args.push("--chest", chest.join(","));
  args.push("--out", `.runs/sweep/${id}.json`);
  return { id, args };
});
if (side === "list") { for (const j of jobs) console.log(j.args.join(" ")); process.exit(); }
let next = 0, failed = 0;
const one = async () => {
  while (next < jobs.length) {
    const j = jobs[next++];
    await new Promise((done) => execFile("node", j.args, { cwd: root, maxBuffer: 1e8 }, (e, out, err) => {
      if (e) { failed += 1; console.log("FAILED", j.id, String(err).slice(-300)); }
      done();
    }));
  }
};
await Promise.all([one(), one()]);
console.log(`${side}: ${jobs.length} programs, ${failed} failed`);
