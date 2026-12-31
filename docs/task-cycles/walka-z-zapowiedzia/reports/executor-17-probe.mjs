import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { fightFrame, fightTurns } from "../../dist/browser/view/scene-fight-frame.js";
import { planFight } from "../../dist/browser/view/scene-fight-plan.js";
import { turnLooks } from "../../dist/browser/view/scene-turn-looks.js";

const strike = { kind: "strike", damage: 4, characterHealth: 50, missed: false, defence: null };
const kick = { ruleId: 1, action: { kind: "kick" }, refill: false, damage: 2, creatureHealth: 20, characterHealth: 50, broke: false, missed: false, reaction: null };
const exchanges = [
  { announced: 0, defends: true, creatureAction: strike, characterAction: null },
  { announced: 1, defends: true, creatureAction: strike, characterAction: kick },
  { announced: null, defends: false, creatureAction: { kind: "lost" }, characterAction: null },
];
const looks = turnLooks({ exchanges, outcome: "creatureDeparted" });
const turns = fightTurns(looks, "wolf");
console.log("stepsMs", JSON.stringify(turns.map((t) => t.stepsMs)));
const plan = planFight({ turns, leftMs: 5000, minutes: 5, pace: 1 }, 0, "attack");
console.log("step ends", plan.turns.map((t) => t.steps.map((s) => s.ends).join()).join(" | "));
const figure = Object.values(ARCHETYPE_FIGURES)[0];
let failed = 0;
for (const still of [false, true])
  for (let at = 0; at <= 5200; at += 20)
    try {
      fightFrame(plan, at, still, { creature: "wolf", figure, faces: "right" });
    } catch (error) {
      failed += 1;
      if (failed < 3) console.log(at, still, error.message);
    }
console.log("frames that threw", failed);
