import assert from "node:assert/strict";
import * as F from "../../../../dist/browser/sim/function-acts.js";
import * as G from "../../../../dist/browser/sim/game.js";
import * as P from "../../../../dist/browser/sim/programs.js";
import {resetByScope} from "../../../../dist/browser/sim/reset-scope.js";
import * as L from "../../../../dist/browser/sim/loop.js";
import {loadSavedGame,savedGame} from "../../../../dist/browser/sim/saved-game.js";
import {newUnderstanding} from "../../../../dist/browser/sim/understanding.js";
import {gameWith,rule,below,all,any,functionOf,programOf,saved,ALWAYS,EXPLORE,WANDER} from "../../../../tests/sim/function-fixture.mjs";
import {completedByAll} from "../../../../tests/sim/understanding-fixture.mjs";
let s=+process.argv[2]||1; const r=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff}; const pick=a=>a[Math.floor(r()*a.length)];
const T=1.76e12; const stat={states:0,goneAct:0,goneFight:0,fightInner:0,refused:0,acts:{},errs:{}};
const conds=[ALWAYS,below("satietyBelow",30),below("healthBelow",50),all(below("satietyBelow",60),below("temperatureBelow",36)),any(ALWAYS,below("satietyBelow",10)),{kind:"attackPossibleWithin",value:10}];
const acts=[EXPLORE,WANDER,{kind:"gather",resource:"stick"},{kind:"eat",item:"berry"},{kind:"kick"},{kind:"dodge"},{kind:"spark"},{kind:"walkToCampfire"},{kind:"gust"}];
const ru=(id)=>rule(id,pick(conds),pick(acts));
const rules=(n)=>Array.from({length:n},(_, i)=>ru(i+1));
function check(st,why){ let h=st; if(h.run&&h.run.death&&!h.run.deathSettlement) h=G.settleDeath(h,T).state;
 if(h.run&&!h.run.death&&!h.run.completion) h=G.setPaused(h,true).state;
 h=G.withSaveTime(h,T); const t=JSON.parse(JSON.stringify(savedGame(h))); const l=loadSavedGame(t); stat.states++;
 if(!l.ok){stat.refused++; if(stat.refused<4)console.log("REFUSED",why,l.reason);return}
 assert.deepEqual(l.state,JSON.parse(JSON.stringify(h)),why);
 const run=h.run; if(run){const keys=new Set(Object.keys(h.ruleCounts)); const a=run.current?.activity; if(a?.kind==="rule"&&a.ruleId<0&&!keys.has(String(a.ruleId)))stat.goneAct++;
  const f=Object.keys(run.lastCombat?.result?.ruleStarts??{}).filter(k=>+k<0); if(f.length){stat.fightInner++; if(f.some(k=>!keys.has(k)))stat.goneFight++}}}
for(let g=0;g<120;g++){
 const fs=[functionOf(4,"Marsz",rules(3)),functionOf(5,"Walka",rules(3)),functionOf(6,"Obóz",[rule(1,ALWAYS,{kind:"eat",item:"berry"})],"camp")];
 const mk=()=>programOf([rule(1,pick(conds),{use:4}),ru(2),rule(3,ALWAYS,{use:5})],[rule(4,ALWAYS,{use:4}),rule(5,ALWAYS,EXPLORE)]);
 let st=gameWith([saved(1,"Las",mk()),saved(2,"Dwa",mk()),saved(3,"Goły",programOf(rules(3)))],r()<.8?fs:undefined);
 if(!st.functions) st={...st,programs:[1,2,3].map(i=>saved(i,"P"+i,programOf(rules(3),rules(2).map(x=>({...x,id:x.id+3})))))};
 st={...st,solvedMaps:["forestEdge","forest","forestDeep","forestPack"]}; if(r()<.3) st={...st,understanding:newUnderstanding()};
 st=completedByAll(st);
 const O={
  send:()=>G.send(st,{mapId:pick(["forestPack","forestDeep","forest","forestEdge"]),characterId:1,programId:pick(st.programs).id},Math.floor(r()*1e6)),
  adv:()=>G.advanceMinutes({...st,paused:false},pick([1,7,40,200])), adv2:()=>G.advanceMinutes({...st,paused:false},pick([1,3,60])),
  settle:()=>G.settleDeath(st,T), restart:()=>G.restart(st), end:()=>G.end(st),
  mk:()=>{const p=pick(st.programs);return F.makeFunction(st,p.id,pick(p.program.groups).id)},
  mkc:()=>F.makeFunctionInCopy(st,pick(st.run.copy.program.groups).id),
  unf:()=>{const p=pick(st.programs);return F.unfoldUse(st,p.id,pick(p.program.groups.flatMap(x=>x.rules).filter(x=>x.action.use)).id)},
  unfc:()=>F.unfoldUseInCopy(st,pick(st.run.copy.program.groups.flatMap(x=>x.rules).filter(x=>x.action.use)).id),
  ed:()=>{const n=Math.floor(r()*4);const f=pick(st.functions);return F.editFunction(st,f.id,{rules:rules(n),nextRuleId:Math.max(f.nextRuleId,5)})},
  edc:()=>{const n=Math.floor(r()*4);const f=pick(st.run.copy.functions);return F.editFunctionInCopy(st,f.id,{rules:rules(n),nextRuleId:Math.max(f.nextRuleId,5)})},
  ren:()=>F.renameFunction(st,pick(st.functions).id,pick(["Marsz","WALKA","İx","ẞa","Nowa "])), del:()=>F.deleteFunction(st,pick(st.functions).id),
  epl:()=>{const p=pick(st.programs);return P.editProgram(st,p.id,{...p.program,groups:p.program.groups.map(x=>({...x,rules:x.rules.filter(()=>r()<.6)}))})},
  setp:()=>G.setProgram(st,{...(st.run?.copy.program??st.programs[0].program),groups:(st.run?.copy.program??st.programs[0].program).groups.map(x=>({...x,rules:x.rules.filter(()=>r()<.6)}))}),
  use:()=>{const p=st.run.copy.program;const id=p.nextRuleId;return G.setProgram(st,{...p,nextRuleId:id+1,groups:p.groups.map((x,i)=>i?x:{...x,rules:[rule(id,pick(conds),{use:pick(st.functions).id}),...x.rules]})})},
  save:()=>P.saveCopyIntoProgram(st), asnew:()=>P.saveCopyAsNewProgram(st,"N"+Math.floor(r()*1e6)), disc:()=>P.discardCopyChanges(st), sw:()=>P.switchProgram(st,pick(st.programs).id),
  delp:()=>P.deleteProgram(st,pick(st.programs).id), copyp:()=>P.copyProgram(st,pick(st.programs).id),
  loop:()=>L.startLoop(st,{mapId:"forestEdge",characterId:1,programId:pick(st.programs).id},T), lstop:()=>L.stopLoop(st,1), ladv:()=>L.advanceLoopRun(st,1,pick([5,60])),lend:()=>L.endLoopRun(st,1,T),
  reset:()=>r()<.15?resetByScope(st,{programs:r()<.5,maps:r()<.3,chest:r()<.5,characters:false,discoveries:false},T):{state:st},
 };
 for(let k=0;k<60;k++){const n=st.run?pick(Object.keys(O).concat(["adv","adv","edc","edc","use"])):pick(Object.keys(O).concat(["send","send","send"]));
  let next; try{next=O[n]().state}catch(e){const m=n+": "+e.message.slice(0,70);stat.errs[m]=(stat.errs[m]??0)+1;continue}
  if(next!==st)stat.acts[n]=(stat.acts[n]??0)+1; st=next;
  if(st.run?.death&&!st.run.deathSettlement) st=G.settleDeath(st,T).state;
  if(st.loops[1]?.run&&(st.loops[1].run.death||st.loops[1].run.completion)) st=L.endLoopRun(st,1,T).state;
  check(st,n)}
}
console.log(JSON.stringify(stat,null,1));
