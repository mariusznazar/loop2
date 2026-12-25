// node render.mjs <character> <torso-layer> <items,csv> <sheet+sheet> <out.png> [scale]
import { readFigure } from "../../../../scripts/mage-materials.mjs";
import { joinFigure } from "../../../../scripts/mage-sprites.mjs";
import { writePicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const [c, torso, items, sheet, out, s = "5"] = process.argv.slice(2);
const k = Number(s);
const fig = readFigure(`../../../../assets/sprite-sources/${c}`);
const its = items === "-" ? [] : items.split(",");
const has = (n) => its.includes(n);
const layers = [
  ...(has("hide-shield") ? ["hide-shield"] : []),
  "body",
  has("fiber-leggings") ? "fiber-leggings" : "start-legs",
  torso,
  has("fiber-cap") ? "fiber-cap" : "start-head",
  ...(has("hide-carrier") ? ["hide-carrier"] : []),
];
const sheets = sheet.split("+").map((n) => joinFigure(fig, layers).sheets[n]);
const W = Math.max(...sheets.map((p) => p.width)), H = 64 * sheets.length;
const data = Buffer.alloc(W * k * H * k * 4);
sheets.forEach((p, r) => {
  for (let y = 0; y < 64 * k; y++)
    for (let x = 0; x < W * k; x++) {
      const sx = Math.floor(x / k), sy = Math.floor(y / k);
      const o = ((r * 64 * k + y) * W * k + x) * 4;
      let px = (sx % 64 === 0 && x % k === 0) || y === 0 ? [255, 0, 0, 255] : [214, 224, 232, 255];
      if (sx < p.width) {
        const i = (sy * p.width + sx) * 4;
        if (p.data[i + 3]) px = [p.data[i], p.data[i + 1], p.data[i + 2], 255];
      }
      data.set(px, o);
    }
});
writePicture(out, { width: W * k, height: H * k, data });
