// Scratch composer for the walk of Slice 19: a character in a map run of Skraj lasu, whose working
// dish is „Zupa jagodowa” (berrySoup), holding one „Gorący wywar z mchu” (mossBrew) in the backpack,
// and whose copy program eats the brew at once. Stdout is ASCII only; the document goes to a file.
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { join } from "node:path";

const root = process.cwd();
const sim = join(root, "dist", "browser", "sim");
const load = (name) => import(pathToFileURL(join(sim, name)).href);
const { newGame, createCharacter, send, withSaveTime } = await load("game.js");
const { savedGame, loadSavedGame } = await load("saved-game.js");
const { withCopyProgram } = await load("programs.js");
const fixtures = (name) =>
  import(pathToFileURL(join(root, "tests", "sim", name)).href);
const { fullUnderstanding } = await fixtures("understanding-fixture.mjs");
const { programWithRules } = await fixtures("program-fixture.mjs");

const base = { ...newGame(), understanding: fullUnderstanding() };
const state0 = createCharacter(base, "Agent").state;
const sent = send(state0, { mapId: "forestEdge", characterId: 1 }, 0);
const run = sent.state.run;

const program = programWithRules([
  { condition: { kind: "always" }, action: { kind: "eat", item: "mossBrew" } },
]);
const withProgram = withCopyProgram(sent.state, run, program).state;
const edited = {
  ...withProgram.run,
  dish: { item: "berrySoup", minutesLeft: 180 },
  character: {
    ...withProgram.run.character,
    backpack: { ...withProgram.run.character.backpack, mossBrew: 1 },
  },
};
const state = { ...withProgram, run: edited };

const doc = savedGame(withSaveTime(state, Date.now()));
const check = loadSavedGame(JSON.parse(JSON.stringify(doc)));
const outFile = join(root, ".runs", "executor-19", "state-replace.json");
writeFileSync(outFile, `${JSON.stringify(doc)}\n`, "utf8");
console.log(`loadSavedGame result kind: ${check.kind ?? Object.keys(check).join(",")}`);
console.log(`dish: ${edited.dish.item}, backpack mossBrew: ${edited.character.backpack.mossBrew}`);
console.log("written: .runs/executor-19/state-replace.json");
