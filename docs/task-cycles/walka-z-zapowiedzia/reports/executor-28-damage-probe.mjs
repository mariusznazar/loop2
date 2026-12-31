import { createCharacter } from "../../dist/browser/sim/game.js";
import { judgeOnSeeds } from "../../dist/browser/sim/judging.js";
import { editProgram } from "../../dist/browser/sim/programs.js";
import { REFERENCE_PROGRAMS } from "../../tests/sim/reference-programs.mjs";
import { newKnowingGame } from "../../tests/sim/understanding-fixture.mjs";

const base = createCharacter(newKnowingGame(), "Ala").state;
for (const [name, program] of Object.entries(REFERENCE_PROGRAMS)) {
  if (!/^(empty|forest)/.test(name)) continue;
  try {
    const edited = editProgram(base, 1, program).state;
    const state = { ...edited, solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"] };
    const r = judgeOnSeeds(state, { mapId: "forestLair", characterId: 1, programId: state.programs[0].id });
    console.log(name, Math.max(...r.creatureDamage), r.creatureDamage.join(","));
  } catch (error) {
    console.log(name, "error", error.message);
  }
}
