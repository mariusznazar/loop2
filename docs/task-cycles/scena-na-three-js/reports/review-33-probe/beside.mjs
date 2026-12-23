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

const out=frostColours[1];const Yh=h=>Y(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)));
const Lo=Yh(out);const cr=(a)=>(Math.max(a,Lo)+0.05)/(Math.min(a,Lo)+0.05);

for(const [w,k] of [[1280,2],[360,1]]){const i=decodePng(readFileSync(".runs/review-33/shots/s0-"+w+".png"),"x");const l=[];
 for(let py=0;py<i.height;py++)for(let px=0;px<i.width;px++){const x=(px+.5)/k,y=(py+.5)/k;if(Math.floor(Math.min(x,336-x,y,152-y))>=16||isTree(x,y)||!besideTree(x,y,1/k))continue;const o=(py*i.width+px)*4;const c=[i.data[o],i.data[o+1],i.data[o+2]];if(cr(Y(...c))<3)l.push(hex(c)+"@"+px+","+py);}console.log(w,l.join(" "))}
