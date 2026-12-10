// A game state for the walk of slice 10: the character „Agent”, an Understanding that holds every
// action, condition and item, and program 1 whose rules hold conditions of lists 4, 5, 6 and 8 deep,
// every list of two parts, its connectives alternating. Prints the saved document; refuses where the
// game would not load it. Run in the worktree's root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, setProgram, withSaveTime } =
  await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { ACTIONS } = await load("data/actions.js");
const { CONDITIONS } = await load("data/conditions.js");
const { ITEMS } = await load("data/items.js");
const { CREATURES } = await load("data/creatures.js");
const { SKILLS } = await load("data/skills.js");
const { CAMPFIRE } = await load("data/campfire.js");

let state = {
  ...newGame(),
  understanding: {
    trees: Object.keys(SKILLS),
    actions: Object.keys(ACTIONS),
    conditions: Object.keys(CONDITIONS),
    items: [...Object.keys(ITEMS), CAMPFIRE.id],
    creatures: Object.keys(CREATURES),
  },
};
state = createCharacter(state, "Agent").state;
const ROWS = [
  { kind: "itemAtLeast", item: "wolfFang", value: 1 },
  { kind: "healthBelow", value: 50 },
  { kind: "temperatureBelow", value: 36.5 },
  { kind: "campfireLeftBelow", value: 20 },
  { kind: "awayFromCampfire" },
];
/** Lists `depth` deep, each of a row and the next list, the innermost of two rows. */
function deep(depth, level = 1) {
  const connective = level % 2 === 1 ? "all" : "any";
  const row = ROWS[(level - 1) % ROWS.length];
  if (level === depth)
    return { connective, parts: [row, ROWS[level % ROWS.length]] };
  return { connective, parts: [row, deep(depth, level + 1)] };
}
const depths = [4, 5, 6, 8];
const program = {
  groups: [
    {
      id: 1,
      name: "Próba szerokości",
      condition: { kind: "always" },
      rules: depths.map((depth, at) => ({
        id: at + 1,
        condition: deep(depth),
        action: { kind: "craft", item: "fangKnife" },
      })),
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: depths.length + 1,
};
state = setProgram(state, program).state;
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok)
  throw new Error(`the game would refuse it: ${JSON.stringify(loaded)}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
