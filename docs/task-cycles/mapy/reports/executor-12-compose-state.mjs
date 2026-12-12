// A game state with several maps solved, for the walk of the screen Mapy: prints its saved document.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const solved = ["forestEdge", "forest", "forestDeep", "forestPack", "forestDeep2"];
let state = createCharacter(newGame(), "Ala").state;
state = createCharacter(state, "Bartek").state;
state = {
  ...state,
  solvedMaps: solved,
  team: {
    ...state.team,
    characters: state.team.characters.map((c) => ({ ...c, completedMaps: [...solved] })),
  },
};
const doc = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(doc);
console.error("load:", JSON.stringify(loaded).slice(0, 80));
process.stdout.write(`${JSON.stringify(doc)}\n`);
