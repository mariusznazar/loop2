import { resetByScope } from "../../../../dist/browser/sim/reset-scope.js";
import * as g from "../../../../dist/browser/sim/game.js";
const NOW = 1_760_100_000_000;
let s = g.createCharacter(g.newGame(NOW), "Ala").state;
s = g.send(s, { mapId: "forestEdge", characterId: 1 }, NOW).state;
for (const n of [55, 60]) {
  const t = { ...s, team: { ...s.team, chest: { pieces: { berry: n } } }, run: { ...s.run, character: { ...s.run.character, backpack: { stick: 9 } } } };
  const r = resetByScope(t, { characters: false, chest: false, maps: true, discoveries: false, programs: false }, NOW);
  console.log(n, "chest", JSON.stringify(r.state.team.chest.pieces), "lost", JSON.stringify(r.lost));
}
const { loadSavedGame, savedGame } = await import("../../../../dist/browser/sim/saved-game.js");
const p = { ...s, realMsCarry: 437, discovery: null };
const M = { characters: false, chest: false, maps: true, discoveries: false, programs: false };
const out = resetByScope(p, M, NOW).state; const ok = (x) => loadSavedGame(savedGame(g.withSaveTime(x, NOW))).ok;
console.log("as made loads:", ok(out), "| with discovery null and carry 0:", ok({ ...out, discovery: null, realMsCarry: 0 }));
const forced = { ...s, discovery: { trees: [], actions: ["gather"], conditions: [], items: [], creatures: [], archetypes: [] } };
console.log("discovery alone, carry 0, loads:", ok(resetByScope(forced, M, NOW).state));
