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
const A = (c, d) => ({ attackers: [{ id: "bear", chancePerMinute: c, cooldownMinutes: d }] }), S = (streak, defeatedAttacks) => ({ solving: { streak, defeatedAttacks } });
const trials = { "counter 20": [{}, 20], "streak 900": [S(900, 3), 15], "bears 15": [S(540, 15), 15], "0.08/30": [A(.08, 30), 15], "0.05/20": [A(.05, 20), 15], "0.05/40": [A(.05, 40), 15], "no tending 0.05/20": [{ suppresses: ["tending"], ...A(.05, 20) }, 15], "no tending 900": [{ suppresses: ["tending"], ...S(900, 3) }, 15] };
for (const [t, [over, d]] of Object.entries(trials)) { strong.damage = d; for (const [k, program] of Object.entries(programs).filter(([k]) => k === "naganka" || k === "answer dodge")) { if (t !== "now" && k === "bears") continue;
  for (const s of t === "now" ? [100, 500] : [100]) line(`${t} | ${k} ${s}`, play({ map: "forestThreeBears", program, branches: n.branches, gear: n.gear, enchanted: n.enchanted, seeds: s, over })); } }
