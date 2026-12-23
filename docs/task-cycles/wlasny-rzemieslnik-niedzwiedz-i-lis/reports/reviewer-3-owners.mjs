import {readFileSync} from "node:fs";import {pathToFileURL} from "node:url";import {join} from "node:path";
const imp=p=>import(pathToFileURL(join(process.cwd(),p)).href);
const {readFigure}=await imp("scripts/mage-materials.mjs");const {joinFigure}=await imp("scripts/mage-sprites.mjs");const {readPicture,hex}=await imp(".claude/skills/loop2-scene-art/image.mjs");
for(const k of ["1","2"]){const f=JSON.parse(readFileSync(`assets/sprite-sources/craftsman-${k}/frames.json`));
for(const s in f) f[s].forEach((r,i)=>console.log(k,s,i+1,r.base.join(),Object.entries(r.parts).map(([p,m])=>`${p}:${m.drawing}${m.turns?"*"+m.turns:""}${m.shift?"("+m.shift+")":""}`).join(" "),r.order?r.order.join(">"):""));}
// which part and layer owns each visible pixel: T torso N/F near/far arm n/f near/far leg h head
const fig=readFigure("assets/sprite-sources/craftsman-2");const names=["torso","nearArm","farArm","nearLeg","farLeg","head"];const c=structuredClone(fig);
for(const [p,ds] of c.drawings)for(const d of ds.values())["body","start","kaftan"].forEach((l,li)=>{const q=d.layers[l].data;for(let i=0;i<q.length;i+=4)if(q[i+3]){q[i]=names.indexOf(p);q[i+1]=li}});
for(const w of [[],["kaftan"]]){const j=joinFigure(c,w);for(const [s,i] of [["bend",2],["run",0],["run",3],["death",0]]){console.log(w,s,i+1);const p=j.sheets[s];for(let y=40;y<56;y++){let t="";for(let x=16;x<50;x++){const a=(y*p.width+i*64+x)*4;t+=p.data[a+3]?"TNFnfh"[p.data[a]]:"."}console.log(y,t)}}}
for(const l of ["body","start","kaftan"]){const p=readPicture(`assets/sprite-sources/craftsman-2/${l}.png`);const m=new Map();for(let i=0;i<p.data.length;i+=4)if(p.data[i+3]){const h=hex(p.data.subarray(i,i+4));m.set(h,(m.get(h)??0)+1)}console.log(l,[...m].map(x=>x.join(":")).join(" "))}
