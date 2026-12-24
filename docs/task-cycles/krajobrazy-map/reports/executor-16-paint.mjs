// Working painter of slice 16: writes grids of letters, which grid.mjs turns into the PNG files.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const DIR = ".runs/executor-16/grids", SPRITES = "assets/sprites";
mkdirSync(DIR, { recursive: true });
const PALETTE = {
  // bark of the thick trunks, dark to light
  0: "#1d1614", 1: "#30251f", 2: "#46372d", 3: "#5e4b3c", 4: "#78614d", 5: "#937b62",
  // spruce of the deep forest, dark to light
  A: "#0a1c24", B: "#0f2b32", C: "#153c40", D: "#1d4f4e", E: "#2a645c",
  // the wall of spruces, two paler rows
  F: "#1b3842", G: "#244852", H: "#2f5962", I: "#3f6c74",
  J: "#38545f", K: "#45646f", L: "#54747d", M: "#66868d",
  // snow
  W: "#f3fbff", V: "#d3e2f1", U: "#bccae5", X: "#93a8cf", Y: "#b4c4e4", Z: "#aebee1",
  // birch
  a: "#3b3034", b: "#8f8790", c: "#c3bcc0", d: "#ece8e2", e: "#5d4540", f: "#7d5f52",
  // leaves that stay on in winter
  g: "#5a2f1c", h: "#8a4a26", i: "#b06a34", j: "#cd8d4c",
  // dry grass
  k: "#6b5b3a", l: "#8f7a56", m: "#a48f68", n: "#b39f78", o: "#c4b28b", p: "#d6c7a2",
  // far line of forest
  q: "#66758a", r: "#738397", s: "#8293a3", t: "#96a5b1", u: "#c9cfdc",
};
function rng(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
function noise1(seed, step) { const r = rng(seed); r(); const v = Array.from({ length: 600 }, r);
  return (x) => { const t = x / step + 100; const i = Math.floor(t); const f = t - i; const s = f * f * (3 - 2 * f); return v[i] * (1 - s) + v[i + 1] * s; }; }
class Grid {
  constructor(w, h) { this.w = w; this.h = h; this.c = Array.from({ length: h }, () => Array(w).fill(".")); }
  get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? undefined : this.c[y][x]; }
  set(x, y, k) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.c[y][x] = k; }
  /** Drops parts of fewer than `least` pixels that touch nothing. */
  tidy(least) { const { w, h } = this, seen = new Set();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (this.c[y][x] === "." || seen.has(y * w + x)) continue; const part = [], todo = a note of the author; seen.add(y * w + x);
      while (todo.length) { const [a, b] = todo.pop(); part.push([a, b]); for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const k = this.get(a + p, b + q); if (k === undefined || k === "." || seen.has((b + q) * w + a + p)) continue; seen.add((b + q) * w + a + p); todo.push([a + p, b + q]); } }
      if (part.length < least) for (const [a, b] of part) this.c[b][a] = "."; } }
  save(name) {
    const used = new Set(this.c.flat().filter((k) => k !== "."));
    writeFileSync(`${DIR}/${name}.txt`, [...Object.entries(PALETTE).filter(([k]) => used.has(k)).map(([k, v]) => `${k} ${v}`), "---", ...this.c.map((r) => r.join(""))].join("\n") + "\n");
    const out = execFileSync("node", [".claude/skills/loop2-scene-art/grid.mjs", "to-png", `${DIR}/${name}.txt`, `${SPRITES}/${name}.png`]).toString();
    console.log(name, out.trim().split("\n").slice(-1)[0]);
  }
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** A spruce of hanging tiers, drawn from the lowest up. `tones` run from dark to light. */
function spruce(g, { cx, top, bottom, half, tones, seed, snow = 0.5, stem = 5 }) {
  const r = rng(seed), H = bottom - top, tooth = noise1(seed + 1, 1.7), blot = noise1(seed + 2, 3), lies = noise1(seed + 3, 4);
  for (let y = bottom - stem - 2; y < bottom; y++) for (let x = -2; x <= 2; x++) g.set(cx + x, y, Math.abs(x) === 2 ? "0" : x === 1 ? "3" : "2");
  const tiers = []; for (let y = 3, high = 5; y < H - stem - 3;) { tiers.push([y, high]); y += high * 0.84; high = Math.min(14, high * 1.12); }
  for (const [start, high] of tiers.reverse()) {
    const t = Math.min(1, (start + high) / H), w = half * (0.08 + 0.95 * t ** 1.12) * (0.9 + r() * 0.16), shift = (r() - 0.5) * 2, own = r() * 50;
    for (let x = -Math.ceil(w); x <= Math.ceil(w); x++) {
      const d = Math.abs(x) / w; if (d > 1) continue;
      const from = top + start - 3 + d ** 1.25 * high * 0.85, to = Math.min(bottom - 2, top + start + high + d * 2 + (tooth(x + own) - 0.5) * 6 - d ** 5 * 3);
      for (let y = Math.round(from); y <= Math.round(to); y++) {
        const v = (y - from) / Math.max(1, to - from);
        let k = tones.length - 1 - v * 2.6 + (x / w) * 0.8 + (blot(x * 1.3 + y * 0.6 + own) - 0.5) * 2;
        if (y >= Math.round(to) || d > 0.93) k = 0;
        g.set(cx + shift + x, y, tones[clamp(Math.round(k), 0, tones.length - 1)]);
      }
      if (lies(x + own) > 1 - snow && d < 0.95) { const thick = 1 + Math.round((lies(x + own) - 1 + snow) * (3 + d * 4)); for (let j = 0; j < thick; j++) g.set(cx + shift + x, Math.round(from + d * 2) + j, j === thick - 1 ? "X" : x > 0 ? "W" : "V"); }
    }
  }
  for (let y = 0; y < 5; y++) g.set(cx, top + y, tones[y < 2 ? 0 : 2]);
}

/** A bough of needles that hangs from a trunk, snow lying along it. */
function bough(g, { x, y, side, length, seed }) {
  const hang = noise1(seed, 1.6), fat = noise1(seed + 1, 3), tones = "ABCDE";
  for (let i = 0; i < length; i++) { const t = i / length, px = x + side * i, py = y + Math.round(t * t * 9 + Math.sin(i * 0.5) * 0.6), drop = Math.round(((1 - t ** 3) * 5 + hang(i) * 7) * Math.min(1, (i + 1) / 6));
    for (let j = 0; j <= drop; j++) g.set(px, py + j, j === drop ? "A" : tones[clamp(Math.round(3.4 - (j / Math.max(1, drop)) * 3 + (side > 0 ? 0.4 : -0.3) + (fat(i * 2 + j) - 0.5) * 2), 1, 4)]);
    const lies = 1 + Math.round(fat(i + 40) * 2.4); for (let j = 0; j < lies; j++) g.set(px, py - j, j === 0 ? "X" : j === lies - 1 ? "W" : "V"); }
}

/** A thick trunk, cut by the upper edge: bark in long plates, lit from the right, snow at its foot. */
function trunk(name, { w, h, seed, half, lean = 0, toes, stubs = [], boughs = [], middle = w / 2 }) {
  const g = new Grid(w, h), r = rng(seed), way = noise1(seed + 1, 26), rough = noise1(seed + 2, 4), rough2 = noise1(seed + 3, 4), side = noise1(seed + 4, 7), drift = noise1(seed + 5, 6);
  const cells = []; for (let cy = -1; cy < h / 13 + 1; cy++) for (let cx = -7; cx < 8; cx++) cells.push([cx * 4.6 + r() * 3.4 + (cy % 2) * 2.3, cy * 13 + r() * 11, r()]);
  const mid = (y) => middle + (way(y) - 0.5) * 4 + lean * (1 - y / h);
  const wide = (y) => half * (0.92 + 0.12 * (y / h));
  for (let y = 0; y < h; y++) {
    const c = mid(y), flare = Math.exp(-(h - y) / 8) * half * 0.55;
    const a = c - wide(y) - flare + (rough(y) - 0.5) * 2.2, b = c + wide(y) + flare + (rough2(y) - 0.5) * 2.2;
    for (let x = Math.round(a); x <= Math.round(b); x++) {
      const n = clamp((x - (a + b) / 2) / ((b - a) / 2), -1, 1), u = Math.asin(n) * half * 0.95;
      if (y > h - 1 - toes(n)) continue;
      let q = 1e9, q2 = 1e9, plate; for (const e of cells) { const d = Math.hypot(e[0] - u - (way(y * 1.7) - 0.5) * 5, (e[1] - y) * 0.33); if (d < q) { q2 = q; q = d; plate = e; } else if (d < q2) q2 = d; }
      const across = plate[0] - u; let tone = 2.5 + n * 1.5 - Math.max(0, n - 0.7) * 3.4 + (plate[2] - 0.5) * 1.1;
      if (q2 - q < 0.75) tone -= 1.7; else if (across < -0.6 && q2 - q < 2) tone += 0.9; else if (across > 1) tone -= 0.4;
      if (y > h - 10) tone -= 0.4;
      g.set(x, y, String(clamp(Math.round(tone), 0, 5)));
      if (x === Math.round(a) || x === Math.round(b)) g.set(x, y, "0");
      // Snow blown onto the bark of the side away from the light.
      const blown = (side(y) - 0.52) * 9 - (x - Math.round(a) - 1); if (x > a + 0.5 && blown > 0 && y < h - 8) g.set(x, y, blown > 1.4 ? "U" : "X");
    }
  }
  for (const s of stubs) { const at = s.side < 0 ? mid(s.y) - wide(s.y) : mid(s.y) + wide(s.y); for (let i = -1; i < s.length; i++) { const py = s.y - Math.round(i * s.rise), t = i < s.length * 0.5 ? 3 : 2; for (let j = -1; j <= t; j++) g.set(at + s.side * i, py + j, j === -1 || j === t ? "0" : i === s.length - 1 ? "5" : s.side > 0 ? "3" : "2"); if (i > 0) { g.set(at + s.side * i, py - 1, "X"); g.set(at + s.side * i, py - 2, i < s.length - 1 ? "W" : "V"); } } }
  for (const b of boughs) bough(g, b);
  // Snow gathered at the foot.
  for (let x = 0; x < w; x++) { let lowest = -1; for (let y = h - 1; y > h - 14 && lowest < 0; y--) if ("012345".includes(g.get(x, y))) lowest = y; if (lowest < 0) continue;
    const high = 2 + Math.round(drift(x) * 5); for (let j = 0; j <= high; j++) g.set(x, lowest - j, j === high ? "W" : j >= high - 1 ? "V" : "U"); for (let y = lowest + 1; y < h; y++) g.set(x, y, "U"); }
  g.tidy(30); g.save(name);
}
const toesOf = (seed, deep) => { const n = noise1(seed, 0.28); return (x) => Math.round(n(x) * deep); };

if (process.argv[2] !== "edge") {
trunk("deep-trunk-broad", { w: 54, h: 128, seed: 401, half: 15, toes: toesOf(3, 4), middle: 27, stubs: [{ side: 1, y: 78, length: 8, rise: 0.4 }, { side: -1, y: 52, length: 7, rise: 0.3 }] });
trunk("deep-trunk-boughs", { w: 66, h: 128, seed: 433, half: 11, toes: toesOf(5, 4), middle: 33, lean: 2, stubs: [{ side: -1, y: 88, length: 7, rise: 0.5 }],
  boughs: [{ x: 40, y: 40, side: 1, length: 24, seed: 8 }, { x: 26, y: 54, side: -1, length: 23, seed: 9 }, { x: 42, y: 14, side: 1, length: 20, seed: 12 }, { x: 25, y: 22, side: -1, length: 22, seed: 14 }] });
trunk("deep-trunk-slender", { w: 34, h: 128, seed: 467, half: 8.5, toes: toesOf(9, 3), middle: 17, lean: -2, stubs: [{ side: 1, y: 60, length: 6, rise: 0.5 }, { side: -1, y: 74, length: 5, rise: 0.4 }, { side: 1, y: 30, length: 6, rise: 0.6 }] });

for (const [name, w, h, seed, snow] of [["deep-spruce-wide", 46, 62, 71, 0.6], ["deep-spruce-narrow", 34, 54, 93, 0.52]]) { const g = new Grid(w, h);
  spruce(g, { cx: Math.floor(w / 2), top: 0, bottom: h, half: w / 2 - 3, tones: "ABCDE", seed, snow });
  for (let x = Math.floor(w / 2) - 5; x <= w / 2 + 5; x++) { g.set(x, h - 1, "U"); if (Math.abs(x - w / 2) < 4) g.set(x, h - 2, "V"); } g.tidy(20); g.save(name); }

{ const w = 336, h = 80, g = new Grid(w, h), r = rng(17), low = noise1(50, 9);
  for (let y = 46; y < h; y++) for (let x = 0; x < w; x++) g.c[y][x] = y < 50 + low(x) * 8 ? "G" : "F";
  const row = (step, tones, topAt, bottom, half, snow, seed) => { let i = 0; for (let x = -6; x < w + 8; x += step * (0.7 + r() * 0.6)) spruce(g, { cx: Math.round(x), top: Math.max(1, Math.round(topAt(x) + (r() - 0.5) * 12)), bottom, half: half * (0.85 + r() * 0.35), tones, seed: seed + i++ * 7, snow, stem: 1 }); };
  const swell = noise1(61, 60), swell2 = noise1(67, 45);
  row(17, "JKLM", (x) => 6 + (swell(x) - 0.5) * 12, h, 19, 0.4, 700);
  row(21, "FGHI", (x) => 20 + (swell2(x) - 0.5) * 22, h + 4, 21, 0.42, 900);
  for (let x = 0; x < w; x++) { const k = 1 + Math.round(low(x + 90) * 2); for (let j = 0; j < k; j++) g.c[h - 1 - j][x] = j === k - 1 ? "Y" : "X"; }
  g.save("deep-wall"); }
{ const g = new Grid(32, 32), r = rng(1019); for (const row of g.c) row.fill("U");
  for (let i = 0; i < 15; i++) { const y = Math.floor(r() * 32), x = Math.floor(r() * 32), len = 2 + Math.floor(r() * 9), k = r() < 0.7 ? "Y" : "Z"; for (let j = 0; j < len; j++) g.c[(y + (j > len * 0.5 ? 1 : 0)) % 32][(x + j) % 32] = k; }
  g.save("deep-ground"); }
}

/** A young tree without leaves, or with a few dry ones: a thin stem and branches that thin upward. */
function young(name, { w, h, seed, stem, bark, twig, branches, leaves = 0, lean = 0, first = 0.3, spread = 0.8 }) {
  const g = new Grid(w, h), r = rng(seed), way = noise1(seed + 1, 17), tips = [];
  const at = (y) => w / 2 + (way(y) - way(h)) * 5 + lean * (1 - y / h);
  const branch = (x, y, angle, length, depth) => { let px = x, py = y, a = angle;
    for (let i = 0; i < length; i++) { a += (r() - 0.5) * 0.25; a += (0 - a) * 0.045; px += Math.sin(a); py -= Math.cos(a); if (py < 1 || px < 1 || px > w - 2) break; g.set(px, py, i > length * 0.7 ? twig[1] : twig[0]); if (depth === 0 && i < length * 0.4) g.set(px, py + 1, "a");
      if (i > 3 && r() < (depth === 0 ? 0.2 : 0.1) && depth < 2) branch(px, py, a + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.5), (length - i) * (0.45 + r() * 0.35), depth + 1);
      if (i > length * 0.35) tips.push([px, py]); } };
  for (let i = 0; i < branches; i++) { const y = h * (1 - first) - (i / branches) * h * (0.94 - first), s = i % 2 ? 1 : -1; branch(at(y), y, s * (spread + (r() - 0.5) * 0.35), (0.34 - 0.2 * (i / branches)) * h * (0.8 + r() * 0.4), 0); }
  for (let y = 2; y < h; y++) { const t = y / h, k = t > 0.62 ? stem : t > 0.32 ? Math.max(1, stem - 1) : 1, c = Math.round(at(y) - k / 2) - (y > h - 3 ? 1 : 0), full = k + (y > h - 3 ? 2 : 0);
    if (t > 0.2) { g.set(c - 1, y, "a"); g.set(c + full, y, "a"); }
    for (let j = 0; j < full; j++) g.set(c + j, y, full === 1 ? (t < 0.2 ? twig[0] : bark[1]) : bark[clamp(Math.round((j / (full - 1)) * (bark.length - 1)), 0, bark.length - 1)]);
    if (bark === "bcd" && t > 0.25 && r() < 0.24) { const from = r() < 0.5 ? 0 : 1; for (let j = from; j < Math.min(full, from + 2); j++) g.set(c + j, y, "a"); } }
  for (let i = 0; i < leaves; i++) { const [x, y] = tips[Math.floor(r() * tips.length)]; const n = 2 + Math.floor(r() * 5); g.set(x, y + 2, "g"); for (let j = 0; j < n; j++) { const p = Math.round((r() - 0.5) * 4), q = Math.round((r() - 0.3) * 3); g.set(x + p, y + q, q > 1 ? "g" : "hij"[clamp(Math.floor(r() * 2 + (p > 0 ? 1 : 0)), 0, 2)]); g.set(x + p, y + q + 1, "h"); } }
  // Dry grass at the foot.
  const c = Math.round(at(h)); for (let x = -6; x <= 6; x++) { const high = Math.round(r() * 5 - Math.abs(x) * 0.4) + 1; for (let j = 0; j < high; j++) g.set(c + x + (j > 2 ? Math.sign(x) : 0), h - 1 - j, j === high - 1 ? "p" : x % 2 ? "m" : "o"); }
  g.tidy(6); g.save(name);
}
if (process.argv[2] !== "deep") {
young("edge-birch-tall", { w: 46, h: 82, seed: 211, stem: 4, bark: "bcd", twig: "ef", branches: 13, spread: 0.62 });
young("edge-birch-bent", { w: 44, h: 70, seed: 239, stem: 3, bark: "bcd", twig: "ef", branches: 11, lean: 7, spread: 0.7 });
young("edge-oak", { w: 44, h: 58, seed: 263, stem: 3, bark: "aef", twig: "ae", branches: 10, leaves: 62, first: 0.34, spread: 0.95 });
young("edge-sapling", { w: 24, h: 36, seed: 283, stem: 2, bark: "ef", twig: "ae", branches: 7, leaves: 10, first: 0.25 });

{ const w = 336, h = 24, g = new Grid(w, h), r = rng(5), lift = noise1(31, 70), n = noise1(33, 3);
  const line = (x) => 3 + lift(x) * 9;
  for (let x = -4; x < w + 6; x += 4 + r() * 5) { const top = Math.round(line(x) + (r() - 0.5) * 7), cx = Math.round(x);
    if (r() < 0.8) { for (let y = top; y < h; y++) { const f = ((y - top) % 5) / 5, hw = Math.min(8, (y - top) * 0.33 + f * 1.6); for (let q = -Math.round(hw); q <= Math.round(hw); q++) g.set(cx + q, y, q === -Math.round(hw) || f > 0.75 ? "q" : q > hw * 0.35 ? "s" : "r"); } if (r() < 0.6) { g.set(cx, top, "u"); g.set(cx + 1, top + 3, "u"); } }
    else { const a = 3 + r() * 2.5, b = 6 + r() * 4, cy = top + b + 1; for (let y = Math.floor(cy - b); y < h; y++) for (let q = -10; q <= 10; q++) { const e = y < cy ? (q / a) ** 2 + ((y - cy) / b) ** 2 : (q / a) ** 2; if (e <= 0.7 + n(q * 2.3 + y * 1.9 + x) * 0.7) g.set(cx + q, y, e > 0.7 ? "r" : q - (y - cy) > a * 0.5 + n(q + x + y) * 2 ? "t" : "s"); } } }
  for (let y = 18; y < h; y++) for (let x = 0; x < w; x++) if (g.c[y][x] === "." || y > 20 - n(x) * 2) g.c[y][x] = y > h - 3 ? "r" : "q";
  g.save("edge-treeline"); }

// The ground: dry grass lying in every direction, and patches of snow on it.
{ const g = new Grid(32, 32), r = rng(77); for (const row of g.c) row.fill("n");
  for (let i = 0; i < 120; i++) { const y = Math.floor(r() * 32), x = Math.floor(r() * 32), len = 2 + Math.floor(r() * 5), k = "mmmmmloooo"[Math.floor(r() * 10)], s = r() < 0.5 ? 1 : -1; for (let j = 0; j < len; j++) g.c[(y + Math.floor(j / 2)) % 32][(x + s * j + 32) % 32] = k; }
  g.save("edge-ground"); }
for (const [name, w, h, seed, a, b, lobes] of [["edge-snow-broad", 150, 84, 41, 72, 36, 7], ["edge-snow-long", 128, 56, 53, 64, 23, 6], ["edge-snow-small", 72, 48, 67, 33, 19, 5]]) { const g = new Grid(w, h), r = rng(seed), blobs = a note of the author;
  for (let i = 0; i < lobes; i++) { const s = (i / lobes) * 6.283 + r(); blobs.push([w / 2 + Math.cos(s) * a * 0.6, h / 2 + Math.sin(s) * b * 0.55, a * (0.28 + r() * 0.2), b * (0.4 + r() * 0.25)]); }
  const n = noise1(seed + 1, 5), n2 = noise1(seed + 2, 4), n3 = noise1(seed + 3, 3);
  const deep = (x, y) => Math.max(...blobs.map(([p, q, c, d]) => 1 - Math.hypot((x - p) / c, (y - q) / d))) + (n(x + y * 0.3) - 0.5) * 0.3 + (n2(y * 1.4 - x * 0.2) - 0.5) * 0.3 + (n3(x * 1.7 + y * 2.3) - 0.5) * 0.12;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const d = deep(x, y); if (d <= 0) continue; const below = deep(x, y + 3) <= 0; g.set(x, y, below ? "X" : deep(x, y - 2) <= 0 ? "W" : n3(x * 0.33 + y * 1.9) > 0.7 ? "U" : n3(x * 0.33 + y * 1.9) < 0.12 ? "W" : "V"); }
  for (let i = 0; i < (w * h) / 70; i++) { const x = r() * w, y = r() * h, d = deep(x, y); if (d <= 0.01 || d > 0.34) continue; for (let q = -1; q < 2; q++) for (let j = 0; j < 3 + r() * 5; j++) if (y - j > 1) g.set(x + q * (j > 2 ? 2 : 1), y - j, j > 3 ? "p" : q ? "m" : "l"); }
  g.tidy(12); g.save(name); }
}
