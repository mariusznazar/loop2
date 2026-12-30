import {readFileSync} from "node:fs";
import {pathToFileURL} from "node:url";
const b=pathToFileURL(process.argv[2]+"/").href;
const S=await import(b+"dist/browser/sim/data/scene.js"), D=await import(b+"dist/browser/view/scene-depth.js"), L=await import(b+"dist/browser/sim/data/scene-landscape.js");
const src=readFileSync(new URL("src/browser/view/stage-light.ts",b),"utf8");
console.log(src.slice(src.indexOf("const PLACED"),src.indexOf("/** The farthest line of the ground on")));
const ys=[];const walk=(o,k)=>{if(o&&typeof o==="object"){if(o.place&&typeof o.place.y==="number")ys.push([k,o.place.y]);for(const i in o)walk(o[i],i)}};
for(const k of ["SCENE_PROPS","SCENE_FED","SCENE_CAMPFIRE","SCENE_FURNACE"])walk(S[k],k);
const far=Math.min(...ys.map(a=>a[1]));console.log("farthest prop line",far);
const share=(y,s)=>{const a=D.depthOfLine(far),d=D.depthOfLine(y);return Math.min(1,Math.max(0,(d-a)/(16/s)))};
const lay=Object.values(L).find(v=>v&&v.forest5);
for(const [w,s] of [["clear",.03],["lightSnow",.045]]){console.log(w);for(const y of [92,93,99,100,106,109,110,111,112])console.log(y,lay.forest5.things.filter(t=>t.y===y).length,share(y,s).toFixed(2))}
