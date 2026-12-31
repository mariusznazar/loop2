// Composes the walk's state: the known game's paused map run with every hint shown except the amber bar's.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = "the task's worktree";
const load = (path) => import(pathToFileURL(join(root, path)).href);
const { knownGame } = await load("tests/browser/known-game.mjs");
const { HINTS } = await load("dist/browser/sim/data/hints.js");
const { savedGame } = await load("dist/browser/sim/saved-game.js");
const { withSaveTime } = await load("dist/browser/sim/game.js");

const state = knownGame();
const composed = {
  ...state,
  hints: {
    ...state.hints,
    shown: Object.keys(HINTS).filter((id) => id !== "ruleCannotStart"),
  },
};
const saved = savedGame(withSaveTime(composed, Date.now()));
writeFileSync(join(root, ".runs/executor-2/state.json"), JSON.stringify(saved));
console.log("ok", Object.keys(composed.hints.shown).length);
