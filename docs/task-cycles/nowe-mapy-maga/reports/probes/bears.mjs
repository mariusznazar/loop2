import { play, line, PRACTICE } from "./harness.mjs";
import { quantile } from "../../balance/engine.mjs";
import { SKILLS } from "../../dist/browser/sim/data/skills.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { REFERENCE_PROGRAMS as P, REFERENCE_PROGRAM_NEEDS as N } from "../../tests/sim/reference-programs.mjs";
{ const n = N.forestHuntSword, rs = play({ map: "forestHunt", program: P.forestHuntSword, branches: n.branches, gear: n.gear, enchanted: n.enchanted, seeds: 500 });
  for (const s of Object.keys(SKILLS)) { const v = Math.round(quantile(rs.filter((r) => r.outcome === "solved").map((r) => r.practice[s] ?? 0).sort((a, b) => a - b), .5) ?? 0); if (v) PRACTICE[s] = (PRACTICE[s] ?? 0) + v; } }
const n = N.forestThreeBearsSword;
// An answer to the counterattack: while the bear is ready to answer a strike, the character acts otherwise.
const answer = (action, energy = 0) => { const p = structuredClone(P.forestThreeBearsSword); const g = p.groups.find((x) => x.name === "Walka");
  const guard = { kind: "opponentPrepares", move: "guard" };
  g.rules.splice(2, 0, { id: Math.max(...p.groups.flatMap((x) => x.rules.map((r) => r.id))) + 1, condition: process.env.G ? JSON.parse(process.env.G) : guard, action }); p.nextRuleId += 1; return p; };
const programs = { naganka: P.forestHuntSword, bears: P.forestThreeBearsSword, "answer spark": answer({ kind: "spark" }), "answer dodge": answer({ kind: "dodge" }), "answer ember": answer({ kind: "ember" }) };
const strong = CREATURES.bear.defence;
const trials = { now: [{}, 15], "counter 25": [{}, 25], "counter 35": [{}, 35], "counter 50": [{}, 50], "no tending": [{ suppresses: ["tending"] }, 15], "no bandage in": [{ keepsOut: ["bandage"] }, 15], "0.1/15": [{ attackers: [{ id: "bear", chancePerMinute: .1, cooldownMinutes: 15 }] }, 15], "no wrap": [{ suppresses: ["wrapSpell"] }, 15] };
for (const [t, [over, d]] of Object.entries(trials)) { strong.damage = d; for (const [k, program] of Object.entries(programs)) { if (t !== "now" && k === "bears") continue;
  for (const s of t === "now" ? [100, 500] : [100]) line(`${t} | ${k} ${s}`, play({ map: "forestThreeBears", program, branches: n.branches, gear: n.gear, enchanted: n.enchanted, seeds: s, over })); } }
