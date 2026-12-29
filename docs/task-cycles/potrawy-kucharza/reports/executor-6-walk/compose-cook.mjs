// Walk of slice 6 (working copy, not part of the product): a state with the mage „Agent” and a cook
// „Kucharz” whose Understanding holds the cooking, both dishes and the tree „Gotowanie”, as the
// meeting of the cook brings them (D-1017). The cook has 25 practice in „Gotowanie” and has bought
// „Szybkie gotowanie” 1 and „Duży garnek”, so the points of the four levels are spent. Run from the
// repository's root after `npm run build`; it prints the saved document as JSON.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { buyBranch, paidPractice, skillProgress } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");

let state = createCharacter(newGame(), "Agent").state;
const understanding = state.understanding;
state = {
  ...state,
  understanding: {
    ...understanding,
    archetypes: [...understanding.archetypes, "cook"],
    trees: [...understanding.trees, "cooking"],
    actions: [...understanding.actions, "cookDish", "cookPot"],
    items: [...understanding.items, "berrySoup", "mossBrew"],
  },
};
state = createCharacter(state, "Kucharz", "cook").state;
const cook = state.team.characters.find((entry) => entry.archetypeId === "cook");
const skills = paidPractice(cook.skills, { cooking: 25 });
state = {
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((entry) =>
      entry === cook ? { ...entry, skills } : entry,
    ),
  },
};
state = buyBranch(state, cook.id, "quickCooking").state;
state = buyBranch(state, cook.id, "bigPot").state;
const after = state.team.characters.find((entry) => entry.id === cook.id);
process.stderr.write(
  `cook level ${skillProgress(after.skills, "cooking").level}, points ${skillProgress(after.skills, "cooking").points}\n`,
);

const saved = savedGame(withSaveTime(state, Date.now()));
// The document must load, as the game would load it.
const reloaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`loads: ${reloaded !== null && reloaded !== undefined}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
