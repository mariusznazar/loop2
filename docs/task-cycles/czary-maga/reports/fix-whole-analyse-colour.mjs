// The colour the glow gives each pixel of the scene it changes against the colour that pixel has
// without the glow, as a contrast ratio, split by band (core or rim) and by what lies under the pixel:
// the prop's box or the creature's box against the ground. Numbers only, for the human (D-415).
// node .runs/fix-whole/analyse-colour.mjs <name> <scale> <oy> <box-left> <box-top> <W> <H> <under-name> <x,y,w,h>
import { readPicture, hex } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { contrast } from "../../.claude/skills/loop2-scene-art/colour.mjs";
const [name, kT, oyT, bxT, byT, WT, HT, underName, boxT] = process.argv.slice(2);
const [k, oy, bx, by, W, H] = [kT, oyT, bxT, byT, WT, HT].map(Number);
const [ux, uy, uw, uh] = boxT.split(",").map(Number);
const g = readPicture(`.runs/fix-whole/shots/${name}-glow.png`);
const b = readPicture(`.runs/fix-whole/shots/${name}-bare.png`);
const rgb = (p, x, y) => { const i = (y * p.width + x) * 4; return [p.data[i], p.data[i + 1], p.data[i + 2]]; };
const ins = (half, c, r) => ((c + 0.5 - W / 2) / (half * W / 2)) ** 2 + ((r + 0.5 - H / 2) / (half * H / 2)) ** 2 <= 1;
const lists = {};
for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
  if (!ins(1, c, r)) continue;
  const sx = bx + c, sy = by + r;
  if (sx < 0 || sx >= 336 || sy < 0 || sy >= 152) continue;
  const x = sx * k, y = oy + sy * k;
  const cg = rgb(g, x, y), cb = rgb(b, x, y);
  if (cg.join() === cb.join()) continue;
  const band = ins(0.6, c, r) ? "core" : "rim";
  const under = sx >= ux && sx < ux + uw && sy >= uy && sy < uy + uh ? underName : "ground";
  (lists[`${band} over ${under}`] ??= []).push({ r: contrast(cg, cb), cg, cb, sx, sy });
}
for (const [key, list] of Object.entries(lists)) {
  list.sort((p, q) => p.r - q.r);
  const med = list[Math.floor(list.length / 2)];
  console.log(`${name} ${key}: ${list.length} px, ${list[0].r.toFixed(2)}..${list.at(-1).r.toFixed(2)}, median ${med.r.toFixed(2)} at (${med.sx},${med.sy}) ${hex(med.cg)} against ${hex(med.cb)}`);
}
