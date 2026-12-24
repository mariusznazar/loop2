import { make, show, r, st, A, NE, OH, HB, HAS, EMPTY, MAPS } from "./lib.mjs";
import { writeFileSync } from "node:fs";
const out=[]; const m=(n,o)=>{ let x; try{x=make(n,{...o,write:true});}catch(e){out.push("!! "+n+" "+e.message);return} out.push(show(n,x)); return x; };
const press=i=>({kind:"pressure",item:i}), eq={kind:"equip",item:"hideShield"};
const noWolf=u=>({...u,creatures:u.creatures.filter(c=>c!=="wolf")}), noBear=u=>({...u,creatures:u.creatures.filter(c=>c!=="bear")}), noFox=u=>({...u,creatures:u.creatures.filter(c=>c!=="fox")});
// every action at 1x on each animal
m("spells",{map:"forestLair",rules:[r(OH(40),"gust"),r(NE(35),"spark"),r(NE(50),"spark"),r(NE(60),"frost"),r(NE(90),"ember"),r(A,"gale")]});
m("spellsfox",{map:"forestRavine",rules:[r(OH(20),"gust"),r(NE(50),"spark"),r(NE(70),"frost"),r(NE(90),"ember"),r(A,"gale")]});
m("spellswolf",{map:"forestDeep",rules:[r(OH(40),"gust"),r(NE(70),"spark"),r(NE(90),"frost"),r(A,"gale")]});
m("weapons",{map:"forestLair",worn:true,rules:[r(OH(27),st("stick")),r(OH(37),st("fangKnife")),r(OH(51),st("spear")),r(OH(59),st("stoneKnife")),r(A,st("club"))]});
m("heal",{map:"forestRavine",rules:[r({kind:"itemAtLeast",item:"hideShield",value:1},eq),r(HB(75),press("poultice")),r(HB(90),press("bandage")),r(OH(35),st("club")),r(OH(70),"kick"),r(A,"dodge")]});
m("craft",{map:"forestLair",who:"craftsman",rules:[r(HAS("hideShield"),eq),r(OH(40),st("spear")),r(HB(55),press("poultice")),r(HB(70),press("bandage")),r(OH(75),st("club")),r(OH(90),"kick"),r(A,"dodge")]});
m("craftworn",{map:"forestRavine",who:"craftsman",worn:true,rules:[r(OH(40),st("stick")),r(OH(60),st("fangKnife")),r(OH(80),st("spear")),r(A,st("stoneKnife"))]});
m("held",{rules:[r(HAS("hideShield"),eq),r(OH(13),"spark"),r(NE(95),"dodge"),r(A,"ember")]});
m("burnkill",{map:"forestDeep",rules:[r(OH(20),"dodge"),r(NE(95),"kick"),r(A,"ember")]});
for(const [n,map,w] of [ ["burnkillfox","forestRavine","elementalMage"] ]) m(n,{map,who:w,rules:[r(OH(12),"dodge"),r(NE(95),"spark"),r(A,"ember")]});
// Q1
m("edit",{rules:[r(NE(90),"kick"),r(A,"spark")]});
// Q2, Q3
m("solved",{rules:[r(A,"kick")],patch:()=>({defeatedAttacks:2,minute:700,streak:536,longestStreak:536})});
m("solvedEnd",{rules:[r(A,"spark")],patch:()=>({defeatedAttacks:2,minute:700,streak:534,longestStreak:534})});
m("solvedEndEdge",{rules:[r(A,"spark")],activity:{kind:"rule",ruleId:1,action:{kind:"explore"}},patch:s=>({defeatedAttacks:2,minute:700,streak:534,longestStreak:534,current:{...s.current,startMinute:700,endMinute:740}})});
m("death",{map:"forestLair",body:{health:20},rules:[r(A,"kick")]});
m("deathcraft",{map:"forestLair",who:"craftsman",body:{health:20},rules:[r(A,"kick")]});
m("deathedge",{map:"forestLair",body:{health:20},rules:[r(A,"kick")],activity:{kind:"rule",ruleId:1,action:{kind:"explore"}}});
m("found",{knows:noWolf,rules:[r(NE(90),"kick"),r(A,"spark")]});
m("foundedge",{knows:noWolf,rules:[r(NE(90),"kick"),r(A,"spark")],activity:{kind:"rule",ruleId:1,action:{kind:"explore"}}});
// a discovery in the minute the fight ends: the loot is not known yet
const noLoot=u=>({...u,items:u.items.filter(i=>!["wolfHide","wolfFang","bearFur"].includes(i))});
m("foundend",{knows:noLoot,rules:[r(A,"spark")]});
m("foundendedge",{knows:noLoot,rules:[r(A,"spark")],activity:{kind:"rule",ruleId:1,action:{kind:"explore"}}});
m("foundendbear",{map:"forestLair",knows:noLoot,rules:[r(OH(50),"spark"),r(A,"ember")]});
// places
const act=a=>({kind:"rule",ruleId:1,action:a});
m("fire",{map:"forestLair",rules:[r(OH(60),"spark"),r(A,"kick")],activity:act({kind:"craftCampfire"})});
m("edge",{map:"forestLair",rules:[r(OH(60),"spark"),r(A,"ember")],activity:act({kind:"explore"})});
m("edgefox",{map:"forestRavine",who:"craftsman",rules:[r(OH(60),st("spear")),r(A,"kick")],activity:act({kind:"explore"})});
for(const [map,mm] of Object.entries(MAPS)) if(mm.attackers) for(const res of Object.keys(mm.resources??{})) if((map==="forestRavine"||map==="forestDeep")) m("g-"+map+"-"+res,{map,rules:[r(OH(60),"spark"),r(A,"kick")],activity:act({kind:"gather",resource:res})});
// longest
m("long",{map:"forestLair",rules:[r(HB(60),press("bandage")),r(NE(20),"dodge"),r(A,"gale")]});
m("long2",{map:"forestLair",rules:[r(A,"spark")]});
// every map with attacks
const hit={}; for(const [map,mm] of Object.entries(MAPS)) if(mm.attackers) for(let x=0;x<4000;x++){ const o=make("x",{map,rules:[r(OH(60),"spark"),r(A,"kick")],random:x?x*7919:35}); if(o.kind==="turns"){hit[map]=x; m("map-"+map,{map,rules:[r(OH(60),"spark"),r(A,"kick")],random:x?x*7919:35}); break;} }
out.push("maps "+Object.keys(hit).length+" of "+Object.values(MAPS).filter(x=>x.attackers).length);
writeFileSync(".runs/executor-28/walk.txt",out.join("\n"));
import { SCENE_PROPS } from "../../dist/browser/sim/data/scene.js";
import { R } from "./lib.mjs";
const o2=[]; for(const map of ["forestRavine","forestDeep"]) for(const res of Object.keys(SCENE_PROPS)){ try{const x=make("g-"+map+"-"+res,{map,rules:[r(OH(60),"spark"),r(A,"kick")],activity:act({kind:"gather",resource:res}),write:true}); o2.push(show("g-"+map+"-"+res,x).split("\n")[0]);}catch(e){o2.push(map+res+e.message)} }
let seed=5; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648; const pick=a=>a[Math.floor(rnd()*a.length)];
for(const [name,ranks] of [ ["burnkill",R],["flareburn",{...R,...(process.argv[2]?{[process.argv[2] ]:1}:{})}] ]) { let ok=false; for(let i=0;i<20000&&!ok;i++){ const map=pick(["forestRavine","forestDeep"]); const rules=[r(NE(100),pick(["kick","spark"])),r(OH(10+rnd()*30|0),pick(["dodge","gust","spark"])),r(OH(20+rnd()*60|0),pick(["ember","kick"])),r(A,pick(["ember","spark"]))]; const x=make(name,{map,ranks,rules}); const l=x.turns.at(-1); if(x.outcome==="creatureDefeated"&&x.turns.length>=3&&x.turns.length<9&&l.creatureEffects?.burn&&!(l.characterAction?.damage>0)&&(name==="burnkill"||l.characterAction)){ok=true; make(name,{map,ranks,rules,write:true}); o2.push(show(name,x));} } if(!ok)o2.push("no "+name); }
writeFileSync(".runs/executor-28/walk2.txt",o2.join("\n"));
