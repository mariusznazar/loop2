// node executor-6-edges.mjs <root of the pictures>: the twelve sheets of the fox against the bounds of slice 6
import { readFileSync } from "node:fs";
import { hex, readPicture } from "../../../../.claude/skills/loop2-scene-art/image.mjs";
const root = process.argv[2];
// the darkest shade of each material that reaches the edge, written out here and not read from the drawing code
const EDGE = {
  1: ["#5e2616", "#8c7a72", "#1f1719", "#3f1c14", "#181214", "#141012", "#3a1a14", "#561a22", "#b9ab9e", "#7a4a12"],
  2: ["#6e4a22", "#8f7c62", "#33211a", "#4a3320", "#251812", "#17120f", "#3f2817", "#5a1d22", "#bcae98", "#74501c"],
  3: ["#58261a", "#291b1a", "#847670", "#20161a", "#120e11", "#23151a", "#541a24", "#b4a89e", "#6e4a14"],
};
let faults = 0; const fault = (...t) => { faults++; console.log("FAULT", ...t); };
for (const label of ["1", "2", "3"]) {
  const dir = `${root}/assets/sprite-variants/creatures/fox/${label}`, { frames } = JSON.parse(readFileSync(`${dir}/variant.json`, "utf8"));
  const sheets = {}, colours = new Set(); let edges = 0, darkInside = 0;
  for (const [motion, count] of Object.entries(frames)) {
    const p = readPicture(`${dir}/${motion}.png`); sheets[motion] = [];
    for (let f = 0; f < count; f++) {
      const g = Array.from({ length: 4096 }, (_, i) => { const q = ((i >> 6) * p.width + f * 64 + (i & 63)) * 4, a = p.data[q + 3]; if (a !== 0 && a !== 255) fault(label, motion, f, "half-transparent pixel"); return a ? hex(p.data.slice(q, q + 3)) : ""; });
      sheets[motion].push(g.join()); let low = 0;
      g.forEach((c, i) => {
        if (!c) return; const x = i & 63, y = i >> 6; low = Math.max(low, y); colours.add(c);
        if (x === 0 || x === 63) fault(label, motion, f, "pixel on column", x);
        const edge = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => x + a < 0 || x + a > 63 || y + b < 0 || y + b > 63 || !g[(y + b) * 64 + x + a]);
        if (edge) { edges++; if (!EDGE[label].includes(c)) fault(label, motion, f, "edge pixel", x, y, c); } else if (EDGE[label].includes(c)) darkInside++;
      });
      if (low !== 47) fault(label, motion, f, "lowest line", low);
    }
  }
  if (sheets.bite[0] !== sheets.idle[0]) fault(label, "bite 0 is not the idle frame");
  if (new Set([...sheets.run, ...sheets.bite, ...sheets.death]).size !== 12) fault(label, "a frame of one motion repeats in another");
  console.log(`fox ${label}: ${edges} edge pixels, ${darkInside} pixels in an edge shade inside, ${colours.size} colours`);
}
console.log("faults", faults); process.exit(faults ? 1 : 0);
