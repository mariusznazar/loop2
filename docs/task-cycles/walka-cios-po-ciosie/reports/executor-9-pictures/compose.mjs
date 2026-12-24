// Composes the grids of the two sheets of a fight: the pictures of the spells and the signs of the
// lasting effects. Run as `node compose.mjs OUTDIR`; `grid.mjs to-png` makes the PNG files of them.
import { writeFileSync } from "node:fs";

const COLOURS = {
  // spark
  a: "#47290c", b: "#b0821a", c: "#dcb83a", d: "#efdc7a",
  // wind
  e: "#33425e", f: "#64799c", g: "#8fa5c6", h: "#6b4a2a",
  // ember
  i: "#5a1512", j: "#a92a1a", k: "#dc5a20", l: "#f0923a",
  // ice
  m: "#1f466e", n: "#4a86bb", o: "#7db4dc", p: "#a8d3ec",
  // flashes
  q: "#fffbe6", r: "#ffe681", s: "#ffb52e", t: "#f7fbff", u: "#cfe6ff", v: "#6fa9e8",
  w: "#ff7a1f", x: "#c8f6ff",
  // stun
  y: "#4b2f63", z: "#9a6fc0", A: "#cfa8ea",
};

/** A cell to draw into; a pixel outside it is an error, so that nothing is cut off unseen. */
function cell(width, height) {
  const rows = Array.from({ length: height }, () => Array(width).fill("."));
  const c = {
    rows,
    dot(px, py, k) {
      const x = Math.round(px), y = Math.round(py);
      if (rows[y]?.[x] === undefined) throw new Error(`pixel ${x},${y} outside`);
      rows[y][x] = k;
      return c;
    },
    line(x0, y0, x1, y1, k, thick = 1) {
      const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1));
      for (let i = 0; i <= n; i++)
        for (let t = 0; t < thick; t++)
          c.dot(x0 + ((x1 - x0) * i) / n, Math.round(y0 + ((y1 - y0) * i) / n) + t, k);
      return c;
    },
    path(points, k, thick = 1) {
      for (let i = 1; i < points.length; i++) c.line(...points[i - 1], ...points[i], k, thick);
      return c;
    },
    /** Filled rows: [y, x0, x1]. */
    spans(k, ...list) {
      for (const [y, x0, x1] of list) for (let x = x0; x <= x1; x++) c.dot(x, y, k);
      return c;
    },
    art(x, y, ...art) {
      art.forEach((row, j) => [...row].forEach((k, i) => k !== "." && c.dot(x + i, y + j, k)));
      return c;
    },
    disc(cx, cy, r, k) {
      for (let y = Math.floor(cy - r); y <= cy + r; y++)
        for (let x = Math.floor(cx - r); x <= cx + r; x++)
          if ((x - cx) ** 2 + (y - cy) ** 2 <= r * r + 0.3) c.dot(x, y, k);
      return c;
    },
    /** Every empty pixel beside a filled one, not across a corner, becomes the outline. */
    outline(k) {
      const filled = rows.map((row) => row.map((v) => v !== "."));
      const beside = [ [1, 0], [-1, 0], [0, 1], [0, -1] ];
      rows.forEach((row, y) => row.forEach((v, x) => {
        if (v === "." && beside.some(([dx, dy]) => filled[y + dy]?.[x + dx])) row[x] = k;
      }));
      return c;
    },
  };
  return c;
}

const S = () => cell(48, 40);
const DIAGONALS = [ [1, 1], [1, -1], [-1, 1], [-1, -1] ];

// ---- spark: a jagged thread with a four-pointed head
const star = (c, x, y, n, k, core) => {
  for (let i = -n; i <= n; i++) c.dot(x + i, y, k).dot(x, y + i, k);
  for (const [dx, dy] of DIAGONALS) c.dot(x + dx, y + dy, k);
  return c.dot(x, y, core);
};
const bolt = (points) => {
  const c = S().path(points, "b", 2).path(points, "d", 1);
  const [x, y] = points.at(-1);
  return star(c, x, y, 5, "c", "d").outline("a");
};
const spark = [
  star(S(), 24, 20, 4, "c", "d").dot(18, 15, "b").dot(29, 26, "b").outline("a"),
  bolt([ [6, 24], [13, 17], [16, 24], [24, 15], [28, 23], [37, 18] ]),
  bolt([ [6, 16], [14, 23], [18, 15], [25, 24], [29, 17], [37, 21] ]),
  S().path([ [17, 13], [20, 17] ], "c", 2).path([ [31, 13], [28, 17] ], "c", 2)
    .path([ [14, 23], [18, 21] ], "b", 2).path([ [34, 23], [30, 21] ], "b", 2)
    .path([ [24, 25], [24, 28] ], "c", 1).dot(24, 10, "d").dot(12, 17, "d").dot(36, 17, "d").outline("a"),
];
const rays = (c, x, y, long, short, k) => {
  for (let i = 0; i <= long; i++) c.dot(x + i, y, k).dot(x - i, y, k).dot(x, y + i, k).dot(x, y - i, k);
  for (let i = 0; i <= short; i++) for (const [dx, dy] of DIAGONALS) c.dot(x + dx * i, y + dy * i, k);
  return c;
};
const burst = () => {
  const c = S();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6, near = 8, far = i % 3 === 0 ? 17 : 13;
    c.line(24 + near * Math.cos(a), 20 + near * Math.sin(a), 24 + far * Math.cos(a), 20 + far * Math.sin(a), "r", 2);
  }
  return c.outline("s");
};
const sparkFlash = [
  rays(S(), 24, 20, 17, 11, "r").disc(24, 20, 8, "r").disc(24, 20, 5, "q").outline("s"),
  burst(),
];

// ---- gust: long strokes that end in a curl, with torn leaves in them
const stroke = (c, x0, x1, y, r, up) => {
  c.line(x0, y, x1, y, "g", 2);
  c.line(x0, y, x0 + 5, y, "f", 2);
  const s = up ? -1 : 1, cy = y + s * r;
  for (let a = 0; a <= 1.45 * Math.PI; a += 0.08) {
    const q = r * (1 - a / 9);
    c.dot(x1 + q * Math.sin(a), cy - s * q * Math.cos(a), "g");
  }
  return c;
};
const leaves = (c, ...at) => at.reduce((all, [x, y]) => all.spans("h", [y, x, x + 1]), c);
const gust = [
  leaves(stroke(stroke(S(), 14, 26, 18, 4, true), 10, 22, 25, 3, false), [30, 25]).outline("e"),
  leaves(stroke(stroke(stroke(S(), 4, 30, 17, 5, true), 9, 37, 22, 4, false), 3, 19, 28, 3, false), [40, 14], [30, 33]).outline("e"),
  leaves(stroke(stroke(stroke(S(), 12, 37, 16, 5, true), 3, 34, 22, 5, false), 13, 23, 28, 3, false), [24, 9], [43, 26]).outline("e"),
  leaves(stroke(stroke(S(), 25, 38, 16, 4, true), 20, 35, 23, 4, false), [15, 19], [28, 31]).outline("e"),
];
const crescent = (x, r, thick) => {
  const c = S();
  for (let y = 2; y <= 37; y++) {
    const dy = y - 20, h = r * r - dy * dy;
    if (h < 0) continue;
    const front = x + Math.sqrt(h), w = Math.max(1, thick * Math.sqrt(1 - (dy / r) ** 2));
    for (let i = 0; i < w; i++) c.dot(front - i, y, i < w * 0.55 ? "t" : "u");
  }
  return c;
};
const gustFlash = [
  crescent(12, 14, 11).line(4, 15, 12, 15, "u", 2).line(2, 22, 14, 22, "t", 2).outline("v"),
  crescent(27, 17, 7).line(4, 12, 24, 12, "u").line(8, 19, 32, 19, "t", 2).line(4, 27, 26, 27, "u").outline("v"),
];

// ---- gale: a funnel of rings, wide above and narrow at the ground, turning
const BANDS = [ [6, 20, 4], [13, 16, 3], [20, 12, 3], [27, 8, 2], [33, 5, 2] ];
const FULL = 2 * Math.PI;
const funnel = (phase) => {
  const c = S();
  BANDS.forEach(([y, rx, ry], i) => {
    const turn = phase * (Math.PI / 2) + i * 0.9;
    for (let a = 0; a < FULL; a += 0.03) {
      const gap = (((a - turn) % FULL) + FULL) % FULL;
      const back = Math.sin(a) < 0;
      if (gap < (back ? 2.2 : 0.7)) continue;
      const x = 24 + rx * Math.cos(a), yy = y + ry * Math.sin(a);
      c.dot(x, yy, back ? "f" : "g");
      if (!back) c.dot(x, yy + 1, gap > 4 ? "g" : "f");
    }
  });
  const bits = [ [44, 17], [6, 24], [40, 27], [10, 14] ];
  return leaves(c, bits[phase], bits[(phase + 2) % 4]).outline("e");
};
const gale = [0, 1, 2, 3].map(funnel);
const ring = (rx, ry, thick) => {
  const c = S();
  for (let y = 1; y < 39; y++) for (let x = 1; x < 47; x++) {
    const outer = Math.hypot((x - 24) / rx, (y - 20) / ry);
    const inner = Math.hypot((x - 24) / (rx - thick), (y - 20) / (ry - thick));
    if (outer <= 1 && inner >= 1) c.dot(x, y, inner < 1.25 ? "t" : "u");
  }
  return c;
};
const galeFlash = [ring(15, 11, 6).outline("v"), ring(22, 17, 3).outline("v")];

// ---- ember: a ball of fire with a tail of tongues, which bursts into standing flames
const BALL = ["..jjjj..", ".jkkkkj.", "jkkllkkj", "jkllllkj", "jkllllkj", "jkkllkkj", ".jkkkkj.", "..jjjj.."];
/** A flame up to 9 wide, whose foot stands at x,y and whose tip leans by `lean`. */
const flame = (c, x, y, height, lean) => {
  for (let i = 0; i < height; i++) {
    const t = i / height;
    const half = t < 0.25 ? 3 + 4 * t : 4 * (1 - (t - 0.25) / 0.75) ** 1.25;
    const mid = x + lean * 3 * Math.sin(t * 4.5) * t;
    for (let d = -Math.round(half); d <= Math.round(half); d++)
      c.dot(mid + d, y - i, Math.abs(d) <= half - 2 && t < 0.6 ? "l" : Math.abs(d) <= half - 1 ? "k" : "j");
  }
  return c;
};
const flames = (c, ...list) => list.reduce((all, one) => flame(all, ...one), c);
const ember = [
  S().art(21, 17, "..jj..", ".jkkj.", "jkllkj", "jkllkj", ".jkkj.", "..jj..").dot(24, 13, "k").dot(20, 11, "j").dot(28, 12, "j").outline("i"),
  flames(S(), [21, 18, 7, -0.6], [27, 18, 7, 0.6], [24, 17, 10, 0.3]).art(20, 15, ...BALL).outline("i"),
  flames(S(), [15, 19, 7, -1], [20, 17, 9, -1], [17, 21, 5, -1]).art(20, 15, ...BALL).outline("i"),
  flames(S(), [14, 34, 11, -0.6], [34, 34, 13, 0.6], [24, 34, 19, 0.5]).outline("i"),
  flames(S(), [14, 34, 14, 0.5], [34, 34, 10, -0.6], [24, 34, 16, -0.6]).outline("i"),
];
const tongues = (heights, reach) => {
  const c = S();
  heights.forEach((h, i) => {
    const x = 24 + (i - (heights.length - 1) / 2) * reach;
    for (let j = 0; j < h; j++) {
      const half = Math.round(4 * (1 - j / h) + 0.4);
      for (let d = -half; d <= half; d++)
        c.dot(x + d + (x - 24) * 0.012 * j, 35 - j, Math.abs(d) < half - 1 && j < h * 0.7 ? "q" : "r");
    }
  });
  return c;
};
const emberFlash = [
  tongues([13, 22, 31, 22, 13], 7).outline("w"),
  tongues([9, 17, 11, 25, 11, 17, 9], 6).outline("w"),
];

// ---- frost: spikes of ice that grow out of the ground
const spike = (c, x, height, lean, y = 37, wide = 3) => {
  for (let j = 0; j < height; j++) {
    const half = Math.round(wide * (1 - j / height));
    for (let d = -half; d <= half; d++) c.dot(x + d + lean * j, y - j, d < 0 ? "p" : d === 0 ? "o" : "n");
  }
  return c;
};
const spikes = (c, ...list) => list.reduce((all, one) => spike(all, ...one), c);
const rime = (x0, x1) => S().spans("o", [37, x0, x1]).spans("n", [38, x0 + 2, x1 - 2]);
const frost = [
  spikes(rime(14, 32), [20, 6, 0.3], [27, 5, 0.3]).outline("m"),
  spikes(rime(8, 38), [14, 9, 0.35], [32, 9, 0.4], [24, 14, 0.25]).outline("m"),
  spikes(rime(4, 42), [9, 9, -0.35], [36, 13, 0.4], [16, 17, -0.2], [30, 20, 0.2], [23, 27, 0]).outline("m"),
  spikes(rime(4, 42), [9, 7, -0.35], [36, 10, 0.4], [16, 13, -0.2], [30, 15, 0.2], [23, 20, 0]).outline("m"),
];
const flake = (r, branch) => {
  const c = S();
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 3, dx = Math.cos(a), dy = Math.sin(a);
    c.line(24, 20, 24 + r * dx, 20 + r * dy, "t", 2);
    for (const side of [-1, 1]) {
      const b = a + side * 0.9, bx = 24 + r * 0.55 * dx, by = 20 + r * 0.55 * dy;
      c.line(bx, by, bx + branch * Math.cos(b), by + branch * Math.sin(b), "x", 1);
    }
  }
  return c;
};
const frostFlash = [flake(12, 4).disc(24, 20, 4, "t").outline("v"), flake(17, 6).outline("v")];

// ---- the signs
const G = () => cell(28, 16);
const STAR = ["...y...", "..yAy..", ".yyAyy.", "yAAAAAy", ".yyAyy.", "..yAy..", "...y..."];
/** Three small stars on a flat ring over the head, going round; those behind lie under the ring. */
const daze = (phase) => {
  const c = G();
  const stars = [0, 1, 2].map((i) => ((i + phase / 4) * FULL) / 3);
  const put = (a) => c.art(Math.round(13.5 + 9.5 * Math.cos(a)) - 3, Math.round(7.5 + 3.5 * Math.sin(a)) - 3, ...STAR);
  stars.filter((a) => Math.sin(a) < -0.01).forEach(put);
  for (let a = 0; a < FULL; a += 0.05)
    if (Math.sin(a) > 0 || c.rows[Math.round(7.5 + 3 * Math.sin(a))][Math.round(13.5 + 9.5 * Math.cos(a))] === ".")
      c.dot(13.5 + 9.5 * Math.cos(a), 7.5 + 3 * Math.sin(a), Math.sin(a) > 0 ? "z" : "y");
  stars.filter((a) => Math.sin(a) >= -0.01).forEach(put);
  return c;
};
const FLAMES = [
  ["...k....", "...kk...", "k..kkk..", "kk.klk.k", "klkkllkk", "kllllllk", ".klllllk", "..klllk."],
  ["....k...", "...kk..k", "..kkk.kk", "k.klkkkk", "kkkllklk", "kllllllk", "klllllk.", ".klllk.."],
  ["..k.....", "..kk..k.", ".kkkk.kk", ".klkkkkk", "kkllklk.", "kllllllk", ".kllllk.", "..klllk."],
];
/** One tall flame between two low ones; a low one is a flame without its top. */
const burning = (a, b, d) => {
  const c = G();
  c.art(1, 9, ...FLAMES[a].slice(2));
  c.art(18, 9, ...FLAMES[b].slice(2));
  c.art(9, 4, "....j...", "...jj...", ...FLAMES[d]).art(9, 14, "..kkkk..");
  return c.outline("i");
};
const icy = (glint) => {
  const c = G().spans("o", [13, 2, 25]).spans("n", [14, 4, 23]);
  for (const [x, h, lean] of [ [5, 6, -0.3], [22, 7, 0.3], [10, 9, 0], [17, 8, 0] ]) spike(c, x, h, lean, 13, 2);
  const [x, y] = [ [10, 8], [17, 9], [5, 11] ][glint];
  return c.dot(x, y, "x").dot(x, y + 1, "x").outline("m");
};
const signs = [
  ...[0, 1, 2, 3].map(daze),
  burning(1, 0, 2), burning(2, 1, 0), burning(0, 2, 1),
  ...[0, 1, 2].map(icy),
];

const spells = { spark, sparkFlash, gust, gustFlash, gale, galeFlash, ember, emberFlash, frost, frostFlash };
let at = 0;
for (const [name, group] of Object.entries(spells)) {
  console.log(name, at, "to", at + group.length - 1);
  at += group.length;
}

const sheet = (cells) => {
  const rows = cells[0].rows.map((_, y) => cells.map((c) => c.rows[y].join("")).join(""));
  const used = Object.entries(COLOURS).filter(([k]) => rows.some((row) => row.includes(k)));
  return [...used.map(([k, colour]) => `${k} ${colour}`), "---", ...rows, ""].join("\n");
};
writeFileSync(`${process.argv[2]}/fight-spells.txt`, sheet(Object.values(spells).flat()));
writeFileSync(`${process.argv[2]}/fight-signs.txt`, sheet(signs));
