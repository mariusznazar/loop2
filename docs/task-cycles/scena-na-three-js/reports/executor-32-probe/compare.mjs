import { readFileSync } from "node:fs";
import { decodePng } from "../../.claude/skills/loop2-scene-art/png.mjs";
const kinds = { "243,251,255": "F", "60,114,137": "O", "197,223,237": "C" };
function load(p) {
  const { width, height, data } = decodePng(readFileSync(p), p);
  const at = (x, y) => Object.entries(kinds).find(([rgb]) => rgb.split(",").every((v, i) => Math.abs(v - data[(y * width + x) * 4 + i]) <= 4))?.[1] ?? ".";
  return { width, height, at };
}
for (const n of ["frost0","frost1","frost8","frost16","frost16warm","frostDeathCold"]) for (const w of [1280, 360, 320]) {
  const a = load(`.runs/executor-32/shots/new-${n}-${w}.png`), b = load(`.runs/executor-32/shots/base-${n}-${w}.png`);
  const count = { F: 0, O: 0, C: 0 }; let differ = 0, first = null, deepest = [0,0,0,0];
  const s = a.width >= 672 ? 2 : 1;
  for (let y = 0; y < Math.min(a.height, b.height); y++) for (let x = 0; x < Math.min(a.width, b.width); x++) {
    const k = a.at(x, y), j = b.at(x, y);
    if (k !== ".") count[k]++;
    if (k !== j) { differ++; first ??= [x, y, k, j]; }
  }
  const mx = Math.floor(a.width / 2 / s) * s, my = Math.floor(a.height / 2 / s) * s;
  for (let x = 0; x < a.width; x += s) { let t = 0, u = 0; for (let y = 0; y < a.height/2; y += s) { if (a.at(x,y) !== ".") t = y/s+1; if (a.at(x,a.height-1-y) !== ".") u = y/s+1; } deepest[0]=Math.max(deepest[0],t); deepest[1]=Math.max(deepest[1],u); }
  for (let y = 40*s; y < a.height-40*s; y += s) { let t = 0, u = 0; for (let x = 0; x < 40*s; x += s) { if (a.at(x,y) !== ".") t = x/s+1; if (a.at(a.width-1-x,y) !== ".") u = x/s+1; } deepest[2]=Math.max(deepest[2],t); deepest[3]=Math.max(deepest[3],u); }
  console.log(n, w, `${a.width}x${a.height}/${b.width}x${b.height}`, "F", count.F, "O", count.O, "C", count.C, "differ", differ, first ? first.join(" ") : "", "deepest tblr", deepest.join(","));
}
