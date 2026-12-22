// Builds a character who explores Zbocze (map "slope") at its entrance, where the craftsman's figure stands; prints the saved document after 20 minutes, the minute the entrance is revealed.
import { pathToFileURL } from "node:url";
import { join } from "node:path";
const root = process.cwd();
const sim = join(root, "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, setProgram, advanceMinutes, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");
const { programFromRules } = await import(pathToFileURL(join(root, "tests", "sim", "program-fixture.mjs")).href);
let state = createCharacter(newGame(), "Agent").state;
state = { ...state, solvedMaps: ["forestEdge", "forest", "forestDeep"] };
state = setProgram(state, programFromRules({ condition: { kind: "always" }, action: { kind: "explore" } })).state;
let started = send(state, { mapId: "slope", characterId: 1 }, Date.now()).state;
const figure = started.run.figure;
const after = advanceMinutes(started, 20).state;
const revealed = after.run.tiles.filter((t) => t.revealed).map((t) => [t.col, t.row]);
process.stderr.write(`figure=${JSON.stringify(figure)} minute=${after.run.minute} revealed=${JSON.stringify(revealed)} runFigure=${JSON.stringify(after.run.figure)}\n`);
process.stdout.write(`${JSON.stringify(savedGame(withSaveTime(after, Date.now())))}\n`);
