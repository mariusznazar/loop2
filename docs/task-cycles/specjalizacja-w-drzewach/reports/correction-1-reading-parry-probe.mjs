// Probe: does buying „Parowanie” make a fight worse than not buying it?
// The program of tests/sim/weakening.test.mjs:134: a dodge's reduction of 5 waits through the turns
// „Zawierucha” takes from the wolf; the strike that follows, with „Parowanie” bought, replaces it by 2.
// Run from the worktree root: node .runs/task-cycles/specjalizacja-w-drzewach/reports/correction-1-reading-parry-probe.mjs
import { MAPS } from "../../../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../../../dist/browser/sim/combat.js";
import { newMapRun } from "../../../../dist/browser/sim/run.js";
import { programFromRules } from "../../../../tests/sim/program-fixture.mjs";

const ids = { mapId: "forest", characterId: 1 };
const rules = [
  { condition: { kind: "opponentHealthBelow", value: 24 }, action: { kind: "strike", item: "stick" } },
  { condition: { kind: "natureEnergyBelow", value: 100 }, action: { kind: "dodge" } },
  { condition: { kind: "always" }, action: { kind: "gale" } },
];
const skill = (ranks) => ({ practice: 1000, ranks });

function fight(withParry) {
  const program = programFromRules(...rules);
  const skills = {
    dodging: skill({ counter: 1 }),
    gustSpell: skill({ galeOpening: 1 }),
    ...(withParry ? { oneHandedCombat: skill({ parry: 1 }) } : {}),
  };
  const { run } = newMapRun(MAPS.forest, 1, program, ids, undefined, skills);
  const backpack = { stick: 1, berry: 0, moss: 0, fiber: 0 };
  const result = resolveCombat(
    { ...run, character: { ...run.character, backpack } },
    "wolf",
    program,
  );
  const blows = result.exchanges
    .slice(0, 4)
    .map((e) => (e.creatureAction.kind === "strike" ? e.creatureAction.damage : null));
  return { blows, healthLeft: result.characterHealth, outcome: result.outcome ?? result.kind };
}

console.log("without Parowanie:", JSON.stringify(fight(false)));
console.log("with Parowanie:   ", JSON.stringify(fight(true)));
