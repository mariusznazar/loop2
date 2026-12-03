// Builds a game state in which Martwa strefa is open: one character, "Agent", and the maps that open
// Martwa strefa solved, the Understanding as the compose state of the play skill leaves it empty. Prints
// the saved document after checking that the game loads it. Run from the worktree's root after a build.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = createCharacter(newGame(), "Agent").state;
state = {
  ...state,
  solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"],
};
const saved = savedGame(withSaveTime(state, Date.now()));
const text = JSON.stringify(saved);
const loaded = loadSavedGame(JSON.parse(text));
if (!loaded.ok) {
  process.stderr.write(`refused: ${loaded.reason}\n`);
  process.exit(1);
}
process.stdout.write(`${text}\n`);
