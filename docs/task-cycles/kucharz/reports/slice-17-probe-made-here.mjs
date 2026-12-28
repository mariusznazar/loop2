import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";
const load = (d) => loadSavedGame(structuredClone(d)).ok;
const club = (damage) => ({ kind: "club", numbers: { damage, blows: 24 }, wear: 0 });
const tunic = () => ({ kind: "leatherTunic", numbers: { insulation: 27, minutes: 910 }, wear: 3 });
const marked = (p) => ({ ...p, madeHere: true });
function madeDocument(lanternFix) {
  const document = structuredClone(DOCUMENT);
  const { run } = document.game;
  const loop = document.game.loops[2].run;
  for (const [mapRun, damage] of [[run, 31], [loop, 37]]) {
    const { character } = mapRun;
    const { result } = mapRun.lastCombat;
    for (const holder of [character, result]) {
      holder.backpack.rope = 2;
      holder.backpack.club = 1;
      holder.backpackPieces = [marked(club(damage))];
      holder.gear.torso = "leatherTunic";
      holder.gearPieces.torso = marked(tunic());
    }
    mapRun.madeHereCounts = { rope: 2 };
  }
  run.character.backpack.stoneHatchet = 0;
  if (lanternFix) run.character.backpack.lantern = 0;
  return document;
}
console.log("V0 test as is:", load(madeDocument(false)));
console.log("V1 lantern count 0 too:", load(madeDocument(true)));
// precondition scenario
const worn = madeDocument(true);
const [ala] = worn.game.team.characters;
console.log("ala keys", Object.keys(ala).join(","));
console.log("ala gear before", JSON.stringify(ala.gear), JSON.stringify(ala.gearPieces));
ala.gear.torso = "leatherTunic";
ala.gearPieces.torso = tunic();
console.log("precondition with V1:", load(worn));
const w2 = structuredClone(DOCUMENT); const [a2] = w2.game.team.characters; a2.gear.torso = "leatherTunic"; a2.gearPieces.torso = tunic();
console.log("precondition on the plain fixture:", load(w2));
