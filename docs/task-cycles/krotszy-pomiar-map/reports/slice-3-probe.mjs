import {REFERENCE_PROGRAMS as P, REFERENCE_PROGRAM_MAPS as M} from "../../../../tests/sim/reference-programs.mjs";
import {MAPS} from "../../../../dist/browser/sim/data/maps.js";
import {runSeeds,seedRange} from "../../../../balance/engine.mjs";
import {seedRunsOf} from "../../../../balance/progression.mjs";
import {needsOf} from "../../../../balance/program-needs.mjs";
import {takeFingerprint} from "../../../../balance/fingerprint.mjs";
import {openLines} from "../../../../balance/lines.mjs";
import {countChunk} from "../../../../balance/threads.mjs";
import {watched} from "../../../../balance/map-watch.mjs";
const {keyOf}=await takeFingerprint();
const lines=openLines({keyOf,count:async(name,args,{played})=>countChunk({name,args,played})});
const practiceIn={smallItemGathering:3000};
for(const [id,program] of Object.entries(P)){
  const own=M[id]??"forest";
  for(const mapId of new Set([own,Object.keys(MAPS).at(-1)])){
    const start=seedRunsOf({mapId,programId:id,practiceIn,gear:{}},{chest:{},chestPieces:[]});
    await lines.of("runSeeds",start).results([1,2]);
    const candidate={mapId,program,branches:needsOf(id).branches??[]};
    const c={practice:practiceIn,gear:{},maxRuns:3};
    await lines.of("stockAttempts",{...c,candidate}).results([ [{item:"stick",count:15},{item:"wolfHide",count:9}]]);
    const fed={...candidate,gear:[],enchanted:{},standing:[],feed:{mapId:"forest",program:P.forestBest,branches:[],target:[{item:"stick",count:3}]}};
    const e=[{take:[{item:"wolfHide",count:9}]}]; e[0].ownItems=[e[0].take[0]];
    await lines.of("fedAttempts",{...c,candidate:fed,entries:e}).results(e);
  }}
console.log(Object.keys(P).length, JSON.stringify(lines.numbers()));
const a={mapId:"forest",program:P.forestBest,seeds:seedRange(1,300)};
for(let i=0;i<3;i++){console.time("plain");runSeeds(a);console.timeEnd("plain");console.time("watched");watched(["forest"],()=>runSeeds(a));console.timeEnd("watched");}
