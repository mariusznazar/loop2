import { readFileSync, readdirSync } from "node:fs";
import { decodePng } from "../../.claude/skills/loop2-scene-art/png.mjs";
import { SCENE_MOMENTS } from "../../dist/browser/sim/data/scene.js";
const colours = { "178,24,24": "bright", "152,90,59": "faint" };
for (const f of readdirSync(".runs/executor-32/shots").filter((f) => f.startsWith("specks-") || f.startsWith("pause-")).sort()) {
  const i = decodePng(readFileSync(".runs/executor-32/shots/" + f), f);
  const s = i.width >= 672 ? 2 : 1, found = new Map(); let frost = 0, partial = 0;
  for (let y = 0; y < 152; y++) for (let x = 0; x < 336; x++) {
    const block = []; for (let dy = 0; dy < s; dy++) for (let dx = 0; dx < s; dx++) block.push(i.data.subarray(((y*s+dy)*i.width+x*s+dx)*4, ((y*s+dy)*i.width+x*s+dx)*4+3).join(","));
    if (colours[block[0]] && x >= 104 && x <= 248 && y >= 90) { found.set(x+","+y, colours[block[0]]); if (block.some((c) => c !== block[0])) partial++; }
    if (["243,251,255","60,114,137","197,223,237"].includes(block[0])) frost++;
  }
  let match = null;
  for (let t = 0; t < 2700 && found.size && match === null; t++) for (const down of s === 1 ? [0, 1] : [0]) {
    const want = SCENE_MOMENTS.specks.flatMap(({x,y,rise,delay,shade}) => { const share = (t-delay)/1800; return share >= 0 && share < 1 ? [ [x+","+(y-Math.floor(share*rise)+down), shade]] : []; });
    if (want.length === found.size && want.every(([k,v]) => found.get(k) === v)) { match = t + (down ? " (one row down)" : ""); break; }
  }
  console.log(f, `${i.width}x${i.height}`, "speck pixels", found.size, "partial", partial, "matches t", match, "exact frost", frost);
}
