import { planFight, fightAt } from "../../dist/browser/view/scene-fight-plan.js";
import { turnLooks } from "../../dist/browser/view/scene-turn-looks.js";
const act = (kind, damage = 0) => ({ ruleId: 1, action: { kind }, refill: false, damage, creatureHealth: 9, characterHealth: 9, broke: false });
const L = { kind: "lost" }, B = { kind: "strike", damage: 3, characterHealth: 9 };
let bad = 0, n = 0;
for (const pace of [1, 2, 4, 8, 16]) for (let k = 1; k <= 40; k++) for (const carry of [0, 33.3, 187.7])
  for (const madeAt of ["attack", "attackStop", "fightUnderWay"]) for (const lost of [false, true]) {
    const look = { outcome: null, steps: lost ? [{ side: "creature", action: "lost" }, { side: "character", answer: "losingTurn" }] : [{ side: "creature", action: "strike" }, { side: "character", answer: "hurt" }] };
    const lens = [400, 350], turns = Array.from({ length: k }, () => ({ look, stepsMs: lens }));
    const leftMs = 5000 / pace - carry, now = 123.456;
    const plan = planFight({ turns, leftMs, minutes: 5, pace }, now, madeAt);
    const slot = plan.turns[0].ends - plan.turns[0].begins;
    let prev = -1;
    const pts = [];
    for (const t of plan.turns) for (const e of [t.begins, t.ends, ...t.steps.flatMap((s) => [s.begins, s.ends])]) pts.push(e - 1e-6, e, e + 1e-6);
    for (const x of pts.sort((a, b) => a - b)) {
      if (x <= plan.turnsFrom) continue;
      const i = fightAt(plan, x, false); n++;
      const order = i.kind === "step" ? i.turn * 10 + 1 + i.step : i.turn * 10;
      const wrong = order < prev || (i.kind === "threat" && (i.ms < 0 || (plan.turns[0].shown && (lost || slot < 749.999)))) ||
        (i.kind === "step" && (i.ms < 0 || i.ms > lens[i.step] + 1e-6 || (lost && !(i.losingMs >= 0 && i.losingMs <= 400))));
      if (wrong) { bad++; if (bad < 6) console.log(pace, k, carry, madeAt, lost, x, i, slot); }
      prev = order;
    }
  }
console.log("instants", n, "wrong", bad);
for (const kind of ["gale", "frost"]) {
  const looks = turnLooks({ characterFirst: true, outcome: "creatureDeparted", exchanges: [{ creatureAction: L, characterAction: act(kind), ...(kind === "frost" && { creatureEffects: { slow: { takesTurn: true, ends: false } } }) }, { creatureAction: B, characterAction: act("kick", 2) }] });
  const plan = planFight({ turns: looks.map((look) => ({ look, stepsMs: look.steps.map(() => 400) })), leftMs: 5000, minutes: 5, pace: 1 }, 0, "attack");
  console.log(kind, looks[0].steps[0].answer, JSON.stringify(fightAt(plan, 500, false)));
}
