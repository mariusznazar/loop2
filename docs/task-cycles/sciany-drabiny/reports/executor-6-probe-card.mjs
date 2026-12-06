// Probe of a finding of Slice 6's walk: the card of a map previews the take list by the carrying
// capacity, while the send packs it by the backpack's height. Run from the repository's root after
// `npm run build`: node .runs/task-cycles/sciany-drabiny/reports/executor-6-probe-card.mjs
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const load = (...parts) =>
  import(pathToFileURL(join(process.cwd(), "dist", "browser", ...parts)).href);
const { createCharacter, newGame, send } = await load("sim", "game.js");
const { editProgram, emptyProgram } = await load("sim", "programs.js");
const { MAPS } = await load("sim", "data", "maps.js");
const { entersLine } = await load("view", "trip-lines.js");

let state = createCharacter(
  { ...newGame(), solvedMaps: ["forestEdge"] },
  "Tragarz",
).state;
state = editProgram(state, 1, {
  ...emptyProgram(),
  tripPlan: { take: [{ item: "berry", count: 40 }], bring: [] },
}).state;
state = {
  ...state,
  team: {
    ...state.team,
    chest: { pieces: { berry: 40 } },
    characters: state.team.characters.map((character) => ({
      ...character,
      gear: { ...character.gear, back: "hideCarrier" },
    })),
  },
};
const [character] = state.team.characters;
// What src/browser/view/maps-screen.tsx passes today (line 262): the carrying capacity.
console.log(
  entersLine(
    state.programs[0].program.tripPlan,
    state.team.chest,
    character.traits.carryingCapacity,
    MAPS.forest,
  ),
);
const sent = send(state, { mapId: "forest", characterId: 1 }, 0).state;
console.log(`send packs: berry ${sent.run.character.backpack.berry}`);
