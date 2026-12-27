// own-work check: a program of three rules over 2000 minutes with the loop of picking, chipping, wear, break.
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, stepMinute, pickActivity } from "../../dist/browser/sim/run.js";
import { sameHex } from "../../dist/browser/sim/hex.js";
const program={groups:[{id:1,name:"p",condition:{kind:"always"},rules:[{id:1,condition:{kind:"always"},action:{kind:"split",resource:"ore"}},{id:2,condition:{kind:"always"},action:{kind:"chip",resource:"ore"}}].slice(Number(process.argv[2]))}],tripPlan:{take:[],bring:[]},nextGroupId:2,nextRuleId:3};
const map={...MAPS.forestEdge,solving:{streak:9999,extractedHere:{item:"ore",count:3}}};
let {run}=newMapRun(map,5,program,{mapId:"forestEdge",characterId:1},{skills:{extraction:{practice:0,ranks:{splitting:1}}}});
const c=run.character;
run={...run,character:{...c,gear:{...c.gear,mainHand:"pickaxe"},gearPieces:{...c.gearPieces,mainHand:{kind:"pickaxe",numbers:{uses:33},wear:0}}},tiles:run.tiles.map(t=>sameHex(t.at,c.at)?{...t,revealed:true,stock:{ore:6}}:t)};
run=pickActivity(run,program).run;
for(let i=0;i<100;i++){const s=stepMinute(run,map,program);run=s.run;for(const e of s.events)if(["activityFinished","activityStarted","pieceBroke","mapRunCompleted"].includes(e.kind)&&e.activity?.kind!=="wait")console.log(run.minute,e.kind,e.activity?.action?.kind??e.item??"",run.character.backpack.ore,run.character.gearPieces.mainHand?.wear,JSON.stringify(run.madeHereCounts),JSON.stringify(run.practice))}
