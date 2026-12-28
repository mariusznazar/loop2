// usage: node sweeps.mjs <checkout root> <out dir> <jobs>
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
const [root, out, jobs] = process.argv.slice(2);
const load = (p) => import(pathToFileURL(path.join(root, p)).href);
const R = await load("tests/sim/reference-programs.mjs");
const { BRANCHES } = await load("dist/browser/sim/data/skills.js");
const { MAPS } = await load("dist/browser/sim/data/maps.js");
const { ITEMS } = await load("dist/browser/sim/data/items.js");
const { GEAR_SLOTS } = await load("dist/browser/sim/data/gear.js");
const { archetypeOf } = await load("balance/engine.mjs");
const tasks = [];
for (const [name, program] of Object.entries(R.REFERENCE_PROGRAMS)) {
  const map = R.REFERENCE_PROGRAM_MAPS[name];
  const need = R.REFERENCE_PROGRAM_NEEDS[name] ?? {};
  const kinds = new Set();
  const walk = (v) => {
    if (v && typeof v === "object") {
      if (typeof v.kind === "string") kinds.add(v.kind);
      Object.values(v).forEach(walk);
    }
  };
  walk(program);
  const branches = new Set(need.branches ?? []);
  for (const [id, b] of Object.entries(BRANCHES))
    if (b.effect.kind === "action" && kinds.has(b.effect.action)) branches.add(id);
  const gear = {};
  for (const item of need.gear ?? []) {
    const slot = Object.keys(GEAR_SLOTS).find((s) => !gear[s] && GEAR_SLOTS[s] === ITEMS[item].fits);
    if (!slot) throw new Error(`${name}: no slot for ${item}`);
    gear[slot] = item;
  }
  const args = ["balance/cli.mjs", "sweep", "--map", map, "--program", name, "--seeds", "1-500"];
  const list = (flag, pairs) => pairs.length && args.push(flag, pairs.map(([k, v]) => `${k}=${v}`).join(","));
  list("--ranks", [...branches].map((id) => [id, BRANCHES[id].costs.length]));
  list("--gear", Object.entries(gear));
  list("--chest", program.tripPlan.take.map((e) => [e.item, e.count]));
  if (R.REFERENCE_PROGRAM_ARCHETYPES[name] === "craftsman" && archetypeOf(map) !== "craftsman") {
    const overlay = path.join(out, `overlay-${map}.json`);
    writeFileSync(overlay, JSON.stringify({ MAPS: { [map]: { measuredBy: "craftsman" } } }));
    args.push("--overlay", overlay);
  }
  args.push("--out", path.join(out, `${name}.json`));
  tasks.push({ name, args });
}
console.log(`${tasks.length} programs`);
let failed = 0;
const next = async () => {
  for (let task; (task = tasks.shift()); ) {
    const code = await new Promise((done) =>
      spawn(process.execPath, task.args, { cwd: root, stdio: ["ignore", "ignore", "inherit"] }).on("close", done),
    );
    if (code !== 0) failed++;
    console.log(`${task.name} exit ${code}`);
  }
};
await Promise.all(Array.from({ length: Number(jobs) }, next));
console.log(`failed ${failed}`);
process.exit(failed ? 1 : 0);
