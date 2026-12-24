import { createHash } from "node:crypto";
import { advanceMinutes, createCharacter, send } from "../../dist/browser/sim/game.js";
import { REFERENCE_PROGRAMS, REFERENCE_PROGRAM_MAPS } from "../../tests/sim/reference-programs.mjs";
import { newKnowingGame, withEdgeSolved } from "../../tests/sim/understanding-fixture.mjs";

const SOLVED = ["forestEdge", "forest", "forestPack", "forestRavine", "forestDeep", "wasteland", "wastelandDen", "slope", "slopeRidge", "deadZone", "forestClearcut", "forestDeep2", "forestDeep3", "forestDeep4"];
const hash = createHash("sha256");
let ms = 0;
let runs = 0;
for (const [name, program] of Object.entries(REFERENCE_PROGRAMS)) {
  const mapId = REFERENCE_PROGRAM_MAPS[name];
  for (let seed = 0; seed < 3; seed += 1) {
    let state = createCharacter(withEdgeSolved(newKnowingGame()), "Ala").state;
    state = { ...state, programs: [{ ...state.programs[0], program }], solvedMaps: SOLVED };
    let current = send(state, { mapId, characterId: 1 }, 1760000000000 + seed * 977).state;
    const start = performance.now();
    for (let m = 0; m < 600; m += 1) current = advanceMinutes(current, 1).state;
    ms += performance.now() - start;
    runs += 1;
    const { ruleFaults, ...rest } = current;
    hash.update(JSON.stringify(rest));
  }
}
console.log(JSON.stringify({ runs, msOneMinuteSpans: Math.round(ms), sha: hash.digest("hex") }));
