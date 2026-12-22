import { createCharacter, newGame, send, setProgram } from "../../dist/browser/sim/game.js";
import * as G from "../../dist/browser/sim/game.js";
import { actionPickGroups } from "../../dist/browser/view/rule-picks.js";
import { outsideReason, reachOf } from "../../dist/browser/sim/understanding.js";
const A={kind:"always"};
const prog=(...actions)=>({tripPlan:{take:[],bring:[]},nextGroupId:9,nextRuleId:99,groups:[{id:1,name:"G",condition:A,rules:actions.map((a,i)=>({id:i+1,condition:a.c??A,action:a.a??a}))}]});
const put=(s,p)=>({...s,programs:s.programs.map(x=>({...x,program:p}))});
let s={...newGame(),solvedMaps:["forestEdge","forest","forestDeep"]};
s=createCharacter(s,"Mag").state;
console.log("program keys",JSON.stringify(s.programs??Object.keys(s)).slice(0,300));
const step=(s,n)=>{for(let i=0;i<n;i++){ if(s.run?.death)break; s={...s,discovery:null}; if(s.run) s={...s,run:{...s.run,pace:s.run.pace}}; s=G.advanceMinutes(s,1).state;} return s};
s=put(s,prog({kind:"explore"},{kind:"gather",resource:"fiber"},{kind:"walkTo",resource:"fiber"},{kind:"wander"}));
s=send(s,{mapId:"forest",characterId:1},3).state;
s=step(s,400);
console.log("after Las",s.run?.minute,s.run?.death,JSON.stringify(s.understanding));
console.log(Object.keys(G).join(","));
s={...s,run:null,discovery:null};
s=send(s,{mapId:"slope",characterId:1},3).state;
s=step(s,40);
console.log("after Zbocze",s.run?.minute,s.understanding.archetypes, s.understanding.items);
s={...s,run:null,discovery:null};
for(const arch of ["craftsman","elementalMage"]){
 let t=createCharacter(s,"Ola",arch).state; t=send(t,{mapId:"forestEdge",characterId:t.nextCharacterId-1},3).state;
 const c=actionPickGroups(t,{kind:"explore"}).flatMap(g=>g.cells);
 console.log(arch,c.map(x=>x.value+(x.greyed?"[GREY "+x.reason+"]":"")).join(" | "));
 console.log("  repair known:",t.understanding.actions.includes("repair"));
}
