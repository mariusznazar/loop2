// run from the root of a tree of commit 2244c2fe
import { readFigure } from "./copy/scripts/mage-materials.mjs";
import { joinFigure, makeVariants } from "./copy/scripts/mage-sprites.mjs";
import { readPicture, writePicture } from "./copy/.claude/skills/loop2-scene-art/image.mjs";
import { readdirSync, readFileSync } from "node:fs";
const R="copy/", px=(p,x,y)=>[...p.data.subarray((y*p.width+x)*4,(y*p.width+x)*4+4)];
// 1 committed output equals join, chunks
for (const v of makeVariants(R)) { console.log(v.directory, readdirSync(R+v.directory).join(" "));
 for (const [n,s] of Object.entries(v.sheets)) { const f=R+v.directory+"/"+n+".png", p=readPicture(f); let d=0; for(let i=0;i<s.data.length;i++) if(s.data[i]!==p.data[i]) d++; console.log(n,p.width,p.height,"diff",d,chunks(f)); }
 console.log(readFileSync(R+v.directory+"/variant.json","utf8").replace(/\s+/g,"")===JSON.stringify(v.description)); }
function chunks(f){const b=readFileSync(f);let o=8,r=[];while(o<b.length){const l=b.readUInt32BE(o);r.push(b.toString("latin1",o+4,o+8));o+=12+l;}return r.join(",")+" end="+(o===b.length);}
for (const l of ["body","start","kaftan"]) console.log(l,chunks(R+`assets/sprite-sources/mage-1/${l}.png`));
const fig=readFigure(R+"assets/sprite-sources/mage-1");
// 2 colours per layer, and neighbourhood of hand points
for (const l of ["body","start","kaftan"]) for (const [part,ds] of fig.drawings) { const c=new Map(); for (const d of ds.values()){const p=d.layers[l];for(let i=0;i<p.data.length;i+=4)if(p.data[i+3]){const k="#"+Buffer.from(p.data.subarray(i,i+3)).toString("hex");c.set(k,(c.get(k)??0)+1)}} console.log(l,part,[...c].map(a=>a.join(":")).join(" ")||"-"); }
for (const part of ["nearArm","farArm"]) for (const [n,d] of fig.drawings.get(part)) { const [x,y]=d.points.hand; console.log(part,n); for(let j=-3;j<=3;j++){let s="";for(let i=-4;i<=4;i++){const q=px(d.layers.body,x+i,y+j);s+=(i==0&&j==0?"@":q[3]===0?".":q[0]<40?"#":"s")}console.log("  ",s)} }
// 3 leg rows per idle frame, trouser pixels; body skin seen under clothes
for (const [w,worn] of [ ["plain",[]],["kaftan",["kaftan"]]]) { for (const leg of ["nearLeg","farLeg"]) { const g=readFigure(R+"assets/sprite-sources/mage-1"); for(const {layers} of g.drawings.get(leg).values()) for(const p of Object.values(layers)) for(let i=0;i<p.data.length;i+=4) if(p.data[i+3]) p.data.set([p.data[i]<30?251:p.data[i]===0x3c||p.data[i]===0x5a&&p.data[i+1]===0x5f?252:253,0,250],i); const s=joinFigure(g,worn).sheets; for (const sh of ["idle","run","bend"]) for(let f=0;f<s[sh].width/64;f++){const rows=[];for(let y=0;y<64;y++){let o=0,t=0,b=0;for(let x=0;x<64;x++){const q=px(s[sh],f*64+x,y);if(q[1]===0&&q[2]===250){if(q[0]===251)o++;else if(q[0]===252)t++;else b++}}if(o+t+b)rows.push(`${y}:${o}/${t}/${b}`)}console.log(w,leg,sh,f+1,rows.length,rows.join(" "))}} }
// loincloth visible?
for (const v of makeVariants(R)) for(const [n,s] of Object.entries(v.sheets)){const seen={};for(let i=0;i<s.data.length;i+=4)if(s.data[i+3]){const k=Buffer.from(s.data.subarray(i,i+3)).toString("hex");if(["a9a79f","dcd8c8","27418f","3f68c8","b8924a","e3c67c"].includes(k)){const f=Math.floor((i/4%s.width)/64)+1;(seen[k]??={})[f]=(seen[k][f]??0)+1}}console.log(v.directory.split("/").pop(),n,JSON.stringify(seen))}
// contact sheet of materials: rows=parts, body/start/kaftan, no composite
const W=192*3,H=288,m={width:W*2,height:H*2,data:new Uint8Array(W*H*16)};
["body","start","kaftan"].forEach((l,k)=>{const p=readPicture(R+`assets/sprite-sources/mage-1/${l}.png`);for(let y=0;y<H*2;y++)for(let x=0;x<384;x++){const q=px(p,x>>1,y>>1);const g=((x>>1)%48===0||(y>>1)%48===0)?[60,90,85,255]:[97,128,120,255];m.data.set(q[3]?q:g,(y*m.width+x+k*384)*4)}});writePicture("materials.png",m);
// every frame x6 stripped of marks for run and death
for (const [i,v] of makeVariants(R).entries()) for (const n of ["run","death","idle"]) {const s=v.sheets[n],z=4,h=36,o={width:s.width*z,height:h*z,data:new Uint8Array(s.width*z*h*z*4)};for(let y=0;y<h*z;y++)for(let x=0;x<o.width;x++){const q=px(s,Math.floor(x/z),28+Math.floor(y/z));o.data.set(q[3]?q:[220,228,232,255],(y*o.width+x)*4)}writePicture(`${n}-${i}.png`,o)}
