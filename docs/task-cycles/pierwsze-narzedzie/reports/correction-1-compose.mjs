// Composes the state of the click check from the built simulation of the checkout it is run in:
// one character, a program of three gathering rules, no map run. Prints the saved document.
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const { createCharacter, setProgram, withSaveTime } = await load(
  "dist/browser/sim/game.js",
);
const { savedGame, loadSavedGame } = await load(
  "dist/browser/sim/saved-game.js",
);
const { programFromRules } = await load("tests/sim/program-fixture.mjs");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");

const rule = (action) => ({ condition: { kind: "always" }, action });
const program = programFromRules(
  rule({ kind: "gather", resource: "stick" }),
  rule({ kind: "gather", resource: "stick" }),
  rule({ kind: "gather", resource: "berry" }),
);
let state = setProgram(newKnowingGame(), program).state;
state = createCharacter(state, "Agent").state;
state = { ...state, solvedMaps: ["forestEdge"] };
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`the state does not load: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
