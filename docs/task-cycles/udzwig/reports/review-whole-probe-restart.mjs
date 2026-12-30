import { backpackCap } from "./head/dist/browser/sim/character.js";
import { teamAndHolderAtRestart, restart, createCharacter, setProgram, send, settleDeath } from "./head/dist/browser/sim/game.js";
import { newKnowingGame, completedByAll } from "./head/tests/sim/understanding-fixture.mjs";
import { programFromRules } from "./head/tests/sim/program-fixture.mjs";
const T0=1760000000000;
const program={...programFromRules(),tripPlan:{take:[{item:"berry",count:40}],bring:[],waitForAll:true}};
let s=completedByAll({...createCharacter(setProgram(newKnowingGame(),program).state,"Ala").state,solvedMaps:["forestEdge","forest"]});
const ala=s.team.characters[0];
s={...s,team:{...s.team,resurrectionsSpent:s.team.resurrectionsSpent,chest:{pieces:{berry:32}},characters:[{...ala,skills:{...ala.skills,smallItemGathering:{practice:7800,ranks:{strongBack:2}}}}]}};
console.log("Martwa strefa", backpackCap(s.team.characters[0],"deadZone"));
s=send(s,{mapId:"forest",characterId:1},T0).state;
console.log("run",backpackCap(s.run.character,"forest"),"chest left",s.team.chest.pieces.berry);
for (const [k,c] of [["progressLost",{...ala}],["resurrection",s.team.characters[0]]]) {
 const st={...s,run:{...s.run,death:{minute:1,cause:"cold"},deathSettlement:{kind:k,generation:2}},team:{...s.team,characters:[{...c,skills:k==="progressLost"?{...ala.skills,smallItemGathering:{practice:0,ranks:{}}}:c.skills}]}};
 console.log(k,"holder",backpackCap(teamAndHolderAtRestart(st,st.run).holder,"forest"),"restart events",restart(st).events.map(e=>e.kind),"backpack",restart(st).state.run.character.backpack.berry);
}
