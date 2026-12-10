// The game state of the walk of slice 11: the character „Agent”, an Understanding of everything the
// data lists, and program 1 holding the rule of question 14 and a rule with a row three brackets
// deep. Prints the saved document; run from the worktree's root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const dist = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(dist, name)).href);
const { newGame, createCharacter, setProgram, withSaveTime } =
  await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { ACTIONS } = await load("data/actions.js");
const { CAMPFIRE } = await load("data/campfire.js");
const { CONDITIONS } = await load("data/conditions.js");
const { CREATURES } = await load("data/creatures.js");
const { ITEMS } = await load("data/items.js");
const { SKILLS } = await load("data/skills.js");

const COLD = { kind: "temperatureBelow", value: 36.5 };
const FIRE_LOW = { kind: "campfireLeftBelow", value: 20 };
const HUNGRY = { kind: "satietyBelow", value: 40 };
const ONE_STICK = { kind: "itemAtLeast", item: "stick", value: 1 };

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
};
const program = {
  groups: [
    {
      id: 1,
      name: "Rzemiosło",
      condition: { kind: "always" },
      rules: [
        {
          id: 1,
          condition: {
            connective: "all",
            parts: [
              { kind: "itemAtLeast", item: "stick", value: 5 },
              { kind: "itemAtLeast", item: "berry", value: 2 },
            ],
          },
          action: { kind: "craft", item: "fangKnife" },
        },
        {
          id: 2,
          condition: {
            connective: "all",
            parts: [
              FIRE_LOW,
              {
                connective: "any",
                parts: [
                  HUNGRY,
                  {
                    connective: "all",
                    parts: [
                      COLD,
                      { connective: "any", parts: [ONE_STICK, FIRE_LOW] },
                    ],
                  },
                ],
              },
            ],
          },
          action: { kind: "explore" },
        },
        { id: 3, condition: { kind: "always" }, action: { kind: "explore" } },
      ],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 4,
};
const set = setProgram(state, program);
state = set.state;
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
if (loaded.ok !== true)
  process.stderr.write(`refused: ${JSON.stringify(loaded).slice(0, 300)}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
