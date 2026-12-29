// Builds one game state in which the cook is known and both dishes are in the Understanding, so that
// the screen Wiedza lists them. Prints the saved document to a file; writes no database.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { withSaveTime } = await load("game.js");

const base = createCharacter(newGame(), "Agent").state;
const u = base.understanding;
const state = {
  ...base,
  understanding: {
    ...u,
    archetypes: [...new Set([...u.archetypes, "cook"])],
    items: [...new Set([...u.items, "berrySoup", "mossBrew"])],
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
console.log(`loaded: ${Object.keys(loaded).join(",")}`);
writeFileSync(
  join(process.cwd(), ".runs", "executor-24", "state.json"),
  JSON.stringify(saved),
);
console.log("written");
