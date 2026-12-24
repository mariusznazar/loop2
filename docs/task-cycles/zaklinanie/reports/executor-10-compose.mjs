// A craftsman sent to Martwa strefa and a mage to Las, each with an enchanted club; run in the root.
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const sim = join(process.cwd(), "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, setProgram, pause, withSaveTime } =
  await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { fullUnderstanding } = await import(
  pathToFileURL(join(process.cwd(), "tests/sim/understanding-fixture.mjs")).href
);
const { programFromRules } = await import(
  pathToFileURL(join(process.cwd(), "tests/sim/program-fixture.mjs")).href
);

const rule = (action) => ({ condition: { kind: "always" }, action });
let state = {
  ...newGame(),
  understanding: fullUnderstanding(),
  solvedMaps: ["forestEdge", "forest", "forestDeep", "forestPack", "forestRavine"],
};
state = setProgram(
  state,
  programFromRules(
    rule({ kind: "enchantFlame", item: "club" }),
    rule({ kind: "explore" }),
  ),
).state;
state = createCharacter(state, "Borys", "craftsman").state;
state = createCharacter(state, "Ala").state;
const club = {
  kind: "club",
  numbers: { damage: 14, blows: 22 },
  wear: 6,
  enchantment: { kind: "frost", value: 1 },
};
state = {
  ...state,
  team: {
    ...state.team,
    characters: state.team.characters.map((each) => ({
      ...each,
      gear: { ...each.gear, mainHand: "club" },
      gearPieces: { ...each.gearPieces, mainHand: club },
    })),
  },
};
const [map, id] = [process.argv[2] ?? "deadZone", Number(process.argv[3] ?? 1)];
state = send(state, { mapId: map, characterId: id }, Date.now()).state;
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(saved);
if (!loaded.ok) throw new Error(`refused: ${loaded.reason}`);
process.stdout.write(`${JSON.stringify(saved)}\n`);
