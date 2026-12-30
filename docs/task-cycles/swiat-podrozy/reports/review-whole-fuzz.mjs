import * as W from "../../dist/browser/sim/journey-world.js";
import { journeyTile } from "../../dist/browser/sim/journey-tiles.js";
import { wayToResource, wayToCamp } from "../../dist/browser/sim/journey-paths.js";
import assert from "node:assert/strict";
const dist=(a,b)=>Math.max(Math.abs(a.q-b.q),Math.abs(a.r-b.r),Math.abs(a.q+a.r-b.q-b.r));
const R=n=>Math.floor(Math.random()*n), IDS=["stick","berry","moss","fiber","mushroom","herb"];
let ways=0,none=0;
for(let k=0;k<400;k++){const seed=R(2**32);let w=W.newJourneyWorld(seed);const model=new Map([["0,0",{at:{q:0,r:0},res:[]}]]);
 for(let i=0;i<60;i++){const at={q:R(17)-8,r:R(17)-8};w=W.revealJourneyTile(w,at);if(!model.has(at.q+","+at.r))model.set(at.q+","+at.r,{at,res:journeyTile(seed,at).resources.map(x=>({...x,max:x.stock}))});}
 for(let m=1;m<=200;m++){
  if(R(2)){const t=[...model.values()][R(model.size)],id=IDS[R(6)],n=1+R(14);const x=t.res.find(y=>y.id===id);const o=W.takeJourneyPieces(w,t.at,id,n);assert.equal(o.taken,Math.min(n,x?.stock??0));if(x)x.stock-=o.taken;w=o.world;}
  w=W.journeyWorldMinute(w,m);for(const t of model.values())for(const x of t.res)if(m%x.renewMinutes===0&&x.stock<x.max)x.stock++;
  if(m%50===0){const back=W.readJourneyWorld(JSON.parse(JSON.stringify(W.saveJourneyWorld(w))));assert.deepEqual(back,w);w=back;
   const short=[...model.values()].filter(t=>t.res.some(x=>x.stock<x.max)).length;assert.equal(W.saveJourneyWorld(w).missing.length,short);}
 }
 for(const t of model.values())assert.deepEqual(W.revealedTile(w,t.at).resources.map(x=>x.stock),t.res.map(x=>x.stock));
 for(let i=0;i<10;i++){const from={q:R(17)-8,r:R(17)-8},id=IDS[R(6)];
  const goal=[...model.values()].filter(t=>t.res.some(x=>x.id===id&&x.stock>0)).map(t=>t.at).sort((a,b)=>dist(from,a)-dist(from,b)||a.r-b.r||a.q-b.q)[0];
  const way=wayToResource(w,from,id);if(!goal){assert.equal(way,null);none++;continue;}
  ways++;let next=from;if(dist(from,goal)){next=[];for(let q=-1;q<2;q++)for(let r=-1;r<2;r++){const b={q:from.q+q,r:from.r+r};if(dist(b,from)===1&&dist(b,goal)===dist(from,goal)-1)next.push(b);}next=next.sort((a,b)=>a.r-b.r||a.q-b.q)[0];}
  assert.deepEqual(way,{tile:goal,minutes:5*dist(from,goal),next});}}
console.log("ok",{ways,none});
