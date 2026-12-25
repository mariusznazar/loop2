import { readPicture, writePicture } from "../../.claude/skills/loop2-scene-art/image.mjs";
import { readFigure } from "../../scripts/mage-materials.mjs";
import { joinFigure } from "../../scripts/mage-sprites.mjs";
const D = ".runs/review-slice-7";
function scaled(cells, cw, ch, cols, s, file, crop = [0, 0]) {
  const W = cols * cw * s, H = Math.ceil(cells.length / cols) * ch * s;
  const data = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = Math.floor(y / (ch * s)) * cols + Math.floor(x / (cw * s));
    const c = cells[n]?.((x / s | 0) % cw + crop[0], (y / s | 0) % ch + crop[1]);
    const grid = (x % (cw * s) === 0 || y % (ch * s) === 0);
    data.set(grid ? [255, 0, 255, 255] : c ?? [205, 215, 228, 255], (y * W + x) * 4);
  }
  writePicture(`${D}/${file}`, { width: W, height: H, data });
}
const px = (p, x, y) => { const i = (y * p.width + x) * 4; return p.data[i + 3] ? p.data.subarray(i, i + 4) : undefined; };
for (const c of ["mage", "craftsman"]) {
  const f = readFigure(`assets/sprite-sources/${c}`);
  for (const k of ["leather-tunic", "fur-tunic"]) {
    const cells = [];
    for (const part of ["farArm", "torso", "nearArm"]) {
      const ds = [...f.drawings.get(part).values()];
      for (let i = 0; i < 4; i++) cells.push(ds[i] ? (x, y) => px(ds[i].layers[k], x, y) ?? (px(ds[i].layers.body, x, y) ? [120, 120, 120, 255] : undefined) : () => undefined);
    }
    scaled(cells, 32, 30, 4, 7, `cells-${c}-${k}.png`, [8, 10]);
  }
  const sh = joinFigure(f, ["body", "start-legs", "leather-tunic", "start-head"]).sheets;
  const fr = [[sh.idle, 0], [sh.run, 1], [sh.run, 3], [sh.death, sh.death.width / 64 - 2], [sh.death, sh.death.width / 64 - 1]];
  const all = ["start-torso", "fiber-tunic", "leather-tunic", "fur-tunic"].map((k) => joinFigure(f, ["body", "start-legs", k, "start-head"]).sheets);
  const n = sh.death.width / 64;
  const at = [["idle", 0], ["run", 3], ["death", n - 2], ["death", n - 1]];
  scaled(all.flatMap((s) => at.map(([m, i]) => (x, y) => px(s[m], i * 64 + x, y))), 44, 44, 4, 8, `z-${c}.png`, [10, 24]);
  const bare = joinFigure(f, ["body", "start-legs", "start-torso", "start-head"]).sheets;
  for (const [k, s] of [ ["fiber", all[1]], ["leather", all[2]], ["fur", all[3]]]) for (const m of ["idle", "run", "death"]) for (let i = 0; i < s[m].width / 64; i++) {
    const bottom = (p) => { let b = -1; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (px(p, i * 64 + x, y)) b = y; return b; };
    if (bottom(s[m]) > bottom(bare[m])) console.log(c, k, m, i, "below the starting figure", bottom(s[m]), bottom(bare[m]));
  }
}
