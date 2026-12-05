// Prints the saved document of a game with one character "Agent" and Skraj lasu solved; with the
// argument "loop" the character also runs an earning loop there. Run from the repository's root
// after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { startLoop } = await load("loop.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = createCharacter(newGame(), "Agent").state;
state = { ...state, solvedMaps: ["forestEdge"] };
if (process.argv[2] === "loop")
  state = startLoop(state, { mapId: "forestEdge", characterId: 1 }, Date.now()).state;
const saved = savedGame(withSaveTime(state, Date.now()));
const back = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`loads: ${JSON.stringify(Object.keys(back))}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
