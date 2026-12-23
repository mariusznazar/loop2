// Draws the forest of the built data at a given far scale and prints the least visible trees.
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { readPicture, writePicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
import { SCENE_FIRE, SCENE_PROPS, SCENE_MOMENTS } from "../../../../dist/browser/sim/data/scene.js";
import { SCENE_FOREST, SCENE_SNOW } from "../../../../dist/browser/sim/data/scene-landscape.js";
import { depthOfLine, snowPoint, treeSize, HORIZON_LINE } from "../../../../dist/browser/view/scene-depth.js";
const root = fileURLToPath(new URL("../../../../", import.meta.url));
const sprite = (f) => readPicture(join(root, "assets/sprites", f));
const W = 336, H = 152, SKY = [189, 172, 194];
const fogAt = (l) => 1 - Math.exp(-Math.max(0, depthOfLine(l) - depthOfLine(122)) / 330);
const trees = SCENE_FOREST;
for (const mode of ["perspective", "equal"]) {
  const k = 2, out = { width: W * k, height: H * k, data: new Uint8Array(W * H * k * k * 4) };
  const put = (x, y, c, f = 0) => { const o = (y * out.width + x) * 4; for (let i = 0; i < 3; i++) out.data[o + i] = Math.round(c[i] * (1 - f) + SKY[i] * f); out.data[o + 3] = 255; };
  const snow = sprite(SCENE_SNOW.file);
  for (let y = 0; y < out.height; y++) for (let x = 0; x < out.width; x++) {
    const l = (y + 0.5) / k, c = (x + 0.5) / k;
    if (l <= HORIZON_LINE) { put(x, y, SKY); continue; }
    const p = snowPoint(c, l, mode);
    const o = ((((Math.floor(p.y) % 32) + 32) % 32) * 32 + (((Math.floor(p.x) % 32) + 32) % 32)) * 4;
    put(x, y, snow.data.subarray(o, o + 3), fogAt(l));
  }
  const owner = new Int16Array(out.width * out.height).fill(-1), own = trees.map(() => 0);
  const card = (p, b, frames, f, id, mirrored) => {
    const w = p.width / frames, sx = (b[2] - b[0]) / w, sy = (b[3] - b[1]) / p.height;
    for (let y = 0; y < out.height; y++) for (let x = 0; x < out.width; x++) {
      let px = Math.floor(((x + 0.5) / k - b[0]) / sx); const py = Math.floor(((y + 0.5) / k - b[1]) / sy);
      if (px < 0 || px >= w || py < 0 || py >= p.height) continue;
      if (mirrored) px = w - 1 - px;
      const o = (py * p.width + px) * 4; if (p.data[o + 3] < 128) continue;
      put(x, y, p.data.subarray(o, o + 3), f); if (id >= 0) { own[id]++; owner[y * out.width + x] = id; }
    }
  };
  const order = trees.map((t, i) => [t, i]).sort((a, b) => a[0].y - b[0].y);
  for (const [t, i] of order) { const s = treeSize(t.picture, t.y, mode); card(sprite(t.picture.file), [t.x - s.width / 2, t.y - s.height, t.x + s.width / 2, t.y], 1, fogAt(t.y), i, t.mirrored); }
  const seen = trees.map(() => 0); for (const id of owner) if (id >= 0) seen[id]++;
  console.log(mode, trees.length, seen.map((c, i) => [c / own[i], trees[i]]).sort((a, b) => a[0] - b[0]).slice(0, 4).map(([v, t]) => v.toFixed(2) + " " + t.x + "," + t.y).join(" | "));
  const at = (file, x, line, frames = 1) => { const p = sprite(file); card(p, [x, line - p.height, x + p.width / frames, line], frames, 0, -2); };
  for (const q of Object.values(SCENE_PROPS)) at(q.picture.file, q.place.x, q.place.y);
  at(SCENE_FIRE.picture.file, SCENE_FIRE.place.x, SCENE_FIRE.place.y, 4); at("mage-idle.png", 144, 136, 4);
  writePicture(join(root, ".runs/task-cycles/scena-na-three-js/reports", `executor-7-forest-${mode}-672x304.png`), out);
}
