// Prints the saved document of a game with the maps named in argv solved, two characters who completed them.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const solved = process.argv.slice(2);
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
loadSavedGame(doc);
process.stdout.write(`${JSON.stringify(doc)}\n`);
