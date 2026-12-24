import { make, show, r, st, A, NE, OH, HB, HAS, R, MAPS } from "./lib.mjs";
import { BRANCHES } from "../../dist/browser/sim/data/skills.js";
const all=Object.fromEntries(Object.entries(BRANCHES).map(([k,b])=>[k,b.costs?.length??1]));
const S=["gale","frost","ember","spark","gust"]; const count=x=>x.turns.filter(e=>S.includes(e.characterAction?.action.kind)).length;
let best=null; for(const map of ["forestLair","forestRavine","forestDeep"]) for(const a of S.slice(0,4)) for(const b of S.slice(0,4)) for(const c of S.slice(0,4)) for(const n of [30,50,70]) { const o={map,ranks:all,rules:[r(HB(40),{kind:"pressure",item:"bandage"}),r(NE(n),b),r(OH(50),c),r(A,a)]}; let x;try{x=make("x",o)}catch{continue}; const s=count(x); if(x.ok&&(!best||s>best.s)) best={s,o,n:x.turns.length}; }
console.log(best.s,best.n,JSON.stringify(best.o.map),JSON.stringify(best.o.rules));
for(const p of [1,2,16]) { const x=make("most"+p,{...best.o,pace:p,write:true}); if(p===1)console.log(show("most",x)); }
const x=make("wolf40",{map:"forestDeep",rules:[r(OH(20),"dodge"),r(NE(95),"kick"),r(A,"ember")],write:true}); console.log("wolf40",x.turns.length,x.outcome); make("wolf40x16",{map:"forestDeep",pace:16,rules:[r(OH(20),"dodge"),r(NE(95),"kick"),r(A,"ember")],write:true});
