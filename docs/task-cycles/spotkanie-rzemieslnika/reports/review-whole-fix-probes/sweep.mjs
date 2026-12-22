// Random partial Understandings: every action cell and every item target against an oracle written from D-289/D-196.
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { actionPickGroups } from "../../dist/browser/view/rule-picks.js";
import { itemTargetPick } from "../../dist/browser/view/item-target-pick.js";
import { withActionKind, switchItems } from "../../dist/browser/view/program-editor.js";
import { newKnowingGame, withEdgeSolved, fullUnderstanding } from "../../tests/sim/understanding-fixture.mjs";
import { itemTargets, takesItem } from "../../dist/browser/sim/action-targets.js";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { understoodRepertoire } from "../../dist/browser/sim/understanding.js";
const full=fullUnderstanding();
let seed=7; const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
const cells=(s,h={kind:"explore"})=>Object.fromEntries(actionPickGroups(s,h).flatMap(g=>g.cells).map(c=>[c.value,c]));
const run=(u,a)=>{let s={...withEdgeSolved(newKnowingGame()),understanding:u};s=createCharacter(s,"Ola",a).state;return send(s,{mapId:"forest",characterId:1},0).state};
// What each archetype teaches, read off the full Understanding once per action and item.
const teach=(a)=>{const s={...newGame(),understanding:{...full,archetypes:[a]}};const r=understoodRepertoire(s);return r};
const T={m:teach("elementalMage"),c:teach("craftsman")};
console.log("craftsman teaches",T.c.actions.join(","));
const bad={};const note=(k,x)=>{(bad[k]??=[]).push(x)};
const N=400;
for(let i=0;i<N;i++){
 const p=rnd();
 const u={...full,items:full.items.filter(()=>rnd()<p),actions:full.actions.filter(k=>k==="explore"||rnd()<0.8),archetypes:["elementalMage","craftsman"]};
 const c=cells(run(u,"craftsman")), m=cells(run(u,"elementalMage"));
 for(const k of u.actions){
  if(!m[k]) {note("mage lacks known "+k,i);}
  if(!c[k]){note("craftsman lacks known "+k,i);continue}
  const taught=T.c.actions.includes(k);
  if(!taught&&c[k].reason!=="robi to mag")note("untaught not 'robi to mag': "+k+" "+c[k].reason,i);
  if(taught&&c[k].reason==="robi to mag")note("taught but greyed: "+k,i);
  if(m[k]?.reason?.startsWith("robi to"))note("mage robi to "+k,i);
 }
 // outside a run
 for(const a of [ ["elementalMage"],["craftsman"],["elementalMage","craftsman"] ]){
  const o=cells({...newGame(),understanding:{...u,archetypes:a}});
  for(const k of Object.keys(o)){ if(k==="explore")continue; const ok=a.some(x=>(x==="craftsman"?T.c:T.m).actions.includes(k)); if(!ok)note("outside "+a+" shows "+k,i);}
  for(const k of u.actions) if(a.some(x=>(x==="craftsman"?T.c:T.m).actions.includes(k))&&!o[k])note("outside "+a+" lacks "+k,i);
 }
}
for(const [k,v] of Object.entries(bad))console.log(k,"x"+v.length);
const solo={...newGame(),understanding:{...full,archetypes:["craftsman"]}};
for(const k of ["craft"]){console.log("solo outside",k,itemTargetPick(solo,{kind:k,item:"torch"}).map(x=>x.value+(x.greyed?"[GREY "+x.reason+"]":"")).join(" "));console.log("switchItems",switchItems(solo,k).join(","))}
