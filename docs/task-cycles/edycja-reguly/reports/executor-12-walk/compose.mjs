// Builds two saved documents for the walk: a game whose Understanding holds everything (idle), and
// the same game in a map run of Las. Run from the worktree root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
import { writeFileSync } from "node:fs";

const dist = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(dist, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");
const { ACTIONS } = await load("data/actions.js");
const { CAMPFIRE } = await load("data/campfire.js");
const { CONDITIONS } = await load("data/conditions.js");
const { CREATURES } = await load("data/creatures.js");
const { ITEMS } = await load("data/items.js");
const { SKILLS } = await load("data/skills.js");

const base = {
  ...newGame(),
  understanding: {
    trees: Object.keys(SKILLS),
    actions: Object.keys(ACTIONS),
    conditions: Object.keys(CONDITIONS),
    items: [...Object.keys(ITEMS), CAMPFIRE.id],
    creatures: Object.keys(CREATURES),
  },
};
const solved = { ...base, solvedMaps: ["forestEdge", ...base.solvedMaps] };
const idle = createCharacter(solved, "Agent").state;
const running = send(idle, { mapId: "forest", characterId: 1 }, Date.now()).state;
const stamp = (state) => savedGame(withSaveTime(state, Date.now()));
writeFileSync(".runs/executor-12/idle.json", JSON.stringify(stamp(idle)));
writeFileSync(".runs/executor-12/running.json", JSON.stringify(stamp(running)));
console.log("ok");
