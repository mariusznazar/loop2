// Run from the worktree root: node <this file>
import { pathToFileURL } from "node:url";
const at = (p) => import(pathToFileURL(process.cwd() + "/" + p).href);
const { loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { JOURNEY_DOCUMENTS } = await at("tests/sim/saved-game-documents.mjs");
const { fightStrength } = await at("dist/browser/view/fight-strength.js");
const { combatText } = await at("dist/browser/view/combat-line.js");
const { drawAttack } = await at("dist/browser/sim/attack-cooldown.js");
const { setOff, atCamp, tripProgram, always } = await at("tests/sim/journey-fixture.mjs");

// 1. the fight that goes on and the last fight of one saved journey name two distances, or creatures
for (const [name, change] of [
  ["distance", (f) => (f.tilesToCamp = 0)],
  ["creature", (f) => (f.creatureId = "bear")],
]) {
  const doc = structuredClone(JOURNEY_DOCUMENTS["a journey in a fight"]);
  change(doc.game.journey.lastCombat);
  const loaded = loadSavedGame(doc);
  console.log(name, "loaded:", loaded.ok);
  if (loaded.ok) {
    const j = loaded.state.journey;
    console.log("  row:", j.activeCombat, "last:", j.lastCombat);
  }
}
// 2. two journeys of one seed, other places: first minute an attack can be drawn
const { journey } = setOff(atCamp(tripProgram({}, always({ kind: "kick" }))));
for (const q of [0, 20]) {
  for (let minute = 1; ; minute += 1) {
    const run = { ...journey, attackRandom: 35, minute, character: { ...journey.character, at: { q, r: 0 } } };
    if (drawAttack(run, null).attack) { console.log(`same seed and stream, tile ${q}: attacked in minute`, minute); break; }
  }
}
