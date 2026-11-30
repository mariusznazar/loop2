// The walk of slice 24: a game state, built with the built simulation, in which „Agent”, a mage who
// knows everything and bought „Rozbłysk” (and „Zawierucha” for the scenario gale), has just been
// attacked by the wolf on Las — głębiej in minute 181, with a program of the scenario. Prints the saved
// document. Run from the worktree root after `npm run build`:
//   node .runs/executor-24/compose-flare.mjs <kick|gust|gale>
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { createCharacter, send, setProgram, advanceMinutes, withSaveTime } =
  await load("game.js");
const { buyBranch, paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { newKnowingGame } = await import(
  pathToFileURL(join(process.cwd(), "tests", "sim", "understanding-fixture.mjs"))
    .href
);

const scenario = process.argv[2];
const ALWAYS = { kind: "always" };
const kinds = { kick: ["kick"], gust: ["gust"], gale: ["gale", "kick"] }[
  scenario
];
const program = {
  groups: [
    {
      id: 1,
      name: "Walka",
      condition: ALWAYS,
      rules: kinds.map((kind, index) => ({
        id: index + 1,
        condition: ALWAYS,
        action: { kind },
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
state = buyBranch(state, 1, "firstBlow").state;
if (scenario === "gale") state = buyBranch(state, 1, "galeOpening").state;
state = setProgram(state, program).state;
state = send(state, { mapId: "forestDeep", characterId: 1 }, 1000).state;
// 180 minutes pass by the game's own steps, then the attack stream stands at a hit for minute 181.
state = advanceMinutes(state, 180).state;
state = {
  ...state,
  run: {
    ...state.run,
    attackRandom: 35,
    natureEnergy: scenario === "gale" ? 30 : 100,
    body: { temperature: 37, satiety: 100, health: 100 },
  },
};
state = advanceMinutes(state, 1).state;
if (state.run.activeCombat?.attackMinute !== 181)
  throw new Error("compose: no attack in minute 181");
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`compose: the game refuses it: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
