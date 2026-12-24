import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { resolveCombat as now } from "../../dist/browser/sim/combat.js";
import { resolveCombat as base } from "./base/out/browser/sim/combat.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const always = { kind: "always" };
const names = ["gale", "kick", "dodge", "spark", "gust"];
const lists = [];
for (const a of names) for (const b of names) for (const c of names) lists.push([a, b, c]);
const low = { kind: "opponentHealthBelow", value: 15 };
let cases = 0, differ = 0, casts = 0, lost = 0;
for (const firstStrike of [0, 1])
  for (const natureEnergy of [0, 15, 30, 45, 60, 90, 100, 200, 1000])
    for (const creature of Object.keys(CREATURES))
      for (const [a, b, c] of lists)
        for (const gated of [false, true]) {
          const skills = {
            gustSpell: { practice: 90, ranks: { galeOpening: 1 } },
            ...(firstStrike && { sparkSpell: { practice: 70, ranks: { firstBlow: 1 } } }),
          };
          const program = programFromRules(
            { condition: gated ? low : always, action: { kind: a } },
            { condition: always, action: { kind: b } },
            { condition: always, action: { kind: c } },
          );
          const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 }, { skills });
          const input = { ...run, natureEnergy };
          const x = JSON.stringify(now(input, creature, program));
          cases++;
          if (x !== JSON.stringify(base(input, creature, program))) differ++;
          if (x.includes('"kind":"gale"')) casts++;
          if (x.includes('"kind":"lost"')) lost++;
        }
console.log({ cases, differ, casts, lost });
