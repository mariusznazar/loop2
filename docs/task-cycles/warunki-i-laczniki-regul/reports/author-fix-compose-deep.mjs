// A game state whose first program holds a rule of a condition six lists deep, for the walk of the fix.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { CONDITIONS } = await load("data/conditions.js");

let state = createCharacter(newGame(), "Agent").state;
state = {
  ...state,
  understanding: {
    ...state.understanding,
    conditions: Object.keys(CONDITIONS),
    actions: [...new Set([...state.understanding.actions, "explore", "gather"])],
    items: [...new Set([...state.understanding.items, "stick", "berry"])],
  },
};
const COLD = { kind: "temperatureBelow", value: 36.5 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
const FIRE = { kind: "campfireLeftBelow", value: 20 };
function staircase(depth, level = 1) {
  const connective = level % 2 === 1 ? "all" : "any";
  return level === depth
    ? { connective, parts: [COLD, HUNGRY] }
    : { connective, parts: [FIRE, staircase(depth, level + 1)] };
}
const first = state.programs[0];
const program = {
  ...first.program,
  groups: [
    {
      id: 1,
      name: "Głęboka",
      condition: { kind: "always" },
      rules: [
        { id: 1, condition: staircase(6), action: { kind: "explore" } },
        { id: 2, condition: COLD, action: { kind: "explore" } },
      ],
    },
  ],
  nextGroupId: 2,
  nextRuleId: 3,
};
state = {
  ...state,
  programs: [{ ...first, program }, ...state.programs.slice(1)],
};
const saved = savedGame(withSaveTime(state, Date.now()));
const back = loadSavedGame(structuredClone(saved));
if (!back.ok) throw new Error(`refused: ${back.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
