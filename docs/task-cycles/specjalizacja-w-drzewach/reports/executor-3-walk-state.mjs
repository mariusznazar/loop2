// Walk state for slice 3: one character „Agent” with the practice that reaches the tiers of the six
// new branches, the trees of those skills in the Understanding, and the ranks named below bought by
// the game's own purchase. Prints the saved document as JSON. Run from the worktree's root after build.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { paidPractice, buyBranch } = await load("skills.js");
const { savedGame } = await load("saved-game.js");
const { SKILLS } = await load("data/skills.js");

const CHARACTER_ID = 1;
let state = createCharacter(newGame(), "Agent").state;

// Every tree is open in the Understanding, so each tree's branches stand on the screen Wiedza.
state = {
  ...state,
  understanding: {
    ...state.understanding,
    trees: Object.keys(SKILLS),
  },
};

const character = state.team.characters[0];
const practice = {
  exploration: 540, // level 7: Czujny krok
  smallItemGathering: 450, // level 6: Zwinne palce
  campfireCrafting: 300, // level 6: Szybkie dorzucanie
  eating: 80, // level 4: Pożywny posiłek
  wrapSpell: 140, // level 6: Trwała otulina
  renewSpell: 80, // level 5: Szybka odnowa
};
const skills = paidPractice(character.skills, practice);
state = {
  ...state,
  team: { ...state.team, characters: [{ ...character, skills }] },
};

// Points come from the practice above; buy one rank of the cheap branch in each tree to show the
// purchase, leaving the rest for the walk.
for (const branch of ["waryStep", "nimbleFingers", "quickFeeding", "nourishingMeal"])
  state = buyBranch(state, CHARACTER_ID, branch).state;

const saved = savedGame(withSaveTime(state, Date.now()));
process.stdout.write(`${JSON.stringify(saved)}\n`);
