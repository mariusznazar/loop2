// Saved documents just before what is to be seen, one for each map and moment, into states/.
import { writeFileSync, mkdirSync } from "node:fs";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newGame, createCharacter, send, withSaveTime, advanceMinutes, setPaused } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { completedUnderstanding } from "../../dist/browser/sim/completed-understanding.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { CONDITIONS } from "../../dist/browser/sim/data/conditions.js";
const D=".runs/executor-19/states/"; mkdirSync(D,{recursive:true});
const G=(rules)=>({tripPlan:{take:[],bring:[]},groups:[{id:1,name:"Zbiory",condition:{kind:"always"},rules:rules.map((action,i)=>({id:i+1,condition:{kind:"always"},action}))}],nextGroupId:2,nextRuleId:rules.length+1});
const b="berry", wander={kind:"wander"}, explore={kind:"explore"};
const GATHER=G([{kind:"gather",resource:b},{kind:"walkTo",resource:b},explore,wander]);
const FIRE=G([{kind:"lightCampfire"},{kind:"craftCampfire"},explore]);
function chain(id){const out=[];for(let p=MAPS[id].opensAfter;p;p=MAPS[p].opensAfter)out.unshift(p);return out;}
function base(program,id,known){
  let s=createCharacter(newGame(),"Agent").state;
  s={...s,solvedMaps:chain(id),programs:[{...s.programs[0],program}]};
  if(known){const all=newGame().understanding;const u={...all,actions:[...new Set([...all.actions,"explore","wander","walkTo","gather","craftCampfire","lightCampfire"])],items:[...new Set([...all.items,"berry","stick","campfire"])],creatures:["bear"]};s={...s,understanding:completedUnderstanding(u,all)};}
  return s;
}
const wants={
  walk:(e)=>e.kind==="moved",
  explore:(e)=>e.kind==="activityStarted"&&e.activity.action?.kind==="explore",
  take:(e,p,n)=>e.kind==="activityFinished"&&e.activity.action?.kind==="gather"&&n.run.character.backpack.berry>p.run.character.backpack.berry,
  miss:(e,p,n)=>e.kind==="activityFinished"&&e.activity.action?.kind==="gather"&&n.run.character.backpack.berry===p.run.character.backpack.berry,
  attack:(e)=>e.kind==="attacked", found:(e)=>e.kind==="discovered", fire:(e)=>e.kind==="activityFinished"&&e.activity.action?.kind==="lightCampfire",
};
const maps=["wasteland","wasteland2","wasteland3","wastelandDen","wastelandDen2"];
for(const id of maps) for(const [name,hit] of Object.entries(wants)){
  if(name==="attack"&&!id.includes("Den")) continue;
  let done=false;
  for(let seed=1;seed<60&&!done;seed++){
    let s=send(base(name==="fire"?FIRE:GATHER,id,name!=="found"),{mapId:id,characterId:1},seed*7919).state;
    if(name==="fire") s={...s,run:{...s.run,character:{...s.run.character,backpack:{...s.run.character.backpack,stick:6}}}};
    for(let m=0;m<240&&s.run&&!s.run.death;m++){
      const {state:n,events}=advanceMinutes(s,1);
      if(!n.run) break;
      if(m>2&&events.some((e)=>hit(e,s,n))){
        const doc=savedGame(withSaveTime(setPaused(s,true).state,Date.now())); const back=loadSavedGame(JSON.parse(JSON.stringify(doc)));
        if(back.ok===false||back.refusal) console.log(id,name,JSON.stringify(back).slice(0,200));
        writeFileSync(`${D}${id}-${name}.json`,JSON.stringify(doc)); console.log(id,name,"seed",seed,"minute",s.run.minute); done=true; break;
      }
      s=n;
    }
  }
  if(!done) console.log(id,name,"NOT FOUND");
}
