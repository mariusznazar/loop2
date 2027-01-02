// Which of the 300 named seeds of `new-account-first-pass.test.mjs` each account leaves unsolved (indices from 0),
// beside both accounts changed by the condition of satiety alone: node first-pass-why.mjs <root of a built copy>
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const at = (p) => import(pathToFileURL(resolve(process.argv[2], p)).href);
const { advanceMinutes, newGame, send, setProgram, createCharacter } = await at("dist/browser/sim/game.js");
const { forestBest } = await at("tests/sim/reference-programs.mjs");
const { newKnowingGame } = await at("tests/sim/understanding-fixture.mjs");
const know = newKnowingGame().understanding, fresh = newGame().understanding;
console.log(Object.fromEntries(Object.entries(fresh).map(([k,v])=>[k,Array.isArray(v)?v.join():v])));
const kinds=new Set(); JSON.stringify(forestBest,(k,v)=>{ if(v&&v.kind)kinds.add(v.kind); return v;}); console.log([...kinds].join());
const solved=(u,prog=forestBest)=>{ let g=newGame(); g=createCharacter({...g,understanding:u},"A").state; 
 g={...g,programs:g.programs.map((p,i)=>i?p:{...p,program:prog})};
 const r=[];for(let i=0;i<300;i++){const s=send(g,{mapId:"forestEdge",characterId:1},1760000000000+i).state; let e=s;while(!e.run.completion&&!e.run.death&&e.run.minute<5000)e=advanceMinutes(e,5000-e.run.minute).state; r.push(e.run.completion?1:0);} return r;};
const cases={fresh,know,"fresh+satiety":{...fresh,conditions:[...new Set([...fresh.conditions,...know.conditions.filter(c=>/satiety/i.test(c))])]},"know-satiety":{...know,conditions:know.conditions.filter(c=>!/satiety/i.test(c))}};
const out={};for(const[k,u]of Object.entries(cases)){out[k]=solved(u);console.log(k,out[k].reduce((a,b)=>a+b),"unsolved index",out[k].map((x,i)=>x?null:i).filter(x=>x!==null).join());}
