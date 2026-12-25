// Probe of the review: when the wolf's hurt begins at „Odskocz” with „Kontra” (D-144, D-831).
// Run: node review-whole-probe-counter.mjs <root of a built checkout>
import { pathToFileURL } from "node:url";
const root = pathToFileURL(process.argv[2]).href.replace(/\/?$/, "/dist/browser/");
const load = (file) => import(root + file);
const { MAPS } = await load("sim/data/maps.js");
const { resolveCombat } = await load("sim/combat.js");
const { newMapRun } = await load("sim/run.js");
const { turnLooks } = await load("view/scene-turn-looks.js");
const { fightTurns, creatureImage } = await load("view/scene-fight-frame.js");
const { planFight, fightAt } = await load("view/scene-fight-plan.js");
const frames = await load("view/scene-fight-frame.js");
const { ARCHETYPE_FIGURES } = await load("sim/data/figures.js");
const dodge = { groups: [{ id: 1, name: "", condition: { kind: "always" }, rules: [{ id: 1, condition: { kind: "always" }, action: { kind: "dodge" } }] }] };
const { run } = newMapRun(MAPS.forest, 1, dodge, { mapId: "forest", characterId: 1 }, { skills: { dodging: { practice: 1000, ranks: { counter: 2 } } } });
const looks = turnLooks(resolveCombat(run, "wolf", dodge));
console.log("turns", looks.length, "steps of turn 1:", JSON.stringify(looks[0].steps));
// One turn alone, 4.7 s long, so nothing is shortened.
const plan = planFight({ turns: fightTurns([looks[0]], "wolf"), leftMs: 5000, minutes: 5, pace: 1 }, 0, "attack");
const at = plan.turns[0].steps.at(-1).begins;
console.log("dodge step", JSON.stringify(plan.turns[0].steps.at(-1)));
const still = JSON.stringify(creatureImage("wolf", null, 0));
for (const ms of [0, 50, 100, 200, 300, 349, 350, 400, 500, 700]) {
  const { creature } = frames.fightFrame(plan, at + ms, false, { creature: "wolf", figure: Object.values(ARCHETYPE_FIGURES)[0], faces: "right" });
  console.log(ms, JSON.stringify(fightAt(plan, at + ms, false)), creature.picture, creature.frame, JSON.stringify(creature.shift), JSON.stringify(creature) === still ? "stands" : "moves");
}
