// The walk of slice 15: a game state, built with the built simulation, in which „Agent”, a mage who knows
// everything, has just been attacked by the wolf on Las — głębiej in minute 181, with a program of one
// scenario. Writes the saved document, UTF-8, to the file named by the second argument. Run from the
// worktree root after `npm run build`:
//   node .runs/executor-15/compose-fight.mjs <spark|gust|gale|flare> <out.json>
// Scenarios: spark (Iskra alone, the wolf acts first), gust (Podmuch alone, the flight), gale (Zawierucha
// then Uderz, the wolf loses turns), flare (Iskra with „Rozbłysk” bought, the mage acts first).
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { createCharacter, send, setProgram, advanceMinutes, withSaveTime, settleDeath } =
  await load("game.js");
const { buyBranch, paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { newKnowingGame } = await import(
  pathToFileURL(join(process.cwd(), "tests", "sim", "understanding-fixture.mjs")).href
);

const [scenario, out] = process.argv.slice(2);
const ALWAYS = { kind: "always" };
const kinds = {
  spark: ["spark"],
  gust: ["gust"],
  gale: ["gale", "spark"],
  flare: ["spark"],
}[scenario];
if (kinds === undefined) throw new Error("compose: unknown scenario");
const program = {
  groups: [
    {
      id: 1,
      name: "Walka",
      condition: ALWAYS,
      rules: kinds.map((kind, index) => ({
        id: index + 1,
        condition: ALWAYS,
        action: kind === "strike" ? { kind, item: "stick" } : { kind },
      })),
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: kinds.length + 1,
};

let state = createCharacter(
  { ...newKnowingGame(), solvedMaps: ["forestEdge", "forest"] },
  "Agent",
).state;
const character = state.team.characters[0];
state = {
  ...state,
  team: {
    ...state.team,
    characters: [
      {
        ...character,
        skills: paidPractice(character.skills, { sparkSpell: 70, gustSpell: 30 }),
      },
    ],
  },
};
if (scenario === "flare" || scenario === "gale")
  state = buyBranch(state, 1, "firstBlow").state;
if (scenario === "gale") state = buyBranch(state, 1, "galeOpening").state;
state = setProgram(state, program).state;
state = send(state, { mapId: "forestDeep", characterId: 1 }, 1000).state;
state = advanceMinutes(state, 180).state;
state = {
  ...state,
  run: {
    ...state.run,
    attackRandom: 35,
    natureEnergy: 100,
    body: { temperature: 37, satiety: 100, health: 100 },
  },
};
state = advanceMinutes(state, 1).state;
if (state.run.activeCombat?.attackMinute !== 181)
  throw new Error("compose: no attack in minute 181");
for (let step = 0; step < 30 && !state.run.lastCombat?.result; step += 1)
  state = advanceMinutes(state, 1).state;
state = settleDeath(state, Date.now()).state;
console.log("deathSettlement", JSON.stringify(state.run.deathSettlement));
const saved = savedGame(withSaveTime(state, Date.now()));
writeFileSync(out, `${JSON.stringify(saved)}\n`, "utf8");
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`compose: the game refuses it: ${loaded.reason}`);
const result = state.run.lastCombat?.result ?? null;
const turns = (result?.exchanges ?? []).map((turn) => ({
  creature: turn.creatureAction?.kind ?? null,
  character: turn.characterAction
    ? `${turn.characterAction.action.kind}@${turn.characterAction.creatureHealth}`
    : null,
}));
console.log(
  `scenario=${scenario} outcome=${result?.outcome} characterFirst=${result?.characterFirst} turns=${JSON.stringify(turns)}`,
);
