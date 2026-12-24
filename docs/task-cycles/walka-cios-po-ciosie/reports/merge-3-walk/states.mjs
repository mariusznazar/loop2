import { make, show, r, st, A, NE, OH, HB, HAS } from "./lib.mjs";
import { writeFileSync } from "node:fs";
const press=i=>({kind:"pressure",item:i});
const S={
 frost:[r(OH(9),"kick"),r(NE(97),"spark"),r(A,"frost")],
 spells:[r(OH(9),"kick"),r(NE(75),"kick"),r(NE(88),"spark"),r(NE(95),"frost"),r(A,"ember")],
 gust:[r(OH(13),"gust"),r(NE(90),"spark"),r(A,"gale")],
 weapons:[r(HB(80),press("bandage")),r(OH(27),st("stick")),r(OH(45),st("spear")),r(OH(65),st("stoneKnife")),r(A,st("club"))],
};
const out=[];
for(const map of ["forestPack3","forestClearcut","slopeRidge3","wastelandDen2"]) for(const [k,rules] of Object.entries(S)) {
  let done=false;
  for(let x=0;x<6000&&!done;x++){ const random=x?x*7919:35; let o; try{o=make("x",{map,rules,random});}catch(e){out.push(map+k+e.message);break}
    if(o.kind==="turns"&&o.turns.length>=3){ o=make(`${map}-${k}`,{map,rules,random,write:true}); out.push(show(`${map}-${k}`,o)); done=true; } }
  if(!done) out.push(`!! none ${map} ${k}`);
}
writeFileSync(".runs/merge-3/states.txt",out.join("\n"));
