// Walk of correction 1: a manual map run on Martwa strefa whose program holds actions that may not be
// picked there or outside a map run, built with the simulation's own functions. Run from the worktree's
// root after a build: node .runs/correction-1/compose.mjs
// Prints the saved document as JSON after checking that the game loads it.
import { createCharacter, newGame, send, setProgram, withSaveTime } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "../../tests/sim/program-fixture.mjs";
import { fullUnderstanding } from "../../tests/sim/understanding-fixture.mjs";

const MAP = "deadZone";
const solved = [];
for (let before = MAPS[MAP].opensAfter; before; before = MAPS[before].opensAfter) solved.unshift(before);

const rule = (action) => ({ condition: { kind: "always" }, action });
const program = programFromRules(
  rule({ kind: "gale" }),
  rule({ kind: "lightCampfire" }),
  rule({ kind: "explore" }),
);
let state = { ...newGame(), understanding: fullUnderstanding(), solvedMaps: solved };
state = setProgram(state, program).state;
state = createCharacter(state, "Agent").state;
state = send(state, { mapId: MAP, characterId: 1 }, Date.now()).state;
if (!state.run) throw new Error("no map run");
const saved = savedGame(withSaveTime(state, Date.now()));
const text = JSON.stringify(saved);
const loaded = loadSavedGame(JSON.parse(text));
if (!loaded.ok) throw new Error(`refused: ${loaded.reason}`);
process.stdout.write(`${text}\n`);
