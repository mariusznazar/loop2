// A game state for the review of the fix of correction 1: the state of compose-joined.mjs (two rules
// in group „Ogień”), sent to Skraj lasu, paused at a discovery so that the band of the discovery
// stands above the program. Argument: "stick" (a short band) or "campfire" (the band that names the
// campfire, at which hint 7 stands too). Prints the saved document; refuses where the game would not
// load it. Run in the worktree's root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const kind = process.argv[2] ?? "stick";
const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, setProgram, send, withSaveTime } =
  await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { ACTIONS } = await load("data/actions.js");
const { CONDITIONS } = await load("data/conditions.js");
const { ITEMS } = await load("data/items.js");
const { CREATURES } = await load("data/creatures.js");
const { SKILLS } = await load("data/skills.js");
const { CAMPFIRE } = await load("data/campfire.js");

const campfireActions = ["craftCampfire", "lightCampfire", "feedCampfire"];
const campfireConditions = ["campfireLeftBelow", "awayFromCampfire"];
const discovery =
  kind === "campfire"
    ? {
        actions: campfireActions,
        conditions: campfireConditions,
        items: [CAMPFIRE.id],
        creatures: [],
        trees: [],
      }
    : { actions: [], conditions: [], items: ["stick"], creatures: [], trees: [] };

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
const COLD = { kind: "temperatureBelow", value: 36.5 };
const program = {
  groups: [
    {
      id: 1,
      name: "Ogień",
      condition: {
        connective: "any",
        parts: [{ kind: "satietyBelow", value: 40 }, COLD],
      },
      rules: [
        {
          id: 1,
          condition: {
            connective: "all",
            parts: [
              {
                connective: "any",
                parts: [COLD, { kind: "campfireLeftBelow", value: 20 }],
              },
              { kind: "itemAtLeast", item: "stick", value: 1 },
            ],
          },
          action: { kind: "gather", resource: "stick" },
        },
        { id: 2, condition: { kind: "always" }, action: { kind: "explore" } },
      ],
    },
  ],
  tripPlan: { take: [], bring: [] },
  nextGroupId: 2,
  nextRuleId: 3,
};
state = setProgram(state, program).state;
const characterId = state.team.characters[0].id;
state = send(state, { mapId: "forestEdge", characterId }, Date.now()).state;
state = { ...state, paused: true, discovery };
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.ok)
  throw new Error(`the game would refuse it: ${JSON.stringify(loaded)}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
