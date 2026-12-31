// Draws the two versions of the region picture of Martwa strefa: node draw.mjs <a|b> <out.png>
import { writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
const [, , version, out] = process.argv;
const W = 672, H = 100;
const data = Buffer.alloc(W * H * 4);
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const wrap = (x) => ((x % W) + W) % W;
const put = (x, y, c) => {
  x = Math.round(x); y = Math.round(y);
  if (y < 0 || y >= H) return;
  data.set([...rgb(c), 255], (y * W + wrap(x)) * 4);
};
let s = 7;
const seed = (n) => { s = n; };
const rnd = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const between = (a, b) => a + rnd() * (b - a);

// The cracked ash: plates around points, periodic sideways, flattened as seen from above and in front.
const horizon = version === "b" ? 40 : 0;
function ground() {
  seed(version === "b" ? 21 : 11);
  const points = [];
  let y = horizon - 6;
  while (y < H + 12) {
    const depth = version === "b" ? 0.35 + 0.9 * Math.max(0, (y - horizon) / (H - horizon)) : 1;
    const n = Math.round(W / (17 * depth));
    const shift = rnd();
    for (let i = 0; i < n; i++)
      points.push({ x: ((i + shift + between(-0.33, 0.33)) * W) / n, y: y + between(-3, 3) * depth, d: depth, tone: rnd() });
    y += 10 * depth;
  }
  for (let y = horizon; y < H; y++)
    for (let x = 0; x < W; x++) {
      let a = 1e9, b = 1e9, near = null;
      for (const p of points) {
        let dx = Math.abs(x - wrap(p.x)); dx = Math.min(dx, W - dx);
        const dy = (y - p.y) * 1.6;
        if (Math.abs(dy) > 40 || dx > 40) continue;
        const d = Math.hypot(dx, dy) / p.d;
        if (d < a) { b = a; a = d; near = p; } else if (d < b) b = d;
      }
      const edge = (b - a) * near.d;
      let c = near.tone < 0.3 ? "#958e89" : near.tone < 0.75 ? "#98918c" : "#9b948f";
      if (edge < 1.05) c = "#77706c";
      else if (edge < 2.3 && y < near.y) c = "#a39c97";
      else if (rnd() < 0.025) c = "#8b8480";
      put(x, y, c);
    }
}

// A gaping crack along a line of points: dark inside, its far wall lit, a light lip on the near edge.
function crack(line, width) {
  const points = [line[0]];
  for (let i = 0; i < line.length - 1; i++) {
    const [x0, y0, w0] = line[i], [x1, y1, w1] = line[i + 1];
    const parts = Math.max(1, Math.round(Math.abs(x1 - x0) / 6));
    for (let k = 1; k <= parts; k++) {
      const t = k / parts, last = k === parts ? 0 : 1;
      points.push([x0 + (x1 - x0) * t + last * between(-1.5, 1.5), y0 + (y1 - y0) * t + last * between(-1.8, 1.8), w0 + (w1 - w0) * t]);
      if (width > 3 && last && rnd() < 0.3) {
        const [x, y, w] = points.at(-1), up = rnd() < 0.5 ? -1 : 1, out = between(-7, 7);
        if (w > 0.35) crack([[x, y + (up * w * width) / 2, 0.6], [x + out / 2, y + up * (w * width / 2 + 3), 0.4], [x + out, y + up * (w * width / 2 + 6), 0]], 2);
      }
    }
  }
  const col = new Map();
  let phase = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0, w0] = points[i], [x1, y1, w1] = points[i + 1];
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      if (k % 3 === 0) phase = between(-0.8, 0.8);
      const x = Math.round(x0 + (x1 - x0) * t), y = y0 + (y1 - y0) * t + phase;
      const w = Math.max(0.5, (w0 + (w1 - w0) * t) * width + phase * 0.5);
      const top = Math.round(y - w / 2), bottom = Math.round(y + w / 2);
      const old = col.get(x);
      col.set(x, old ? [Math.min(old[0], top), Math.max(old[1], bottom)] : [top, bottom]);
    }
  }
  for (const [x, [top, bottom]] of col) {
    const h = bottom - top;
    for (let y = top; y <= bottom; y++)
      put(x, y, h >= 4 && y === top ? "#7a736f" : h >= 4 && y === top + 1 ? "#5a504d" : h >= 6 && y === top + 2 ? "#3c3433" : "#120f12");
    put(x, bottom + 1, h >= 2 ? "#c0b9b2" : "#aca59f");
  }
}

// What stands is drawn into a layer of its own, so that its outline goes round the whole of it.
function thing(draw) {
  const px = new Map();
  const twigs = new Map();
  const set = (x, y, c, twig) => (twig ? twigs : px).set(`${Math.round(x)},${Math.round(y)}`, c);
  draw(set);
  const edge = [];
  for (const key of px.keys()) {
    const [x, y] = key.split(",").map(Number);
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]])
      if (!px.has(`${x + i},${y + j}`)) edge.push([x + i, y + j]);
  }
  for (const [key, c] of twigs) { const [x, y] = key.split(",").map(Number); put(x, y, c); }
  for (const [x, y] of edge) put(x, y, "#0b0a0e");
  for (const [key, c] of px) { const [x, y] = key.split(",").map(Number); put(x, y, c); }
}

// A limb through points [x, y, width], lit from the right; bark in broken strokes along it.
function limb(set, points) {
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0, w0] = points[i], [x1, y1, w1] = points[i + 1];
    const upright = Math.abs(y1 - y0) >= Math.abs(x1 - x0);
    const steps = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
    for (let k = 0; k <= steps; k++) {
      const t = k / steps, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
      const w = Math.max(1, Math.round(w0 + (w1 - w0) * t));
      const from = Math.round((upright ? x : y) - w / 2);
      for (let q = 0; q < w; q++) {
        const share = upright ? (q + 0.5) / w : 1 - (q + 0.5) / w;
        let c = w === 1 ? "#0b0a0e" : w === 2 ? (q ? "#393339" : "#151318") : share < 0.25 ? "#151318" : share < 0.5 ? "#252127" : share < 0.72 ? "#393339" : share < 0.88 ? "#544c51" : "#7a7072";
        if (w > 3) {
          const run = Math.floor((k + q * 5) / 6);
          const h = ((run * 37 + q * 71 + Math.round(x0) * 13) % 17);
          if (h < 3) c = "#151318"; else if (h === 5 && share > 0.4) c = "#544c51"; else if (h === 6 && share > 0.55) c = "#a29b96"; else if (h === 8 && share > 0.55) c = "#857c7a";
        }
        if (upright) set(from + q, y, c, w < 3); else set(x, from + q, c, w < 3);
      }
    }
  }
}
function splinters(set, x, y, w) {
  for (let q = 0; q < w; q++) {
    const h = [6, 1, 3, 8, 2, 5, 1, 7, 2][(q + Math.round(x)) % 9];
    for (let j = 0; j < h; j++) set(Math.round(x - w / 2) + q, y - j, j > h - 4 ? "#0b0a0e" : q > w * 0.6 ? "#544c51" : "#252127", true);
  }
}
function ash(x, y, w) {
  for (let i = -w; i <= w; i++) {
    const h = Math.round(2.6 * Math.sqrt(1 - (i / (w + 0.5)) ** 2) + (rnd() - 0.4));
    for (let j = 0; j <= h; j++) put(x + i, y + 1 - j, j === h ? "#b3aca6" : rnd() < 0.3 ? "#8f8884" : "#a29b96");
    put(x + i, y + 2, "#77706c");
  }
}
// `parts` are limbs and splinters in the thing's own place, x from its foot, y up from it.
function dead(x, y, parts, foot, scale = 1) {
  thing((set) => {
    for (const part of parts)
      if (part.top) splinters(set, x + part.top[0] * scale, Math.round(y - part.top[1] * scale), Math.round(part.top[2] * scale));
      else limb(set, part.map(([i, j, w]) => [x + i * scale, y - j * scale, w * scale]));
  });
  ash(x, y, foot);
}
const TALL = [
  [[-3, 26, 2], [-9, 30, 2], [-13, 36, 1], [-13, 41, 1]], [[3, 32, 2], [9, 36, 1.6], [13, 43, 1]], [[9, 36, 1], [15, 37, 1]],
  [[-2, 40, 2], [-7, 46, 1], [-7, 51, 1]], [[2, 17, 2], [7, 20, 1], [10, 19, 1]],
  [[0, 0, 10], [0, 6, 8], [1, 28, 7], [0, 50, 5]], { top: [0, 50, 5] },
];
const FORKED = [
  [[-7, 28, 2], [-15, 27, 1.6], [-20, 31, 1]], [[-10, 36, 2], [-16, 42, 1], [-16, 47, 1]], [[9, 31, 2], [17, 32, 1.6], [21, 37, 1]], [[12, 40, 2], [19, 45, 1], [20, 50, 1]],
  [[-1, 18, 6], [-6, 27, 5], [-11, 41, 4], [-11, 49, 3]], [[1, 18, 6], [7, 28, 5], [12, 42, 4], [13, 48, 3]],
  [[0, 0, 11], [0, 5, 9], [0, 20, 9]], { top: [-11, 48, 3] }, { top: [13, 47, 3] },
];
const LEANING = [
  [[7, 20, 2], [1, 26, 1.6], [-2, 32, 1]], [[12, 31, 2], [19, 32, 1.6], [24, 37, 1]], [[15, 38, 2], [11, 45, 1], [12, 49, 1]],
  [[0, 0, 9], [3, 8, 7], [10, 26, 6], [17, 42, 4]], { top: [17, 42, 4] },
];
const THIN = [
  [[0, 15, 1.6], [-6, 20, 1], [-7, 25, 1]], [[1, 21, 1.6], [7, 26, 1], [8, 31, 1]], [[0, 27, 1], [-4, 32, 1]],
  [[0, 0, 5], [0, 5, 4], [1, 20, 3], [0, 34, 2]],
];
const STUMP = [[[0, 0, 13], [0, 3, 11], [0, 8, 10]], { top: [0, 9, 10] }, [[-5, 3, 2], [-10, 0, 2]], [[5, 3, 2], [11, 0, 2]]];
function fallen(x, y) {
  thing((set) => {
    limb(set, [[x - 14, y - 8, 2], [x - 17, y - 14, 1], [x - 15, y - 18, 1]]);
    limb(set, [[x + 8, y - 8, 2], [x + 13, y - 14, 1], [x + 19, y - 15, 1]]);
    limb(set, [[x - 26, y - 4, 9], [x, y - 5, 8], [x + 24, y - 4, 6], [x + 29, y - 4, 3]]);
    for (const [i, j, c] of [[-26, -6, "#7a7072"], [-26, -4, "#544c51"], [-26, -2, "#393339"], [-25, -4, "#151318"]]) set(x + i, y + j, c);
  });
  for (let i = -30; i <= 30; i++) { put(x + i, y + 1, rnd() < 0.6 ? "#a29b96" : "#b3aca6"); if (rnd() < 0.5) put(x + i, y, "#8f8884"); put(x + i, y + 2, "#77706c"); }
}
function chips(list) {
  for (const [x, y] of list) for (let i = 0; i < 7; i++) { put(x + i, y - (i >> 1), i > 4 ? "#0b0a0e" : "#393339"); if (i < 5) put(x + i, y + 1 - (i >> 1), "#0b0a0e"); }
}

function sky() {
  for (let y = 0; y < horizon; y++) for (let x = 0; x < W; x++) put(x, y, "#b9a7bd");
}
// The hills of ash and the poles of the burnt forest, paler with distance.
function far() {
  seed(5);
  const wave = (x, a, b, c) => Math.sin((x * a * 2 * Math.PI) / W + c) * b;
  const line = (x) => Math.round(horizon - 9 - wave(x, 3, 3, 1) - wave(x, 7, 2, 2));
  const front = (x) => Math.round(horizon - 3 - wave(x, 4, 2, 4) - wave(x, 9, 1.4, 0.5));
  const pole = (x, foot, h, c) => {
    for (let j = 0; j < h; j++) put(x + (j > h * 0.6 ? Math.round(h / 24) : 0), foot - j, c);
    if (h > 9) {
      const side = rnd() < 0.5 ? 1 : -1, at = Math.round(h * between(0.45, 0.75));
      put(x + side, foot - at, c); put(x + 2 * side, foot - at - 1, c); put(x + 3 * side, foot - at - 2, c);
      if (rnd() < 0.6) { put(x - side, foot - at - 3, c); put(x - 2 * side, foot - at - 4, c); }
    }
  };
  for (let x = 0; x < W; x += Math.round(between(4, 13))) pole(x, line(x) + 1, Math.round(between(6, 17)), "#a192a2");
  for (let x = 0; x < W; x++) for (let y = line(x); y < horizon; y++) put(x, y, "#a69ca4");
  for (let x = 2; x < W; x += Math.round(between(8, 24))) pole(x, front(x) + 1, Math.round(between(10, 24)), "#7f737c");
  for (let x = 0; x < W; x++) for (let y = front(x); y < horizon + 1; y++) put(x, y, y === front(x) ? "#a39c97" : "#98918c");
}

if (version === "a") {
  ground();
  seed(4);
  crack([[118, 40, 0], [130, 37, 0.5], [146, 41, 1], [170, 38, 1], [188, 42, 0.6], [206, 39, 0]], 7);
  crack([[150, 41, 0.6], [146, 50, 0.3], [139, 56, 0]], 6);
  crack([[296, 84, 0], [318, 80, 0.5], [340, 85, 1], [372, 82, 1], [398, 87, 0.7], [420, 83, 0.4], [440, 86, 0]], 8);
  crack([[362, 83, 0.6], [370, 72, 0.4], [366, 64, 0]], 6);
  crack([[494, 34, 0], [508, 37, 0.6], [528, 33, 0.9], [548, 37, 0.5], [562, 35, 0]], 6);
  crack([[618, 88, 0], [640, 84, 0.7], [664, 88, 1], [686, 85, 0.7], [712, 89, 0]], 7);
  chips([[88, 62], [232, 34], [258, 70], [430, 50], [470, 78], [590, 60], [28, 70], [340, 40]]);
  dead(38, 51, FORKED, 13);
  dead(98, 34, THIN, 7);
  dead(232, 52, TALL, 11);
  dead(276, 31, STUMP, 12);
  dead(330, 45, LEANING, 10);
  dead(398, 38, THIN, 7);
  dead(462, 53, FORKED, 13, 0.95);
  fallen(566, 24);
  dead(626, 53, TALL, 11);
  dead(196, 90, STUMP, 12);
  dead(538, 95, LEANING, 10, 0.85);
  dead(92, 97, THIN, 7);
} else {
  sky(); far(); ground();
  seed(9);
  crack([[84, 74, 0], [104, 71, 0.5], [130, 76, 1], [166, 73, 1], [196, 78, 0.7], [224, 74, 0]], 8);
  crack([[150, 74, 0.6], [142, 84, 0.4], [146, 93, 0]], 6);
  crack([[300, 57, 0], [318, 55, 0.7], [342, 58, 0.9], [366, 56, 0]], 4);
  crack([[388, 88, 0], [412, 84, 0.6], [446, 90, 1], [482, 87, 0.9], [512, 91, 0.4], [530, 88, 0]], 9);
  crack([[566, 62, 0], [588, 60, 0.7], [612, 63, 0.8], [634, 61, 0]], 5);
  chips([[70, 88], [262, 80], [352, 74], [560, 82], [20, 66], [648, 80]]);
  dead(40, 58, FORKED, 13, 1.08);
  dead(112, 50, STUMP, 11, 0.8);
  dead(192, 57, LEANING, 10, 1.1);
  dead(264, 60, TALL, 11, 1.1);
  dead(392, 57, FORKED, 13);
  dead(470, 53, THIN, 7);
  fallen(540, 58);
  dead(652, 61, TALL, 11, 1.1);
}
writePicture(out, { width: W, height: H, data });
