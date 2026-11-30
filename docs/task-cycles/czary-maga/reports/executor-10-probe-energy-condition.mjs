// Own-work probe of slice 10: a rule of combat whose condition reads the nature energy sees the energy
// the turns before it left, not the energy at the attack. Run from the worktree root:
//   node .runs/executor-10/probe-energy-condition.mjs
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const program = programFromRules(
  { condition: { kind: "natureEnergyBelow", value: 10 }, action: { kind: "kick" } },
  { condition: { kind: "always" }, action: { kind: "spark" } },
);
const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 });
const result = resolveCombat({ ...run, natureEnergy: 25 }, "wolf", program);
console.log(
  "actions:",
  result.exchanges.map((e) => e.characterAction?.action.kind ?? null).join(","),
);
console.log("energy after:", result.natureEnergy, "outcome:", result.outcome);
