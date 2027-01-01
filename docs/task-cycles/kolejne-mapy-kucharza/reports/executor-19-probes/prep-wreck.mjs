import { play, loadSavedGame, savedGame, G } from "./lib.mjs";
import { readFileSync, writeFileSync } from "node:fs";
const u = (n) => new URL("./" + n, import.meta.url);
const rd=(n)=>loadSavedGame(JSON.parse(readFileSync(u(n)))).state;
const first = rd("walk.json").team.characters[0]; const raw=JSON.parse(readFileSync(u("after-camp.json")));
let s = loadSavedGame({version:raw.version,game:raw.game}).state;
console.log("solved",s.solvedMaps,"chest",s.team.chest.pieces,"recipe",s.understanding.items.includes("pemmican"),"gear",JSON.stringify(s.team.characters[0].gear));
s={...s,team:{...s.team,characters:[{...s.team.characters[0],gear:first.gear,gearPieces:first.gearPieces}]}};
const now=s.saveTimeMs; const T0=Math.ceil(now/60000)*60000+120000; let best=null;
for(let i=0;i<60;i++){const {st}=play(s,"wastelandWreck",T0+i*1000,2);const m=st.run.completion?.minute;if(m&&(!best||m<best.m))best={T:T0+i*1000,m};}
console.log(best);writeFileSync(u("T2.txt"),String(best.T));writeFileSync(u("wreck-now.json"),JSON.stringify(savedGame(G.withSaveTime(s,now))));
