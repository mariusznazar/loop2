// Run from the worktree root: node <this> <directory for pictures> <directory of craftsman 2's materials>
import { pathToFileURL } from "node:url"; import { join } from "node:path";
const imp = (p) => import(pathToFileURL(join(process.cwd(), p)).href);
const { readPicture, writePicture, hex } = await imp(".claude/skills/loop2-scene-art/image.mjs");
const { readFigure } = await imp("scripts/mage-materials.mjs"); const { joinFigure } = await imp("scripts/mage-sprites.mjs");
const at = (p,x,y)=>x<0||y<0||x>=p.width||y>=p.height?[0,0,0,0]:[...p.data.subarray((y*p.width+x)*4,(y*p.width+x)*4+4)];
for (const [n,d] of [["mage-2","assets/sprite-sources/mage-2"],["c1","assets/sprite-sources/craftsman-1"],["c2",process.argv[3]],["c3","assets/sprite-sources/craftsman-3"]]) {
  const f = readFigure(d), h = f.drawings.get("head").get("level").layers.body; let T=99,B=-1; for (let y=0;y<h.height;y++) for (let x=0;x<h.width;x++) if (at(h,x,y)[3]) {T=Math.min(T,y);B=y;}
  const c = structuredClone(f); for (const [p,ds] of c.drawings) for (const g of ds.values()) for (const [l,q] of Object.entries(g.layers)) for (let i=0;i<q.data.length;i+=4) if (q.data[i+3]) { const dark = Math.max(q.data[i],q.data[i+1],q.data[i+2])<80; q.data.set([p==="nearLeg"?1:p==="farLeg"?2:0, l==="start"?1:0, dark?1:0],i); }
  for (const worn of [[],["kaftan"]]) { const s = joinFigure(c,worn).sheets.idle; const r=[]; for (let k=0;k<4;k++) for (const leg of [1,2]) { const any=new Set(), fill=new Set(); for (let y=0;y<64;y++) for (let x=0;x<64;x++) { const q=at(s,k*64+x,y); if (q[3]&&q[0]===leg&&q[1]===1) { any.add(y); if(!q[2]) fill.add(y);} } r.push(`${any.size}/${fill.size}`); } console.log(n, worn, "bare head lines", B-T+1, "trouser lines any/lighter than edge, near far per frame:", r.join(" ")); }
}
const S=8, jobs=["idle","run","bend","death"].flatMap(s=>[["today",`assets/sprites/craftsman-${s}.png`],["mage",`assets/sprite-variants/characters/elementalMage/2/${s}.png`]].map(([n,p])=>[s,p]));
const w=4*64*S,hh=8*40*S,o={width:w,height:hh,data:new Uint8Array(w*hh*4).fill(255)};
jobs.forEach(([s,p],ri)=>{const a=readPicture(`assets/sprite-variants/characters/craftsman/3/${s}.png`),b=readPicture(p); for(let f=0;f<Math.min(4,b.width/64);f++)for(let y=0;y<40;y++)for(let x=0;x<64;x++){const A=at(a,f*64+x,y+24)[3],Bq=at(b,f*64+x,y+24)[3];const c=A&&Bq?[90,90,90,255]:A?[40,90,220,255]:Bq?[230,90,60,255]:null;if(c)for(let i=0;i<S;i++)for(let j=0;j<S;j++)o.data.set(c,((ri*40*S+y*S+i)*w+f*64*S+x*S+j)*4);}});
writePicture(join(process.argv[2],"over.png"),o);
