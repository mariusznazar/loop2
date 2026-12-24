// Scans every instant of random fights: no throw, and halves of a broken weapon whenever one broke.
import { ARCHETYPE_FIGURES } from "../../dist/browser/sim/data/figures.js";
import { THINGS } from "../../dist/browser/sim/data/held-things.js";
import { turnLooks } from "../../dist/browser/view/scene-turn-looks.js";
import { planFight, planFightAnew } from "../../dist/browser/view/scene-fight-plan.js";
import { fightFrame } from "../../dist/browser/view/scene-fight-frame.js";

let seed = 7;
const rnd = (n) => (seed = (seed * 48271) % 2147483647) % n;
const pick = (list) => list[rnd(list.length)];
const weapons = ["stick", "club", "stoneKnife", "spear", "fangKnife"];
const action = () =>
  pick([
    { kind: "strike", item: pick(weapons) }, { kind: "kick" }, { kind: "dodge" },
    { kind: "spark" }, { kind: "gust" }, { kind: "gale" }, { kind: "ember" }, { kind: "frost" },
    { kind: "pressure", item: pick(["bandage", "poultice"]) }, { kind: "equip", item: "stick" },
  ]);
let instants = 0, wrong = 0, brokeSeen = 0;
for (let run = 0; run < 1500; run++) {
  const exchanges = Array.from({ length: 1 + rnd(5) }, () => {
    const a = rnd(5) === 0 ? null : action();
    return {
      creatureAction: pick([{ kind: "strike", damage: rnd(2) * 5, characterHealth: 9 }, { kind: "dodge" }, { kind: "lost" }]),
      characterAction: a && { ruleId: 1, action: a, refill: false, damage: rnd(2), creatureHealth: 5, characterHealth: 9, broke: a.kind === "strike" && rnd(2) === 0 },
      creatureEffects: pick([undefined, { burn: { ends: true } }, { slow: { ends: true } }]),
    };
  });
  const looks = turnLooks({ exchanges, characterFirst: rnd(2) === 0, outcome: pick(["creatureDefeated", "creatureDeparted", "characterDied"]) });
  const turns = looks.map((look) => ({ look, stepsMs: look.steps.map(() => pick([400, 800])), flashesAtMs: look.steps.map(() => pick([null, 150])) }));
  if (turns.some((t) => t.stepsMs.length === 0)) continue;
  const sides = { creature: pick(["wolf", "bear", "fox"]), figure: ARCHETYPE_FIGURES[pick(["elementalMage", "craftsman"])], faces: pick(["right", "left"]) };
  let plan = planFight({ turns, leftMs: pick([300, 2000, 5000, 20000]), minutes: 5, pace: 1 }, 0, pick(["attack", "attackStop", "fightUnderWay"]));
  const end = plan.turns.at(-1).ends + 500;
  let changed = false;
  for (let at = 0; at < end; at += 1 + rnd(60)) {
    if (!changed && rnd(40) === 0) {
      plan = planFightAnew(plan, { turns, leftMs: rnd(8000), pace: pick([0.5, 2, 8]) }, at);
      changed = true;
    }
    for (const still of [false, true]) {
      instants++;
      try {
        const f = fightFrame(plan, at, still, sides);
        for (const p of f.pieces) {
          if (![p.x, p.y].every(Number.isInteger)) wrong++;
          if (!THINGS.stick || p.picture.file !== "held-weapons.png") wrong++;
        }
        if (f.pieces.length === 2) brokeSeen++;
        else if (f.pieces.length !== 0) wrong++;
        if (f.pieces.length && Object.keys(f.character.held).length) wrong++;
      } catch (error) {
        if (wrong++ < 3) console.log(error.stack);
      }
    }
  }
}
console.log({ instants, wrong, brokeSeen });
