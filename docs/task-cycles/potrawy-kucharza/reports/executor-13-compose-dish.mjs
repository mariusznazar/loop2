// Builds one game state for the walk of the working dish: one character, „Agent”, with the soup and
// the brew in its backpack and a map program that eats the soup, then the brew, on the map „Skraj
// lasu”. Prints the saved document as JSON. Run in the repository's root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");
const { emptyProgram } = await load("programs.js");

const always = { kind: "always" };
const program = emptyProgram();
program.groups[0].rules = [
  { id: 1, condition: always, action: { kind: "eat", item: "berrySoup" } },
  ...(process.env.SOUP_ONLY ? [] : [{ id: 2, condition: always, action: { kind: "eat", item: "mossBrew" } }]),
];
program.nextRuleId = 3;

let state = createCharacter(newGame(), "Agent").state;
// The Understanding of the fixture: every action, item and condition, so the rules are known.
const { fullUnderstanding } = await import(pathToFileURL(join(process.cwd(), "tests", "sim", "understanding-fixture.mjs")).href);
state = { ...state, understanding: fullUnderstanding() };
state = {
  ...state,
  programs: state.programs.map((entry) => ({ ...entry, program })),
};
const sent = send(state, { mapId: "forestEdge", characterId: 1 }, 0);
const run = sent.state.run;
state = {
  ...sent.state,
  run: {
    ...run,
    character: {
      ...run.character,
      backpack: { ...run.character.backpack, berrySoup: 1, mossBrew: process.env.SOUP_ONLY ? 0 : 1 },
    },
  },
};
if (process.env.SOUP_ONLY) state = { ...state, run: { ...state.run, body: { ...state.run.body, satiety: 40 } } };
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = await load("saved-game.js").then((m) => m.loadSavedGame(saved));
process.stderr.write(
  `loads ${loaded.ok} ${loaded.ok ? "" : loaded.reason} backpack ${state.run.character.backpack.berrySoup} ${state.run.character.backpack.mossBrew} minute ${state.run.minute}\n`,
);
process.stdout.write(`${JSON.stringify(saved)}\n`);
