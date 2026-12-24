// The flash cells the built timeline draws in a saved state's fight, by the plan the game itself gives.
import { readFileSync } from "node:fs";
import { passRealTime, setPaused } from "../../dist/browser/sim/game.js"; import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { sceneOf } from "../../tests/view/scene-timeline-fixture.mjs"; import { SPELL_PICTURES } from "../../dist/browser/sim/data/fight-effects.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
const flashes=new Set(Object.values(SPELL_PICTURES).flatMap(({flash})=>flash.images.map(i=>i.cell)));
for (const n of process.argv.slice(2)) { const l=loadSavedGame(JSON.parse(readFileSync(`.playwright-cli/states/${n}.json`,"utf8")));
 const s=setPaused(l.game??l.state,false).state; const r=passRealTime(s,1000/s.pace); const t=encounterTurns(r.state);
 const sc=sceneOf(s,{turns:{kind:"noEncounter"}}); sc.tells(t).read(1000,r.state,r.events); const starts=[]; let was=null;
 const seen=[]; for(let ms=1000;ms<1000+5200/s.pace;ms+=2){ const now=sc.at(ms).things.filter(x=>x.mark==="spell"); const on=now.find(x=>flashes.has(x.frame)); if(on&&was===null)starts.push(ms); was=on?on.frame:null; for(const x of now) if(seen.at(-1)?.[1]!==x.frame) seen.push([ms,x.frame]); }
 console.log(n,"pace",s.pace,"turns",t.result?.exchanges.length,t.result?.exchanges.map(e=>e.characterAction?.action.kind).join(),"flash starts",starts.map(x=>x-1000).join(),"most in 1 s",Math.max(0,...starts.map(a=>starts.filter(b=>b>=a&&b<=a+1000).length))); }
