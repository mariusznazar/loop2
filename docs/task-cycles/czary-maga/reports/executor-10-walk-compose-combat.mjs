// The walk of slice 10: a game state, built with the built simulation, in which „Agent”, a mage who
// knows everything and bought „Zawierucha”, has just been attacked by the wolf on Las — głębiej in
// minute 181, with the nature energy given as the second argument and a program of the spells of
// combat. Prints the saved document. Run from the worktree root after `npm run build`:
//   node .runs/executor-10/compose-combat.mjs <gale|gust> <energy>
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
const energy = Number(process.argv[3]);
const ALWAYS = { kind: "always" };
const kinds =
  scenario === "gale" ? ["gale", "gust", "spark", "kick"] : ["gale", "gust", "kick"];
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
        skills: paidPractice(character.skills, { gustSpell: 30 }),
      },
    ],
  },
};
state = buyBranch(state, 1, "galeOpening").state;
state = setProgram(state, program).state;
state = send(state, { mapId: "forestDeep", characterId: 1 }, 1000).state;
// 180 minutes pass by the game's own steps, then the attack stream stands at a hit for minute 181.
state = advanceMinutes(state, 180).state;
state = {
  ...state,
  run: {
    ...state.run,
    attackRandom: 35,
    natureEnergy: energy,
    body: { temperature: 37, satiety: 100, health: 100 },
  },
};
state = advanceMinutes(state, 1).state;
process.stderr.write(`body ${JSON.stringify(state.run.body)} death ${JSON.stringify(state.run.death)}
`);
if (state.run.activeCombat?.attackMinute !== 181)
  throw new Error("compose: no attack in minute 181");
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`compose: the game refuses it: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
