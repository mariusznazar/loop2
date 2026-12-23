// node analyze.mjs: darkest and lightest snow and sky at the frost, and the luminance of the square of open snow,
// from the screenshots in shots/. Trees are told by the data of the forest, sampled at the centre of each
// screenshot pixel, as scripts/forest-scene.mjs draws them.
import { readFileSync, existsSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { decodePng, encodePng } from "../../.claude/skills/loop2-scene-art/png.mjs";
const load = (p) => import(pathToFileURL(resolve("dist/browser", p)).href);
const { SCENE_FOREST } = await load("sim/data/scene-landscape.js");
const { HORIZON_LINE, treeSize } = await load("view/scene-depth.js");
const sprite = (f) => decodePng(readFileSync(`assets/sprites/${f}`), f);
const trees = [...SCENE_FOREST].map((t) => ({ ...t, sprite: sprite(t.picture.file), size: treeSize(t.picture, t.y) }));
function isTree(x, y) {
  return trees.some(({ x: tx, y: ty, mirrored, sprite: s, size }) => {
    const across = (x - (tx - 1 / 64 - size.width / 2)) / size.width;
    const down = (y - (ty - size.height)) / size.height;
    if (across < 0 || across >= 1 || down < 0 || down >= 1) return false;
    const column = Math.floor(across * s.width);
    const at = (Math.floor(down * s.height) * s.width + (mirrored ? s.width - 1 - column : column)) * 4;
    return s.data[at + 3] >= 128;
  });
}
// One screenshot pixel round a tree is left out with it: at its edge the card may take either neighbour.
const besideTree = (x, y, step) => [-step, 0, step].some((dx) => [-step, 0, step].some((dy) => isTree(x + dx, y + dy)));
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const Y = (r, g, b) => 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255);
const hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
const tokens = readFileSync("src/browser/tokens.css", "utf8");
const frostColours = ["fill", "outline", "crystal"].map((n) => new RegExp(`--scene-frost-${n}: (#[0-9a-f]{6});`).exec(tokens)[1]);
const acts = ["s0", "half", "req", "done", "cold0", "cold270", "cold540"].flatMap((a) => [a, a + "Fire"]);
const out = { states: {}, square: {} };
for (const act of acts) {
  const cold = act.startsWith("cold");
  const state = {};
  for (const [w, k] of [[1280, 2], [360, 1]]) {
    const file = `.runs/executor-33/shots/${act}-${w}.png`;
    const i = decodePng(readFileSync(file), file);
    const mask = Buffer.from(i.data);
    let frosted = 0;
    for (let py = 0; py < i.height; py++)
      for (let px = 0; px < i.width; px++) {
        const x = (px + 0.5) / k, y = (py + 0.5) / k;
        const depth = Math.floor(Math.min(x, 336 - x, y, 152 - y));
        if (depth >= (cold ? 24 : 16) || besideTree(x, y, 1 / k)) continue;
        // The props, the fire and the mage, standing or fallen, are no snow; the snow below their feet stays.
        if (cold && x >= 60 && x < 160 && y >= 100 && y < 137) continue;
        const o = (py * i.width + px) * 4;
        const c = [i.data[o], i.data[o + 1], i.data[o + 2]];
        if (frostColours.includes(hex(c))) { frosted++; continue; }
        const kind = y < HORIZON_LINE ? "sky" : "snow";
        const l = Y(...c);
        const s = (state[kind] ??= { dark: { l: 9 }, light: { l: -1 } });
        if (l < s.dark.l) s.dark = { l, colour: hex(c), at: [Math.floor(x), Math.floor(y), w] };
        if (l > s.light.l) s.light = { l, colour: hex(c), at: [Math.floor(x), Math.floor(y), w] };
        mask.set([255, 0, 255], o);
      }
    state["frosted" + w] = frosted;
    if (act === "cold540" || act === "s0") writeFileSync(`.runs/executor-33/mask-${act}-${w}.png`, encodePng({ width: i.width, height: i.height, data: mask }));
    if (["s0", "req", "done"].includes(act)) {
      let sum = 0; const sums = [0, 0, 0]; let lo = 9, hi = -1;
      for (let py = 126 * k; py < 134 * k; py++)
        for (let px = 230 * k; px < 238 * k; px++) {
          const o = (py * i.width + px) * 4; const c = [i.data[o], i.data[o + 1], i.data[o + 2]];
          const l = Y(...c); sum += l; lo = Math.min(lo, l); hi = Math.max(hi, l); c.forEach((v, n) => (sums[n] += v));
        }
      const n = 64 * k * k;
      out.square[act + " " + w] = { luminance: +(sum / n).toFixed(5), lo: +lo.toFixed(3), hi: +hi.toFixed(3), mean: sums.map((v) => Math.round(v / n)) };
    }
  }
  out.states[act] = state;
}
for (const w of [1280, 360]) {
  const l = ["s0", "req", "done"].map((a) => out.square[`${a} ${w}`].luminance);
  out.square["ratio " + w] = +(Math.max(...l) / Math.min(...l)).toFixed(5);
}
writeFileSync(".runs/executor-33/measured.json", JSON.stringify(out, null, 1));
for (const [a, s] of Object.entries(out.states))
  console.log(a, ["snow", "sky"].map((k) => s[k] && `${k} ${s[k].dark.colour} ${s[k].dark.l.toFixed(3)} @${s[k].dark.at} ${s[k].light.colour} ${s[k].light.l.toFixed(3)}`).join(" | "), s.frosted1280, s.frosted360);
console.log(JSON.stringify(out.square));
