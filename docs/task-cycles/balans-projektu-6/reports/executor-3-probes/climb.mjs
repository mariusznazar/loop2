// usage: node climb.mjs <rng seed> <startJson> <minutes> <out>
import { readFileSync, appendFileSync } from "node:fs";
import { runOnce } from "../../balance/engine.mjs";
import { hut, BASE, SPACE } from "./h2.mjs";
import { skillsFor } from "../../balance/character.mjs";
import { SETS } from "./gearsets.mjs";
const [, , seed, start, minutes, out, gear = "fiber"] = process.argv;
let x = Number(seed); const rnd = () => ((x = (x * 48271) % 2147483647), x / 2147483647);
const r = readFileSync(new URL("./starts.jsonl", import.meta.url), "utf8").trim().split("\n").map((l) => JSON.parse(l)).find((r) => r.mapId === "slopeHut" && !r.withOpener && r.programId === "slopeHutTwoDishes");
r.start.skills = skillsFor(hut(), r.practiceIn, ["keenEye", "quickMeal", "extraPortion", "neatConstruction"], "cook");
const seen = new Map();
function score(p, floor) {
  const k = JSON.stringify(p); if (seen.has(k)) return seen.get(k);
  let n = 0, i = 0; const N = 240, program = hut(p), chest = { ...r.start.chest, stick: p.sticks };
  for (i = 1; i <= N; i++) { if (runOnce({ ...r.start, ...SETS[gear], chest, program, seed: i }).outcome === "solved") n++;
    if ((i === 60 && n < floor * 0.25 * 0.5) || (i === 120 && n < floor * 0.5 * 0.75)) { n = (n / i) * N; break; } }
  seen.set(k, n); return n;
}
let best = { ...BASE, ...JSON.parse(start) }, b = score(best, 0);
appendFileSync(out, `start ${b}\n`);
const end = Date.now() + Number(minutes) * 60000, keys = Object.keys(SPACE);
while (Date.now() < end) {
  const q = { ...best }; const m = 1 + Math.floor(rnd() * 3);
  for (let j = 0; j < m; j++) { const k = keys[Math.floor(rnd() * keys.length)]; q[k] = SPACE[k][Math.floor(rnd() * SPACE[k].length)]; }
  const s = score(q, b);
  if (s >= b) { if (s > b) appendFileSync(out, `${s} ${JSON.stringify(Object.fromEntries(Object.entries(q).filter(([k, v]) => BASE[k] !== v)))} tried ${seen.size}\n`); best = q; b = s; }
}
appendFileSync(out, `end ${b} ${JSON.stringify(best)} tried ${seen.size}\n`);
