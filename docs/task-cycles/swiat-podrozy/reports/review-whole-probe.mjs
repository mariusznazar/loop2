import { journeyPatch, journeyTile, drawnTile } from "../../dist/browser/sim/journey-tiles.js";
import * as W from "../../dist/browser/sim/journey-world.js";
import { wayToResource, wayToCamp } from "../../dist/browser/sim/journey-paths.js";
const ST=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const D=(a)=> (Math.abs(a.q)+Math.abs(a.r)+Math.abs(a.q+a.r))/2;
// 1 touching patches and start radius, over many random seeds
let bad=0,borders=0,start=0; const turns=[];
for(let s=0;s<300;s++){const seed=Math.floor(Math.random()*2**32);
 const m=new Map();const R=26;
 for(let q=-R;q<=R;q++)for(let r=-R;r<=R;r++){const a={q,r};if(D(a)>R)continue;const p=journeyPatch(seed,a);m.set(q+","+r,[p.a+","+p.b,journeyTile(seed,a).land]);if(D(a)<=3&&m.get(q+","+r)[1]!=="forest")start++;}
 for(const [k,[p,l]] of m){const [q,r]=k.split(",").map(Number);for(const [x,y] of ST){const n=m.get((q+x)+","+(r+y));if(n&&n[0]!==p){borders++;if(n[1]===l)bad++;}}}}
console.log({borders,bad,start});
// 2 frequency of lying per resource and independence
{const c={};for(let s=0;s<200;s++)for(let q=-15;q<=15;q++)for(let r=-15;r<=15;r++){const t=drawnTile(s*7919,{q,r});for(const x of t.resources){const k=t.land+" "+x.id;c[k]??=[0,0,0];c[k][0]++;c[k][1]+=x.chance;c[k][2]+=x.lies;}}
for(const k in c)console.log(k,(c[k][1]/c[k][0]).toFixed(3),(c[k][2]/c[k][0]).toFixed(3));}
// 3 saved size, zigzag directions
function run(seed,dir,gather){let w=W.newJourneyWorld(seed),min=0,max=0,at={q:0,r:0},i=0;const pass=n=>{while(n--)w=W.journeyWorldMinute(w,++min)};
 while(min+10<=1800){for(let k=0;k<3;k++){const d=dir[i++%dir.length];at={q:at.q+d[0],r:at.r+d[1]};}pass(3);pass(7);w=W.revealJourneyTile(w,at);for(const [x,y] of ST)w=W.revealJourneyTile(w,{q:at.q+x,r:at.r+y});
 if(gather)for(const x of W.revealedTile(w,at).resources.slice(0,4)){w=W.takeJourneyPieces(w,at,x.id,x.stock).world;pass(1);}
 max=Math.max(max,Buffer.byteLength(JSON.stringify(W.saveJourneyWorld(w))));}return [max,w.revealed.size];}
for(const g of [false,true])for(const [n,d] of [ ["straight -1,1",[ [-1,1]]],["straight -1,0",[ [-1,0]]],["zigzag -q -r",[ [-1,0],[0,-1]]],["mostly -q some -r",[ [-1,0],[-1,0],[0,-1]]]])
 console.log(g?"gather":"explore",n,Math.max(...[1,2654435761,918273645].map(s=>run(s,d,g)[0])),run(1,d,g)[1]);
