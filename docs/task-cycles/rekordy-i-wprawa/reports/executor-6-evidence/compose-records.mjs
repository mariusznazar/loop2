// Builds a game state for the walk of slice 6: two characters, Ala and Ola, with the journeys open and
// the records `farthest` and `farthestReturn` set by the arguments; prints its saved document as JSON.
// Run in the repository's root after `npm run build`. It writes no database and holds no account.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");

// Arguments: ala farthest, ala return, ola farthest, ola return, e.g. `31 18 5 2`.
const [alaFar, alaRet, olaFar, olaRet] = process.argv.slice(2).map(Number);
let state = createCharacter(newGame(), "Ala").state;
state = createCharacter(state, "Ola").state;
state = {
  ...state,
  solvedMaps: ["forestEdge", "forest", "forestDeep"],
  team: {
    ...state.team,
    characters: state.team.characters.map((character, index) =>
      index === 0
        ? { ...character, farthest: alaFar, farthestReturn: alaRet }
        : { ...character, farthest: olaFar, farthestReturn: olaRet },
    ),
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
process.stdout.write(`${JSON.stringify(saved)}\n`);
