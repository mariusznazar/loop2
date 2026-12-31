import { newGame, createCharacter, setProgram, send, advanceMinutes, withSaveTime } from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { checkProgram } from "../../dist/browser/sim/program-check.js";
import { dressingLanded } from "../../dist/browser/sim/dressing.js";
import { backpackRoom } from "../../dist/browser/sim/character.js";
import { fullUnderstanding, withEdgeSolved } from "./understanding-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
const DAY=1760000000000;
const D={kind:"dress",item:"wolfCarcass"};
const prog=(a)=>programFromRules({condition:{kind:"always"},action:a});
export function sent(arch,a=D,und=fullUnderstanding()){let s=withEdgeSolved({...newGame(),understanding:und});
 s=setProgram(s,prog(a)).state; s=createCharacter(s,"Ala",arch).state; return send(s,{mapId:"forest",characterId:1},DAY).state;}
const withC=(s,bp)=>({...s,run:{...s.run,character:{...s.run.character,backpack:{...s.run.character.backpack,...bp}}}});
for(const arch of ["elementalMage","craftsman","cook"]){let s=withC(sent(arch),{wolfCarcass:1});
 const r=advanceMinutes(s,25); const run=r.state.run; console.log(arch,"carcass",run.character.backpack.wolfCarcass,"meat",run.character.backpack.meat,"practice",JSON.stringify(run.practice),JSON.stringify(run.current?.activity));}
for(const a of [{kind:"dress"},{kind:"dress",item:"meat"},{kind:"dress",item:"__proto__"},{kind:"dress",item:"constructor"},{kind:"dress",item:null},{kind:"dress",item:["wolfCarcass"]},{kind:"dress",item:{toString(){return "wolfCarcass"}}},{kind:"dress",item:"wolfcarcass"},{kind:"Dress",item:"wolfCarcass"},{kind:["dress"],item:"wolfCarcass"},{...D,extra:1}]){
 let o; try{o=JSON.stringify(checkProgram(prog(a),null).groups[0].rules[0].action)}catch(e){o=e.constructor.name+": "+e.message} console.log("check",JSON.stringify(a),"=>",o);}
let s=withC(sent("cook"),{wolfCarcass:1}); s=advanceMinutes(s,3).state;
const doc=()=>JSON.parse(JSON.stringify(savedGame(withSaveTime(s,DAY+60000))));
let base; try{base=doc(); const l=loadSavedGame(base); console.log("load whole",l.ok,l.reason);}catch(e){console.log("ERR",e.message)}
console.log("state keys",Object.keys(s).join());
const cur=(d)=>d.game.run.current;
for(const [n,f] of [ ["item meat",d=>cur(d).activity.action.item="meat"],["proto item",d=>cur(d).activity.action.item="__proto__"],["no item",d=>delete cur(d).activity.action.item],["extra",d=>cur(d).activity.action.x=1],["carcass gone",d=>d.game.run.character.backpack.wolfCarcass=0],["-1 carcass",d=>d.game.run.character.backpack.wolfCarcass=-1]]){
 try{const d=doc(); f(d); const r=loadSavedGame(d); console.log("save",n,"ok",r.ok,r.reason); if(r.ok){const a=advanceMinutes(r.state,25).state.run; console.log("  meat",a.character.backpack.meat,"carcass",a.character.backpack.wolfCarcass,"practice",JSON.stringify(a.practice));}}catch(e){console.log("save",n,"THROW",e.stack.slice(0,300));}}
for(const c of ["wolfCarcass","bearCarcass"]){const st=withC(sent("cook"),{[c]:1}).run.character; const l=dressingLanded(st,c); console.log(c,"room",backpackRoom(st,"forest"),"->",backpackRoom(l,"forest"));}
