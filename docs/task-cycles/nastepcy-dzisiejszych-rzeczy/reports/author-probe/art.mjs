import {Grid,join,noise,stick,lump,save} from "./pen.mjs";
const OUT=".runs/author/grids";
// ---------- sticks: A outline, B dark, C mid, D light, E cut wood, F cord
const WOOD={A:"#2a1810",B:"#71482a",C:"#a87343",D:"#d6a567",E:"#f0d9a4",F:"#e9dfc0",G:"#927750"};
const W=["D","C","B"];
{ // 1: three sticks thrown across one another
  const g=new Grid(24,15);
  g.lay(stick(3,4,20,12,0.9,W,1),"A").rows(["E","E"],2,3);
  g.lay(stick(2,11,21,8,0.9,W,2),"A").rows(["E","E"],21,7);
  g.lay(stick(8,13,15,2,1,W,3),"A").rows(["EE"],15,1);
  save(`${OUT}/stick-1.txt`,g.text().slice(1).map(r=>r.slice(1,23)),WOOD);}
{ // 2: one fallen branch with its forks
  const g=new Grid(24,14);
  g.lay(stick(12,9,16,2,0.6,W,1),"A");
  g.lay(stick(16,8,21,4,0.6,W,1),"A");
  g.lay(stick(7,10,4,4,0.6,W,1),"A");
  g.lay(stick(15,9,20,12,0.6,W,1),"A");
  g.lay(stick(13,9,22,8,0.6,W,1),"A");
  g.lay(stick(2,11,14,9,1.4,W,5),"A").rows(["CC","CB"],15,8);
  g.rows(["E","E","E"],1,10);g.rows(["BB"],9,9);
  save(`${OUT}/stick-2.txt`,g.text(),WOOD);}
{ // 3: a bound bundle lying on its side, its cut ends to the left
  const g=new Grid(22,13);
  g.lay(stick(4,10,17,10.5,0.9,W,1),"A").lay(stick(5,2,18,2.6,0.9,W,2),"A").lay(stick(3,5,20,4.8,0.9,W,3),"A").lay(stick(4,7.4,19,8,0.9,W,4),"A");
  for(const [x,y] of [[2,9],[3,1],[1,4],[2,7]])g.rows([".AA.","AEEA","AECA",".AA."],x-1,y-1);
  g.rows([".AA.","AFGA","AFGA","AFGA","AFGA","AFGA","AFGA","AFGA","AFGA","AFGA","AFGA","AFGA",".AA."],11,0);
  save(`${OUT}/stick-3.txt`,g.text(),WOOD);}
// ---------- bush: A outline, B-E leaf from dark to light, H stem dark, I stem, R S T berry
const LEAF={A:"#1f2412",B:"#3d4a1c",C:"#5d7026",D:"#839436",E:"#b0b850",H:"#3a2416",I:"#7a5230",J:"#a5743f",R:"#6d1226",S:"#c22a42",T:"#f0767a"};
const L=["E","D","C","B"];
const berry=(g,x,y)=>g.rows(["TS","SR"],x,y);
function outline(g,k){const add=[];for(let y=0;y<g.h;y++)for(let x=0;x<g.w;x++)if(g.get(x,y)!=="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g.get(x+a,y+b)==="."))add.push([x,y]);for(const [x,y] of add)g.set(x,y,k);}
// leaves: small slanted strokes, each a tone over or under the lump it lies on
function leaves(g,step=3){const up={B:"C",C:"D",D:"E",E:"E"},down={E:"D",D:"C",C:"B",B:"B"};
  for(let y=1;y<g.h-1;y+=2)for(let x=(y%4===1?1:2);x<g.w-1;x+=step){const j=Math.floor(noise(x,y,21)*2);const a=g.get(x+j,y),b=g.get(x+j+1,y+1),c=g.get(x+j,y+1);
    if(up[a]&&noise(x,y,22)<.75)g.set(x+j,y,up[a]);if(down[b])g.set(x+j+1,y+1,down[b]);if(down[c]&&noise(x,y,23)<.4)g.set(x+j,y+1,down[c]);}}
{ // 1: a full round bush, closed down to the ground
  const g=new Grid(29,27);
  const o={rough:0.42,grain:.3};
  for(const [x,y,rx,ry,b,s] of [[7,17,6.4,6.6,.14,1],[21.5,16.5,6.6,6.8,.14,2],[14,20,8.4,6,.22,3],[9,10,6.6,6.2,0,4],[19,9.4,7,6.4,.02,5],[14,7,6.8,6,-.06,6],[14,14.5,7,6,.06,7]])
    g.lay(lump(x,y,rx,ry,L,{...o,bias:b,s}),b>.1?"A":"B");
  leaves(g);outline(g,"A");
  for(const [x,y] of [[8,8],[13,4],[19,7],[15,11],[23,14],[5,15],[10,17],[18,17],[14,21],[21,20]])berry(g,x,y);
  save(`${OUT}/berry-1.txt`,g.text(),LEAF);}
{ // 2: an open bush of bare branches that fork from one root, with bunches of berries at their tips and few leaves
  const g=new Grid(31,27);
  const S=["J","I","I"];
  const twig=(...q)=>g.lay(stick(...q,.5,S,1),"H");
  for(const q of [[5,14,2,9],[9,10,8,4],[21,10,22,4],[25,14,28,9],[15,10,12,3],[15,11,18,3],[6,17,1,17],[24,17,29,17],[11,17,11,11],[19,17,19,11],[11,20,5,21],[19,20,25,21]])twig(...q);
  for(const q of [[14,25,5,14],[16,25,25,14],[14,24,9,10],[16,24,21,10],[15,25,15,10]])g.lay(stick(...q,0.8,["J","I","H"],1),"H");
  const leaf=(x,y,d)=>{const m=new Map();for(const [a,b,k] of [[0,0,"C"],[1,0,"D"],[1,-1,"E"],[2,-1,"D"]])m.set(`${x+a*d},${y+b}`,k);g.lay(m,"A");};
  for(const [x,y,d] of [[6,8,-1],[24,8,1],[14,6,1],[7,13,1],[22,14,1],[3,14,-1],[13,14,-1],[17,8,1],[27,14,1],[8,19,-1],[21,19,1]])leaf(x,y,d);
  const bunch=(x,y)=>{const m=new Map();for(const [a,b,k] of [[0,0,"T"],[1,0,"S"],[0,1,"S"],[1,1,"R"],[2,1,"S"],[2,2,"R"],[1,2,"S"]])m.set(`${x+a},${y+b}`,k);g.lay(m,"R");};
  for(const [x,y] of [[1,6],[7,2],[12,1],[17,1],[21,3],[26,7],[1,16],[27,16],[10,9],[18,10],[4,20],[24,20]])bunch(x,y);
  save(`${OUT}/berry-2.txt`,g.text(),LEAF);}
{ // 3: short bare stems that carry three separate heads of leaves
  const g=new Grid(29,27);
  const S=["J","I","H"];
  for(const [a,b,c,d] of [[13,25,7,17],[15,25,21.5,17],[14,25,14,11]])g.lay(stick(a,b,c,d,0.7,S,1),"H");
  const o={rough:0.42,grain:.3};
  g.lay(lump(6.6,14.4,6,5.2,L,{...o,s:11}),"A").lay(lump(21.8,13.8,6.2,5.4,L,{...o,s:12}),"A").lay(lump(14.2,6.4,7.4,5.4,L,{...o,s:13}),"A");
  leaves(g);
  for(const [x,y] of [[3,13],[7,16],[9,12],[10,5],[14,8],[18,4],[14,2],[19,15],[23,16],[24,11]])berry(g,x,y);
  save(`${OUT}/berry-3.txt`,g.text(),LEAF);}
// ---------- moss
const MOSS={A:"#1c2a14",B:"#39571d",C:"#63902a",D:"#97c23c",E:"#cfe46c",H:"#7a3b22",I:"#d08a3c"};
save(`${OUT}/moss-1.txt`,[ // one swollen cushion with its spore stalks
"....I....I....",
"....H.I..H.I..",
"..I.H.H.AH.H..",
"..H.AAHAEAAH..",
"..AAEEDDEDDA..",
".AEEDDEDDDCCA.",
".ADEDCDDCDCCA.",
"AEDDCDDCCDCBBA",
"ADCDCCDCBCCCBA",
"ABCCBCCBCBBBBA",
".AAAAAAAAAAAA."],MOSS);
save(`${OUT}/moss-2.txt`,[ // a flat mat that creeps out in lobes on every side
"....AAA...AAA...",
".AAAEDEA.AEDDAA.",
"AEDDCDDCACDCDEDA",
"ADCDEDCDDEDCDDCA",
".ABCDCDCDCDEDCA.",
"AEDCDDEDCDDCDDCA",
"ADDCBCDCDCBCDCBA",
".AABCDCBCDCBAAA.",
"...ACBAAACCBA...",
"....AA...AAA...."],MOSS);
save(`${OUT}/moss-3.txt`,[ // upright shoots with bristling leaves
"......E.......",
".E...DED...E..",
"DED..ADA..DED.",
"ADA.DDEDD.ADA.",
"DDED.ADA.DDED.",
".ADAEDDDEDADA.",
"DDDED.AD.EDDDD",
".ADA.DDED.ADA.",
".DCDDDADDDCDC.",
"ACBCDCBCDCBCBA",
".ABBCBABCBBBA.",
"..AAAAAAAAAA.."],MOSS);
// ---------- dust: A rim, C seam, D body, E lit; F G soil of a clod
const DUST={A:"#4c3b32",C:"#9c8a78",D:"#cbbca8",E:"#eee4d3",F:"#3b2a22",G:"#7d5a3e"};
function cloud(g,puffs,s){const rim=new Map();
  for(const [x,y,r,q=r] of puffs)for(const k of lump(x,y,r+.9,q+.9,["A"],{s,rough:0}).keys())rim.set(k,"A");
  g.lay(rim);
  for(const [x,y,r,q=r] of puffs){const m=new Map();
    for(let b=0;b<16;b++)for(let a=0;a<16;a++){const u=(a-x)/r,v=(b-y)/q;if(Math.hypot(u,v)>1)continue;m.set(`${a},${b}`,Math.hypot(u+.35,v+.45)<.62?"E":Math.hypot(u+.2,v+.3)<1?"D":"C");}
    g.lay(m);}
  return g;}
const clods=(g,list)=>{for(const [x,y,n] of list)g.rows(n>1?["GG","FF"]:["GF"],x,y);return g;};
const SCRAP={4:[".AAA.","AEEDA","AEDDA","ADDCA",".AAA."],3:[".AA.","AEDA","ADCA",".AA."],2:[".A.","ADA",".A."],1:["AD"]};
// puffs [x,y,r]; a scrap [left,top,-size] is one of the stamps
const puffs=(list)=>{const g=cloud(new Grid(16,16),list.filter(p=>p[2]>0),0);for(const [x,y,n] of list)if(n<0)g.rows(SCRAP[-n],x,y);return g;};
save(`${OUT}/dust-1.txt`,join([ // one billow that swells, rises and shrinks away upward
  puffs([[4,10.8,2.8],[11.2,11,2.9],[5.6,6.6,3.2],[11,6.8,2.6],[8,9,3.4]]),
  puffs([[3.2,10,2.3],[12.8,10.8,2],[11.6,5.6,2.3],[8.8,9.4,3],[5.6,5.2,3.3],[6,12,1.7]]),
  puffs([[2.6,8.6,1.8],[13,9.6,1.5],[11.8,4.4,1.7],[8.8,8.6,2.3],[5.6,4.2,2.8]]),
  puffs([[8.6,7.6,1.8],[5.4,3.6,2.3],[0,7,-3],[12,7,-3],[10,1,-3]]),
  puffs([[7,5,-3],[3,1,-4],[0,6,-2],[13,6,-2]]),
  puffs([[4,1,-3],[9,5,-2]]),
  puffs([[5,0,-2],[10,4,-1]]),
  puffs(a private note of the author)]),DUST);
save(`${OUT}/dust-2.txt`,join([ // a low roll that runs out to both sides along the ground
  puffs([[4,10.8,2.7],[11.6,10.4,3],[8.4,8.6,3.3],[5.6,9.4,2.4]]),
  puffs([[2.8,11,2.2],[12.4,10.4,2.8],[8.6,10,2.4],[5.6,9.8,2.5]]),
  puffs([[2.4,11,1.9],[5.6,11.6,1.6],[12.8,10.6,2.4],[9.6,12,1.3]]),
  puffs([[0,9,-4],[11,8,-4],[5,11,-3],[9,12,-2]]),
  puffs([[0,10,-3],[12,9,-3],[4,12,-2]]),
  puffs([[0,10,-2],[13,10,-2]])]),DUST);
save(`${OUT}/dust-3.txt`,join([ // a burst: puffs flung up and apart from a low mound, with clods of soil that fall back
  clods(puffs([[3.6,11.2,2.6],[11.8,11.4,2.4],[7.6,10,3.4]]),[[3,6,1],[7,3,2],[12,6,1]]),
  clods(puffs([[7.4,12,3.9,1.8],[2.8,6.6,2],[12.8,7.4,1.7],[7.8,5.2,2.2]]),[[4,2,2],[11,3,1],[0,2,1]]),
  clods(puffs([[4.6,12.6,1.7,1.2],[10.4,12.6,1.5,1.1],[2.2,4.2,1.8],[13,5,1.6],[8,2.8,2]]),[[5,7,2],[10,8,1],[0,8,1]]),
  clods(puffs([[0,2,-4],[12,3,-3],[6,0,-4],[4,12,-2]]),[[5,9,2],[10,10,2],[1,11,1]]),
  clods(puffs([[1,2,-3],[13,3,-2],[7,0,-3]]),[[5,12,2],[11,12,2]]),
  clods(puffs([[1,2,-2],[8,0,-2]]),[[5,13,2],[11,13,2]]),
  clods(puffs(a private note of the author),a private note of the author)]),DUST);
// ---------- campfire: A outline, B-E stone, P pit, H-K wood, L cut wood, R S ember, T orange, Y yellow
const FIRE={A:"#17151a",B:"#3d3d45",C:"#61636b",D:"#8a8d92",E:"#b5b7b4",P:"#0b080a",H:"#2c1a12",I:"#573820",J:"#87592f",K:"#b3814a",L:"#dcb87c",R:"#a81614",S:"#e24a18",T:"#f59328",Y:"#ffd65c"};
const ST=["E","D","C","B"],LG=["K","J","I"];
const stone=(g,x,y,rx,ry,s=1)=>g.lay(lump(x,y,rx,ry,ST,{s,grain:.2}),"A");
const log=(g,x0,y0,x1,y1,r,s=1)=>g.lay(stick(x0,y0,x1,y1,r,LG,s),"H");
const end=(g,x,y,r=2.2)=>{const m=new Map();for(let b=-3;b<=3;b++)for(let a=-3;a<=3;a++){const d=Math.hypot(a,b);if(d<=r)m.set(`${x+a},${y+b}`,a===0&&b===0?"I":d<1.5?"K":"L");}g.lay(m,"H");};
const pit=(g,cx,cy,rx,ry)=>{for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(Math.hypot((x-cx)/rx,(y-cy)/ry)<=1)g.set(x,y,"P");};
// pixels of the tongues [x, foot, height, half width, lean], each pixel with its depth from the edge
function tongues(list,s){const inside=new Set();
  for(const [x0,foot,h,w,lean] of list)for(let y=foot-h;y<=foot;y++){const t=(foot-y)/h;const hw=w*(t<.25?.72+t*1.12:Math.pow((1-t)/.75,.8));const c=x0+lean*t*t;
    for(let x=0;x<32;x++)if(Math.abs(x-c)<=hw)inside.add(`${x},${Math.round(y)}`);}
  const depth=new Map();let left=new Set(inside),d=0;
  while(left.size){const edge=[...left].filter(at=>{const [x,y]=at.split(",").map(Number);return [[1,0],[-1,0],[0,-1]].some(([a,b])=>!left.has(`${x+a},${y+b}`));});if(!edge.length){for(const a of left)depth.set(a,d);break;}for(const a of edge){depth.set(a,d);left.delete(a);}d++;}
  return depth;}
function fire(name,back,front,frames){
  const full=[],low=[];
  for(const {big,small} of frames){
    const base=new Grid(32,32);back(base);
    const top=new Grid(32,32);front(top);
    const b=tongues(big),m=tongues(small);
    const f=base.copy(),l=base.copy();
    for(const [at,d] of b){const [x,y]=at.split(",").map(Number);f.set(x,y,["R","S","T"][Math.min(2,d)]);}
    for(const [at,d] of m){if(!b.has(at))continue;const [x,y]=at.split(",").map(Number);const k=["S","T","Y"][Math.min(2,d)];f.set(x,y,k);l.set(x,y,k);}
    for(const g of [f,l])for(let y=0;y<32;y++)for(let x=0;x<32;x++)if(top.get(x,y)!==".")g.set(x,y,top.get(x,y));
    full.push(f);low.push(l);}
  save(`${OUT}/campfire-${name}-full.txt`,join(full),FIRE);save(`${OUT}/campfire-${name}-low.txt`,join(low),FIRE);}
// 1: a ring of cobbles round crossed logs
fire(1,g=>{pit(g,15.5,19.5,11,8);
  for(const [x,y,s] of [[5,16,1],[9,12.6,2],[14,11.4,3],[19.5,11.8,4],[24,14,5]])stone(g,x,y,2.6,2.3,s);
  log(g,8,17,22,22,1.5,1);log(g,23,17,9,22,1.5,2);},
 g=>{for(const [x,y,rx,s] of [[3.6,20.6,2.7,6],[27,18.6,2.7,7],[26,23.4,2.8,8],[6,24.6,2.9,9],[11.6,27,3,10],[21,26.8,3,11],[16.4,27.8,2.4,12]])stone(g,x,y,rx,2.5,s);},
 [{big:[[15.5,22,11,5,1],[10.5,22,7,2.4,-1],[20.5,22,7,2.4,1]],small:a private note of the author},
  {big:[[15.5,22,16,5.4,-2],[10.5,22,9,2.6,-1],[20.5,22,11,2.8,1]],small:a private note of the author},
  {big:[[15,22,14,5.4,2],[10,22,11,2.7,0],[20.5,22,8,2.8,2]],small:a private note of the author},
  {big:[[16,22,17,5,1],[10.5,22,8,2.6,-2],[21,22,9,2.6,-1]],small:a private note of the author}]);
// 2: logs leaned together into a cone, wedged by a few large stones; the flame wraps the cone
fire(2,g=>{for(let y=12;y<27;y++)for(let x=0;x<32;x++)if(Math.abs(x-15.5)<(y-8)*.55)g.set(x,y,"P");
  log(g,21,24,13,5,1.3,1);log(g,10,24,18,5,1.3,2);log(g,5,26,18.5,3,1.4,3);log(g,26,26,12.6,3,1.4,4);},
 g=>{stone(g,4,26.4,3.2,2.8,1);stone(g,27,26.4,3.2,2.8,2);stone(g,10.6,28,3,2.2,3);stone(g,20,28,3.4,2.2,4);},
 [{big:a private note of the author,small:a private note of the author},
  {big:[[15.5,26,18,6,-2],[20,26,11,3,3]],small:a private note of the author},
  {big:[[15.5,26,16,6.2,2],[11,26,12,3,-2]],small:a private note of the author},
  {big:[[15.5,26,21,5.6,1],[20.5,26,9,3,2],[10.5,26,9,3,-3]],small:a private note of the author}]);
// 3: four logs laid square on a bed of flat slabs
fire(3,g=>{log(g,5,14,26,14,1.7,1);for(let y=15;y<=22;y++)for(let x=6;x<=25;x++)g.set(x,y,"P");},
 g=>{for(const [x,y,rx,s] of [[4.6,27.6,4,1],[13,28.4,5,2],[22,28.2,4.6,3],[28,27,2.8,4]])stone(g,x,y,rx,1.9,s);
  log(g,2,23.4,29,23.4,2,5);end(g,7,18,2.7);end(g,24,18,2.7);end(g,2,23,2);},
 [{big:[[15.5,21,10,5.6,0],[11,21,7,2.6,0],[20,21,7,2.6,0]],small:[[13,21,5,2.8,0],[18,21,5,2.8,0]]},
  {big:[[13,21,15,4,-1],[19,21,12,3.6,2],[15.5,21,8,6.4,0]],small:[[13,21,6,2.8,-1],[18,21,5,2.8,1]]},
  {big:[[12.5,21,12,3.8,-1],[18.5,21,16,4,1],[15.5,21,8,6.4,0]],small:[[13,21,5,2.8,0],[18,21,6,2.8,0]]},
  {big:[[12.5,21,10,3.6,1],[16,21,17,4.2,-1],[20,21,10,3,1]],small:[[13,21,6,2.8,1],[18,21,5,3,-1]]}]);
