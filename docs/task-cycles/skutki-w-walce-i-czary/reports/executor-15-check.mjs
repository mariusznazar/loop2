// Own-work check: the task's named program in S1 against the bear, built by the tests' fixture.
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const skills = {
  gustSpell: { practice: 30, ranks: { galeOpening: 1 } },
  sparkSpell: { practice: 220, ranks: { strongerSpark: 3 } },
  emberSpell: { practice: 90, ranks: { strongerEmber: 2, longerEmber: 1 } },
  frostSpell: { practice: 90, ranks: { cheaperFrost: 2, longerFrost: 1 } },
};
const program = programFromRules(...["frost", "ember", "spark"].map((kind) => ({ condition: { kind: "always" }, action: { kind } })));
const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 }, { skills });
const r = resolveCombat({ ...run, natureEnergy: 100 }, "bear", program);
console.log(r.outcome, 100 - r.characterHealth, 100 - r.natureEnergy, r.exchanges.length);
for (const e of r.exchanges.slice(0, 3))
  console.log(JSON.stringify([e.creatureAction?.kind, e.creatureEffects?.burn?.creatureHealth, e.characterAction?.action.kind, e.characterAction?.creatureHealth]));
