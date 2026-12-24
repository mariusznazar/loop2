import { writeFileSync, mkdirSync } from "node:fs";
import { createCharacter, send, setProgram, passRealTime, withSaveTime, setPaused, advanceMinutes } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { SKILLS, BRANCHES } from "../../dist/browser/sim/data/skills.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { understandingCounts } from "../../dist/browser/sim/knowledge-seen.js";
import { drawPiece, keptPieceByPiece, wearLimit } from "../../dist/browser/sim/pieces.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
const A={kind:"always"}, NE=v=>({kind:"natureEnergyBelow",value:v}), OH=v=>({kind:"opponentHealthBelow",value:v}), HAS=(item)=>({kind:"itemAtLeast",item,value:1});
const r=(condition,action)=>({condition,action:typeof action==="string"?{kind:action}:action});
const st=(item)=>({kind:"strike",item});
const WEAPONS=["stick","club","stoneKnife","spear","fangKnife"];
const noWolf=u=>({...u,creatures:u.creatures.filter(c=>c!=="wolf")});
const R=Object.fromEntries(Object.entries(BRANCHES).filter(([,b])=>b.effect.kind==="action").map(([k])=>[k,1]));
console.log(R);
export function make(name,{map="forestDeep",rules,patch=()=>({}),knows=(u)=>u,worn=false,ranks={},body={},pace=1}){
  let g=newKnowingGame(); g={...g,understanding:knows(g.understanding)};
  g=createCharacter(g,"Agent").state;
  const maps=Object.keys(MAPS);
  const skills={...g.team.characters[0].skills};
  for(const [b,n] of Object.entries(ranks)){const k=BRANCHES[b].skill; skills[k]={practice:SKILLS[k].thresholds.at(-1),ranks:{...(skills[k]?.ranks??{}),[b]:n}};}
  g={...g,knowledgeSeen:understandingCounts(g.understanding),hints:{shown:Object.keys(HINTS),restored:false},solvedMaps:maps,team:{...g.team,characters:g.team.characters.map(c=>({...c,skills,completedMaps:maps}))}};
  g=setProgram(g,programFromRules(...rules)).state;
  let s=send(g,{mapId:map,characterId:1},0).state;
  const before=MAPS[map].attackers[0].cooldownMinutes;
  const items=Object.keys(ITEMS);
  const pieces=items.filter(keptPieceByPiece).map(i=>{const {piece}=drawPiece(i,null,1);return worn&&WEAPONS.includes(i)?{...piece,wear:wearLimit(piece)-1}:piece;});
  s={...s,paused:true,pace,discovery:null,run:{...s.run,pausedForTutorial:false,minute:before,longestStreak:before,streak:before,minutesByAction:{...s.run.minutesByAction,wait:before},attackRandom:35,
    character:{...s.run.character,backpack:Object.fromEntries(items.map(i=>[i,1])),backpackPieces:pieces},body:{...s.run.body,...body},
    current:{activity:{kind:"wait"},startMinute:before,endMinute:before+1,stepTo:null}}};
  {const p=patch(s.run); s={...s,run:{...s.run,...p}}; if(p.minute) s.run={...s.run,minutesByAction:{...s.run.minutesByAction,wait:p.minute},current:{...s.run.current,startMinute:p.minute,endMinute:p.minute+1}};}
  const stamped=withSaveTime(s,Date.now());
  const loaded=loadSavedGame(JSON.parse(JSON.stringify(savedGame(stamped))));
  const on=setPaused(s,false).state; const at=passRealTime(on,1000/pace);
  const t=encounterTurns(at.state);
  console.log("==",name,"load",loaded.ok,loaded.ok?"":JSON.stringify(loaded).slice(0,200),at.events.map(e=>e.kind).join(),t.kind,t.result?.outcome,t.result?.exchanges.length);
  for(const e of (t.result?.exchanges??[]).slice(0,14)) console.log("  ",e.creatureAction?.kind,e.creatureAction?.damage??"",JSON.stringify(e.creatureEffects??""),"|",e.characterAction?.action.kind,e.characterAction?.action.item??"",e.characterAction?.damage??"",e.characterAction?.broke?"BROKE":"",e.characterAction?.creatureHealth??"");
  if(process.argv[2]==="write"){mkdirSync(".playwright-cli/states",{recursive:true});writeFileSync(`.playwright-cli/states/${name}.json`,JSON.stringify(savedGame(stamped)));}
  return s;
}

export const names=[];
for (const [map,m] of Object.entries(MAPS)) if (m.attackers?.length) { for (const a of m.attackers) names.push(map+":"+(a.creature??a.creatureId??JSON.stringify(a)));
 make("map-"+map,{map,rules:[r(A,"kick")]}); }
console.log(names.join(" "));
const quiet=console.log; 
for (const map of ["slope","slopeRidge","slopeRidge2","slopeRidge3"]) for (let x=0;x<4000;x++){ let hit=false; console.log=(...a)=>{ if(a[0]==="=="&&a[6]==="turns")hit=true; }; const saved=process.argv[2]; process.argv[2]=""; make("map-"+map,{map,rules:[r(A,"kick")],patch:()=>({attackRandom:x*7919})}); if(hit){process.argv[2]=saved; make("map-"+map,{map,rules:[r(A,"kick")],patch:()=>({attackRandom:x*7919})}); console.log=quiet; console.log(map,"random",x*7919); break;} process.argv[2]=saved; console.log=quiet; if(x===3999)console.log(map,"none"); }
