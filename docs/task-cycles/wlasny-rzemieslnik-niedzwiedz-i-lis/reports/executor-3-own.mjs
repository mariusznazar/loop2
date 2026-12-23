import { readPicture, pixelAt, hex } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const V = "assets/sprite-variants/characters/", R = "assets/sprites/craftsman-";
const EDGE = new Set("#6b3f33 #3a2114 #6f6650 #262e18 #33200f #2b241c #22150e #6f5224 #4a3018".split(" "));
const START = "#6f6650 #b3a887 #d8cfb0 #f0ead2 #33200f #573619 #7a4f28 #9c6d3c #e0b850 #a97830".split(" "), LINEN = "#4a4038 #8a7a66 #b3a58c #d3c8b0".split(" ");
const cols = (p) => { const m = new Map(); for (let y = 0; y < p.height; y++) for (let x = 0; x < p.width; x++) { const c = pixelAt(p, x, y); if (c[3]) m.set(hex(c), (m.get(hex(c)) ?? 0) + 1); } return m; };
const mage = new Set(cols(readPicture(V + "elementalMage/2-kaftan/idle.png")).keys()), all = new Set();
for (const k of ["2", "2-kaftan"]) for (const s of ["idle", "run", "bend", "death"]) {
  const p = readPicture(`${V}craftsman/${k}/${s}.png`), c = cols(p), on = (x, y, i) => x >= i * 64 && x < i * 64 + 64 && y >= 0 && y < 64 && pixelAt(p, x, y)[3]; let off = 0, half = 0, edge = 0;
  for (let y = 0; y < 63; y++) for (let x = 0; x < p.width; x++) { const i = x >> 6; if (!on(x, y, i)) continue; if (pixelAt(p, x, y)[3] < 255) half++; if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !on(x + a, y + b, i))) { edge++; if (!EDGE.has(hex(pixelAt(p, x, y)))) off++; } }
  const q = readPicture(`${R}${s}.png`); let same = 0; for (let y = 0; y < 64; y++) for (let x = 0; x < Math.min(p.width, q.width); x++) { const a = pixelAt(p, x, y), b = pixelAt(q, x, y); if (a[3] && b[3] && hex(a) === hex(b)) same++; }
  c.forEach((_, h) => all.add(h));
  console.log(k, s, `edge ${edge} off ${off} half ${half} same-as-today ${same} linen ${LINEN.filter((h) => c.has(h)).length}`, k === "2-kaftan" ? `start colours ${START.filter((h) => c.has(h))}` : "");
}
console.log("colours", all.size, "kaftan colours of mage 2 used:", ["#6f5224", "#a88543", "#cfae66", "#ead193", "#4a3018", "#7d562e", "#9a7040"].filter((h) => mage.has(h) && all.has(h)).length, "of 7");
