// Builds the saved document of one character on the map run of „Skraj lasu” with a working dish, for the
// walk of the body row's second line (D-1027). Argument: `soup` (berrySoup, 140 min, satiety at 45 %)
// or `brew` (mossBrew, 240 min, temperature at 36.5 °C). Run in the repository's root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");

const which = process.argv[2];
const dish =
  which === "soup" || which === "starving"
    ? { item: "berrySoup", minutesLeft: 140 }
    : { item: "mossBrew", minutesLeft: 240 };
const body =
  which === "starving"
    ? { temperature: 36.5, satiety: 20, health: 100 }
    : which === "soup"
    ? { temperature: 36.5, satiety: 45, health: 100 }
    : { temperature: 36.5, satiety: 80, health: 100 };

let state = createCharacter(newGame(), "Agent").state;
state = send(state, { mapId: "forestEdge", characterId: 1 }, 0).state;
state = { ...state, run: { ...state.run, dish, body } };
const saved = savedGame(withSaveTime(state, Date.now()));
process.stdout.write(`${JSON.stringify(saved)}\n`);
