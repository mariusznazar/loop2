import { writeFileSync } from "node:fs";
import * as G from "../../dist/browser/sim/game.js";
import { savedGame, loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";
const A = { kind: "always" };
const program = programFromRules(
  { condition: A, action: { kind: "dismantleCampfire" } },
  { condition: A, action: { kind: "greatRenewal" } },
  { condition: A, action: { kind: "summon", resource: "berry" } },
  { condition: A, action: { kind: "explore" } });
let s = G.createCharacter({ ...newKnowingGame(), solvedMaps: ["forestEdge","forest"] }, "Ala").state;
s = G.setProgram(s, program).state;
const skills = { campfireCrafting: { practice: 900, ranks: { dismantling: 1 } }, renewSpell: { practice: 500, ranks: { greatRenewing: 1 } }, senseSpell: { practice: 500, ranks: { summoning: 1 } } };
for (const b of Object.keys(skills)) s.team.characters[0].skills[b] = skills[b];
s = G.send(s, { mapId: "forest", characterId: 1 }, Date.now()).state;
const c = s.run.character;
const piece = { kind: "club", numbers: { damage: 12, blows: 20 }, wear: 17 };
const run = { ...s.run, natureEnergy: 100, warmMeal: { minutesLeft: 50 },
  campfires: [{ at: c.at, minutesLeft: 0 }],
  character: { ...c, gear: { ...c.gear, mainHand: "club" }, gearPieces: { ...c.gearPieces, mainHand: piece } } };
console.log(JSON.stringify(s.run.campfires), Object.keys(run).join());
for (const k of ["campfires","warmMeal","character","natureEnergy"]) { const t = loadSavedGame(JSON.parse(JSON.stringify(savedGame(G.withSaveTime({ ...s, run: { ...run, [k]: s.run[k] } }, Date.now()))))); console.log("without", k, t.ok); }
console.log("plain", loadSavedGame(JSON.parse(JSON.stringify(savedGame(G.withSaveTime(s, Date.now()))))).ok);
const doc = JSON.parse(JSON.stringify(savedGame(G.withSaveTime({ ...s, run }, Date.now()))));
const l = loadSavedGame(doc); console.log(l.ok, l.reason, doc.version);
writeFileSync(".runs/merge/doc.json", JSON.stringify(doc));
