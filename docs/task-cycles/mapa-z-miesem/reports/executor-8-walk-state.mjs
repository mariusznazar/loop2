// Prints a saved document with a map run on the map given as the first argument, about to starve.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const load = (path) => import(pathToFileURL(join(root, path)).href);
const sim = "dist/browser/sim/";
const { createCharacter, send, setProgram, withSaveTime } = await load(sim + "game.js");
const { savedGame, loadSavedGame } = await load(sim + "saved-game.js");
const { newKnowingGame } = await load("tests/sim/understanding-fixture.mjs");
const { programFromRules } = await load("tests/sim/program-fixture.mjs");

const mapId = process.argv[2];
let state = { ...newKnowingGame(), solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"] };
state = setProgram(state, programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } })).state;
state = createCharacter(state, "Agent").state;
const sent = send(state, { mapId, characterId: 1 }, 0).state;
const { run } = sent;
const fedAt = mapId === "forestUprooted" ? [2, 2] : null;
const next = {
  ...sent,
  run: {
    ...run,
    minute: 100,
    longestFedStreak: 60,
    minutesByAction: { ...run.minutesByAction, explore: 100 },
    body: { ...run.body, satiety: 0, health: 2 },
    tiles: run.tiles.map((tile) =>
      fedAt && tile.col === fedAt[0] && tile.row === fedAt[1] ? { ...tile, revealed: true } : tile,
    ),
  },
};
const saved = savedGame(withSaveTime(next, Date.now()));
const loaded = loadSavedGame(saved);
console.error(JSON.stringify({ status: loaded.status ?? loaded.kind, body: run.body, revealed: next.run.tiles.filter((t) => t.revealed).length }));
process.stdout.write(`${JSON.stringify(saved)}\n`);
