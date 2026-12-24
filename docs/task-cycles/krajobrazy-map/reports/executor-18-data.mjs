import {readFileSync,writeFileSync} from "node:fs";
const R="";
const {readPicture}=await import("file:///"+R+".claude/skills/loop2-scene-art/image.mjs");
const camel=(s)=>s.replace(/-(.)/g,(_,c)=>c.toUpperCase());
function make({file,prefix,konst,name,key,keys,head,note,layouts}){
  const size=(k)=>{const p=readPicture(`${R}assets/sprites/${prefix}-${k}.png`);return `width: ${p.width}, height: ${p.height}, frames: 1`;};
  const el=([k,...r],f)=>`{ picture: PICTURES.${camel(k)}, ${f(r)}, mirrored: ${r.at(-1)===true} }`;
  const list=(a,f)=>`[${a.map(e=>el(e,f)).join(", ")}]`;
  const t=`/**\n * ${head}\n */\nimport type { ScenePicture } from "./scene.js";\nimport type { SceneKind, SceneLayout } from "./scene-landscape.js";\n
const PICTURES = {${keys.map(k=>`${camel(k)}: { file: "${prefix}-${k}.png", ${size(k)} }`).join(", ")}} as const satisfies Record<string, ScenePicture>;

export const ${konst} = { name: "${name}", pictures: PICTURES, ground: { file: "${prefix}-ground.png", width: 32, height: 32, frames: 1 }, still: "${prefix}-scene.png", mayLeave: {} } as const satisfies SceneKind;

/** ${note} */
export const ${konst}_LAYOUTS = {
${layouts.map(l=>`/** ${l.say} */\n${l.id}: { kind: "${key}", strips: ${list(l.strips,([x,y])=>`x: ${x}, y: ${y}`)}, marks: ${list(l.marks,([x,n,f])=>`x: ${x}, near: ${n}, far: ${f}`)}, things: ${list(l.things,([x,y])=>`x: ${x}, y: ${y}`)}, walls: [], groundEnd: null, plaques: { left: { x: ${l.left[0]}, y: ${l.left[1]} }, right: { x: ${l.right[0]}, y: ${l.right[1]} } } },`).join("\n")}
} as const satisfies Record<string, SceneLayout>;
`;
  writeFileSync(R+"src/browser/sim/data/"+file,t);
}
make((await import("./lair-layout.mjs")).default); make((await import("./dead-layout.mjs")).default);
