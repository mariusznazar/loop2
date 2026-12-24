import { attacked } from "./probe.mjs";
import { passRealTime, setPaused } from "../../dist/browser/sim/game.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
const A={kind:"always"};
for (const map of ["forestDeep","forestLair","forestRavine"]) {
 const r=passRealTime(attacked([{condition:{kind:"natureEnergyBelow",value:80},action:{kind:"kick"}},{condition:A,action:{kind:"spark"}}],map),1000).state;
 const t=[]; for(let i=0;i<600;i++){const s={...r}; const a=performance.now(); encounterTurns(s); t.push(performance.now()-a);}
 const w=t.slice(100).sort((a,b)=>a-b);
 console.log(map,encounterTurns(r).kind,encounterTurns(r).result?.exchanges.length,"first",t[0].toFixed(2),"median",w[250].toFixed(3),"p99",w[495].toFixed(3),"max",w.at(-1).toFixed(3));
}
