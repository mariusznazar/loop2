// Composes a state for the walk of the five cheaper-spell branches: one character, "Agent", whose
// spell trees hold practice for the tiers the branches need, with the branches bought, and the whole
// Understanding of the data. Prints the saved document as JSON to stdout (ASCII only).
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { buyBranch, paidPractice } = await load("skills.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { ACTIONS } = await load("data/actions.js");
const { CONDITIONS } = await load("data/conditions.js");
const { ITEMS } = await load("data/items.js");
const { CAMPFIRE } = await load("data/campfire.js");
const { CREATURES } = await load("data/creatures.js");
const { SKILLS } = await load("data/skills.js");

const CHARACTER_ID = 1;
let state = createCharacter(newGame(), "Agent").state;
state = {
  ...state,
  understanding: {
    trees: Object.keys(SKILLS),
    actions: Object.keys(ACTIONS),
    conditions: Object.keys(CONDITIONS),
    items: [...Object.keys(ITEMS), CAMPFIRE.id],
    creatures: Object.keys(CREATURES),
  },
  solvedMaps: ["forestEdge", ...state.solvedMaps],
};
const character = state.team.characters[0];
const practice = {
  flameSpell: 30,
  sparkSpell: 70,
  gustSpell: 90,
  senseSpell: 220,
};
const skills = paidPractice(character.skills, practice);
state = {
  ...state,
  team: { ...state.team, characters: [{ ...character, skills }] },
};
const BUY = [
  "quickHand",
  "cheaperFlame",
  "cheaperFlame",
  "cheaperSpark",
  "cheaperGust",
  "cheaperGust",
  "galeOpening",
  "cheaperSense",
  "cheaperSense",
  "furtherSense",
];
for (const id of BUY) {
  const next = buyBranch(state, CHARACTER_ID, id).state;
  if (next === state) process.stderr.write(`not bought: ${id}\n`);
  state = next;
}
const saved = savedGame(withSaveTime(state, Date.now()));
loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stdout.write(`${JSON.stringify(saved)}\n`);
