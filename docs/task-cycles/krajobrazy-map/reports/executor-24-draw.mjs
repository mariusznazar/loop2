import { writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const out = process.argv[2];
const hexes = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
function rng(seed) { let s = seed * 7919 + 13; return () => ((s = (s * 48271) % 2147483647) / 2147483647); }
class Pic {
  constructor(w, h, seed) { this.w = w; this.h = h; this.p = Array.from({ length: h }, () => Array(w).fill(null)); this.r = rng(seed); for (let i = 0; i < 5; i++) this.r(); }
  set(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[y][x] = c; }
  get(x, y) { return this.p[y]?.[x] ?? null; }
  outline(pick) {
    const add = [];
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
      if (this.p[y][x]) continue;
      const n = [this.get(x, y + 1), this.get(x, y - 1), this.get(x - 1, y), this.get(x + 1, y)].filter(Boolean);
      if (n.length) add.push([x, y, pick(n)]);
    }
    for (const [x, y, c] of add) this.p[y][x] = c;
  }
  save(dir, name) {
    // the lone specks go: a pixel with no neighbour is noise
    const data = new Uint8Array(this.w * this.h * 4);
    this.p.forEach((row, y) => row.forEach((c, x) => {
      if (!c) return;
      let near = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if ((i || j) && this.get(x + i, y + j)) near++;
      if (near) data.set([...hexes(c), 255], (y * this.w + x) * 4);
    }));
    writePicture(`${out}/${dir}/${name}.png`, { width: this.w, height: this.h, data });
  }
  // A limb through points, thick at its start and thin at its end; the shades run across it.
  limb(pts, t0, t1, shades) {
    const seg = []; let len = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push([len, l]); len += l; }
    for (let i = 1; i < pts.length; i++) { const [from, l] = seg[i - 1]; const n = Math.ceil(l * 2);
      for (let k = 0; k <= n; k++) {
        const f = k / n, x = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, y = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f;
        const t = Math.max(1, Math.round(t0 + (t1 - t0) * ((from + l * f) / len)));
        const flat = Math.abs(pts[i][0] - pts[i - 1][0]) > Math.abs(pts[i][1] - pts[i - 1][1]);
        for (let j = 0; j < t; j++) {
          // Upright, the shades run from the middle to both sides, since the layout mirrors some trees.
          const side = Math.min(j, t - 1 - j);
          const c = shades[t === 1 ? 1 : flat ? Math.min(shades.length - 1, Math.floor((j * shades.length) / t)) : Math.min(shades.length - 1, t < 4 ? side + 1 : side)];
          if (flat) this.set(x, y - (t >> 1) + j, shades[shades.length - 1 - shades.indexOf(c)] ?? c); else this.set(Math.floor(x - t / 2 + 0.5) + j, y, c);
        }
      } }
  }
}

/* ---------- a: old spruces bent under pillows of snow ---------- */
const A = { out: "#132422", g: ["#16393a", "#1d504a", "#2a6b58"], s: ["#7f9ac6", "#bccde9", "#f4f8ff"], so: "#4d668f", t: ["#2c1e1d", "#4c332a", "#6d4a38"] };
const isSnow = (c) => A.s.includes(c);
function pillow(pic, cx, cy, rx, ry, snowTo) {
  const lump = Array.from({ length: 40 }, () => pic.r());
  for (let y = Math.floor(cy - ry); y <= cy + ry + 3; y++) for (let x = Math.ceil(cx - rx); x <= cx + rx; x++) {
    const u = (x - cx) / rx, v = (y - cy) / ry;
    const k = Math.floor((x - cx + rx) / 2);
    const low = Math.sqrt(Math.max(0, 1 - u * u)) + (Math.floor(x + cx * 3) % 3 === 0 ? 0.35 : 0) * (1 - u * u);
    const high = -Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.6));
    if (v < high || v > low) continue;
    const edge = snowTo + (lump[k % 40] - 0.5) * 0.55 + 0.25 * Math.abs(u);
    let c;
    if (v < edge) c = v > edge - 1.4 / ry ? A.s[0] : v < edge - 2.6 / ry - 0.1 && v < 0.05 ? A.s[2] : A.s[1];
    else c = v > low - 1.1 / ry ? A.out : v > low - 2.4 / ry ? A.g[0] : (x + y) % 5 === 0 ? A.g[2] : A.g[1];
    pic.set(x, y, c);
  }
}
function pillowTree(name, w, h, seed, tiers, { trunk = 5, tip = 0 } = {}) {
  const pic = new Pic(w, h, seed), c = (w - 1) / 2;
  pic.limb([[c, h - 1], [c, h - 12]], trunk, trunk - 1, A.t);
  // The dark inside of the tree, so that no tier floats.
  for (let y = 4; y < tiers[0][0]; y++) {
    const i = tiers.findIndex((t) => t[0] < y), a = tiers[i] ?? tiers.at(-1), half = i < 0 ? 0.5 : Math.max(1, a[1] * 0.55), sh = a[4] ?? 0;
    for (let x = Math.round(c + sh - half); x <= c + sh + half; x++) pic.set(x, y, Math.abs(x - c - sh) < half * 0.5 ? A.g[0] : A.out);
  }
  for (const [y, hw, ry, snow, sh = 0] of tiers) {
    const n = Math.max(1, Math.round(hw / 4.2)), step = n > 1 ? 2 / (n - 1) : 0;
    const us = n === 1 ? [0] : Array.from({ length: n }, (_, i) => -1 + i * step);
    us.sort((a, b) => Math.abs(b) - Math.abs(a));
    for (const u of us) {
      const rx = n === 1 ? hw : Math.max(3, (hw / n) * 1.55);
      pillow(pic, c + sh + u * (hw - rx), y + Math.abs(u) ** 1.5 * ry * 0.9 + (pic.r() - 0.5) * 2, rx, ry * (1 - 0.15 * Math.abs(u)), snow);
    }
  }
  for (let i = 0; i < 3; i++) { pic.set(c + tip, 2 + i, i ? A.s[1] : A.s[2]); }
  pic.outline((n) => (n.every(isSnow) ? A.so : A.out));
  pic.save("a", name);
}
pillowTree("pineTall", 39, 82, 3, [[71, 18, 6.5, 0.05], [61.5, 16.3, 6.5, 0.15], [52, 14.5, 6, 0], [43.5, 12.6, 6, 0.2], [35.5, 11, 5.5, 0.05], [28, 9.6, 5.2, 0.2], [20.5, 9.2, 5.2, 0.05], [14.5, 6.3, 4.8, 0.25], [10, 4, 4.5, 0.1], [6.5, 2.2, 4, 0.4]]);
pillowTree("pineTall2", 37, 84, 8, [[73, 16, 6, 0.2], [64, 17.3, 7, 0], [54, 14.8, 6.5, 0.25], [45, 13, 6, 0, 1], [36, 11, 6, 0.25, -1], [28, 8.5, 5.5, 0.05], [21, 7, 5, 0.25, 1], [14.5, 4.6, 4.5, 0.15], [8.5, 2.6, 4.8, 0.3, 1]], { tip: 1 });
pillowTree("pineLow", 47, 48, 5, [[38, 22, 6, 0.1], [30, 18, 6, 0.2], [22.5, 13.5, 5.5, 0.05], [16, 9, 5, 0.25], [10.5, 5.5, 4.5, 0.2], [6, 2.6, 4, 0.4]], { trunk: 5 });
pillowTree("pineLow2", 43, 40, 11, [[31, 20, 6, 0.2], [23.5, 15, 5.5, 0.05, -1], [16.5, 10.5, 5.5, 0.25, 1], [11, 6, 4.5, 0.25, 2], [7, 2.1, 4.5, 0.5, 2]], { trunk: 5, tip: 2 });
// Whole trees under the snow: hardly any green, a leaning hood.
pillowTree("treeSnow", 27, 47, 21, [[39, 11.5, 6, 0.4], [32, 10.5, 6, 0.65, 1], [25, 8.6, 6, 0.55, -1], [18.5, 7, 6, 0.75], [12.5, 5, 5.5, 0.7, 1], [7.5, 3, 5, 0.9, 2]], { trunk: 3, tip: 3 });
pillowTree("saplingSnow", 17, 27, 27, [[20.5, 7, 4.5, 0.4], [15, 5.6, 4.5, 0.65, 1], [10.5, 4.2, 4.5, 0.55, 1], [6.5, 2.6, 4, 0.9, 2]], { trunk: 3, tip: 3 });

/* ---------- b: a sparse stand of old pines, bare trunks and flat crowns ---------- */
const B = { out: "#231713", g: ["#1e382d", "#2e5439", "#457045", "#6b9152"], t: ["#4a281c", "#7d4428", "#ad6a3a"], d: ["#33231f", "#59413a", "#80645a"], s: ["#9db4da", "#eef4ff"] };
function pad(pic, cx, cy, rx, ry, snow = 0.35) {
  const bumps = Array.from({ length: Math.ceil(rx / 2.2) + 1 }, (_, i, a) => [cx - rx + 2.5 + (i * (2 * rx - 5)) / 3.0001 / 1, 0]);
  const n = Math.max(2, Math.round(rx / 2.6));
  const tops = Array.from({ length: n }, (_, i) => { const u = n === 1 ? 0 : -1 + (2 * i) / (n - 1); return [cx + u * (rx - 3), cy - ry * (1 - u * u) * (0.55 + 0.5 * pic.r()), 3.1 + pic.r() * 1.2]; });
  void bumps;
  const inside = (x, y) => {
    if (Math.abs(x - cx) > rx || y > cy + 1.4 + (Math.round(x * 1.7) % 3 === 0 ? 1 : 0)) return false;
    if (((x - cx) / rx) ** 2 + ((y - cy) / (ry * 0.75)) ** 2 <= 1) return true;
    return tops.some(([a, b, r]) => (x - a) ** 2 + ((y - b) * 1.25) ** 2 <= r * r);
  };
  const cells = [];
  for (let y = Math.floor(cy - ry - 6); y <= cy + 3; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) if (inside(x, y)) cells.push([x, y]);
  for (const [x, y] of cells) {
    let depth = 0; while (inside(x, y - depth - 1) && depth < 12) depth++;
    let under = 0; while (inside(x, y + under + 1) && under < 3) under++;
    // the shade follows the tufts: the edge of one shows on the next
    const near = tops.reduce((a, t) => ((x - t[0]) ** 2 + (y - t[1]) ** 2 < (x - a[0]) ** 2 + (y - a[1]) ** 2 ? t : a));
    const e = Math.hypot(x - near[0], (y - near[1]) * 1.1) / near[2];
    let c = depth < 2 ? B.g[3] : e < 0.75 ? B.g[2] : e < 1.15 ? B.g[1] : B.g[0];
    if (under === 0) c = B.out; else if (under === 1) c = B.g[0];
    pic.set(x, y, c);
  }
  for (const [a, b, r] of tops) if (pic.r() < snow) for (let x = Math.round(a - r * 0.7); x <= a + r * 0.7; x++) {
    let y = Math.floor(cy - ry - 6); while (y < cy && !inside(x, y)) y++;
    if (y < cy) { pic.set(x, y, B.s[1]); if (Math.abs(x - a) < r * 0.45) pic.set(x, y + 1, B.s[0]); }
  }
}
function pine(name, w, h, seed, { trunk, thick, branches = [], stubs = [], pads }) {
  const pic = new Pic(w, h, seed);
  for (const b of branches) pic.limb(b, 2, 1, B.t.slice(0, 2));
  pic.limb(trunk, thick, 2, B.t);
  // Plates of the bark, darker low down.
  for (let y = 4; y < h; y++) for (let x = 0; x < w; x++) {
    const c = pic.get(x, y); if (!B.t.includes(c)) continue;
    if (y > h * 0.62 && c !== B.t[0]) pic.p[y][x] = B.d[B.t.indexOf(c)];
    if ((y * 3 + x * 5) % 13 === 0 || (y % 7 === 0 && c === B.t[1])) pic.p[y][x] = y > h * 0.62 ? B.d[0] : B.t[0];
  }
  for (const s of stubs) pic.limb(s, 1, 1, [B.d[1], B.d[1]]);
  pic.outline(() => B.out);
  const under = pic.p.map((r) => [...r]);
  const crown = new Pic(w, h, seed + 1);
  for (const p of pads) pad(crown, ...p);
  crown.outline(() => B.out);
  crown.p.forEach((row, y) => row.forEach((c, x) => { if (c) under[y][x] = c; }));
  pic.p = under;
  pic.save("b", name);
}
pine("pineTall", 39, 85, 2, { trunk: [[19, 84], [19, 60], [17, 40], [20, 22], [19, 10]], thick: 5,
  branches: [[[18, 44], [10, 38]], [[18, 36], [30, 30]], [[19, 26], [9, 23]]],
  stubs: [[[21, 58], [25, 56]], [[17, 51], [13, 50]], [[21, 67], [23, 66]]],
  pads: [[9.5, 38, 8, 4], [29, 30, 8.5, 5], [11, 25, 9.5, 5.5], [26, 22, 10, 5.5], [18, 10, 9, 5, 0.6]] });
pine("pineTall2", 37, 82, 6, { trunk: [[19, 81], [20, 62], [22, 44], [19, 28], [20, 14]], thick: 5,
  branches: [[[21, 50], [31, 45]], [[21, 40], [8, 37]], [[20, 30], [31, 24]]],
  stubs: [[[19, 60], [14, 58]], [[23, 54], [26, 55]], [[18, 70], [15, 69]]],
  pads: [[29, 43, 6, 3.5], [9, 36, 7.5, 4.5], [27, 21, 8.5, 5], [12, 25.5, 9.5, 5], [20, 11, 10.5, 5.5, 0.6]] });
pine("pineLow", 45, 45, 12, { trunk: [[22, 44], [24, 34], [19, 24], [23, 12]], thick: 4,
  branches: [[[23, 32], [35, 27]], [[20, 26], [8, 23]], [[21, 18], [31, 15]]], stubs: [[[22, 38], [18, 36]]],
  pads: [[35, 27, 8, 4], [9, 23, 8.5, 4], [31, 15, 8.5, 4.5], [19, 10, 10, 5, 0.6]] });
pine("pineLow2", 43, 38, 15, { trunk: [[21, 37], [18, 29], [23, 20], [21, 10]], thick: 4,
  branches: [[[19, 28], [8, 24]], [[22, 22], [34, 19]]], stubs: [[[20, 33], [24, 31]]],
  pads: [[8.5, 24, 7.5, 3.5], [33, 18, 8, 4.5], [18, 10, 11, 5, 0.6]] });
function bare(name, w, h, seed, limbs) {
  const pic = new Pic(w, h, seed);
  for (const [pts, t0, t1] of limbs) pic.limb(pts, t0, t1, B.d);
  const tops = [];
  for (let y = 1; y < h - 4; y++) for (let x = 0; x < w; x++) if (pic.get(x, y) && !pic.get(x, y - 1) && (pic.get(x - 1, y) || pic.get(x + 1, y) || y % 2)) tops.push([x, y]);
  pic.outline(() => B.out);
  for (const [x, y] of tops) { if (pic.r() < 0.72) { pic.set(x, y - 1, B.s[1]); if (pic.r() < 0.25) pic.set(x, y, B.s[0]); } }
  pic.save("b", name);
}
bare("treeSnow", 31, 48, 4, [
  [[[15, 47], [15, 36], [17, 27], [14, 18], [16, 8], [15, 3]], 5, 1],
  [[[15, 36], [9, 30], [5, 29], [2, 24]], 3, 1], [[[8, 30], [7, 24], [4, 19]], 2, 1],
  [[[17, 29], [22, 24], [27, 22], [28, 17]], 3, 1], [[[23, 24], [23, 17], [26, 12]], 2, 1],
  [[[14, 20], [9, 14], [9, 9]], 2, 1], [[[15, 14], [19, 9], [20, 4]], 1, 1]]);
bare("saplingSnow", 19, 30, 9, [
  [[[9, 29], [9, 21], [11, 14], [9, 7], [10, 2]], 2, 1],
  [[[9, 21], [5, 17], [3, 12]], 1, 1], [[[11, 15], [15, 11], [16, 6]], 1, 1], [[[9, 9], [6, 6], [6, 3]], 1, 1]]);

/* ---------- c: slender firs like candles, boughs that point up ---------- */
const C = { out: "#0f1d2b", g: ["#173546", "#1f4f5e", "#2d6c72", "#4a8d86"], f: ["#8fb9cf", "#e3f3fa"], t: ["#231c22", "#40333a", "#5c4b4e"] };
// A bough: a leaf with its point up and out, `lean` columns off its foot.
function flame(pic, x0, y0, len, wide, lean, frost) {
  const shape = (x, y) => {
    const f = (y0 - y) / len; if (f < 0 || f > 1) return 0;
    const mid = x0 + lean * f ** 1.4, half = wide * (f < 0.3 ? 0.65 + f * 1.15 : (1 - (f - 0.3) / 0.7) ** 0.8);
    const d = Math.abs(x - mid); return d <= half + 0.05 ? 1 + (half - d) : 0;
  };
  for (let y = Math.floor(y0 - len); y <= y0; y++) for (let x = Math.floor(x0 - wide - Math.abs(lean) - 1); x <= x0 + wide + Math.abs(lean) + 1; x++) {
    if (!shape(x, y)) continue;
    const f = (y0 - y) / len, rim = !shape(x - 1, y) || !shape(x + 1, y) || !shape(x, y - 1);
    let c = f > 0.75 ? C.g[3] : f > 0.42 ? C.g[2] : f > 0.18 ? C.g[1] : C.g[0];
    if (rim && f < 0.72) c = f < 0.4 ? C.out : C.g[0];
    if (frost && f > 0.82) c = f > 0.9 ? C.f[1] : C.f[0];
    pic.set(x, y, c);
  }
}
function candle(name, w, h, seed, stems, frost, dir = "c") {
  const pic = new Pic(w, h, seed);
  for (const { cx, top, foot, half, base = 5, len = 11, blunt = 0.72 } of stems) {
    pic.limb([[cx, foot], [cx, foot - base - 4]], 4, 3, C.t);
    const high = foot - base - top;
    pic.limb([[cx, foot - base], [cx, top + 1]], 1, 1, [C.g[2], C.g[2]]);
    const reach = (f) => half * Math.min(1, (f * 1.45) ** blunt) * (f > 0.85 ? 1 - (f - 0.85) * 1.6 : 1);
    let row = 0;
    for (let y = top + 9; y <= foot - base; y += 4.6, row++) {
      const f = (y - top) / high, r = reach(f), l = Math.min(len, 7 + f * len);
      const xs = []; for (let x = row % 2 ? 2.3 : 0; x <= Math.max(0, r - 2.2); x += 4.6) { xs.push(x); if (x) xs.push(-x); }
      if (r > 3) xs.push(r - 2.2, 2.2 - r);
      xs.sort((a, b) => Math.abs(b) - Math.abs(a));
      for (const x of xs) flame(pic, cx + x + (pic.r() - 0.5), y + (1 - Math.abs(x) / half) * 2 + pic.r() * 1.5, l * (0.85 + pic.r() * 0.3), 2.6, (x / half) * 4.5, pic.r() < frost);
    }
  }
  pic.outline((n) => (n.every((c) => C.f.includes(c)) ? "#54809b" : C.out));
  pic.save(dir, name);
}
candle("pineTall", 31, 85, 5, [{ cx: 15, top: 1, foot: 84, half: 9.8, len: 11, blunt: 0.55 }], 0.3);
candle("pineTall2", 33, 85, 14, [{ cx: 25, top: 34, foot: 82, half: 5.6, len: 8 }, { cx: 15, top: 2, foot: 84, half: 8.4, len: 11 }], 0.3);
candle("pineLow", 37, 50, 7, [{ cx: 6, top: 21, foot: 46, half: 5.4, len: 8 }, { cx: 30, top: 13, foot: 47, half: 5.8, len: 8 }, { cx: 18, top: 2, foot: 49, half: 7, len: 9 }], 0.25);
candle("pineLow2", 27, 45, 19, [{ cx: 21, top: 18, foot: 42, half: 5, len: 8 }, { cx: 12, top: 1, foot: 44, half: 6.8, len: 9 }], 0.25);
// A bare tree white with hoarfrost: a fan of thin twigs.
function hoar(name, w, h, seed, { fork, length, depth, wide }) {
  const pic = new Pic(w, h, seed), F = ["#6f9ab8", "#a5c8dc", "#d3e8f2", "#f6fcff"], c = (w - 1) / 2;
  const twigs = [];
  const grow = (x, y, angle, len, left) => {
    const bend = angle + (pic.r() - 0.5) * 0.3;
    const x1 = x + Math.sin(bend) * len, y1 = y - Math.cos(bend) * len;
    if (x1 < 1.5 || x1 > w - 2.5 || y1 < 2) return;
    twigs.push([[[x, y], [x1, y1]], left]);
    if (left === 0) return;
    const spread = 0.38 + pic.r() * 0.25;
    grow(x1, y1, bend - spread, len * 0.8, left - 1);
    grow(x1, y1, bend + spread, len * 0.8, left - 1);
    if (left > 1) grow(x1, y1, bend + (pic.r() - 0.5) * 0.2, len * 0.7, left - 1);
  };
  for (const a of [-1, -0.5, 0.1, 0.55, 1.05]) grow(c, fork - Math.abs(a) * -1.5, a * wide, length * (1 - Math.abs(a) * 0.1), depth);
  for (const [pts, left] of twigs) if (left < depth) pic.limb(pts, 1, 1, [F[1], left === 0 ? F[3] : left === 1 ? F[2] : F[1]]);
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w; x++) if (F.includes(pic.get(x, y)) && !pic.get(x, y + 1) && pic.r() < 0.6) pic.p[y][x] = F[0];
  for (const [pts, left] of twigs) if (left === depth) pic.limb(pts, 2, 1, [C.t[1], C.t[1], C.t[0]]);
  pic.limb([[c, h - 1], [c, fork]], w > 20 ? 5 : 3, w > 20 ? 3 : 2, [C.out, C.t[1], C.t[2]]);
  pic.save("c", name);
}
hoar("treeSnow", 31, 46, 3, { fork: 28, length: 6.4, depth: 4, wide: 1.1 });
hoar("saplingSnow", 19, 30, 6, { fork: 19, length: 5.2, depth: 3, wide: 1.1 });
