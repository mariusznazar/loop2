// Probe of the forest's geometry for the spec, not product code. Run from the root of the worktree:
//   node .runs/task-cycles/scena-na-three-js/reports/designer-forest-wall-probe.mjs
// Checks the conditions of decision 5 at both scales and writes pictures beside this file.
import { fileURLToPath } from "node:url";
import { readPicture, writePicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const LOOP = "(the predecessor game's repository)/public/sprites/";
const here = (name) => fileURLToPath(new URL(name, import.meta.url));
const ours = (name) => fileURLToPath(new URL("../../../../assets/sprites/" + name + ".png", import.meta.url));
const pic = {};
for (const n of ["pine_low", "pine_low2", "pine_tall", "pine_tall2", "tree_snow", "sap_snow", "ground"]) pic[n] = readPicture(LOOP + n + ".png");
for (const n of ["sticks", "berry-bush", "moss", "fire", "mage-idle", "wolf-idle"]) pic[n] = readPicture(ours(n));

const W = 336, H = 152, G = 136, HORIZON = 80, DIST = 240, TREE = 2;
const SKY = [189, 172, 194], FOG_FROM = 122, FOG_LENGTH = 330;
const depth = (line) => (DIST * (G - HORIZON)) / (line - HORIZON);
const fogAt = (line) => 1 - Math.exp(-Math.max(0, depth(line) - depth(FOG_FROM)) / FOG_LENGTH);
// The one place of far scale: the size of a tree whose foot is on this line.
const sizeAt = (mode, line) => (mode === "equal" ? 1 : (TREE * (line - HORIZON)) / (G - HORIZON));

const P1 = "pine_low", P2 = "pine_low2", A = "pine_tall", B = "pine_tall2", S = "tree_snow", Y = "sap_snow";
// picture, middle of the foot, line of the foot
const T = [
  // far
  [A, 53, 104], [B, 100, 104], [A, 145, 103], [B, 190, 103], [A, 235, 103], [B, 284, 104],
  // middle
  [A, 80, 108], [S, 108, 107], [B, 124, 109], [A, 168, 109], [B, 213, 109], [S, 288, 108],
  // near, behind the clearing
  [P1, 137, 112], [Y, 154, 112], [P2, 186, 112], [Y, 204, 112], [P1, 231, 112],
  // near, at the sides
  [B, 27, 118], [P2, 60, 114], [S, 90, 113], [A, 266, 113], [B, 308, 119],
];
const props = { moss: [40, 128, 12, 9], sticks: [80, 132, 22, 13], fire: [124, 132, 32, 32], bush: [252, 122, 29, 27] };
const CLEARING = [104, 113, 248, 136];
const SPECKS = Array.from({ length: 24 }, (_, i) => ({ x: 104 + 6 * i, y: 135 - (i % 3) * 3, rise: 12 + (i % 2) * 3 }));
const PLAQUES_FROM = [[118, 62], [270, 50]];
const box = ([n, x, l], s) => { const w = pic[n].width * s, h = pic[n].height * s; return [x - w / 2, l - h, x + w / 2, l]; };
const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
const inside = ([x, y], b) => x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3];

function draw(mode, k, { things = true, fog = true, marks = false } = {}) {
  const out = { width: W * k, height: H * k, data: new Uint8Array(W * H * k * k * 4) };
  const put = (x, y, c, f = 0) => { const o = (y * out.width + x) * 4; for (let i = 0; i < 3; i++) out.data[o + i] = Math.round(c[i] * (1 - f) + SKY[i] * f); out.data[o + 3] = 255; };
  for (let y = 0; y < out.height; y++) for (let x = 0; x < out.width; x++) {
    const l = (y + 0.5) / k, c = (x + 0.5) / k;
    if (l <= HORIZON) { put(x, y, SKY); continue; }
    const s = (l - HORIZON) / (G - HORIZON);
    const u = mode === "equal" ? c : (c - 168) / s + 168, v = mode === "equal" ? l : G - (depth(l) - DIST);
    const o = ((((Math.floor(v) % 32) + 32) % 32) * 32 + (((Math.floor(u) % 32) + 32) % 32)) * 4;
    put(x, y, pic.ground.data.subarray(o, o + 3), fog ? fogAt(l) : 0);
  }
  const owner = new Int16Array(out.width * out.height).fill(-1);
  const card = (p, b, frames, f, id, mirrored) => {
    const w = p.width / frames, sx = (b[2] - b[0]) / w, sy = (b[3] - b[1]) / p.height;
    for (let y = Math.max(0, Math.round(b[1] * k)); y < Math.min(out.height, Math.round(b[3] * k)); y++)
      for (let x = Math.max(0, Math.round(b[0] * k)); x < Math.min(out.width, Math.round(b[2] * k)); x++) {
        let px = Math.min(w - 1, Math.max(0, Math.floor(((x + 0.5) / k - b[0]) / sx)));
        const py = Math.min(p.height - 1, Math.max(0, Math.floor(((y + 0.5) / k - b[1]) / sy)));
        if (mirrored) px = w - 1 - px;
        const o = (py * p.width + px) * 4;
        if (p.data[o + 3] < 128) continue;
        put(x, y, p.data.subarray(o, o + 3), f); owner[y * out.width + x] = id;
      }
  };
  const order = T.map((t, i) => [t, i]).sort((a, b) => a[0][2] - b[0][2]);
  for (const [t, i] of order) card(pic[t[0]], box(t, sizeAt(mode, t[2])), 1, fog ? fogAt(t[2]) : 0, i, i % 2 === 1);
  const seen = T.map((t, i) => { let c = 0; for (const v of owner) if (v === i) c++; return c; });
  if (things) {
    const at = (n, x, line, frames = 1) => card(pic[n], [x, line - pic[n].height, x + pic[n].width / frames, line], frames, 0, -2);
    at("moss", 40, 128); at("sticks", 80, 132); at("berry-bush", 252, 122); at("fire", 124, 132, 4); at("wolf-idle", 186, 136); at("mage-idle", 144, 136, 4);
  }
  if (marks) {
    const dot = (x, y, c, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (Math.max(Math.abs(i), Math.abs(j)) === r || r < 2) put(Math.round(x * k) + i, Math.round(y * k) + j, c); };
    for (const s of SPECKS) { dot(s.x, s.y, [178, 24, 24], 1); dot(s.x, s.y - s.rise, [255, 230, 90], 1); }
    for (const [x, y] of PLAQUES_FROM) dot(x, y, [255, 230, 90], 8);
    for (let i = 0; i < 5; i++) dot(132 + 22 * i, 56, [30, 28, 40], 18);
  }
  return { out, seen };
}

let faults = 0;
const fault = (...text) => { faults++; console.log("FAULT", ...text); };
for (const mode of ["perspective", "equal"]) {
  for (const t of T) {
    const b = box(t, sizeAt(mode, t[2]));
    if (b[0] < 0 || b[1] < 0 || b[2] > W) fault(mode, "outside the frame", t, b.map(Math.round));
    if (t[2] >= G) fault(mode, "not behind the characters", t);
    for (const [n, q] of Object.entries(props)) if (t[2] >= q[1] && hit(b, [q[0], q[1] - q[3], q[0] + q[2], q[1]])) fault(mode, "covers", n, t);
    if (hit(b, CLEARING)) fault(mode, "in the clearing", t, b.map(Math.round));
  }
  for (const s of SPECKS) if (!inside([s.x, s.y - s.rise], CLEARING) || !inside([s.x, s.y], CLEARING)) fault(mode, "speck off the clearing", s);
  for (const p of PLAQUES_FROM) if (!T.some((t) => { const b = box(t, sizeAt(mode, t[2])); return (t[0] === A || t[0] === B) && inside(p, [b[0], b[1], b[2], (b[1] + b[3]) / 2]); })) fault(mode, "plaque from no crown", p);
  const { seen } = draw(mode, 2, { things: false });
  const share = T.map((t, i) => { let c = 0; const p = pic[t[0]]; for (let j = 3; j < p.data.length; j += 4) if (p.data[j] >= 128) c++; return seen[i] / (4 * c * sizeAt(mode, t[2]) ** 2); });
  console.log(mode, "trees", T.length, "least visible:", share.map((v, i) => [v, T[i]]).sort((a, b) => a[0] - b[0]).slice(0, 5).map(([v, t]) => v.toFixed(2) + " " + t.join(" ")).join(" | "));
}
console.log("faults", faults);
writePicture(here("(a screenshot, designer-forest-wall-672x304, not kept in the record)"), draw("perspective", 2).out);
writePicture(here("(a screenshot, designer-forest-wall-336x152, not kept in the record)"), draw("perspective", 1).out);
writePicture(here("(a screenshot, designer-forest-wall-places-672x304, not kept in the record)"), draw("perspective", 2, { marks: true }).out);
writePicture(here("(a screenshot, designer-forest-wall-equal-672x304, not kept in the record)"), draw("equal", 2).out);
writePicture(here("(a screenshot, designer-forest-wall-still-336x152, not kept in the record)"), draw("perspective", 1, { things: false, fog: false }).out);
