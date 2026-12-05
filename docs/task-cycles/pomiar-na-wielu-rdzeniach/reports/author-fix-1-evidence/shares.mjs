// Usage: node shares.mjs <directory of .cpuprofile files>
// For each profile, the time of its samples by the special nodes of V8 — garbage collector, idle,
// program — and the rest; then the totals over the worker profiles (all but the one with the most
// idle time, the main thread). Prints ASCII only.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const rows = [];
for (const file of readdirSync(dir).filter((f) => f.endsWith(".cpuprofile"))) {
  const profile = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
  const nameOf = new Map(profile.nodes.map((n) => [n.id, n.callFrame.functionName]));
  const sums = { gc: 0, idle: 0, program: 0, js: 0 };
  profile.samples.forEach((id, i) => {
    const dt = profile.timeDeltas[i] ?? 0;
    const name = nameOf.get(id);
    if (name === "(garbage collector)") sums.gc += dt;
    else if (name === "(idle)") sums.idle += dt;
    else if (name === "(program)") sums.program += dt;
    else sums.js += dt;
  });
  rows.push({ file, ...sums });
}
rows.sort((a, b) => b.idle - a.idle);
const [main, ...workers] = rows;
const s = (r) => (r / 1e6).toFixed(1);
const total = (rs, k) => rs.reduce((t, r) => t + r[k], 0);
console.log(`main ${main.file}: js ${s(main.js)} s gc ${s(main.gc)} s program ${s(main.program)} s idle ${s(main.idle)} s`);
const busy = total(workers, "js") + total(workers, "gc") + total(workers, "program");
console.log(`workers ${workers.length}: js ${s(total(workers, "js"))} s gc ${s(total(workers, "gc"))} s program ${s(total(workers, "program"))} s idle ${s(total(workers, "idle"))} s; gc share of busy ${((100 * total(workers, "gc")) / busy).toFixed(1)} %`);
