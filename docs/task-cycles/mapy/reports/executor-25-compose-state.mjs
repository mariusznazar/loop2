// Composes the game states of the last walk of the screen Mapy with the functions of the built
// simulation and writes each saved document to .runs/executor-25/states/<name>.json. Run from the
// repository root after `npm run build`. No account, address or token stands in a document.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime, advanceMinutes, settleDeath } =
  await load("game.js");
const { startLoop } = await load("loop.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { HINTS } = await load("data/hints.js");
const programs = await import(
  pathToFileURL(join(process.cwd(), "tests", "sim", "reference-programs.mjs")).href
);

const LONG_NAME = "Wolfgangamadeuszmozartowsk";

function base({ names, solved, completed = {}, hints = true }) {
  let state = newGame();
  for (const name of names) state = createCharacter(state, name).state;
  state = {
    ...state,
    programs: [
      {
        id: 1,
        name: "Program Ali",
        program: programs.forestBest,
        contentRevision: 0,
      },
      {
        id: 2,
        name: "Ostrożny zwiad przy ogniu",
        program: programs.forestDecent,
        contentRevision: 0,
      },
    ],
    nextProgramId: 3,
    solvedMaps: solved,
    team: {
      ...state.team,
      characters: state.team.characters.map((c) => ({
        ...c,
        completedMaps: completed[c.name] ?? [],
      })),
    },
    hints: { shown: hints ? Object.keys(HINTS) : [], restored: false },
  };
  return state;
}

const EARLY = ["forestEdge", "forest"];
const RICH = [
  "forestEdge",
  "forest",
  "forestDeep",
  "forestDeep2",
  "forestDeep3",
  "forestPack",
  "forestRavine",
  "wasteland",
  "slope",
];

const states = {};

// Three characters: Ala at camp, Bartek in an earning loop, a long name with no space at camp.
function team(solved, extra = {}) {
  let state = base({
    names: ["Ala", "Bartek", LONG_NAME],
    solved,
    completed: { Ala: ["forestEdge", "forest"], Bartek: ["forestEdge"] },
    ...extra,
  });
  state = startLoop(state, { mapId: "forestEdge", characterId: 2 }, 1000).state;
  return state;
}
states.early = team(EARLY);
states.rich = team(RICH);
states.hint = team(EARLY, { hints: false });

// Resurrections at zero uses: the whole team's stock is spent.
{
  const state = team(EARLY);
  states.zero = {
    ...state,
    team: {
      ...state.team,
      resurrectionUsesSpent: 3,
      resurrectionNextReturnAtMs: Date.now() + 3_600_000,
    },
  };
}

// A manual map run that waits in a pause: Ala goes to „Las — głębiej”.
{
  const state = team(EARLY);
  const sent = send(state, { mapId: "forestDeep", characterId: 1, programId: 1 }, 5).state;
  states.paused = { ...sent, paused: true };
}

// A manual map run that has ended, in death and in completion.
function ended(mapId, programId, want) {
  for (let seed = 1; seed < 200; seed += 1) {
    let state = team(EARLY);
    state = send(state, { mapId, characterId: 1, programId }, seed).state;
    for (let i = 0; i < 4000; i += 1) {
      const next = advanceMinutes(state, 5);
      state = next.state;
      if (state.run === null) break;
      if (state.run.death !== null || state.run.completion !== null) break;
    }
    if (state.run !== null && state.run[want] !== null) return { ...state, paused: true };
  }
  throw new Error(`no map run ended with ${want} on ${mapId}`);
}
states.completed = ended("forestEdge", 1, "completion");
{
  const state = base({ names: ["Ala", "Bartek"], solved: EARLY });
  const sent = send(
    { ...state, programs: [{ ...state.programs[0], program: programs.emptyProgram }] },
    { mapId: "forestDeep", characterId: 1, programId: 1 },
    7,
  ).state;
  let run = sent;
  for (let i = 0; i < 4000 && run.run && run.run.death === null; i += 1)
    run = advanceMinutes(run, 5).state;
  if (!run.run || run.run.death === null) throw new Error("no death");
  states.dead = { ...settleDeath(run, Date.now()).state, paused: true };
}

// Every character taken: the only one is in a manual map run, the card has no pick.
{
  const state = base({ names: ["Ala"], solved: EARLY });
  const sent = send(state, { mapId: "forestDeep", characterId: 1, programId: 1 }, 5).state;
  states.alone = { ...sent, paused: true };
}

// Every character in an earning loop.
{
  let state = base({
    names: ["Ala", "Bartek"],
    solved: EARLY,
    completed: { Ala: ["forestEdge"], Bartek: ["forestEdge"] },
  });
  state = startLoop(state, { mapId: "forestEdge", characterId: 1 }, 2000).state;
  state = startLoop(state, { mapId: "forestEdge", characterId: 2 }, 3000).state;
  states.allLoop = state;
}

states.empty = base({ names: [], solved: [] });
// The list of Ala's program is empty, so „Puść w pętlę” asks a second time.
{
  const state = team(EARLY);
  states.weak = {
    ...state,
    programs: [{ ...state.programs[0], program: programs.emptyProgram }, state.programs[1]],
  };
}
states.fresh = base({ names: ["Ala"], solved: [] });

mkdirSync(".runs/executor-25/states", { recursive: true });
for (const [name, state] of Object.entries(states)) {
  const saved = savedGame(withSaveTime(state, Date.now()));
  const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
  writeFileSync(
    `.runs/executor-25/states/${name}.json`,
    JSON.stringify(saved),
    "utf8",
  );
  const refused = loaded.ok ? "ok" : loaded.reason;
  console.log(name, refused);
}
