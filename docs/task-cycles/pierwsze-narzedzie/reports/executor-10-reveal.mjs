// Composes a state whose Understanding lacks the toporek, with a map run on Zbocze on a tile that holds
// stone, and prints its saved document. Run from the root of the worktree after `npm run build`.
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const { createCharacter, send, setProgram, withSaveTime } = await load("dist/browser/sim/game.js");
const { savedGame, loadSavedGame } = await load("dist/browser/sim/saved-game.js");
const { sameHex } = await load("dist/browser/sim/hex.js");
const { programFromRules } = await load("tests/sim/program-fixture.mjs");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");

let state = setProgram(
  newKnowingGame(),
  programFromRules({ condition: { kind: "always" }, action: { kind: "gather", resource: "stone" } }),
).state;
state = createCharacter(state, "Agent").state;
state = {
  ...state,
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
  understanding: {
    ...state.understanding,
    items: state.understanding.items.filter((id) => id !== "stoneHatchet"),
  },
};
state = send(state, { mapId: "slope", characterId: 1 }, Date.now()).state;
state = {
  ...state,
  run: {
    ...state.run,
    tiles: state.run.tiles.map((tile) =>
      sameHex(tile.at, state.run.character.at) ? { ...tile, revealed: true, stock: { stone: 15 } } : tile,
    ),
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok) throw new Error(`the state does not load: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
