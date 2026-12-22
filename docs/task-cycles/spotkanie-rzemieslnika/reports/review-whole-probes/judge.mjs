import * as J from "../../dist/browser/sim/judging.js";
import { createCharacter } from "../../dist/browser/sim/game.js";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
const A={kind:"always"};
const hot=Object.keys(MAPS).filter(m=>MAPS[m].ambientTemperature>=36);
const prog=(rules)=>({tripPlan:{take:[],bring:[]},nextGroupId:9,nextRuleId:99,groups:[{id:1,name:"G",condition:A,rules:rules.map((r,i)=>({id:i+1,...r}))}]});
const life=[{condition:{kind:"satietyBelow",value:70},action:{kind:"eat",item:"berry"}},{condition:A,action:{kind:"gather",resource:"berry"}},{condition:A,action:{kind:"explore"}},{condition:A,action:{kind:"walkTo",resource:"berry"}},{condition:A,action:{kind:"wander"}}];
console.log("judgeOnSeeds args",J.judgeOnSeeds.length, String(J.judgeOnSeeds).slice(0,160), "hot",hot);
for(const arch of ["craftsman","elementalMage"]) for(const [n,rules] of [ ["with",[{condition:{kind:"natureEnergyBelow",value:101},action:{kind:"wander"}},...life]],["without",life]]){
 let s=createCharacter({...newKnowingGame(),solvedMaps:Object.keys(MAPS)},"Ola",arch).state; const id=s.programs[0].id;
 s={...s,programs:s.programs.map(p=>({...p,program:prog(rules)}))};
 try{const r=J.judgeOnSeeds(s,{mapId:hot[0],characterId:1,programId:s.programs[0].id}); const x=r.results??r; console.log(arch,n,x.map(q=>q.kind[0]+(q.minute??"")).join(" "));}catch(e){console.log(arch,n,"ERR",e.message)}
}
