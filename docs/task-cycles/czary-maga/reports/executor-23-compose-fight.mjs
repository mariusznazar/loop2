// Slice 23 walk: a mage attacked by the wolf on Las — głębiej in minute 181, the fight played by the
// simulation to its end, the saved document written to <out.json>.
//   node .runs/executor-23/compose-fight.mjs <scenario> <out.json>
// Scenarios: gale-first (Zawierucha then Kopnij, no Rozbłysk: the wolf acts first and loses turns),
// spark-death (Iskra only, 15 health: the wolf kills it; death settled, so the end-of-run window stands),
// gale-death (Zawierucha then Iskra, 8 health: dies in the fight, death settled),
// gust (Podmuch only: the flight), wrap-first (Otul, then the fight: Otulina standing in the record).
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { createCharacter, send, setProgram, advanceMinutes, withSaveTime, settleDeath, setPace } =
  await load("game.js");
const { buyBranch, paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { newKnowingGame } = await import(
  pathToFileURL(join(process.cwd(), "tests", "sim", "understanding-fixture.mjs")).href
);

const [scenario, out] = process.argv.slice(2);
const ALWAYS = { kind: "always" };
const spec = {
  "gale-first": { kinds: ["gale", "kick"], branches: ["galeOpening"], health: 100 },
  "spark-death": { kinds: ["spark"], branches: [], health: 15 },
  "gale-death": { kinds: ["gale", "spark"], branches: ["galeOpening"], health: 8 },
  gust: { kinds: ["gust"], branches: [], health: 100 },
}[scenario];
if (spec === undefined) throw new Error("compose: unknown scenario");
const program = {
  groups: [
    {
      id: 1,
      name: "Walka",
      condition: ALWAYS,
      rules: spec.kinds.map((kind, index) => ({
        id: index + 1,
        condition: ALWAYS,
        action: { kind },
      })),
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: spec.kinds.length + 1,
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
for (const branch of spec.branches) state = buyBranch(state, 1, branch).state;
state = setProgram(state, program).state;
state = setPace(state, 1).state;
state = send(state, { mapId: "forestDeep", characterId: 1 }, 1000).state;
state = advanceMinutes(state, 180).state;
state = {
  ...state,
  run: {
    ...state.run,
    attackRandom: 35,
    natureEnergy: 100,
    body: { temperature: 37, satiety: 100, health: spec.health },
  },
};
state = advanceMinutes(state, 1).state;
if (state.run.activeCombat?.attackMinute !== 181)
  throw new Error("compose: no attack in minute 181");
for (let step = 0; step < 30 && !state.run.lastCombat?.result; step += 1)
  state = advanceMinutes(state, 1).state;
if (state.run.death) state = settleDeath(state, Date.now()).state;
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
  `scenario=${scenario} minute=${state.run.minute} death=${JSON.stringify(state.run.death)} outcome=${result?.outcome} characterFirst=${result?.characterFirst} turns=${JSON.stringify(turns)}`,
);
