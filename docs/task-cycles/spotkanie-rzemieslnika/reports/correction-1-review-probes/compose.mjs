// A mage with the way to Zbocze open and a program that explores, else wanders; no run started.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const load = (n) => import(pathToFileURL(join(root, "dist/browser/sim", n)).href);
const { newGame, createCharacter, setProgram, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");
const { programFromRules } = await import(pathToFileURL(join(root, "tests/sim/program-fixture.mjs")).href);
let s = createCharacter(newGame(), "Agent").state;
s = { ...s, solvedMaps: ["forestEdge", "forest", "forestDeep"] };
const r = setProgram(s, programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } }, { condition: { kind: "always" }, action: { kind: "wander" } }));
process.stdout.write(JSON.stringify(savedGame(withSaveTime(r.state, Date.now()))));
