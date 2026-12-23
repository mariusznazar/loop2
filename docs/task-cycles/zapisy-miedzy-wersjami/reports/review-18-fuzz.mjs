import assert from "node:assert/strict";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import * as V from "./v24.mjs";
import * as N from "../../tests/sim/saved-game-fixture.mjs";
const NOW=1760000100000, M=Number.MAX_SAFE_INTEGER;
let s=+process.argv[2]||1; const R=()=>{s=(s*1664525+1013904223)>>>0;return s/2**32}; const P=a=>a[Math.floor(R()*a.length)];
const docs=[N.DOCUMENT,N.HEADQUARTERS,V.DOCUMENT,V.HEADQUARTERS];
const places=docs.map(d=>N.placesIn(d).filter(p=>!p.includes("tiles")&&p.length>1));
const extra=[M,-M,2**52,2**52+1,-0,1,2,3,"constructor","__proto__","club","stick","berry",JSON.parse('{"__proto__":{"a":1},"constructor":1}'),[1,2,1]];
let fails=0,n=0; const t0=Date.now();
while(Date.now()-t0<70000){ n++;
  const i=Math.floor(R()*4), d=structuredClone(docs[i]); const log=[];
  if(R()<.3&&d.game.run) {d.game.run[P(["death","completion"])]={minute:212,cause:"cold"};log.push("end")}
  for(let k=1+Math.floor(R()*5);k--;){ const p=P(places[i]); let h=d; for(const x of p.slice(0,-1)) h=h?.[x]; if(typeof h!=="object"||h===null) continue;
    const mode=R(); let v; if(mode<.4)v=P(N.HOSTILE_VALUES); else if(mode<.7)v=P(extra); else {const q=P(places[i]); v=structuredClone(q.reduce((o,x)=>o?.[x],docs[i]));}
    if(R()<.15) delete h[p.at(-1)]; else if(R()<.15) h[P(["1","2","3","x","belt","club","__proto__x"])]=v; else h[p.at(-1)]=v; log.push(p.join("."),typeof v==="object"?"obj":String(v)); }
  const b=structuredClone(d);
  try{const r=carriedSave(d,NOW); if(r.kind==="carried") assert.equal(loadSavedGame(savedGame(r.state)).ok,true); assert.deepEqual(d,b);}catch(e){ if(fails++<5)console.log("FAIL",i,log.join(" | "),String(e.message).slice(0,200)); }
}
console.log("throw fuzz",n,"fails",fails);
// conservation of goods over valid items in any slot
const kinds=["stick","bandage","stone","club",null,null], slots=Object.keys(N.HEADQUARTERS.game.team.characters[0].gear).concat("belt","tail");
const club=()=>({kind:"club",numbers:{damage:10+Math.floor(R()*9),blows:20},wear:1});
let bad=0; const T=20000;
for(let j=0;j<T;j++){ const d=structuredClone(R()<.5?N.HEADQUARTERS:N.DOCUMENT), g=d.game; const tot={}; const add=(k,c=1)=>{if(k)tot[k]=(tot[k]??0)+c};
  g.team.chest.pieces={stone:P([0,2,30,59])}; g.team.chestPieces=[]; add("stone",g.team.chest.pieces.stone);
  const outs=[...(g.run?[g.run.character]:[]),...Object.values(g.loops).map(l=>l.run.character)];
  for(const c of g.team.characters){ const o=outs.find(o=>o.id===c.id); const inLoop=o&&g.loops[c.id]; c.changedSlots=[];
    for(const f of ["gear","gearPieces"]){c[f]={}; if(o)o[f]={};}
    for(const sl of slots){ const k=P(kinds), p=k==="club"?club():null; const w=o??c; w.gear[sl]=k;w.gearPieces[sl]=p; add(k);
      if(o){ if(inLoop&&R()<.3){const k2=P(kinds);c.changedSlots.push(sl);c.gear[sl]=k2;c.gearPieces[sl]=k2==="club"?club():null;add(k2);} else {c.gear[sl]=k;c.gearPieces[sl]=structuredClone(p);} } }
    if(o){o.backpack={stick:Math.floor(R()*9)};o.backpackPieces=[];add("stick",o.backpack.stick);if(R()<.5){o.backpack.club=1;o.backpackPieces=[club()];add("club")}}
    if(R()<.25)c.archetypeId="druid"; if(R()<.1){const old=c.id;c.id=P([M,"x",1]);}
  }
  const r=carriedSave(d,NOW), got={}; const a2=(k,c=1)=>{if(k)got[k]=(got[k]??0)+c};
  for(const c of r.state.team.characters)for(const k of Object.values(c.gear))a2(k);
  for(const [k,c] of Object.entries(r.state.team.chest.pieces))a2(k,c);
  for(const l of r.report.lost)if(l.kind==="item"){const k=Object.keys(ITEMS).find(x=>ITEMS[x].name===l.name);a2(k??l.name,l.count);}
  for(const o of [tot,got])for(const k in o)if(!o[k])delete o[k];
  try{assert.deepEqual(got,tot)}catch{ if(bad++<4)console.log("CONS",JSON.stringify({tot,got,chars:d.game.team.characters.map(c=>[c.id,c.archetypeId,c.changedSlots]),loops:Object.keys(d.game.loops),run:!!d.game.run}));}
}
console.log("conservation",T,"bad",bad);
