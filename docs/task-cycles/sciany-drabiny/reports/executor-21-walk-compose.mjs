// Composes one state for the walk of Slice 21: one character with the item worn on „Plecy”, a trip
// plan taking 20 sticks, and a chest holding 25 sticks. Prints the saved document as JSON.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, setProgram } = await load("game.js");
const { emptyProgram } = await load("programs.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { withSaveTime } = await load("game.js");
const { MAPS } = await load("data/maps.js");

const names = Object.fromEntries(Object.entries(MAPS).map(([id, map]) => [id, map.carryIn ?? "none"]));
process.stderr.write(`carryIn per map: ${JSON.stringify(names)}\n`);

let state = createCharacter(newGame(), "Agent").state;
state = {
  ...state,
  team: {
    ...state.team,
    chest: { pieces: { ...state.team.chest.pieces, stick: 25 } },
    characters: state.team.characters.map((character) => ({
      ...character,
      gear: { ...character.gear, back: "hideCarrier" },
    })),
  },
};
state = setProgram(state, {
  ...emptyProgram(),
  tripPlan: { take: [{ item: "stick", count: 20 }], bring: [] },
}).state;
const saved = savedGame(withSaveTime(state, Date.now()));
const reloaded = loadSavedGame(saved);
process.stderr.write(`loads: ${reloaded.kind ?? "state"}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
