// For each mode and size: the glow's pixels of the scene's picture that no figure covers, the colour with the glow
// against the colour without it, split by the ground and by the prop under the pixel. Writes numbers only.
import { readPicture, hex } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { contrast } from "../../.claude/skills/loop2-scene-art/colour.mjs";
const MAGE_AT = { stick: 42, clearing: 275, berry: 224, moss: 32, fire: 80, combat: 144 };
// props of the scene as boxes of its pixels: [file, x, y(bottom), w, h]
const PROPS = { stick: [80, 119, 22, 13], berry: [252, 95, 29, 27], moss: [40, 119, 12, 9], fire: [124, 100, 32, 32] };
const out = [];
const rgb = (p, x, y) => { const i = (y * p.width + x) * 4; return [p.data[i], p.data[i + 1], p.data[i + 2]]; };
for (const size of [672, 336]) {
  const k = size / 336;
  for (const mode of Object.keys(MAGE_AT)) {
    const g = readPicture(`.runs/executor-17/shots/${mode}-${size}-glow.png`);
    const b = readPicture(`.runs/executor-17/shots/${mode}-${size}-bare.png`);
    const cx = MAGE_AT[mode] + 32.5, cy = 120;
    const stats = { core: { ground: [], prop: [] }, rim: { ground: [], prop: [] } };
    for (let sy = 0; sy < 152; sy++) for (let sx = 0; sx < 336; sx++) {
      const dx = (sx + 0.5 - cx) / 26, dy = (sy + 0.5 - cy) / 28, d = Math.hypot(dx, dy);
      if (d >= 1) continue;
      // the mage's figure, the badge over its head and the creature are no ground or prop: skip a pixel where the bare shot differs from the glowless ground only by them, i.e. skip the figure box
      if (sx >= MAGE_AT[mode] + 20 && sx <= MAGE_AT[mode] + 45 && sy >= 72 + 32) continue;
      const px = Math.floor((sx + 0.5) * k), py = Math.floor((sy + 0.5) * k);
      const cg = rgb(g, px, py), cb = rgb(b, px, py);
      if (cg[0] === cb[0] && cg[1] === cb[1] && cg[2] === cb[2]) continue;
      const band = d < 0.6 ? "core" : "rim";
      const inProp = Object.values(PROPS).some(([x, y, w, h]) => sx >= x && sx < x + w && sy >= y && sy < y + h);
      stats[band][inProp ? "prop" : "ground"].push({ r: contrast(cg, cb), cg, cb, sx, sy });
    }
    for (const band of ["core", "rim"]) for (const under of ["ground", "prop"]) {
      const list = stats[band][under];
      if (list.length === 0) { out.push(`${size} ${mode} ${band} over ${under}: no pixel`); continue; }
      const rs = list.map((s) => s.r).sort((a, c) => a - c);
      const med = list[0] && list.slice().sort((a, c) => a.r - c.r)[Math.floor(list.length / 2)];
      out.push(`${size} ${mode} ${band} over ${under}: ${list.length} px, glow vs without it ${rs[0].toFixed(2)}..${rs[rs.length - 1].toFixed(2)} median ${med.r.toFixed(2)}; e.g. at (${med.sx},${med.sy}) with ${hex(med.cg)} without ${hex(med.cb)}`);
    }
  }
}
console.log(out.join("\n"));
