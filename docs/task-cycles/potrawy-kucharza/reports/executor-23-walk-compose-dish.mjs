// Walk state for slice 23: one character, Agent, at the camp with a working soup of 140 minutes, a
// fire gone out as its stop, and a camp report of one absence with three portions of soup made and
// 3 hours of work standing for lack of food. Prints the saved document; it writes no database.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { campCharacterOf } = await load("camp-state.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

const CHARACTER_ID = 1;
let state = createCharacter(newGame(), "Agent").state;
const entry = campCharacterOf(state, CHARACTER_ID);
const camp = {
  ...state.camp,
  characters: {
    [CHARACTER_ID]: {
      ...entry,
      dish: { item: "berrySoup", minutesLeft: 140 },
      current: process.env.MODE === "cook" ? { action: { kind: "cookDish", item: "berrySoup" }, minutes: 15, minutesLeft: 9 } : null,
      stop: process.env.MODE === "cook" ? null : { kind: "fire", noEnergy: false },
    },
  },
  report: [
    {
      characterId: CHARACTER_ID,
      minutes: 600,
      made: { berrySoup: 3 },
      practice: {},
      stops: [{ stop: { kind: "hunger", cause: "noFood" }, minutes: 180 }],
    },
  ],
};
state = { ...state, camp };

const saved = savedGame(withSaveTime(state, Date.now()));
const check = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!check.ok) {
  process.stderr.write(`refused: ${JSON.stringify(check)}\n`);
  process.exit(1);
}
process.stdout.write(`${JSON.stringify(saved)}\n`);
