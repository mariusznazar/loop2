import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { PART_KINDS } from "../../dist/browser/sim/data/figure-parts.js";
import { figureLayers, lackedDrawings } from "../../dist/browser/view/scene-figure.js";
const F=ARCHETYPE_FIGURES.elementalMage, d=k=>PART_KINDS[k].drawings; let n=0,bad=0; const own={};
for(const t of d('torso'))for(const a of d('arm'))for(const b of d('arm'))for(const l of d('leg'))for(const m of d('leg')){
 const im={parts:{torso:{drawing:t},head:{drawing:'level'},nearArm:{drawing:a},farArm:{drawing:b},nearLeg:{drawing:l},farLeg:{drawing:m}}};n++;
 const lack=lackedDrawings(F,{images:[im]},{}, {}); const L=figureLayers(F,im,{}, {},'left');
 if(lack.length||L?.length!==3)bad++; else own[`${t} ${l}/${m}`]=L[1].cell;}
console.log('images',n,'lacking',bad); console.log(Object.entries(own).filter(([k,c])=>c>2));
