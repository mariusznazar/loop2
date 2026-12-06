// Walk aid of Slice 17: a saved game with Las — głębiej IV and Las solved, so that the cards of every
// changed map stand open, and one character „Agent”.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const at = (path) => import(pathToFileURL(join(process.cwd(), path)).href);
const { newGame, createCharacter, withSaveTime } = await at("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { fullUnderstanding } = await at("balance/engine.mjs");
let state = { ...newGame(Date.now()), understanding: fullUnderstanding() };
state = createCharacter(state, "Agent").state;
state = { ...state, solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack", "forestDeep2", "forestDeep3", "forestDeep4"] };
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
console.error("loads:", loaded.ok ?? Object.keys(loaded).join(","));
process.stdout.write(`${JSON.stringify(saved)}\n`);
