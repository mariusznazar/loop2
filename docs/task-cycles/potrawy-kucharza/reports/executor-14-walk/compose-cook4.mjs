// Builds one game state for the walk of the cook on a map (slice 14): a character of the cook archetype, the
// Understanding holding the cook's revelations (what meeting the cook reveals), a map run in progress on
// „Skraj lasu” with a campfire burning on the entrance and six berries in the backpack, and a program of two
// rules: „Ugotuj” of the berry soup, then „Zjedz” of it. Prints the saved document as JSON. Holds no account
// and writes no database. Run it in the repository's root after `npm run build`.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { pickActivity } = await load("run.js");
const { zeroCounts } = await load("programs.js");
const { MAPS } = await load("data/maps.js");
const { offsetToAxial } = await load("hex.js");

const MAP = "forestEdge";
const CHARACTER_ID = 1;
const map = MAPS[MAP];
const entrance = offsetToAxial(map.entrance.col, map.entrance.row);

let state = createCharacter(newGame(), "Kucharz").state;
state = {
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((character) => ({
      ...character,
      archetypeId: "cook",
    })),
  },
};
// Meeting the cook reveals these; they are written in by hand here, since no figure of the cook stands
// on this map to meet it on.
const known = state.understanding;
state = {
  ...state,
  understanding: {
    ...known,
    archetypes: [...known.archetypes, "cook"],
    trees: [...known.trees, "cooking", "eating"],
    actions: [...known.actions, "cookDish", "cookPot", "eat"],
    items: [...known.items, "berrySoup", "mossBrew"],
  },
};

const rule = (id, action) => ({ id, condition: { kind: "always" }, action });
const program = {
  tripPlan: { take: [], bring: [] },
  groups: [
    {
      id: 1,
      name: "Grupa 1",
      condition: { kind: "always" },
      rules: [
        rule(1, { kind: "cookDish", item: "berrySoup" }),
        rule(2, { kind: "eat", item: "berrySoup" }),
      ],
    },
  ],
  nextGroupId: 2,
  nextRuleId: 3,
};

// The state the send leaves is the base: its own changes to the team and the programs go with the run.
const sent = send(state, { mapId: MAP, characterId: CHARACTER_ID }, 0).state;
const run = {
  ...sent.run,
  campfires: [
    {
      at: entrance,
      minutesLeft: 60,
      emberMinutesLeft: 0,
      embersUsed: false,
    },
  ],
  character: {
    ...sent.run.character,
    backpack: { ...sent.run.character.backpack, berry: 6 },
  },
  copy: { ...sent.run.copy, program },
};
state = {
  ...sent,
  ruleCounts: zeroCounts(program),
  run: pickActivity(run, program).run,
};

const saved = savedGame(withSaveTime(state, Date.now()));
const check = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!check.ok) {
  process.stderr.write(`refused: ${check.reason}\n`);
  process.exit(1);
}
process.stdout.write(`${JSON.stringify(saved)}\n`);
