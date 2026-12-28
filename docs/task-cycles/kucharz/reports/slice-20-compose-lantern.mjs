// Composes one saved game for the lantern walk (slice 20): a character that has met the cook on the
// map Las — głębiej, and a chest holding two lanterns, one new and one with 60 minutes burnt.
// Run from the working copy's root after the build, prints the saved document as JSON.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { discover } = await load("understanding.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = { ...createCharacter(newGame(), "Agent").state, solvedMaps: ["forestEdge", "forest"] };
const run = send(state, { mapId: "forestDeep", characterId: 1 }, 0).state.run;
const explored = { kind: "activityFinished", minute: 1, activity: { kind: "rule", ruleId: 1, action: { kind: "explore" } } };
const reveal = [explored, { kind: "tileRevealed", minute: 1, at: run.figure.at }];
const found = discover(state.understanding, run, run, reveal);
state = { ...state, understanding: found?.understanding ?? state.understanding };

const lantern = (wear) => ({ kind: "lantern", numbers: { minutes: 360 }, wear });
state = {
  ...state,
  team: {
    ...state.team,
    chest: { pieces: { lantern: 2 } },
    chestPieces: [lantern(0), lantern(60)],
  },
};

const saved = savedGame(withSaveTime(state, Date.now()));
const back = loadSavedGame(saved);
process.stderr.write(`loaded: ${back.kind ?? Object.keys(back).join(",")}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
