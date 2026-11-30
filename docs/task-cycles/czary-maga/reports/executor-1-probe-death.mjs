import { advanceMinutes, createCharacter, newGame, send, setProgram } from "../../dist/browser/sim/game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";
const REAL_MS = 1760000000000;
function sent() {
  let state = setProgram(withEdgeSolved(newGame()), programFromRules({ condition: { kind: "always" }, action: { kind: "wander" } })).state;
  state = createCharacter(state, "Ala").state;
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}
const understanding = { actions: ["wander", "explore"], conditions: ["always", "temperatureBelow"], items: [], trees: [], creatures: [] };
const state = advanceMinutes({ ...sent(), understanding }, 3000).state;
const run = state.run;
console.log(JSON.stringify({ death: run?.death ?? null, minute: run?.minute, body: run?.body, natureEnergy: run?.natureEnergy, completion: run?.completion ?? null, paused: state.paused }));
