// Run from the head worktree: crafted values of the four new numbers against the load and the reader.
import { pathToFileURL } from "node:url";
const at = (p) => import(pathToFileURL(`${process.cwd()}/${p}`).href);
const { loadSavedGame, savedGame } = await at("dist/browser/sim/saved-game.js");
const { carriedSave } = await at("dist/browser/sim/carried-save.js");
const f = await at("tests/sim/journey-fixture.mjs");
const { advanceJourney } = await at("dist/browser/sim/journey.js");
const program = f.tripProgram({}, f.always({ kind: "wander" }));
const state = advanceJourney(f.setOff(f.atCamp(program)), 30).state;
const text = JSON.stringify(savedGame({ ...state, saveTimeMs: f.T }));
const values = ["-0", "0", "-1", "1e400", "1.5", "9007199254740991", "9007199254740992", '"3"', "null", "true", "[]", "{}", '{"__proto__":1}'];
const targets = [
  (g) => [g.team.characters[0], "farthest"],
  (g) => [g.team.characters[0], "farthestReturn"],
  (g) => [g.journey, "practiceFrom"],
  (g) => [g.journey, "farthestBefore"],
  (g) => [g.journey.character, "id"],
];
const tally = {};
for (const target of targets)
  for (const value of values) {
    const doc = JSON.parse(text);
    const [holder, key] = target(doc.game);
    holder[key] = "__HOLE__";
    const crafted = JSON.parse(JSON.stringify(doc).replace('"__HOLE__"', value));
    const loaded = loadSavedGame(crafted);
    const carried = carriedSave(crafted, f.T);
    let reload = "-";
    if (carried.kind === "carried")
      reload = loadSavedGame(JSON.parse(JSON.stringify(savedGame({ ...carried.state, saveTimeMs: f.T })))).ok;
    const outcome = `load=${loaded.ok ? "ok" : loaded.reason} reader=${carried.kind} reload=${reload}`;
    (tally[outcome] ??= []).push(`${key}=${value}`);
  }
console.log(tally);
