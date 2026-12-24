// Writes the two data files from the tables below; the sizes are read from the grids.
import { readFileSync, writeFileSync } from "node:fs";
const D="";
const size=(f)=>{const r=readFileSync(`${D}.runs/executor-19/grids/${f}.txt`,"utf8").split("---\n")[1].trimEnd().split("\n");return [r[0].length,r.length];};
const pics=(kind,list)=>Object.entries(list).map(([k,f])=>{const[w,h]=size(`${kind}-${f}`);return `  ${k}: { file: "${kind}-${f}.png", width: ${w}, height: ${h}, frames: 1 },`;}).join("\n");
const upright=([k,x,y])=>`{ picture: PICTURES.${k}, x: ${x}, y: ${y}, mirrored: false }`;
const mark=([k,x,far,near,m])=>`{ picture: PICTURES.${k}, x: ${x}, near: ${near}, far: ${far}, mirrored: ${!!m} }`;
const lay=(kind,name,{note,strip,marks,things,plaques:[l,r]})=>`  /** ${note} */
  ${name}: { kind: "${kind}", strips: [{ picture: PICTURES.far, x: 168, y: 80, mirrored: ${strip} }], marks: [${marks.map(mark)}], things: [${things.map(upright)}], walls: [], groundEnd: null, plaques: { left: { x: ${l[0]}, y: ${l[1]} }, right: { x: ${r[0]}, y: ${r[1]} } } },`;
const {FILES}=await import("./tables.mjs");
for(const f of FILES) writeFileSync(`${D}src/browser/sim/data/landscape-${f.kind}.ts`,`/**
 * ${f.head.join("\n * ")}
 */
import type { ScenePicture } from "./scene.js";
import type { SceneKind, SceneLayout } from "./scene-landscape.js";

const PICTURES = {
${pics(f.kind,f.pics)}
} as const satisfies Record<string, ScenePicture>;

export const ${f.constant} = { name: "${f.name}", pictures: PICTURES, ground: { file: "${f.kind}-ground.png", width: 32, height: 32, frames: 1 }, still: "${f.kind}-scene.png", mayLeave: {} } as const satisfies SceneKind;

/** ${f.why.join("\n * ")} */
export const ${f.constant}_LAYOUTS = {
${Object.entries(f.layouts).map(([n,l])=>lay(f.kind,n,l)).join("\n")}
} as const satisfies Record<string, SceneLayout>;
`);
