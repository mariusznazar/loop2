// A game state for the walk of slice 12: one character with a broad Understanding and the program of
// the accepted mockup (conditions of several, a bracket, a group of several), plus a group whose rules
// stand three and five brackets deep. Prints the saved document; run in the worktree root after
// `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { CONDITIONS } = await load("data/conditions.js");
const { ACTIONS } = await load("data/actions.js");

let state = createCharacter(newGame(), "Agent").state;
const understanding = {
  ...state.understanding,
  conditions: Object.keys(CONDITIONS),
  actions: [
    ...new Set([
      ...state.understanding.actions,
      "explore",
      "wander",
      "walkTo",
      "walkToCampfire",
      "gather",
      "craftCampfire",
      "lightCampfire",
      "feedCampfire",
      "eat",
      "tend",
      "craft",
      "drop",
    ]),
  ].filter((kind) => kind in ACTIONS),
  items: [
    ...new Set([
      ...state.understanding.items,
      "stick",
      "berry",
      "moss",
      "fiber",
      "stone",
      "firewood",
      "wolfFang",
      "fangKnife",
      "bandage",
      "campfire",
    ]),
  ],
};
state = { ...state, understanding };

const all = (...parts) => ({ connective: "all", parts });
const any = (...parts) => ({ connective: "any", parts });
const cold = { kind: "temperatureBelow", value: 36.5 };
const hungry = { kind: "satietyBelow", value: 40 };
const fireLow = { kind: "campfireLeftBelow", value: 20 };
const has = (item, value) => ({ kind: "itemAtLeast", item, value });
const below = (item, value) => ({ kind: "itemBelow", item, value });
const always = { kind: "always" };

let id = 0;
const rule = (condition, action) => ({ id: ++id, condition, action });
const groups = [
  {
    id: 1,
    name: "Przetrwanie",
    condition: any(cold, hungry),
    rules: [
      rule(all(hungry, has("berry", 1)), { kind: "eat", item: "berry" }),
      rule(all(any(cold, fireLow), has("firewood", 1)), {
        kind: "feedCampfire",
        item: "firewood",
      }),
      rule(always, { kind: "walkToCampfire" }),
    ],
  },
  {
    id: 2,
    name: "Rzemiosło",
    condition: below("fangKnife", 1),
    rules: [
      rule(below("stick", 5), { kind: "gather", resource: "stick" }),
      rule(below("berry", 2), { kind: "gather", resource: "berry" }),
      rule(all(has("stick", 5), has("berry", 2), has("wolfFang", 1)), {
        kind: "craft",
        item: "fangKnife",
      }),
    ],
  },
  {
    id: 3,
    name: "Zwiad",
    condition: always,
    rules: [rule(always, { kind: "explore" })],
  },
  {
    id: 4,
    name: "Głęboko",
    condition: always,
    rules: [
      rule(any(cold, all(hungry, any(fireLow, all(has("stick", 5), has("berry", 2))))), {
        kind: "explore",
      }),
      rule(
        any(
          cold,
          all(
            hungry,
            any(
              fireLow,
              all(has("stick", 5), any(has("berry", 2), all(has("firewood", 1), has("wolfFang", 1)))),
            ),
          ),
        ),
        { kind: "wander" },
      ),
    ],
  },
];
const program = {
  ...state.programs[0].program,
  groups,
  nextGroupId: 5,
  nextRuleId: id + 1,
};
state = {
  ...state,
  programs: [
    { ...state.programs[0], name: "Przetrwanie", program },
    ...state.programs.slice(1),
  ],
};
const saved = savedGame(withSaveTime(state, Date.now()));
const back = loadSavedGame(JSON.parse(JSON.stringify(saved)));
process.stderr.write(`load: ${back.kind ?? Object.keys(back).join(",")}\n`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
