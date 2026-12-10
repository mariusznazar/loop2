// Composes a state for the walk of the weakening: a character that has met the wolf, so the combat verbs
// stand in the Understanding, with „Walka bronią jednoręczną” at 550 practice (five points, the level 6),
// „Kopanie” at 60 practice (three points, level 4), „Parowanie” and „Podcięcie” bought at one rank each, and
// one program rule „Kopnij” that holds always. Prints the saved document as JSON. Run from the worktree root.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { discover } = await load("understanding.js");
const { buyBranch, paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

const CHARACTER_ID = 1;
let state = createCharacter(newGame(), "Agent").state;

const run = send(state, { mapId: "forestEdge", characterId: CHARACTER_ID }, 0).state.run;
const finished = (kind) => ({
  kind: "activityFinished",
  minute: 1,
  activity: { kind: "rule", ruleId: 1, action: { kind } },
});
const steps = [
  [[{ kind: "attacked", minute: 1, creature: "wolf" }], run],
  [[finished("explore")], run],
];
let understanding = state.understanding;
for (const [events, after] of steps)
  understanding = discover(understanding, run, after, events)?.understanding ?? understanding;
state = { ...state, understanding };

const character = state.team.characters[0];
const skills = paidPractice(character.skills, { oneHandedCombat: 550, kicking: 60 });
state = { ...state, team: { ...state.team, characters: [{ ...character, skills }] } };
state = buyBranch(state, CHARACTER_ID, "parry").state;
state = buyBranch(state, CHARACTER_ID, "legSweep").state;

const kickProgram = {
  groups: [
    {
      id: 1,
      name: "Program",
      condition: { kind: "always" },
      rules: [
        { id: 1, condition: { kind: "always" }, action: { kind: "kick" } },
        { id: 2, condition: { kind: "always" }, action: { kind: "explore" } },
      ],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 3,
};
const first = state.programs[0].id;
state = {
  ...state,
  programs: state.programs.map((p) => (p.id === first ? { ...p, program: kickProgram } : p)),
};

const saved = savedGame(withSaveTime(state, Date.now()));
const check = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`load: ${check?.ok ?? "see result"} ${Object.keys(check ?? {}).join(",")}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
