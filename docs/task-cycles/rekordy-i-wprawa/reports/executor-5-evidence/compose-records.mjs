// Composes the saved document of a state for the walk of the card line (D-447): three characters, Ala
// with the records 31 and 18, Ola with 1 and 0, Ela with none, all at the camp. Writes the document to
// the file given as the first argument, in UTF-8. Run from the repository's root after `npm run build`.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame } = await load("saved-game.js");

const records = { Ala: [31, 18], Ola: [1, 0], Ela: [0, 0] };
let state = newGame();
for (const name of Object.keys(records)) {
  state = createCharacter(state, name).state;
}
state = {
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => {
      const [farthest, farthestReturn] = records[character.name];
      return { ...character, farthest, farthestReturn };
    }),
  },
};
const saved = savedGame(withSaveTime(state, Date.now()));
writeFileSync(process.argv[2], `${JSON.stringify(saved)}\n`, "utf8");
console.log(
  "characters:",
  state.team.characters.map((c) => `${c.name} ${c.farthest}/${c.farthestReturn}`).join(", "),
);
