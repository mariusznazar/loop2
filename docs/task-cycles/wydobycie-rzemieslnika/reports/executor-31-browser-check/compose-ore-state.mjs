// Prints the saved document of one character whose map run lists the given maps as solved, built with the
// functions of the built simulation; no account, no session, no address.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");

const solvedMaps = process.argv.slice(2);
const state = {
  ...createCharacter(newGame(), "Agent").state,
  solvedMaps,
};
process.stdout.write(`${JSON.stringify(savedGame(withSaveTime(state, Date.now())))}\n`);
