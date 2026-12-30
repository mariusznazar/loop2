import assert from "node:assert/strict";
import {DOCUMENT} from "../../../../tests/sim/saved-game-fixture.mjs";
import {loadSavedGame,savedGame} from "../../../../dist/browser/sim/saved-game.js";
import * as G from "../../../../dist/browser/sim/game.js";
import * as F from "../../../../dist/browser/sim/function-acts.js";
import {discardCopyChanges} from "../../../../dist/browser/sim/programs.js";
const T={};const B=2**26; const evil={toString:null};
const vals=[null,undefined,true,0,-0,1,2,5,7,8,-1,-B,-(7*B+1),-(7*B+9),B,2**53,NaN,Infinity,1.5,"","2","__proto__","constructor",[],[1],new Array(3),{},{gone:"x"},{gone:""},{use:2},{use:5},{use:"2"},{use:{valueOf(){return 2}}},Object.create(null),Object.create({use:2}),JSON.parse('{"__proto__":{"use":2}}'),evil,()=>1,Symbol("a"),1n];
const paths=[]; const walk=(v,p)=>{paths.push(p); if(v&&typeof v==="object")for(const k of Object.keys(v))walk(v[k],[...p,k])};
const g=DOCUMENT.game; for(const p of [["functions"],["nextFunctionId"],["run","copy"],["ruleCounts"],["ruleFaults"],["programs"],["loops","2","program"],["run","current"],["run","lastCombat","result","ruleStarts"]]){let v=g;for(const k of p)v=v[k];walk(v,p)}
let n=0,ok=0,bad=0; const play=new Map();
const tryIt=(doc,why)=>{n++;let l;try{l=loadSavedGame(doc)}catch(e){bad++;T[e.message]=(T[e.message]??0)+1;if(!why.startsWith("add constructor"))console.log("OTHER",why);return}
 if(l.ok){ok++;
  try{assert.deepEqual(loadSavedGame(JSON.parse(JSON.stringify(savedGame(l.state)))).ok,true);
   let s=G.advanceMinutes({...l.state,paused:false},3).state;
   if(s.run)discard(s); for(const f of s.functions??[])F.deleteRefusal(s,f.id);
  }catch(e){const m=e.message.slice(0,90);play.set(m,[(play.get(m)?.[0]??0)+1,why])}}};
const discard=s=>{try{discardCopyChanges(s)}catch(e){if(!/discardCopyChanges/.test(e.message))throw e}};
for(const p of paths){for(const v of vals){const d=structuredClone(DOCUMENT);let o=d.game;for(const k of p.slice(0,-1))o=o[k];o[p.at(-1)]=v;tryIt(d,p.join(".")+"="+(typeof v==="object"?"obj":String(v)))}
 const d=structuredClone(DOCUMENT);let o=d.game;for(const k of p.slice(0,-1))o=o[k];delete o[p.at(-1)];tryIt(d,"del "+p.join("."));
 const e=structuredClone(DOCUMENT);o=e.game;for(const k of p)o=o[k];if(o&&typeof o==="object"){for(const key of ["__proto__","x","constructor","-0","-469762050","07"]){const c=structuredClone(e);let q=c.game;for(const k of p)q=q[k];Object.defineProperty(q,key,{value:0,enumerable:true,configurable:true,writable:true});tryIt(c,"add "+key+" "+p.join("."))}}}
console.log(T,{paths:paths.length,n,ok,bad},[...play]);
