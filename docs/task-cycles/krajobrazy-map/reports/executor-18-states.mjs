// States of the two kinds for the look: a map run in clear going, one in the middle of a fight, one with a campfire.
import {writeFileSync} from "node:fs";
const S="file:///dist/browser/sim/";
const load=(n)=>import(S+n);
const {newGame,createCharacter,send,withSaveTime,advanceMinutes}=await load("game.js");
const {savedGame,loadSavedGame}=await load("saved-game.js"); const {MAPS}=await load("data/maps.js");
const base=createCharacter(newGame(),"Agent").state;
const solved=Object.keys(MAPS);
const start=(mapId)=>{let s={...base,solvedMaps:solved};
  // the Understanding of a character that has seen everything ordinary, so that no discovery pauses the run
  return send(s,{mapId,characterId:1},0).state;};
const out={};
for(const mapId of ["forestLair","deadZone","deadZone2","deadZone3"]){
  let s=start(mapId),n=0,seen={};let prev={u:JSON.stringify(s.understanding),s};
  out[mapId+":fresh"]=s;
  while(n<1500&&s.run){
    const r=advanceMinutes(s,1); s=r.state; n++;
    if(!s.run) break;
    { const u=JSON.stringify(s.understanding); if(u!==prev.u&&!seen.found){seen.found=n;out[mapId+':found']=prev.s;} prev={u,s}; }
    const k=s.run.activeCombat?"fight":s.run.campfires.length?"fire":s.run.current?.activity?.kind==="rule"?s.run.current.activity.action.kind+(s.run.current.activity.action.resource??""):null;
    if(k&&!seen[k]){seen[k]=n;if(k==="fight")out[mapId+":"+k]=s;}
    if(s.run.outcome||s.run.end) break;
  }
  { let f=start(mapId); f=advanceMinutes(f,20).state; out[mapId+":fire"]={...f,run:{...f.run,campfires:[{at:f.run.character.at??f.run.character.position,minutesLeft:60}]}}; }
  console.log(mapId,n,JSON.stringify(seen));
}
const docs={};
for(const [k,s] of Object.entries(out)){const d=savedGame(withSaveTime(s,Date.now()));let ok;try{ok=loadSavedGame(JSON.parse(JSON.stringify(d)));ok=ok.ok??Object.keys(ok)}catch(e){ok=e.message}docs[k]=d;console.log(k,JSON.stringify(ok).slice(0,150));}
writeFileSync(new URL("states.json",import.meta.url),JSON.stringify(docs));
