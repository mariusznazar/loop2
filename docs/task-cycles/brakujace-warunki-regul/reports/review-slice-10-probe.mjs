import { checkJoinedCondition, checkStoredProgram } from "../../../../dist/browser/sim/program-check.js";
import { conditionAlternatives } from "../../../../dist/browser/sim/rule-conditions.js";
import { loadSavedGame, savedGame } from "../../../../dist/browser/sim/saved-game.js";
import { newGame } from "../../../../dist/browser/sim/game.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";
const K="backpackRoomBelow";
const t=(n,f)=>{try{console.log(n,"=>",JSON.stringify(f()))}catch(e){console.log(n,"=> THROW",e.constructor.name,e.message.slice(0,90))}};
const bad={nul:null,arr:[1],obj:{},big:1e308,neg:-1,nan:NaN,inf:Infinity,str:"1",frac:.5,missing:undefined,bool:true,bigint:1n,poison:{toString(){throw new Error("x")}}};
for(const [n,value] of Object.entries(bad)){
 t("edit "+n,()=>checkJoinedCondition({kind:K,value},null));
 t("stored "+n,()=>checkStoredProgram(programFromRules({id:1,condition:{kind:K,value},action:{kind:"explore"}})).groups[0].rules[0].condition)}
t("-0 kept",()=>Object.is(checkJoinedCondition({kind:K,value:-0},null).value,-0));
t("extra keys",()=>checkJoinedCondition({kind:K,value:1,item:"stick",evil:"<b>"},null));
t("own __proto__",()=>checkJoinedCondition(JSON.parse(`{"kind":"${K}","value":1,"opposite":true,"__proto__":{"a":1}}`),null));
for (const o of [false,null,1,"true",{}]) t("opp "+JSON.stringify(o),()=>checkJoinedCondition({kind:K,value:1,opposite:o},null));
const doc=(c)=>{const s=newGame();return JSON.parse(JSON.stringify(savedGame({...s,saveTimeMs:1000,understanding:{...s.understanding,conditions:[...s.understanding.conditions,K]},programs:[{...s.programs[0],program:programFromRules({id:1,condition:c,action:{kind:"explore"}})}]})))};
for(const c of [{kind:K,value:1},{kind:K,value:1,opposite:true},{kind:K,value:1,item:"stick"},{kind:K,value:"1"},{kind:K}])
 t("load "+JSON.stringify(c),()=>{const r=loadSavedGame(doc(c));const g=r.game??r.state;return g?{c:g.programs[0].program.groups.flatMap(x=>x.rules.map(y=>y.condition)),u:g.understanding.conditions}:r});
t("alternatives atLeast 0",()=>conditionAlternatives({kind:"always"},{kind:K,value:0,opposite:true}));
