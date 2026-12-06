// Saved documents of the walk of Slice 7, made with functions of the built simulation. Run from the
// repository's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-7-walk-compose.mjs <wearer|over|older> > .runs/<name>.json
// `wearer`: a map run on „Las” of „Tragarz”, „nosidło ze skóry” on „Plecy”, 19 berries and 1 moss in
// the backpack, the program throwing the moss out; the load must admit it.
// `over`: the same document with 21 pieces in that backpack; the load must refuse it as shape.
// `older`: a document in the shape of version 18, no „Plecy”, no „nosidło ze skóry”, no „Wyrzuć”.
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const from = (path) => import(pathToFileURL(resolve(process.cwd(), path)).href);
const { createCharacter, newGame, send, withSaveTime } = await from(
  "dist/browser/sim/game.js",
);
const { editProgram, createProgram } = await from("dist/browser/sim/programs.js");
const { loadSavedGame, savedGame } = await from("dist/browser/sim/saved-game.js");
const { programFromRules } = await from("tests/sim/program-fixture.mjs");
const { fullUnderstanding } = await from("tests/sim/understanding-fixture.mjs");

const always = { kind: "always" };

function wearer() {
  let state = createCharacter(
    { ...newGame(), solvedMaps: ["forestEdge", "forest"] },
    "Tragarz",
  ).state;
  state = { ...state, understanding: fullUnderstanding() };
  state = editProgram(state, 1, {
    ...programFromRules({ condition: always, action: { kind: "drop", item: "moss" } }),
    tripPlan: {
      take: [
        { item: "berry", count: 19 },
        { item: "moss", count: 1 },
      ],
      bring: [],
    },
  }).state;
  state = {
    ...state,
    team: {
      ...state.team,
      chest: { pieces: { berry: 19, moss: 1 } },
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: { ...character.gear, back: "hideCarrier" },
      })),
    },
  };
  state = send(state, { mapId: "forest", characterId: 1 }, 0).state;
  return { ...state, paused: true };
}

const now = Date.now();
const document = savedGame(withSaveTime(wearer(), now));
const kind = process.argv[2];
if (kind === "over") document.game.run.character.backpack.berry = 20;
if (kind === "older") {
  document.version = 18;
  const strip = (value) => {
    if (typeof value !== "object" || value === null) return;
    for (const [key, child] of Object.entries(value)) {
      if (key === "gear" || key === "gearPieces") delete child.back;
      if (key === "backpack") delete child.hideCarrier;
      if (key === "minutesByAction") delete child.drop;
      strip(child);
    }
  };
  strip(document.game);
  const gathering = programFromRules({
    condition: always,
    action: { kind: "gather", resource: "berry" },
  });
  document.game.run = null;
  document.game.ruleCounts = null;
  document.game.paused = false;
  document.game.programs = [
    { id: 1, name: "Jagody z wersji 18", program: gathering, contentRevision: 0 },
  ];
}
const loaded = loadSavedGame(document);
assert.equal(
  loaded.ok ? "ok" : loaded.reason,
  { wearer: "ok", over: "shape", older: "version" }[kind],
);
process.stdout.write(`${JSON.stringify(document)}\n`);
