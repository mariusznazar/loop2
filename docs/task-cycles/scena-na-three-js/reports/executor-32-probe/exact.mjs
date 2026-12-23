import { readFileSync, writeFileSync } from "node:fs";
import { decodePng, encodePng } from "../../.claude/skills/loop2-scene-art/png.mjs";
const load = (n) => decodePng(readFileSync(`.runs/executor-32/shots/${n}.png`), n);
for (const n of ["frost16warm", "frostDeathCold", "frost16", "frost1"]) {
  const i = load(`new-${n}-1280`), c = {};
  for (let o = 0; o < i.data.length; o += 4) { const k = [...i.data.subarray(o, o + 3)].join(","); if (["243,251,255","60,114,137","197,223,237"].includes(k)) c[k] = (c[k] ?? 0) + 1; }
  console.log(n, JSON.stringify(c));
}
/** Pictures side by side in columns, on a grey ground. */
function sheet(name, rows) {
  const images = rows.map((r) => r.map(load));
  const gap = 8, cw = Math.max(...images.flat().map((i) => i.width)), ch = Math.max(...images.flat().map((i) => i.height));
  const width = images[0].length * (cw + gap) - gap, height = images.length * (ch + gap) - gap;
  const data = Buffer.alloc(width * height * 4, 128); for (let o = 3; o < data.length; o += 4) data[o] = 255;
  images.forEach((r, y) => r.forEach((i, x) => { for (let line = 0; line < i.height; line++) Buffer.from(i.data.buffer, i.data.byteOffset + line * i.width * 4, i.width * 4).copy(data, ((y * (ch + gap) + line) * width + x * (cw + gap)) * 4); }));
  writeFileSync(`.runs/executor-32/shots/${name}.png`, encodePng({ width, height, data }));
}
sheet("slice-32-frost", ["frost1", "frost8", "frost16"].map((n) => [`base-${n}-1280`, `new-${n}-1280`]));
sheet("slice-32-frost-light", [["new-frost16warm-1280", "new-frostDead-1280"], ["grey-new-frost16-1280", "grey-base-frost16-1280"]]);
sheet("slice-32-specks", [["specks-1500-1280", "specks-2000-1280"], ["specks-ended-1280", "specks-return-1280"]]);
sheet("slice-32-small", [["new-frost8-360", "base-frost8-360", "new-frost16-320"], ["specks-2000-360", "specks-paused-360", "base-frost16-320"]]);
