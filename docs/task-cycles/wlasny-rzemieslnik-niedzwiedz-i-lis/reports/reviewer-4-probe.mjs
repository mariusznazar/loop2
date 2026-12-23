// Run from the root of a worktree: node <this file> <directory for pictures>
import { join } from "node:path";
import { pathToFileURL } from "node:url";
const root = process.cwd(), out = process.argv[2];
const imp = (p) => import(pathToFileURL(join(root, p)).href);
const { readFigure, PARTS } = await imp("scripts/mage-materials.mjs");
const { joinFigure } = await imp("scripts/mage-sprites.mjs");
const { readPicture, writePicture, hex } = await imp(".claude/skills/loop2-scene-art/image.mjs");
const fig = readFigure("assets/sprite-sources/craftsman-3");
const mage = readFigure("assets/sprite-sources/mage-2");
const N = 64;
const px = (p, x, y) => (x < 0 || y < 0 || x >= p.width || y >= p.height ? [0,0,0,0] : [...p.data.subarray((y*p.width+x)*4, (y*p.width+x)*4+4)]);
const clone = (f) => structuredClone(f);
// Paint each part and layer a code colour, to learn which part/layer owns each visible pixel.
const names = Object.keys(PARTS), layers = ["body","start","kaftan"];
const coded = clone(fig);
for (const [part, ds] of coded.drawings) for (const d of ds.values()) layers.forEach((l, li) => {
  const p = d.layers[l]; for (let i = 0; i < p.data.length; i += 4) if (p.data[i+3]) { p.data[i] = names.indexOf(part)+1; p.data[i+1] = li+1; }
});
const plain = joinFigure(fig, []), kaf = joinFigure(fig, ["kaftan"]);
const cp = joinFigure(coded, []), ck = joinFigure(coded, ["kaftan"]);
for (const [tag, j, c] of [["plain", plain, cp], ["kaftan", kaf, ck]]) for (const s in j.sheets) for (let f = 0; f < j.sheets[s].width/N; f++) {
  const own = {}, legs = {nearLeg:new Set(), farLeg:new Set()}; const rowsBodyTorso=[];
  for (let y=0;y<N;y++) for (let x=0;x<N;x++) { const q = px(c.sheets[s], f*N+x, y); if (!q[3]) continue; const k = names[q[0]-1]+"/"+layers[q[1]-1]; own[k]=(own[k]??0)+1; if (names[q[0]-1] in legs) legs[names[q[0]-1]].add(y); if (k==="torso/body") rowsBodyTorso.push([x,y,hex(px(j.sheets[s],f*N+x,y))].join()); }
  const h = j.hands[s][f]; const at = Object.entries(h).map(([a,[x,y]]) => { const q = px(c.sheets[s], f*N+x, y); return `${a}@${x},${y}=${q[3]?names[q[0]-1]+"/"+layers[q[1]-1]:"CLEAR"}`; });
  console.log(tag, s, f+1, JSON.stringify(own), at.join(" "), "torso body:", rowsBodyTorso.join(" "));
}
// room around the bare head and behind the torso inside the cell
for (const [part, ds] of fig.drawings) for (const [n, d] of ds) { const b = {}; for (const l of layers) { let L=99,T=99,R=-1,B=-1; const p=d.layers[l]; for (let y=0;y<p.height;y++) for (let x=0;x<p.width;x++) if (px(p,x,y)[3]) {L=Math.min(L,x);R=Math.max(R,x);T=Math.min(T,y);B=Math.max(B,y);} b[l]=R<0?"-":`x${L}-${R} y${T}-${B}`; } const h=d.points.hand; console.log("cell",part,n,JSON.stringify(b), h?`hand ${h} body ${hex(px(d.layers.body,...h))} start ${px(d.layers.start,...h)[3]} kaftan ${px(d.layers.kaftan,...h)[3]}`:""); }
// overlap with today's craftsman and mage 2, best over shifts: silhouette IoU, equal colours, equal edges
const strip = (p, i) => { const m=[]; for (let y=0;y<N;y++) for (let x=0;x<N;x++) m.push(px(p,i*N+x,y)); return m; };
for (const s of ["idle","run","bend","death"]) for (const [nm, path] of [["today",`assets/sprites/craftsman-${s}.png`],["mage2",`assets/sprite-variants/characters/elementalMage/2/${s}.png`]]) {
  const q = readPicture(path); const n = Math.min(q.width/N, plain.sheets[s].width/N); let r=[];
  for (let f=0;f<n;f++) { const a=strip(plain.sheets[s],f), b=strip(q,f); let best=[0]; for (let dx=-6;dx<=6;dx++) for (let dy=-4;dy<=4;dy++) { let i=0,u=0,e=0; for (let y=0;y<N;y++) for (let x=0;x<N;x++) { const A=a[y*N+x], X=x+dx,Y=y+dy, B=X>=0&&Y>=0&&X<N&&Y<N?b[Y*N+X]:[0,0,0,0]; if (A[3]&&B[3]) {i++; if (hex(A)===hex(B)) e++;} if (A[3]||B[3]) u++; } if (i/u>best[0]) best=[i/u,dx,dy,e]; } r.push(best.map((v,i)=>i?v:v.toFixed(2)).join("/")); }
  console.log("overlap", nm, s, r.join("  "));
}
// pictures: every sheet at 7x on snow, both point sets; and mage 2 kaftan beside
const S = 7;
function draw(file, rows) { const W = Math.max(...rows.map(r=>r.length)), w=W*46*S, h=rows.length*36*S; const o={width:w,height:h,data:new Uint8Array(w*h*4)}; for (let i=0;i<o.data.length;i+=4) o.data.set([222,230,238,255],i);
  rows.forEach((r,ri)=>r.forEach(([p,f,hands],ci)=>{ for (let y=0;y<34;y++) for (let x=0;x<46;x++) { let q=px(p,f*N+x+8,y+30); if (!q[3]) continue; for (let a=0;a<S;a++) for (let b=0;b<S;b++) o.data.set(q,((ri*36*S+y*S+a)*w+ci*46*S+x*S+b)*4); }
   if (hands) Object.values(hands).forEach(([x,y],k)=>{ for (let a=2;a<5;a++) for (let b=2;b<5;b++) o.data.set(k?[0,255,0,255]:[255,0,255,255],((ri*36*S+(y-30)*S+a)*w+ci*46*S+(x-8)*S+b)*4); }); })); writePicture(join(out,file),o); }
const row=(j,s,from,to,m)=>Array.from({length:to-from},(_,i)=>[j.sheets[s],from+i,m?j.hands[s][from+i]:null]);
for (const [t,j] of [["plain",plain],["kaftan",kaf]]) { draw(`${t}-a.png`,[row(j,"idle",0,4),row(j,"run",0,3),row(j,"run",3,6)]); draw(`${t}-b.png`,[row(j,"bend",0,3),row(j,"bend",3,6)]); draw(`${t}-c.png`,[row(j,"death",0,4),row(j,"death",4,8)]); }
draw("hands.png",[row(kaf,"idle",0,4,1),row(kaf,"run",0,4,1),[...row(kaf,"run",4,6,1),...row(kaf,"bend",0,2,1)],row(kaf,"bend",2,6,1),row(kaf,"death",0,4,1),row(kaf,"death",4,8,1)]);
const mp=joinFigure(mage,[]), mk=joinFigure(mage,["kaftan"]);
draw("mage.png",[[ [mp.sheets.idle,0],[mk.sheets.idle,0],[plain.sheets.idle,0],[kaf.sheets.idle,0] ],row(mk,"run",0,4),row(mk,"bend",0,4),row(mk,"death",4,8)]);
// reviewer-4: the bare body and the three craftsmen side by side; craftsman 2's materials stand in ../c2
const bare = clone(fig); for (const ds of bare.drawings.values()) for (const d of ds.values()) d.layers.start.data.fill(0);
const bj = joinFigure(bare, []);
draw("bare.png",[row(bj,"idle",0,4),row(bj,"run",0,4),row(bj,"bend",0,4),row(bj,"death",0,4),row(bj,"death",4,8)]);
const f1 = readFigure("assets/sprite-sources/craftsman-1"), f2 = readFigure("../c2");
const all = [f1, f2, fig].flatMap((f) => [joinFigure(f, []), joinFigure(f, ["kaftan"])]);
const black = (j) => { const k = structuredClone(j); for (const p of Object.values(k.sheets)) for (let i=0;i<p.data.length;i+=4) if (p.data[i+3]) p.data.set([20,20,30],i); return k; };
const sel = all.map(black);
draw("three.png",[["idle",0],["run",0],["bend",0],["death",7]].flatMap(([s,i]) => [all.map((j)=>[j.sheets[s],i]), sel.map((j)=>[j.sheets[s],i])]));
const mi = [mp,mk,plain,kaf];
draw("mage2.png",[mi.map(j=>[j.sheets.idle,0]),mi.map(black).map(j=>[j.sheets.idle,0]),mi.map(j=>[j.sheets.run,0]),mi.map(black).map(j=>[j.sheets.run,0])]);
for (const [n, g] of [["c1",f1],["c2",f2]]) { const J=joinFigure(g,[]), K=joinFigure(g,["kaftan"]);
 for (const [t,A,B] of [["plain",plain,J],["kaftan",kaf,K]]) for (const s in A.sheets) { const r=[]; for (let f=0;f<A.sheets[s].width/N;f++){const a=strip(A.sheets[s],f),b=strip(B.sheets[s],f);let best=[0];for(let dx=-6;dx<=6;dx++)for(let dy=-5;dy<=5;dy++){let i=0,u=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x+dx,Y=y+dy,p=a[y*N+x][3],q=X>=0&&Y>=0&&X<N&&Y<N?b[Y*N+X][3]:0;if(p&&q)i++;if(p||q)u++;}if(i/u>best[0])best=[i/u];}r.push(best[0].toFixed(2));}console.log("vs",n,t,s,r.join(" "));} }
for (const [t,j] of [["plain",plain],["kaftan",kaf]]) for (const s in j.sheets) for (let f=0;f<j.sheets[s].width/N;f++){const a=strip(j.sheets[s],f);let L=99,R=-1,T=99,B=-1;a.forEach((q,i)=>{if(q[3]){const x=i%N,y=i/N|0;L=Math.min(L,x);R=Math.max(R,x);T=Math.min(T,y);B=Math.max(B,y);}});console.log("box",t,s,f+1,`${R-L+1}x${B-T+1} x${L}-${R} y${T}-${B} mid ${(L+R)/2}`);}
