// Working painter of slice 17: writes grids of letters, which grid.mjs turns into the PNG files.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const DIR = ".runs/executor-17/grids", SPRITES = "assets/sprites";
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
  // rock, dark to light
  N: "#20222b", O: "#363a46", P: "#505563", Q: "#6c717e", R: "#898e99", S: "#a9adb5",
  // bone, dark to light
  l: "#4a3d3a", m: "#8d7d6c", n: "#c9bba0", o: "#ece2c9",
  // cut wood, dark to light
  u: "#7a4a26", v: "#a96f3a", w: "#cf9a58", x: "#e8c084", y: "#f4dbab",
  // bark of the felled spruces, dark to light
  a: "#24191a", b: "#3d2a26", c: "#573c31", d: "#74523f", e: "#927058",
  // trodden snow, dark to light
  f: "#7f93bb", g: "#a3b3d3", h: "#b0bedb",
  // sawdust
  i: "#b98f56", j: "#d2ae76", k: "#e3c995",
  // the far wall of the clearcut
  q: "#4f6675", r: "#5d7582", s: "#6e8792", t: "#8299a3",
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
    while (this.c.at(-1).every((k) => k === ".")) this.c.pop();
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


const line = (a, b, put) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2) + 1; for (let i = 0; i <= n; i++) put(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, i / n); };
const curve = (a, b, c, put) => { let last = a; for (let i = 1; i <= 24; i++) { const t = i / 24, p = [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k]); line(last, p, (x, y) => put(x, y, t)); last = p; } };
/** Puts a dark pixel on every empty neighbour of the drawing. */
function outline(g, key) { const old = g.c.map((r) => [...r]); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (old[y][x] === "." && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([p, q]) => (old[y + q]?.[x + p] ?? ".") !== ".")) g.c[y][x] = key; }
/** Snow gathered at the foot, over the lowest pixels of each column. */
function footSnow(g, seed, high = 4, least = 1) { const n = noise1(seed, 5); for (let x = 0; x < g.w; x++) { let y = g.h - 1; while (y > g.h - 12 && g.c[y][x] === ".") y--; if (y <= g.h - 12) continue; const k = least + Math.round(n(x) * high); for (let j = 0; j <= k; j++) g.set(x, y - j, j === k ? "W" : j === k - 1 ? "V" : "U"); } }
/** Snow lying on what looks up: the first filled pixels of a column from above. */
function topSnow(g, seed, { from, to, thick, share = 1, limit = g.h }) { const n = noise1(seed, 4), gap = noise1(seed + 1, 6); for (let x = from; x <= to; x++) { let y = 0; while (y < g.h && g.c[y][x] === ".") y++; if (y >= limit || gap(x) > share) continue; const k = 1 + Math.round(n(x) * thick); for (let j = -1; j < k; j++) g.set(x, y + j, j === k - 1 ? "X" : j > k * 0.55 ? "V" : "W"); } }

/** A rock of facets, lit from the right, under a cap of snow. */
function rock(name, { w, h, seed, edge, facets, thick }) {
  const g = new Grid(w, h), r = rng(seed), rough = noise1(seed + 1, 3), grain = noise1(seed + 2, 2), wave = noise1(seed + 5, 7);
  const cells = facets.map(([x, y, tone]) => [x, y, tone, r() * 9]);
  const inside = (x, y) => { let odd = false; for (let i = 0, j = edge.length - 1; i < edge.length; j = i++) { const [a, b] = edge[i], [c, d] = edge[j]; if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a) odd = !odd; } return odd; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!inside(x + (rough(y) - 0.5) * 3, y + (rough(x + 200) - 0.5) * 2.4)) continue;
    let q = 1e9, q2 = 1e9, own, next; const px = x + (wave(y) - 0.5) * 5, py = y + (wave(x + 90) - 0.5) * 5;
    for (const c of cells) { const d = Math.hypot(c[0] - px, (c[1] - py) * 1.15); if (d < q) { q2 = q; next = own; q = d; own = c; } else if (d < q2) { q2 = d; next = c; } }
    let tone = own[2] + (grain(x * 0.9 + y * 2.3 + own[3]) - 0.5) * 1.25 - (y / h) * 0.5;
    if (q2 - q < 1.1) tone = Math.min(tone, next[2]) - 1.3; else if (q2 - q < 2.6 && own[2] > next[2]) tone += 0.8;
    g.set(x, y, "NOPQRS"[clamp(Math.round(tone), 1, 5)]);
  }
  for (const [a, b, c] of [[0.3, 0.45, 9], [0.62, 0.6, 11], [0.48, 0.75, 7]]) { let x = w * a, y = h * b; for (let i = 0; i < c; i++) { g.set(x, y, "N"); if (i % 3) g.set(x + 1, y, "R"); y += 1; x += r() < 0.5 ? (r() - 0.4) * 2 : 0; } }
  outline(g, "N"); topSnow(g, seed + 7, { from: 0, to: w - 1, thick, limit: h * 0.55 });
  // Ledges that hold snow.
  for (let i = 0; i < facets.length; i++) { const [x, y, t] = facets[i]; if (t < 3.4 || y < h * 0.3 || i % 2) continue; for (let j = -4; j < 5; j++) if (g.get(x + j, y - 4) !== "." && g.get(x + j, y - 6) !== ".") { g.set(x + j, y - 4 + Math.round(Math.abs(j) / 4), "V"); if (Math.abs(j) < 3) g.set(x + j, y - 5, "W"); } }
  footSnow(g, seed + 9, 5, 2); g.tidy(20); g.save(name);
}

/** A cut face: rings in pale wood inside a rim of bark; `dim` in the shade. */
function face(g, cx, cy, rx, ry, seed, dim = false) { const r = rng(seed), ox = (r() - 0.5) * rx * 0.3, oy = (r() - 0.5) * ry * 0.3, split = r() * 6.28;
  for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) { const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d > 1.04) continue;
    if (d > 0.84) { g.set(x, y, x - cx + (cy - y) > rx * 0.7 && !dim ? "d" : "b"); continue; }
    const e = Math.hypot((x - cx - ox) / rx, (y - cy - oy) / ry), ring = Math.floor(e * Math.min(8, Math.max(rx, ry)) * 0.62 + 0.3);
    let k = e < 0.16 ? "u" : ring % 2 ? "w" : "x"; if (!dim && k === "x" && x - cx - (y - cy) > rx * 0.35) k = "y"; if (dim) k = k === "w" ? "v" : k === "x" ? "w" : k;
    const a = Math.atan2((y - cy) / ry, (x - cx) / rx); if (e > 0.1 && e < 0.7 && Math.abs(a - split + 3.14) < 0.16) k = "u"; g.set(x, y, k); } }

/** A lying trunk from one end to the other, the cut face at the end nearer to the eye. */
function log(name, { w, h, seed, far, near, radius, thin = 0.86, snow = 3, knots = [] }) {
  const g = new Grid(w, h), plate = noise1(seed, 3), long = noise1(seed + 1, 9), left = near[0] < far[0], span = Math.abs(near[0] - far[0]);
  for (let i = 0; i <= span; i++) { const t = i / span, x = Math.round(far[0] + (near[0] - far[0]) * t), cy = far[1] + (near[1] - far[1]) * t, R = radius * (thin + (1 - thin) * t) * Math.sqrt(1 - Math.max(0, 1 - (i + 1) / 6) ** 2);
    for (let y = Math.round(cy - R); y <= Math.round(cy + R); y++) { const v = (y - cy) / R, row = Math.round(Math.asin(clamp(v, -1, 1)) * 3.1), own = plate(x * 0.55 + row * 23), seam = plate(x * 0.55 + 0.6 + row * 23);
      let tone = 2.5 - v * 1.7 + (own - 0.5) * 2.4 + (long(x + row * 40) - 0.5); if (Math.abs(own - seam) > 0.2) tone -= 1; if (v > 0.72) tone = 0.6; g.set(x, y, "abcde"[clamp(Math.round(tone), 0, 4)]); } }
  for (const [t, side, len] of knots) { const x = far[0] + (near[0] - far[0]) * t, cy = far[1] + (near[1] - far[1]) * t; for (let i = 0; i < len; i++) for (let j = -2; j <= 2; j++) g.set(x + j + i * side, cy - radius * 0.8 - i, Math.abs(j) === 2 ? "a" : i === len - 1 ? "x" : j > 0 ? "d" : "c"); }
  outline(g, "a"); topSnow(g, seed + 5, { from: Math.min(near[0], far[0]) - 1, to: Math.max(near[0], far[0]) - (left ? 0 : 1), thick: snow, share: 0.74 });
  face(g, near[0], near[1], radius * 0.56, radius, seed + 4, left);
  footSnow(g, seed + 6, 3, 0); g.tidy(10); g.save(name);
}

/** A stump: the cut on top, bark down to spreading roots. */
function stump(name, { w, h, seed, rx, ry, top, hinge }) {
  const g = new Grid(w, h), n = noise1(seed, 2.2), toe = noise1(seed + 1, 4), cx = w / 2, cy = top + ry, bottom = h - 2;
  for (let y = Math.round(cy); y <= bottom; y++) { const t = (y - cy) / (bottom - cy), wide = rx + t ** 2.6 * (w / 2 - 2 - rx);
    for (let x = Math.round(cx - wide); x <= cx + wide; x++) { const u = (x - cx) / wide; if (y > bottom - toe(x) * 5 * Math.abs(u) ** 0.5 - (Math.abs(u) > 0.9 ? 2 : 0)) continue; const a = Math.asin(clamp(u, -1, 1)) * 6;
      const own = n(a * 1.6 + 30); let tone = 2 + u * 1.4 + (own - 0.5) * 3 - (u > 0.8 ? 1 : 0) - (t > 0.75 ? 0.5 : 0); if (y < cy + ry * Math.sqrt(1 - Math.min(1, ((x - cx) / rx) ** 2)) + 2) tone = 0.8; g.set(x, y, "abcde"[clamp(Math.round(tone), 0, 4)]); } }
  outline(g, "a"); face(g, cx, cy, rx, ry, seed + 3);
  // The strip of wood torn when the tree fell.
  for (let i = 0; i < hinge; i++) { const x = cx - rx * 0.45 + i, high = 2 + Math.round(n(i * 1.7) * 6); for (let j = 0; j < high; j++) g.set(x, cy - ry * 0.5 - j, j === high - 1 ? "u" : i % 2 ? "x" : "w"); g.set(x, cy - ry * 0.5 - high, "a"); }
  for (let x = Math.round(cx - rx * 0.9); x < cx - rx * 0.1; x++) { const k = Math.round(n(x + 60) * ry * 0.8); for (let j = 0; j <= k; j++) if (g.get(x, Math.round(cy + ry * 0.1 + j)) !== ".") g.set(x, cy + ry * 0.1 + j, j === k ? "Y" : "W"); }
  footSnow(g, seed + 6, 4, 1); g.tidy(10); g.save(name);
}

/** A stack of trunks seen from their cut ends, held by two stakes. */
function stack(name, { w, h, seed, rows, R }) {
  const g = new Grid(w, h), r = rng(seed), base = h - 3 - R, step = R * 1.76;
  for (const s of [-1, 1]) { const x = w / 2 + s * (rows[0] * R + 2.4); for (let y = h - 3; y > h - 34; y--) for (let j = -1; j <= 1; j++) g.set(x + j + s * (h - y) * 0.05, y, j < 0 ? "a" : j ? "d" : "c"); }
  for (let y = 0; y < rows.length; y++) for (let i = 0; i < rows[y]; i++) { const cx = w / 2 + (i - (rows[y] - 1) / 2) * R * 2.02 + (r() - 0.5) * 0.8, cy = base - y * step + (r() - 0.5) * 0.8, q = R * (0.93 + r() * 0.1); face(g, cx, cy, q, q, seed + y * 9 + i, false); }
  // Dark between the trunks.
  for (let y = 1; y < h - 3; y++) { const a = g.c[y].findIndex((k) => k !== "."), b = w - 1 - [...g.c[y]].reverse().findIndex((k) => k !== "."); if (a >= 0) for (let x = a; x <= b; x++) { if (g.c[y][x] !== ".") continue; let up = false; for (let q = y - 1; q >= Math.max(0, y - R); q--) if (g.c[q][x] !== ".") up = true; if (up) g.c[y][x] = "a"; } }
  outline(g, "a"); topSnow(g, seed + 5, { from: 5, to: w - 6, thick: 4, share: 0.9, limit: h * 0.75 }); footSnow(g, seed + 6, 4, 2); g.tidy(10); g.save(name);
}

/** Walls of spruces far away: rows of tops over one another, the farthest palest. */
function wall(name, { w, h, rows, seed, foot }) { const g = new Grid(w, h), r = rng(seed), low = noise1(seed + 9, 9);
  for (let y = foot.from; y < h; y++) for (let x = 0; x < w; x++) g.c[y][x] = y < foot.from + 2 + low(x) * 5 ? foot.tones[1] : foot.tones[0];
  rows.forEach(({ step, tones, topAt, half, snow }, at) => { let i = 0; for (let x = -6; x < w + 8; x += step * (0.7 + r() * 0.6)) { const top = clamp(Math.round(topAt(x) + (r() - 0.5) * 9), 1, h - 11); if (top < h - 10) spruce(g, { cx: Math.round(x), top, bottom: h + at * 3, half: half * (0.8 + r() * 0.4) * Math.min(1, (h - top) / 30), tones, seed: seed * 10 + at * 400 + i * 7, snow, stem: 1 }); i++; } });
  for (let x = 0; x < w; x++) { const k = 1 + Math.round(low(x + 90) * 2); for (let j = 0; j < k; j++) g.c[h - 1 - j][x] = j === k - 1 ? "Y" : "X"; }
  g.save(name); }

/** Patches that run in no direction. */
const patchy = (seed, step) => { const a = noise1(seed, step), b = noise1(seed + 11, step), c = noise1(seed + 23, step); return (x, y) => clamp(0.5 + (a(x * 0.9 + y * 0.35) + b(y * 0.7 - x * 0.55) + c(y * 0.5 + 90 - x * 0.05) - 1.5) * 0.75, 0, 1); };
const blobs = (w, h, seed, a, b, lobes) => { const r = rng(seed), all = a note of the author; for (let i = 0; i < lobes; i++) { const s = (i / lobes) * 6.283 + r(); all.push([w / 2 + Math.cos(s) * a * 0.6, h / 2 + Math.sin(s) * b * 0.55, a * (0.28 + r() * 0.2), b * (0.4 + r() * 0.25)]); }
  const n = noise1(seed + 1, 5), n2 = noise1(seed + 2, 4), n3 = noise1(seed + 3, 3); return (x, y) => Math.max(...all.map(([p, q, c, d]) => 1 - Math.hypot((x - p) / c, (y - q) / d))) + (n(x + y * 0.3) - 0.5) * 0.3 + (n2(y * 1.4 - x * 0.2) - 0.5) * 0.3 + (n3(x * 1.7 + y * 2.3) - 0.5) * 0.12; };
/** A paw pressed into the snow, drawn as long as the low angle of the eye needs: a pad, four toes, a lit rim. */
function paw(g, cx, cy) { const oval = (x, y, a, b) => { for (let q = -b; q <= b; q++) for (let p = -a; p <= a; p++) if ((p / (a + 0.3)) ** 2 + (q / (b + 0.3)) ** 2 <= 1) g.set(x + p, y + q, "f"); for (let p = -a; p <= a; p++) { const q = Math.round(b * Math.sqrt(1 - (p / (a + 0.5)) ** 2)); for (let j = 1; j < 4; j++) g.set(x + p, y + q + j, "W"); } };
  oval(cx, cy + 9, 4, 7); oval(cx - 5, cy - 6, 1, 5); oval(cx - 2, cy - 13, 1, 5); oval(cx + 2, cy - 13, 1, 5); oval(cx + 5, cy - 6, 1, 5); }

const what = process.argv[2] ?? "all";
if (what !== "clearcut") {
  rock("pack-boulder", { w: 74, h: 62, seed: 91, thick: 6,
    edge: [[3, 61], [2, 47], [7, 33], [11, 22], [20, 11], [31, 5], [43, 3], [53, 7], [61, 17], [66, 30], [71, 43], [72, 61]],
    facets: [[12, 38, 1.6], [10, 54, 1.4], [22, 22, 2.4], [26, 40, 2.1], [24, 56, 1.7], [36, 12, 3.4], [40, 28, 3.3], [39, 47, 2.6], [40, 60, 2], [53, 18, 4.4], [55, 35, 4], [54, 52, 3.1], [66, 40, 4.6], [67, 56, 3.5]] });

  { const w = 34, h = 86, g = new Grid(w, h), way = noise1(301, 24), n = noise1(302, 3), rough = noise1(303, 4); // a dead tree, its top broken off
    const mid = (y) => 16 + (way(y) - 0.5) * 6, wide = (y) => 2.6 + (y / h) * 2.6 + Math.exp(-(h - y) / 5) * 3;
    for (let y = 9; y < h; y++) { const c = mid(y), a = wide(y); for (let x = Math.round(c - a); x <= Math.round(c + a); x++) { const u = (x - c) / a; if (y < 9 + n(x * 2) * 11) continue; g.set(x, y, "abcde"[clamp(Math.round(2 + u * 1.5 + (n(x * 3 + Math.floor(y / 5) * 1.7 + rough(y)) - 0.5) * 3), 0, 4)]); } }
    for (const [y, s, l, d] of [[26, 1, 12, 0.7], [38, -1, 13, 0.55], [50, 1, 8, 0.3], [20, -1, 7, 0.9], [60, -1, 6, 0.2]]) line([mid(y) + s * wide(y) * 0.6, y], [mid(y) + s * (wide(y) + l), y - l * d], (x, yy, t) => { g.set(x, yy, s > 0 ? "d" : "c"); if (t < 0.6) g.set(x, yy + 1, "b"); });
    outline(g, "a"); topSnow(g, 311, { from: 0, to: w - 1, thick: 1, share: 0.85, limit: 62 }); footSnow(g, 313, 5, 2); g.tidy(8); g.save("pack-snag"); }
  { const w = 44, h = 66, g = new Grid(w, h); spruce(g, { cx: 22, top: 0, bottom: h, half: 19, tones: "ABCDE", seed: 517, snow: 0.72 }); for (let x = 17; x <= 27; x++) { g.set(x, h - 1, "U"); if (Math.abs(x - 22) < 4) g.set(x, h - 2, "V"); } g.tidy(20); g.save("pack-spruce"); }

  // The ribs of a large animal: a spine along the snow and the ribs standing up from it.
  { const w = 50, h = 27, g = new Grid(w, h);
    for (let i = 0; i < 7; i++) { const x = 9 + i * 5, high = [13, 17, 20, 20, 18, 14, 9][i]; curve([x, 22], [x - 6, 22 - high * 0.75], [x + 4, 22 - high], (a, b, t) => { g.set(a, b, t > 0.8 ? "n" : "o"); g.set(a + 1, b, "n"); if (t < 0.45) g.set(a - 1, b, "m"); }); }
    for (let x = 3; x < 46; x++) { const y = 21 - Math.round(Math.sin(((x - 3) / 43) * 3.14) * 1.4); g.set(x, y, "o"); g.set(x, y + 1, "n"); if (x % 3 === 0) g.set(x, y - 1, "o"); }
    outline(g, "l"); footSnow(g, 77, 2, 1); g.save("pack-ribs"); }
  // The skull of a deer with its antlers, lying on the snow.
  { const w = 38, h = 32, g = new Grid(w, h);
    const horn = (a, b, c) => curve(a, b, c, (x, y, t) => { g.set(x, y, "n"); if (t < 0.7) g.set(x + 1, y, "o"); });
    horn([14, 20], [2, 14], [7, 3]); horn([7, 13], [2, 12], [2, 8]); horn([6, 9], [11, 8], [12, 4]); horn([17, 19], [27, 14], [23, 2]); horn([23, 12], [29, 12], [30, 7]); horn([24, 8], [19, 7], [18, 3]);
    const skull = ["....#####......", "..#########....", ".############..", ".####  ########", ".####  ########", "..############.", "...####.#.#.#..", "....##........."];
    skull.forEach((s, y) => [...s].forEach((k, x) => { if (k === "#") g.set(11 + x, 19 + y, y < 2 ? "o" : y < 5 ? (x > 9 ? "o" : "n") : "m"); if (k === " ") g.set(11 + x, 19 + y, "l"); }));
    outline(g, "l"); footSnow(g, 79, 2, 1); g.save("pack-skull"); }
  // A heap of gnawed long bones, each a shaft between two knobbed ends.
  { const w = 46, h = 17, g = new Grid(w, h);
    const bone = (p, q) => { const along = Math.atan2(q[1] - p[1], q[0] - p[0]), nx = -Math.sin(along), ny = Math.cos(along);
      const under = new Grid(w, h); line(p, q, (x, y) => { under.set(x, y, "o"); under.set(x, y + 1, "n"); });
      for (const e of [p, q]) for (const s of [-1, 1]) { const x = e[0] + nx * s * 1.4, y = e[1] + ny * s * 1.4; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) under.set(x + i, y + j, j ? "n" : "o"); }
      outline(under, "l"); under.c.forEach((row, y) => row.forEach((k, x) => { if (k !== ".") g.c[y][x] = k; })); };
    bone([14, 4], [41, 11]); bone([5, 11], [30, 7]); bone([20, 13], [35, 14]); footSnow(g, 83, 1, 0); g.save("pack-bones"); }
  for (const [name, w, h, steps] of [["pack-tracks", 40, 150, [[10, 128], [27, 100], [12, 72], [29, 44], [14, 19]]], ["pack-tracks-across", 130, 96, [[12, 76], [32, 58], [50, 68], [70, 44], [88, 54], [106, 24], [121, 36]]]]) { const g = new Grid(w, h); for (const [x, y] of steps) paw(g, x, y); g.save(name); }
  // Snow trodden down to a hard, dull floor.
  for (const [name, w, h, seed, a, b] of [["pack-trodden-broad", 190, 120, 141, 92, 54], ["pack-trodden-small", 110, 70, 157, 52, 30]]) { const g = new Grid(w, h), r = rng(seed), deep = blobs(w, h, seed, a, b, 8), n = patchy(seed + 4, 7);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const d = deep(x, y); if (d <= 0) continue; g.set(x, y, deep(x, y - 5) <= 0 ? "f" : deep(x, y + 5) <= 0 ? "W" : n(x, y) > 0.6 ? "h" : n(x, y) < 0.3 ? "X" : "g"); }
    for (let i = 0; i < (w * h) / 330; i++) { const x = Math.round(r() * w), y = Math.round(r() * h); if (deep(x, y) < 0.12) continue; for (let q = 0; q < 9; q++) for (let p = -2; p <= 2; p++) if (Math.abs(p) < 2 || (q > 1 && q < 7)) g.set(x + p, y + q, q > 6 ? "V" : "f"); }
    g.tidy(20); g.save(name); }
  { const g = new Grid(32, 32), r = rng(733); for (const row of g.c) row.fill("U"); const dot = (x, y, k) => { g.c[(y + 64) % 32][(x + 64) % 32] = k; };
    for (let i = 0; i < 13; i++) { const x = Math.floor(r() * 32), y = Math.floor(r() * 32), w = 2 + Math.floor(r() * 3), h = 3 + Math.floor(r() * 3); for (let q = 0; q < h; q++) for (let p = 0; p < w; p++) dot(x + p, y + q, q < 1 ? "Z" : "h"); for (let p = 0; p < w; p++) dot(x + p, y + h, "V"); }
    g.save("pack-ground"); }
  { const swell = noise1(811, 55), swell2 = noise1(823, 40), dip = (x) => 12 * Math.exp(-(((x - 176) / 70) ** 2));
    wall("pack-wall", { w: 336, h: 66, seed: 83, foot: { from: 44, tones: "FG" }, rows: [{ step: 15, tones: "JKLM", topAt: (x) => 6 + swell(x) * 10 + dip(x), half: 15, snow: 0.5 }, { step: 19, tones: "FGHI", topAt: (x) => 18 + swell2(x) * 16 + dip(x), half: 17, snow: 0.5 }] }); }
}
if (what !== "pack") {
  stump("clearcut-stump-broad", { w: 44, h: 27, seed: 205, rx: 14, ry: 5.4, top: 6, hinge: 8 });
  stump("clearcut-stump-high", { w: 30, h: 31, seed: 219, rx: 9, ry: 3.8, top: 7, hinge: 6 });
  log("clearcut-log-right", { w: 104, h: 32, seed: 231, far: [8, 12], near: [93, 19], radius: 9.4, knots: [[0.3, 1, 5], [0.62, -1, 4]] });
  log("clearcut-log-left", { w: 84, h: 34, seed: 247, far: [77, 12], near: [11, 21], radius: 10, knots: a note of the author });
  stack("clearcut-stack", { w: 78, h: 54, seed: 263, rows: [5, 4, 3, 2], R: 6.8 });
  { const g = new Grid(32, 32), r = rng(977); for (const row of g.c) row.fill("U"); for (let i = 0; i < 9; i++) { const y = Math.floor(r() * 32), x = Math.floor(r() * 32), len = 2 + Math.floor(r() * 7); for (let j = 0; j < len; j++) g.c[(y + (j > len / 2 ? 1 : 0)) % 32][(x + j) % 32] = "Y"; }
    for (let i = 0; i < 20; i++) { const y = Math.floor(r() * 32), x = Math.floor(r() * 32), k = r() < 0.6 ? "k" : "j"; g.c[y][x] = k; if (r() < 0.5) g.c[(y + 1) % 32][x] = k; if (r() < 0.4) g.c[y][(x + 1) % 32] = k; } g.save("clearcut-ground"); }
  for (const [name, w, h, seed, a, b] of [["clearcut-sawdust-broad", 150, 96, 171, 70, 42], ["clearcut-sawdust-small", 84, 60, 187, 38, 25]]) { const g = new Grid(w, h), r = rng(seed), deep = blobs(w, h, seed, a, b, 7), n = patchy(seed + 4, 6);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const d = deep(x, y); if (d <= 0) { if (d > -0.35 && r() < 0.05) { g.set(x, y, "k"); g.set(x, y + 1, "k"); } continue; } const v = n(x, y) + d * 0.6; if (d < 0.2 && r() > 0.35 + d * 3) continue; g.set(x, y, v > 0.92 ? "i" : v > 0.55 ? "j" : "k"); }
    for (let i = 0; i < 26; i++) { const x = Math.round(r() * w), y = Math.round(r() * h); if (deep(x, y) < 0.05) continue; for (let q = 0; q < 4; q++) for (let p = 0; p < 3; p++) g.set(x + p, y + q, q > 2 ? "u" : "y"); }
    g.save(name); }
  for (const [name, at, seed] of [["clearcut-wall-right", 206, 97], ["clearcut-wall-left", 118, 113]]) { const swell = noise1(seed * 9, 50), gap = (x) => 26 * Math.exp(-(((x - at) / 30) ** 4));
    wall(name, { w: 336, h: 46, seed, foot: { from: 36, tones: "qr" }, rows: [{ step: 10, tones: "rstt", topAt: (x) => 3 + swell(x) * 9 + gap(x), half: 9, snow: 0.35 }, { step: 12, tones: "qrst", topAt: (x) => 12 + swell(x + 130) * 10 + gap(x) * 0.8, half: 10, snow: 0.4 }] }); }
}
