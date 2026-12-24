// flashes shown in any second of a real spark-only fight, over paces and phases of the attack
import { createCharacter, send, setProgram, passRealTime } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { encounterTurns } from "../../dist/browser/sim/run-readouts.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
import { sceneOf } from "../../tests/view/scene-timeline-fixture.mjs";
let seen=new Set();
for (const mapId of ["forestDeep","forestLair","forestRavine"]) for (const pace of [1,2,4,8,16]) {
  const before = MAPS[mapId].attackers[0].cooldownMinutes;
  const g = setProgram(createCharacter({...newKnowingGame(), solvedMaps:Object.keys(MAPS)},"Ala").state, programFromRules({condition:{kind:"always"},action:{kind:"spark"}})).state;
  let s = send(g,{mapId,characterId:1},1000).state;
  s={...s,discovery:null,paused:false,pace,run:{...s.run,minute:before,longestStreak:before,attackRandom:35,minutesByAction:{...s.run.minutesByAction,wait:before},current:{activity:{kind:"rule",ruleId:1,action:{kind:"explore"}},startMinute:before-5,endMinute:before+30,stepTo:null}}};
  const r=passRealTime(s,1000/pace); const t=encounterTurns(r.state);
  const sc=sceneOf(s,{turns:{kind:"noEncounter"}}); sc.tells(t).read(1000,r.state,r.events);
  const starts=[]; let was=false;
  for(let ms=1000;ms<7000;ms+=5){ const s=sc.at(ms); const text=JSON.stringify(s.things.filter(x=>x.mark==="spell").map(x=>"FR"+x.frame+"."));
    for(const m of text.matchAll(/[\w-]*(spark|spell|flash|impact)[\w-]*/g)) seen.add(m[0]);
    const on=/FR[45]\./.test(text); if(on&&!was) starts.push(ms); was=on; }
  const most=Math.max(0,...starts.map(a=>starts.filter(b=>b>=a&&b<=a+1000).length));
  console.log(mapId,pace,"turns",t.result.exchanges.length,"flashes",starts.length,"most in 1 s",most);
}
console.log([...seen]);
