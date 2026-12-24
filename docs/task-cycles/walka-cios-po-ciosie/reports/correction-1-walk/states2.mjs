import { make, show, r, A, NE } from "./lib.mjs";
import { writeFileSync } from "node:fs";
const act=a=>({kind:"rule",ruleId:1,action:a}); const out=[];
const noLoot=u=>({...u,items:u.items.filter(i=>!["wolfHide","wolfFang","bearFur"].includes(i))});
for(const res of ["berry","moss","stick","fiber"]){ const before=undefined;
  const patch=s=>{ const here=s.position??s.character?.position; const tiles=s.tiles.map(t=>({...t,revealed:true,stock:{...t.stock,[res]:4}}));
    return {tiles,character:{...s.character,backpack:Object.fromEntries(Object.keys(s.character.backpack).map(k=>[k,0])),backpackPieces:[]}}; };
  const x=make("d-"+res,{map:"forestDeep",knows:noLoot,rules:[r(A,"spark"),r(A,{kind:"gather",resource:res})],activity:act({kind:"gather",resource:res}),patch,write:true}); out.push(show("d-"+res,x)); }
writeFileSync(".runs/correction-1/states2.txt",out.join("\n"));
