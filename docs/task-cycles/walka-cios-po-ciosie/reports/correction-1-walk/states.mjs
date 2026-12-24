import { make, show, r, st, A, NE, OH, HB, HAS, R } from "./lib.mjs";
import { writeFileSync } from "node:fs";
const out=[]; const act=a=>({kind:"rule",ruleId:1,action:a});
const noLoot=u=>({...u,items:u.items.filter(i=>!["wolfHide","wolfFang","bearFur"].includes(i))});
const V={flame:4,ember:5,frost:1};
const armed=(power)=>s=>{ const club=s.character.backpackPieces.find(p=>p.kind==="club"); const e={...club,enchantment:{kind:power,value:V[power]}};
  return {character:{...s.character,gear:{...s.character.gear,mainHand:"club"},gearPieces:{...s.character.gearPieces,mainHand:e},backpack:{...s.character.backpack,club:0},backpackPieces:s.character.backpackPieces.filter(p=>p.kind!=="club")}}; };
const m=(n,o)=>{ try{ const x=make(n,{...o,write:true}); out.push(show(n,x)+"\n  first="+x.at.run?.activeCombat?.creatureId+" powers="+x.turns.map(t=>t.characterAction?.power??"-")); }catch(e){out.push("!! "+n+" "+e.stack.slice(0,300));} };
const noFlare=Object.fromEntries(Object.entries(R));
for(const p of ["flame","ember","frost"]) m("p-"+p,{map:"forestLair",rules:[r(OH(40),st("club")),r(A,st("club"))],ranks:noFlare,patch:armed(p)});
const flare=process.argv[2];
if(flare) for(const p of ["flame","frost"]) m("f-"+p,{map:"forestLair",rules:[r(A,st("club"))],ranks:{...R,[flare]:1},patch:armed(p)});
m("plain",{map:"forestLair",rules:[r(A,st("club"))]});
for(const [map,res] of [ ["forestDeep","berry"],["forestDeep","moss"],["forestDeep","stick"],["forestDeep","fiber"],["forestDeep","herb"] ])
  m("d-"+res,{map,knows:noLoot,rules:[r(OH(60),"spark"),r(A,{kind:"gather",resource:res})],activity:act({kind:"gather",resource:res})});
writeFileSync(".runs/correction-1/states.txt",out.join("\n"));
