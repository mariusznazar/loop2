import { createCharacter, newGame, send } from "../../../../dist/browser/sim/game.js";
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { bodyExplanation, bodyRowCells } from "../../../../dist/browser/view/body-row.js";
import { coolingTakenAway } from "../../../../dist/browser/sim/worn.js";
import { withEdgeSolved } from "../../../../tests/sim/understanding-fixture.mjs";
const { run } = send(createCharacter(withEdgeSolved(newGame()), "Ala").state,{ mapId: "forest", characterId: 1 },1760000000000).state;
const p=(kind,insulation)=>({kind,numbers:{insulation,minutes:900},wear:0});
for (const ins of [19,20,40,44,45,50,69,70]) for (const [m,d] of [[1,1],[1,0],[0,1]]) {
 const r={...run,warmMeal:m?{minutesLeft:60}:null,dish:d?{item:"mossBrew",minutesLeft:240}:null,character:{...run.character,gear:{...run.character.gear,torso:"furCoat"},gearPieces:{...run.character.gearPieces,torso:p("fiberTunic",ins)}}};
 r.character.gear.torso="fiberTunic";
 const t=bodyExplanation("temperature",MAPS.forest,r.character,r);
 console.log(ins,"meal",m,"brew",d,"taken",coolingTakenAway(r.character,r.warmMeal,r.dish),"| tells brew",/wywar/.test(t),"meal",/posiłku/.test(t));
}
const r={...run,warmMeal:{minutesLeft:60},dish:{item:"mossBrew",minutesLeft:240},character:{...run.character,gear:{...run.character.gear,torso:"fiberTunic"},gearPieces:{...run.character.gearPieces,torso:p("fiberTunic",45)}}};
console.log(bodyExplanation("temperature",MAPS.forest,r.character,r));
