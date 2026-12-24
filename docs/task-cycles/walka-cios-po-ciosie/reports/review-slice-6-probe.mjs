// Run from the worktree root: mutates a copy and says whether the test notices; then crafted pictures.
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { crc32 } from "node:zlib";
import { checkPng } from "../../scripts/png-check.mjs";

const W = ".runs/review-slice-6/w/", F = W + "dist/browser/sim/data/held-things.js";
const src = readFileSync(F, "utf8");
const run = () => { const r = spawnSync("node", ["--test", W + "tests/view/held-things.test.mjs"], { encoding: "utf8" }); return [r.status, ...(r.stdout.match(/^✖ .*\)$/gm) ?? [])]; };
const cases = {
  none: (s) => s,
  "row removed": (s) => s.replace(/^\s*spear:.*\n/m, ""),
  "shared cell": (s) => s.replace(/weapon\(2,/, "weapon(0,"),
  "half shared cell": (s) => s.replace(/weapon\(2,/, "weapon(1,"),
  "cell out of sheet": (s) => s.replace(/weapon\(8,/, "weapon(9,"),
  "grip empty": (s) => s.replace("weapon(0, { x: 8, y: 7 }", "weapon(0, { x: 0, y: 0 }"),
  "wrong width": (s) => s.replace("width: 20", "width: 25"),
};
for (const [n, f] of Object.entries(cases)) { const t = f(src); writeFileSync(F, t); console.log(n, "changed", t !== src, JSON.stringify(run())); }
writeFileSync(F, src);
const png = readFileSync("assets/sprites/held-weapons.png");
const chunk = (k, d) => { const b = Buffer.concat([Buffer.from(k), d]); const l = Buffer.alloc(4), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc32(b)); return Buffer.concat([l, b, c]); };
const flipped = Buffer.from(png); flipped[60] ^= 1;
const crafted = { asIs: png, text: Buffer.concat([png.subarray(0, 33), chunk("tEXt", Buffer.from("a\0b")), png.subarray(33)]), trailing: Buffer.concat([png, Buffer.from("<script>")]), cut: png.subarray(0, 300), flipped };
for (const [n, b] of Object.entries(crafted)) try { checkPng(b, n); console.log(n, "taken"); } catch (e) { console.log(e.message); }

