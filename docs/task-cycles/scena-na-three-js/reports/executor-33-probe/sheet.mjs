import { readFileSync, writeFileSync } from "node:fs";
import { decodePng, encodePng } from "../../.claude/skills/loop2-scene-art/png.mjs";
const D = ".runs/executor-33";
const load = (p) => decodePng(readFileSync(`${D}/${p}.png`), p);
for (const n of ["frost1", "frost8", "frost16", "frost1req", "frost16req", "cold540"])
  for (const w of [1280, 360]) for (const side of ["before", "shots"]) {
    const i = load(`${side}/${n}-${w}`), c = { old: 0, new: 0, fill: 0 };
    for (let o = 0; o < i.data.length; o += 4) {
      const k = [...i.data.subarray(o, o + 3)].join(",");
      if (k === "60,114,137") c.old++; if (k === "35,71,86") c.new++; if (k === "243,251,255") c.fill++;
    }
    console.log(side, n, w, JSON.stringify(c));
  }
function sheet(name, rows) {
  const images = rows.map((r) => r.map(load));
  const gap = 8, cw = Math.max(...images.flat().map((i) => i.width)), ch = Math.max(...images.flat().map((i) => i.height));
  const width = images[0].length * (cw + gap) - gap, height = images.length * (ch + gap) - gap;
  const data = Buffer.alloc(width * height * 4, 128); for (let o = 3; o < data.length; o += 4) data[o] = 255;
  images.forEach((r, y) => r.forEach((i, x) => { for (let line = 0; line < i.height; line++) Buffer.from(i.data.buffer, i.data.byteOffset + line * i.width * 4, i.width * 4).copy(data, ((y * (ch + gap) + line) * width + x * (cw + gap)) * 4); }));
  writeFileSync(`${D}/${name}.png`, encodePng({ width, height, data }));
}
sheet("slice-33-frost", ["frost1", "frost8", "frost16", "frost16req", "cold540"].map((n) => [`before/${n}-1280`, `shots/${n}-1280`]));
sheet("slice-33-frost-small", ["frost1", "frost16req", "cold540"].map((n) => [`before/${n}-360`, `shots/${n}-360`]));
sheet("slice-33-light", [["shots/s0-1280", "shots/half-1280"], ["shots/req-1280", "shots/done-1280"], ["shots/s0Fire-1280", "shots/doneFire-1280"]]);
