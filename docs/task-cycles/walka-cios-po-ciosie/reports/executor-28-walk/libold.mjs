import { writeFileSync, mkdirSync } from "node:fs";
import { createCharacter, send, setProgram, passRealTime, withSaveTime, setPaused } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/game.js";
import { MAPS } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/data/maps.js";
import { ITEMS } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/data/items.js";
import { HINTS } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/data/hints.js";
import { SKILLS, BRANCHES } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/data/skills.js";
import { encounterTurns } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/run-readouts.js";
import { savedGame, loadSavedGame } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/saved-game.js";
import { understandingCounts } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/knowledge-seen.js";
import { drawPiece, keptPieceByPiece, wearLimit } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/dist/browser/sim/pieces.js";
import { programFromRules } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/tests/sim/program-fixture.mjs";
import { newKnowingGame } from "file:///.runs/worktrees/ruchy-pozostalych-czynnosci/tests/sim/understanding-fixture.mjs";
export { MAPS, ITEMS };
export const A={kind:"always"}, NE=v=>({kind:"natureEnergyBelow",value:v}), OH=v=>({kind:"opponentHealthBelow",value:v}), HB=v=>({kind:"healthBelow",value:v}), HAS=(item)=>({kind:"itemAtLeast",item,value:1}), EMPTY=place=>({kind:"emptyPlace",place});
export const r=(condition,action)=>({condition,action:typeof action==="string"?{kind:action}:action});
export const st=(item)=>({kind:"strike",item});
export const WEAPONS=["stick","club","stoneKnife","spear","fangKnife"];
export const R=Object.fromEntries(Object.entries(BRANCHES).filter(([,b])=>b.effect.kind==="action").map(([k])=>[k,1]));
export function make(name,{map="forestDeep",who="elementalMage",rules,patch=()=>({}),knows=(u)=>u,worn=false,ranks=R,body={},pace=1,activity={kind:"wait"},write=false,random=35,wearings={}}){
  let g=newKnowingGame(); g={...g,understanding:knows(g.understanding)};
  g=createCharacter(g,"Agent",who).state;
  const maps=Object.keys(MAPS);
  const skills={...g.team.characters[0].skills};
  for(const [b,n] of Object.entries(ranks)){const k=BRANCHES[b].skill; if(!(k in skills))continue; skills[k]={practice:SKILLS[k].thresholds.at(-1),ranks:{...(skills[k]?.ranks??{}),[b]:n}};}
  g={...g,knowledgeSeen:understandingCounts(g.understanding),hints:{shown:Object.keys(HINTS),restored:false},solvedMaps:maps,team:{...g.team,characters:g.team.characters.map(c=>({...c,skills,completedMaps:maps}))}};
  g=setProgram(g,programFromRules(...rules)).state;
  let s=send(g,{mapId:map,characterId:1},0).state;
  const before=MAPS[map].attackers[0].cooldownMinutes;
  const items=Object.keys(ITEMS);
  const pieces=items.filter(keptPieceByPiece).map(i=>{const {piece}=drawPiece(i,null,1);return worn&&WEAPONS.includes(i)?{...piece,wear:wearLimit(piece)-1}:piece;});
  s={...s,paused:true,pace,discovery:null,run:{...s.run,pausedForTutorial:false,minute:before,longestStreak:before,streak:before,minutesByAction:{...s.run.minutesByAction,wait:before},attackRandom:random,
    character:{...s.run.character,backpack:Object.fromEntries(items.map(i=>[i,1])),backpackPieces:pieces},body:{...s.run.body,...body},
    current:{activity,startMinute:before,endMinute:before+(activity.kind==="wait"?1:40),stepTo:null}}};
  const p=patch(s.run); s={...s,run:{...s.run,...p}}; if(p.minute) s.run={...s.run,minutesByAction:{...s.run.minutesByAction,wait:p.minute},current:{...s.run.current,startMinute:p.minute,endMinute:p.minute+1}};
  const doc=savedGame(withSaveTime(s,Date.now()));
  const loaded=loadSavedGame(JSON.parse(JSON.stringify(doc)));
  const at=passRealTime(setPaused(s,false).state,1000/pace);
  const t=encounterTurns(at.state);
  if(write){mkdirSync(".playwright-cli/states",{recursive:true});writeFileSync(`.playwright-cli/states/${name}.json`,JSON.stringify(doc));}
  return {ok:loaded.ok,why:loaded.ok?"":JSON.stringify(loaded).slice(0,300),events:at.events.map(e=>e.kind),kind:t.kind,outcome:t.result?.outcome,turns:t.result?.exchanges??[],state:s,at:at.state};
}
export const line=(e)=>`${e.creatureAction?.kind??"-"} ${e.creatureAction?.damage??""} ${e.creatureAction?.lost??""} ${JSON.stringify(e.creatureEffects??"")} | ${e.characterAction?.action.kind??"-"} ${e.characterAction?.action.item??""} ${e.characterAction?.damage??""} ${e.characterAction?.broke?"BROKE":""}`;
export const show=(name,o)=>[`== ${name} ok=${o.ok} ${o.why} [${o.events}] ${o.kind} ${o.outcome} ${o.turns.length}`,...o.turns.slice(0,16).map(e=>"  "+line(e))].join("\n");
