import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { REFERENCE_PROGRAMS } from "./new/tests/sim/reference-programs.mjs";
import { MAPS } from "./new/dist/browser/sim/data/maps.js";
const at = new URL("./", import.meta.url);
const run = (side, args) => {
  const r = spawnSync(process.execPath, ["balance/cli.mjs", ...args], { cwd: new URL(side + "/", at), encoding: "utf8", maxBuffer: 1 << 28 });
  return { code: r.status, out: r.stdout, err: r.stderr.slice(0, 200) };
};
let same = 0, diff = 0, bad = 0, bytes = 0; const until = Date.now() + 160000;
const jobs = [];
const programs = Object.keys(REFERENCE_PROGRAMS), maps = Object.keys(MAPS);
for (const p of ["edge-daily-best", "edge-daily-decent"]) jobs.push(["campaign", "--player", p, "--seeds", "1-2"]);
for (let i = 0; i < programs.length; i++) for (let j = 0; j < 2; j++)
  jobs.push(["sweep", "--map", maps[(i + j) % maps.length], "--program", programs[i], "--seeds", "1-15", "--gear", "mainHand=spear"]);
for (let i = 0; i < programs.length; i += 6) jobs.push(["loop", "--map", maps[i % maps.length], "--program", programs[i], "--seeds", "1-2", "--hours", "8"]);
let done = 0;
for (const j of jobs) { if (Date.now() > until) break; done++;
  const a = run("old", j), b = run("new", j); bytes += b.out.length;
  if (a.code || b.code) { bad++; if (bad < 4) console.log(j.join(" "), a.code, b.code, b.err); }
  else if (a.out === b.out) same++; else { diff++; console.log("DIFF", j.join(" ")); } }
console.log({ jobs: jobs.length, done, same, diff, bad, bytes, programs: programs.length, maps });
