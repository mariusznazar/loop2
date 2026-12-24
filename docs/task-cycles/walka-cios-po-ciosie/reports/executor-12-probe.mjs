import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { resolveCombat } from "../../dist/browser/sim/combat.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { turnLooks } from "../../dist/browser/view/scene-turn-looks.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";

const kinds = ["kick", "dodge", "spark", "gust", "gale", "ember", "frost"];
const skills = [
  {},
  { sparkSpell: { practice: 100000, ranks: { firstBlow: 1 } } },
  { sparkSpell: { practice: 100000, ranks: { firstBlow: 1 } }, gustSpell: { practice: 1000, ranks: { galeOpening: 1 } } },
  { gustSpell: { practice: 1000, ranks: { galeOpening: 1 } } },
];
let seed = 1;
const rnd = (n) => (seed = (seed * 48271) % 2147483647) % n;
let fights = 0;
let first = 0;
let bad = 0;
const seen = { stun: 0, burn: 0, slow: 0 };
for (let i = 0; i < 6000; i += 1) {
  const pool = [...kinds];
  const rules = [];
  for (let n = 2 + rnd(4); n > 0; n -= 1) {
    const kind = pool.splice(rnd(pool.length), 1)[0];
    rules.push({
      condition: rnd(2) ? { kind: "always" } : { kind: "healthBelow", value: 5 + rnd(40) },
      action: { kind },
    });
  }
  rules.push({ condition: { kind: "always" }, action: { kind: "kick" } });
  const program = programFromRules(...rules);
  const { run } = newMapRun(MAPS.forest, 1, program, { mapId: "forest", characterId: 1 }, { skills: skills[rnd(skills.length)] });
  const result = resolveCombat({ ...run, natureEnergy: rnd(200) }, ["wolf", "bear", "fox"][rnd(3)], program);
  const looks = turnLooks(result);
  fights += 1;
  if (result.characterFirst) first += 1;
  result.exchanges.forEach((exchange, t) => {
    const step = looks[t].steps.find((s) => s.side === "creature");
    for (const s of looks[t].steps) for (const sign of s.signs) seen[sign] += 1;
    if (!step) return;
    const effects = exchange.creatureEffects ?? {};
    const has = (sign) => step.signs.includes(sign);
    const stunned = step.action === "lost" && !effects.slow?.takesTurn;
    if (has("stun") !== stunned) bad += 1;
    if (has("burn") !== Boolean(effects.burn)) bad += 1;
    if (has("slow") !== Boolean(effects.slow)) bad += 1;
  });
}
console.log(JSON.stringify({ first, fights, bad, seen }));
