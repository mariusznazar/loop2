// Builds a game state for the walk of slice 12 with the functions of the built simulation and prints
// its saved document. Run from the repository's root after `npm run build`.
// Variants: empty (a new game in a map run, copy with no rule), restored (two rules, hints brought
// back), five (as restored, with five rules), stick (a played map run a few game minutes before the
// band that names the campfire).
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const sim = (name) => import(pathToFileURL(join(root, "dist", "browser", "sim", name)).href);
const fixture = (name) => import(pathToFileURL(join(root, "tests", "sim", name)).href);
const { newGame, createCharacter, send, setProgram, setPaused, advanceMinutes, withSaveTime } =
  await sim("game.js");
const { savedGame, loadSavedGame } = await sim("saved-game.js");
const { restoreHints } = await sim("hints.js");
const { programFromRules } = await fixture("program-fixture.mjs");
const { newKnowingGame, withEdgeSolved } = await fixture("understanding-fixture.mjs");

const SENT = { mapId: "forestEdge", characterId: 1 };
const explore = { condition: { kind: "always" }, action: { kind: "explore" } };

function stickState() {
  let state = createCharacter(newGame(), "Agent").state;
  state = send(state, SENT, 0).state;
  let programmed = false;
  const before = [];
  for (let minute = 0; minute < 2000; minute += 1) {
    if (state.paused) state = setPaused(state, false).state;
    if (!programmed && state.understanding.actions?.includes("gather")) {
      state = setProgram(
        state,
        programFromRules(
          { condition: { kind: "always" }, action: { kind: "gather", resource: "stick" } },
          { condition: { kind: "always" }, action: { kind: "walkTo", resource: "stick" } },
          explore,
        ),
      ).state;
      programmed = true;
    }
    before.push(state);
    state = advanceMinutes(state, 1).state;
    if (state.discovery?.items.includes("campfire")) return before[before.length - 2];
    if (state.run === null) break;
  }
  throw new Error(`no campfire band; understanding ${JSON.stringify(state.understanding)}`);
}

const variant = process.argv[2];
let state;
if (variant === "empty") {
  state = send(createCharacter(newGame(), "Agent").state, SENT, 0).state;
} else if (variant === "stick") {
  state = stickState();
} else {
  const rules = variant === "five" ? [explore, explore, explore, explore, explore] : [explore, explore];
  state = setProgram(withEdgeSolved(newKnowingGame()), programFromRules(...rules)).state;
  state = createCharacter(state, "Agent").state;
  state = send(state, { mapId: "forest", characterId: 1, programId: 1 }, 0).state;
  state = restoreHints(state);
}
state = { ...state, paused: true, discovery: null };
const saved = savedGame(withSaveTime(state, Date.now()));
const loaded = loadSavedGame(JSON.parse(JSON.stringify(saved)));
if (!loaded.state) {
  console.error(JSON.stringify(loaded).slice(0, 400));
  process.exit(1);
}
process.stdout.write(`${JSON.stringify(saved)}\n`);
