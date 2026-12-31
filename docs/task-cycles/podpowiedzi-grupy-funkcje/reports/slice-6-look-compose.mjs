// Working copy of the look check: a saved game with „Las — głęboki” solved, and a map run on „Las — rozstaje”
// standing. Built from the simulation's functions of dist/, verified by loadSavedGame before it is printed.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = createCharacter(newGame(), "Agent").state;
state = { ...state, solvedMaps: ["forestDeep"] };
const sent = send(state, { mapId: "forestCrossroads", characterId: 1 }, 0).state;
const stamped = withSaveTime(sent, Date.now());
const document = JSON.parse(JSON.stringify(savedGame(stamped)));
const loaded = loadSavedGame(document);
if (!loaded.ok) throw new Error(`the document does not load: ${JSON.stringify(loaded)}`);
process.stdout.write(`${JSON.stringify(document)}\n`);
