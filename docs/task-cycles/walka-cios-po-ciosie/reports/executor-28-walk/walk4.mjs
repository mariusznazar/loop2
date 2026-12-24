import { make, show, r, st, A, NE, OH, HB, HAS, R } from "./lib.mjs";
const w=(n,o)=>console.log(show(n,make(n,{...o,write:true})));
const b=[r(OH(10),"ember"),r(OH(10),"dodge"),r(A,"spark")];
w("burnkill",{map:"forestDeep",rules:b}); w("burnkillfox",{map:"forestRavine",rules:b});
w("flareburn",{map:"forestDeep",ranks:{...R,firstBlow:1},rules:b});
w("gust",{map:"forestDeep",rules:[r(NE(95),"gust"),r(A,"spark")]});
w("gustbear",{map:"forestLair",rules:[r(A,"gust")]}); w("gustfoxedge",{map:"forestRavine",rules:[r(A,"gust")],activity:{kind:"rule",ruleId:1,action:{kind:"explore"}}});
w("few16",{map:"forestDeep",pace:16,rules:[r(OH(20),"spark"),r(A,st("spear"))]});
w("gust16",{map:"forestDeep",pace:16,rules:[r(A,"gust")]});
w("gale40",{map:"forestLair",rules:[r(A,"dodge")]});
// gale without end: the longest spell fight
let best=[0]; for(const map of ["forestLair","forestRavine","forestDeep"]) for(const a of ["gale","frost","ember","spark"]) for(const b2 of ["gale","frost","ember","spark","dodge"]) for(const n of [20,40,60]){ const rules=[r(NE(n),b2),r(HB(60),{kind:"pressure",item:"bandage"}),r(A,a)]; const x=make("x",{map,rules}); const spells=x.turns.filter(e=>["gale","frost","ember","spark","gust"].includes(e.characterAction?.action.kind)).length; if(spells*100+x.turns.length>best[0]) best=[spells*100+x.turns.length,map,rules]; }
console.log(best[0]); w("mostspells",{map:best[1],rules:best[2]}); w("mostspells16",{map:best[1],rules:best[2],pace:16}); w("mostspells2",{map:best[1],rules:best[2],pace:2});
