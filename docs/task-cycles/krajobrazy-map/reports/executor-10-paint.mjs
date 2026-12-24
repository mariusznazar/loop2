// Working painter of slice 10: writes grids of letters, which grid.mjs turns into the PNG files.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
const DIR = ".runs/executor-10/grids";
const SPRITES = "assets/sprites";
mkdirSync(DIR, { recursive: true });
const PALETTE = {
  K: "#241811", D: "#3a2618", E: "#533722", F: "#6e4a2d", G: "#8a603a", H: "#a67a4b",
  R: "#5b4530", S: "#8d7352", T: "#b99c70",           // roots
  P: "#5d5a5c", Q: "#7e7a79", O: "#a19c97",           // stones in the earth
  W: "#f3fbff", V: "#d3e2f1", U: "#bccae5", X: "#93a8cf", Y: "#b4c4e4", Z: "#aebee1",
  a: "#79b6cf", b: "#5995af", c: "#3c7289", d: "#a5d3e2", e: "#c5dfed",
  k: "#94839a", l: "#9f8ea4", m: "#a999ad", n: "#b2a3b6", o: "#cbc2d4", p: "#dcd9e7", q: "#c3b5c8",  // the far bend
};
function rng(seed) { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); }
function noise1(seed, step) { const r = rng(seed); const v = Array.from({ length: 400 }, r);
  return (x) => { const t = x / step + 50; const i = Math.floor(t); const f = t - i; const s = f * f * (3 - 2 * f); return v[i] * (1 - s) + v[i + 1] * s; }; }
class Grid {
  constructor(w, h) { this.w = w; this.h = h; this.c = Array.from({ length: h }, () => Array(w).fill(".")); }
  get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? undefined : this.c[y][x]; }
  set(x, y, k) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.c[y][x] = k; }
  save(name) {
    const used = new Set(this.c.flat().filter((k) => k !== "."));
    const text = [...Object.entries(PALETTE).filter(([k]) => used.has(k)).map(([k, v]) => `${k} ${v}`), "---", ...this.c.map((r) => r.join(""))].join("\n") + "\n";
    writeFileSync(`${DIR}/${name}.txt`, text);
    const out = execFileSync("node", [".claude/skills/loop2-scene-art/grid.mjs", "to-png", `${DIR}/${name}.txt`, `${SPRITES}/${name}.png`]).toString();
    console.log(name, out.trim().split("\n").slice(-1)[0]);
  }
}
const interp = (pts) => (x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = pts[i - 1], [c, d] = pts[i]; return b + ((d - b) * (x - a)) / (c - a); } return pts.at(-1)[1]; };

/** A hanging root: a walk downward that thins; `free` roots hang before the edge. */
function root(g, r, x, y, length, thick, lean) {
  let px = x, vx = lean; const path = [];
  for (let i = 0; i < length; i++) {
    vx += (r() - 0.5) * 0.5; vx = Math.max(-0.9, Math.min(0.9, vx * 0.93 + lean * 0.05));
    px += vx; path.push([Math.round(px), y + i, i / length]);
  }
  const wide = (t) => (thick >= 3 && t < 0.35 ? 3 : thick >= 2 && t < 0.7 ? 2 : 1);
  for (const [cx, cy, t] of path) { const w = wide(t); for (let k = -1; k <= w; k++) if (k < 0 || k >= w) { if (g.get(cx + k, cy) !== undefined && !"RST".includes(g.get(cx + k, cy))) g.set(cx + k, cy, "K"); } }
  for (const [cx, cy, t] of path) { const w = wide(t); for (let k = 0; k < w; k++) g.set(cx + k, cy, w === 1 ? (t > 0.85 ? "R" : "S") : k === w - 1 ? "T" : k === 0 ? "R" : "S"); }
  if (length > 16 && r() < 0.8) { const at = path[Math.floor(length * (0.3 + r() * 0.3))]; root(g, r, at[0], at[1], Math.floor(length * 0.4), 1, lean + (r() < 0.5 ? -0.5 : 0.5)); }
}

/**
 * A wall of bare earth standing at the left (inner edge at the right) or at the right side.
 * top: snowy lip by distance from the outer edge; edge: inner edge by row; foot: lower edge by distance.
 */
function wall(name, { w, h, side, seed, top, edge, foot, roots, stones = 6, tone = 0 }) {
  const g = new Grid(w, h); const r = rng(seed);
  const topAt = interp(top), edgeAt = interp(edge), footAt = interp(foot);
  const jag = noise1(seed + 1, 5), jag2 = noise1(seed + 2, 3), lipN = noise1(seed + 3, 6), footN = noise1(seed + 4, 7);
  const ridge = noise1(seed + 5, 9), ridge2 = noise1(seed + 6, 4), warp = noise1(seed + 7, 14), band = noise1(seed + 8, 7);
  const X = (u) => (side === "left" ? u : w - 1 - u);
  const lip = (u) => Math.round(topAt(u)) + (topAt(u) > 0 ? Math.round((lipN(u) - 0.5) * 5) : 0);
  const inner = (y) => edgeAt(y) + Math.round((jag(y) - 0.5) * 9 + (jag2(y) - 0.5) * 4);
  const ground = (u) => Math.min(h, Math.round(footAt(u) + (footN(u) - 0.5) * 3));
  const inside = (u, y) => u >= 0 && u < w && y >= 0 && y < h && u <= inner(y) && y >= lip(u) && y < ground(u);
  // Clods: flat cells of one shade each.
  const cells = []; for (let cy = -1; cy < h / 8 + 1; cy++) for (let cx = -1; cx < w / 7 + 1; cx++) cells.push([cx * 7 + r() * 7 + (cy % 2) * 3, cy * 8 + r() * 8, r()]);
  const cell = (u, y) => { let b = 1e9, b2 = 1e9, v; for (const c of cells) { const d = Math.hypot((c[0] - u) * 1.25, c[1] - y); if (d < b) { b2 = b; b = d; v = c; } else if (d < b2) b2 = d; } return { v, gap: b2 - b }; };
  const tones = "KDEFGH";
  for (let y = 0; y < h; y++) for (let u = 0; u < w; u++) {
    if (!inside(u, y)) continue;
    const x = X(u); const depth = y - lip(u); const toEdge = inner(y) - u;
    const s = (v) => ridge(v + warp(y) * 9 - y * 0.12) * 0.75 + ridge2(v + warp(y) * 9 - y * 0.12) * 0.25;
    // Light comes from the right: a face that falls to the right of the picture is lit.
    const slope = side === "left" ? s(u - 1) - s(u + 1.5) : s(u + 1) - s(u - 1.5);
    const { v: c, gap } = cell(u, y);
    let t = 3 + slope * 9 + (c[2] - 0.5) * 1.7 + tone + (band(y) - 0.5) * 1.3;
    const right = u + (side === "left" ? 1 : -1);
    if (gap < 0.9) t -= 1.1; // a crack between clods
    else if (gap < 1.9 && cell(right, y - 1).v !== c) t += 0.8;
    if (depth < 9) t -= 1.2; // the dark soil under the snow
    if (side === "left" ? toEdge < 3 : false) t += 0.9;
    if (side === "right" && toEdge < 4) t -= 0.8;
    if (ground(u) - y < 7) t -= 0.7;
    g.set(x, y, tones[Math.max(1, Math.min(5, Math.round(t)))]);
  }
  // Stones in the earth.
  for (let i = 0; i < stones; i++) { const u = 4 + r() * (w - 12), y = 16 + r() * (h - 34); const a = 2 + r() * 2.4, b = 1.4 + r() * 1.6;
    if (![[-a - 2, 0], [a + 2, 0], [0, -b - 2], [0, b + 2]].every(([p, q]) => inside(Math.round(u + p), Math.round(y + q)))) continue;
    for (let q = -5; q <= 5; q++) for (let p = -6; p <= 6; p++) { const d = (p / (a + 1)) ** 2 + (q / (b + 1)) ** 2, e = (p / a) ** 2 + (q / b) ** 2; if (e <= 1) g.set(X(Math.round(u)) + p, y + q, p + -q > a * 0.7 ? "O" : p - q < -a * 0.5 ? "P" : "Q"); else if (d <= 1) g.set(X(Math.round(u)) + p, y + q, "K"); } }
  // The outline of the bare edges.
  const solid = g.c.map((row) => row.map((k) => k !== "."));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!solid[y][x]) continue; const n = [[1, 0], [-1, 0], [0, -1]]; if (n.some(([p, q]) => { const a = x + p, b = y + q; return a >= 0 && a < w && b >= 0 && b < h && !solid[b][a]; })) g.set(x, y, "K"); }
  // Roots out of the soil under the lip and out of the face.
  for (const [u, y, length, thick, lean] of roots) root(g, r, X(u), y < 0 ? Math.max(0, lip(u)) + 3 : y, length, thick, side === "left" ? lean : -lean);
  // Snow on the lip, uneven below, and on ledges.
  const drip = noise1(seed + 9, 4);
  for (let u = 0; u < w; u++) { const l = lip(u); if (l <= 0 || !inside(u, l)) continue; const thick = inside(u + 2, l + 6) ? 3 + Math.round(drip(u) * 4) : 2; for (let k = -2; k < thick; k++) { if (l + k < 0) continue; g.set(X(u), l + k, k === thick - 1 ? "X" : k > thick - 3 ? "U" : k < 0 ? "W" : "V"); } }
  const ledges = Math.round(w * h / 1500); for (let i = 0; i < ledges; i++) { const u = 3 + r() * (w - 10), y = Math.round(18 + r() * (h - 40)), len = 4 + r() * 9; for (let k = 0; k < len; k++) { const v = Math.round(u + k), q = y + Math.round(k * 0.18); if (!inside(v, q) || !inside(v + 1, q) || "RST".includes(g.get(X(v), q))) continue; g.set(X(v), q, k < 1 || k > len - 2 ? "U" : "V"); if (k > 1 && k < len - 2) { g.set(X(v), q - 1, "W"); } g.set(X(v), q + 1, "D"); } }
  // Snow drifted against the foot.
  const drift = noise1(seed + 10, 9);
  for (let u = 0; u < w; u++) { const f = ground(u); if (!inside(u, f - 1)) continue; const high = 2 + Math.round(drift(u) * 7); for (let k = 1; k <= high; k++) g.set(X(u), f - k, k === high ? "W" : k === high - 1 ? "V" : "U"); }
  // Specks left loose by the uneven edges.
  const seen = new Set();
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (g.c[y][x] === "." || seen.has(y * w + x)) continue; const part = [], todo = a note of the author; seen.add(y * w + x);
    while (todo.length) { const [a, b] = todo.pop(); part.push([a, b]); for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = g.get(a + p, b + q); if (k === undefined || k === "." || seen.has((b + q) * w + a + p)) continue; seen.add((b + q) * w + a + p); todo.push([a + p, b + q]); } }
    if (part.length < 40) for (const [a, b] of part) g.c[b][a] = "."; }
  g.save(name);
}

const both = (name, of) => { for (const side of ["left", "right"]) wall(`${name}-${side}`, { side, ...of(side) }); };
const L = (side) => side === "left";

// The nearest cliff, cut by the upper edge of the frame.
both("ravine-wall-near", (s) => ({ w: 78, h: 120, seed: L(s) ? 11 : 47, tone: L(s) ? 0.2 : -0.5,
  top: [[0, 0], [60, 0], [66, 3], [78, 8]], edge: [[0, 72], [25, 71], [60, 64], [95, 60], [120, 60]],
  foot: [[0, 120], [30, 118], [64, 111]], stones: 7,
  roots: L(s) ? [[60, -1, 44, 3, 0.15], [68, -1, 30, 2, 0.1], [48, 10, 34, 2, -0.1], [26, 6, 40, 3, 0.1], [12, 30, 24, 2, 0.2]]
              : [[66, -1, 52, 3, 0.1], [54, -1, 26, 2, 0.2], [38, 14, 42, 3, 0.1], [17, 4, 28, 2, -0.1]] }));
// A cliff that hangs over, with the longest roots.
both("ravine-wall-hanging", (s) => ({ w: 114, h: 116, seed: L(s) ? 83 : 129, tone: L(s) ? 0.2 : -0.5,
  top: [[0, 0], [56, 0], [64, 3], [90, 5], [114, 11]], edge: [[0, 110], [14, 109], [30, 100], [52, 82], [80, 70], [116, 66]],
  foot: [[0, 116], [40, 114], [70, 107]], stones: 7,
  roots: L(s) ? [[102, 14, 56, 3, 0], [93, 22, 40, 2, 0.1], [80, -1, 38, 2, 0], [62, -1, 54, 3, 0.1], [106, 14, 30, 1, 0], [30, 8, 34, 2, 0.1]]
              : [[100, 14, 62, 3, 0], [106, 13, 36, 2, 0], [86, 24, 34, 2, 0.1], [68, -1, 46, 3, 0], [36, 4, 40, 2, 0.1]] }));
// Farther back: the lip shows.
both("ravine-wall-far", (s) => ({ w: 152, h: 100, seed: L(s) ? 211 : 257, tone: L(s) ? 0.1 : -0.5,
  top: [[0, 3], [90, 4], [124, 8], [152, 15]], edge: [[0, 148], [20, 147], [48, 140], [100, 134]],
  foot: [[0, 100], [105, 99], [138, 94]], stones: 9,
  roots: L(s) ? [[138, -1, 36, 2, 0.1], [126, -1, 48, 3, 0], [110, -1, 26, 2, 0], [143, -1, 24, 1, 0], [97, -1, 40, 2, 0.1]]
              : [[140, -1, 46, 3, 0], [130, -1, 28, 2, 0], [115, -1, 40, 2, 0.1], [98, -1, 32, 2, 0]] }));

// The next bend of the ravine, far away.
{ const w = 148, h = 58, g = new Grid(w, h), n = noise1(5, 13), n2 = noise1(6, 4), c = noise1(8, 6), c2 = noise1(9, 3);
  for (let x = 0; x < w; x++) { const t = Math.round(4 + (n(x) - 0.3) * 9 + (n2(x) - 0.5) * 3);
    for (let y = Math.max(0, t); y < h; y++) { const k = y - t; const v = c(x + y * 0.4) + c2(x - y * 0.2) * 0.5; g.set(x, y, k < 2 ? "p" : k < 4 ? "o" : k < 6 ? "k" : v > 0.95 ? "n" : v > 0.65 ? "m" : v > 0.42 ? "l" : "k"); } }
  const r = rng(77); for (let i = 0; i < 9; i++) { let x = 6 + r() * 136; const len = 7 + r() * 9; for (let y = 8; y < 8 + len; y++) { x += (r() - 0.5) * 0.9; g.set(x, y, "k"); g.set(x + 1, y, "n"); } }
  const d = noise1(21, 8); for (let x = 0; x < w; x++) { const k = 2 + Math.round(d(x) * 5); for (let j = 1; j <= k; j++) g.set(x, h - j, j === k ? "o" : "q"); }
  g.save("ravine-bend"); }

// The frozen stream, seen from above.
function stream(name, w, h, middle, width, seed) { const g = new Grid(w, h), r = rng(seed), l = noise1(seed + 1, 11), q = noise1(seed + 2, 11), s = noise1(seed + 3, 8), s2 = noise1(seed + 4, 5);
  for (let y = 0; y < h; y++) { const a = Math.round(middle(y / h) - width(y / h) / 2 + (l(y) - 0.5) * 9), b = Math.round(middle(y / h) + width(y / h) / 2 + (q(y) - 0.5) * 9);
    for (let x = a - 2; x <= b + 2; x++) { let k; if (x < a || x > b) k = (x === a - 1 || x === b + 1) ? "X" : "V"; else if (x === a || x === b) k = "c"; else if (x < a + 3) k = "b"; else { const v = s(x * 0.7 + y * 0.25) + s2(y * 0.5 - x * 0.15) * 0.6; k = v > 1.12 ? "e" : v > 0.95 ? "d" : v < 0.45 ? "b" : "a"; } if (x > 0 && x < w - 1) g.set(x, y, k); } }
  const ice = (x, y) => "abde".includes(g.get(Math.round(x), Math.round(y)) ?? "?");
  for (let i = 0; i < h / 13; i++) { let y = (i + r()) * 13, x = middle(y / h) + (r() - 0.5) * width(y / h) * 0.7, dx = r() < 0.5 ? 1 : -1, dy = (r() - 0.5) * 1.2; const len = 8 + r() * 14; for (let k = 0; k < len; k++) { if (ice(x, y)) g.set(x, y, "W"); if (ice(x, y + 1)) g.set(x, y + 1, "b"); x += dx; y += dy; if (r() < 0.25) dy = (r() - 0.5) * 1.6; } }
  // Snow blown over the ice.
  for (let i = 0; i < h / 22; i++) { const y = (i + r()) * 22, x = middle(y / h) + (r() - 0.5) * width(y / h), a = 4 + r() * 6, b = 1.5 + r() * 2; for (let q2 = -4; q2 <= 4; q2++) for (let p = -11; p <= 11; p++) if ((p / a) ** 2 + (q2 / b) ** 2 <= 1 && ice(x + p, y + q2)) g.set(x + p, y + q2, q2 > b * 0.4 ? "U" : "V"); }
  g.save(name); }
stream("ravine-stream", 112, 190, (t) => 56 + Math.sin(t * 7.4 + 0.6) * 22, (t) => 38 * Math.min(1, 0.12 + t * 5), 31);

// A slide of earth at the foot of a wall, drawn at half its size beside the character: clods under snow.
{ const w = 38, h = 19, g = new Grid(w, h);
  const clods = [[9, 14, 6, 5], [29, 15, 6, 4], [19, 10, 8, 8], [13, 9, 5, 5], [25, 11, 6, 6], [34, 16, 3, 2.6], [4, 16.4, 3, 2.4], [18, 15, 7, 4.4]];
  for (const [cx, cy, a, b] of clods) for (let y = 0; y < h - 1; y++) for (let x = 0; x < w; x++) { const p = (x - cx) / a, q = (y - cy) / b, d = p * p + q * q; if (d > 1) continue; const v = p * 0.6 - q * 0.9; g.set(x, y, d > 0.72 ? "K" : v > 0.45 ? "G" : v > 0 ? "F" : v > -0.4 ? "E" : "D"); }
  const n = noise1(12, 3);
  for (let x = 2; x < w - 2; x++) { let y = 0; while (y < h && g.get(x, y) === ".") y++; if (y > h - 5) continue; const k = 2 + Math.round(n(x) * 3); for (let j = 0; j < k; j++) g.set(x, y + j, j === k - 1 ? "X" : j === 0 ? "W" : "V"); }
  for (let x = 0; x < w; x++) { const k = 1 + Math.round(n(x + 60) * 2.4); for (let j = 0; j < k; j++) if (g.get(x, h - 2 - j) !== "." || j === 0 && x > 3 && x < w - 3) g.set(x, h - 1 - j, j === k - 1 ? "V" : "U"); if (g.get(x, h - 2) !== "." && g.get(x, h - 1) === ".") g.set(x, h - 1, "U"); }
  const r = rng(5); root(g, r, 27, 7, 9, 1, 0.7); root(g, r, 10, 8, 8, 1, -0.4);
  g.save("ravine-slide"); }

// The snow of the bottom.
{ const g = new Grid(32, 32), r = rng(19); for (const row of g.c) row.fill("U");
  for (let i = 0; i < 17; i++) { const y = Math.floor(r() * 32), x = Math.floor(r() * 32), len = 3 + Math.floor(r() * 8), k = r() < 0.75 ? "Y" : "Z"; for (let j = 0; j < len; j++) g.c[(y + (j > len * 0.6 ? 1 : 0)) % 32][(x + j) % 32] = k; }
  g.save("ravine-ground"); }
