import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
const f = ".runs/review-return/dist/browser/sim/journey-tiles.js";
const src = readFileSync(f, "utf8");
const X = "const strayedX = x + reach * dx;", T = "return [u / length, v / length];";
const H = "const hardness = Math.min(distance / JOURNEY.fullHardnessDistance, 1);";
const quant = (n) => `const k = Math.round(Math.atan2(v, u) / (2 * Math.PI / ${n})) * (2 * Math.PI / ${n}); return [Math.cos(k), Math.sin(k)];`;
const cases = [["unbroken", X, X],
  ...[0.5, 1, 1.5, 2, 3].map((d) => ["centre off " + d, X, `const strayedX = x + ${d} + reach * dx;`]),
  ["fixed", T, "return [1, 0];"], ...[2, 6, 12, 18, 24, 60].map((n) => ["angles " + n, T, quant(n)]),
  ["hardness 0", H, "const hardness = 0;"]];
const walk = `import { journeyTile } from "./dist/browser/sim/journey-tiles.js";
let all = 0; const N = 20000;
for (let s = 0; s < N; s++) { const seed = (s * 2654435761) >>> 0, an = ((s * 0.6180339887) % 1) * 2 * Math.PI, l = new Set();
for (let k = 0; k <= 26; k++) { const x = k * Math.cos(an), y = k * Math.sin(an), r = Math.round(y / (Math.sqrt(3) / 2)); l.add(journeyTile(seed, { q: Math.round(x - r / 2), r }).land); }
if (l.size === 3) all++; } console.log(all / N * 100);`;
writeFileSync(".runs/review-return/walk.mjs", walk);
for (const [n, a, b] of cases) {
  if (!src.includes(a)) { console.log("NO MATCH", n); continue; }
  writeFileSync(f, src.replace(a, () => b));
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", ".runs/review-return/tests/sim/journey-tiles.test.mjs"], { encoding: "utf8" });
  console.log(n, "exit", r.status, [...r.stdout.matchAll(/^\s*not ok \d+ - (.*)/gm)].map((m) => m[1]));
  if (n === "unbroken" || n === "fixed") console.log("three lands %", spawnSync(process.execPath, [".runs/review-return/walk.mjs"], { encoding: "utf8" }).stdout.trim());
}
writeFileSync(f, src);
