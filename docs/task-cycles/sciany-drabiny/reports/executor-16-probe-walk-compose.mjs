// Walk aid of Slice 16: a saved game with Las — wataha solved and one character holding the club and
// a bandage in each pocket, going with the reference program of Las — matecznik.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const at = (path) => import(pathToFileURL(join(process.cwd(), path)).href);
const { newGame, createCharacter, setProgram, withSaveTime } = await at("dist/browser/sim/game.js");
const { putOnPiece } = await at("dist/browser/sim/gear.js");
const { pieceOfKind } = await at("dist/browser/sim/pieces.js");
const { savedGame, loadSavedGame } = await at("dist/browser/sim/saved-game.js");
const { fullUnderstanding } = await at("balance/engine.mjs");
const { forestLairClub } = await at("tests/sim/reference-programs.mjs");

let state = { ...newGame(Date.now()), understanding: fullUnderstanding() };
state = createCharacter(state, "Agent").state;
state = {
  ...state,
  solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack"],
  team: {
    ...state.team,
    chest: { pieces: { club: 1, bandage: 3 } },
    chestPieces: [pieceOfKind("club")],
  },
};
const { id } = state.team.characters[0];
for (const [slot, item] of [["mainHand", "club"], ["pocket1", "bandage"], ["pocket2", "bandage"], ["pocket3", "bandage"]])
  state = putOnPiece(state, id, slot, item).state;
state = setProgram(state, forestLairClub).state;
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
if (loaded.kind !== undefined && loaded.state === undefined) console.error(JSON.stringify(loaded));
else console.error("loads:", Object.keys(loaded).join(","));
process.stdout.write(`${JSON.stringify(saved)}\n`);
