// Own-work probe of Slice 7 (D-386): the load now refuses a map run whose backpack holds more than its
// height, so no state the game's own functions make may hold more. Map runs of a made-up character are
// played minute by minute, gathering to a full backpack, fighting the wolf for its loot, making things,
// putting „nosidło ze skóry” on and throwing a piece out, and the state of every minute is saved and
// loaded back. Run from the repository's root after `npm run build`:
//   node .runs/task-cycles/sciany-drabiny/reports/executor-7-probe-play.mjs
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const from = (path) => import(pathToFileURL(resolve(process.cwd(), path)).href);
const {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  settleDeath,
  withSaveTime,
} =
  await from("dist/browser/sim/game.js");
const { editProgram } = await from("dist/browser/sim/programs.js");
const { loadSavedGame, savedGame } = await from("dist/browser/sim/saved-game.js");
const { backpackCap, backpackCount } = await from("dist/browser/sim/character.js");
const { programFromRules } = await from("tests/sim/program-fixture.mjs");
const { fullUnderstanding, withEdgeSolved } = await from(
  "tests/sim/understanding-fixture.mjs",
);

const ALWAYS = { kind: "always" };
const rule = (action, condition = ALWAYS) => ({ condition, action });
const program = {
  ...programFromRules(
    rule({ kind: "equip", item: "hideCarrier" }, { kind: "emptyPlace", place: "back" }),
    rule({ kind: "kick" }),
    rule({ kind: "craft", item: "rope" }, { kind: "itemBelow", item: "rope", value: 2 }),
    rule({ kind: "craft", item: "hideCarrier" }, { kind: "itemBelow", item: "hideCarrier", value: 1 }),
    rule({ kind: "drop", item: "moss" }, { kind: "itemBelow", item: "stick", value: 2 }),
    rule({ kind: "gather", resource: "stick" }),
    rule({ kind: "gather", resource: "berry" }),
    rule({ kind: "gather", resource: "fiber" }),
    rule({ kind: "gather", resource: "moss" }),
    rule({ kind: "explore" }),
    rule({ kind: "wander" }),
  ),
  tripPlan: {
    take: [
      { item: "wolfHide", count: 4 },
      { item: "fiber", count: 6 },
    ],
    bring: [],
  },
};

function started(seedMs, back) {
  let state = createCharacter(withEdgeSolved(newGame()), "Tester").state;
  state = {
    ...state,
    understanding: fullUnderstanding(),
    solvedMaps: ["forestEdge", "forest"],
    team: {
      ...state.team,
      chest: { pieces: { wolfHide: 4, fiber: 6 } },
      characters: state.team.characters.map((character) => ({
        ...character,
        gear: { ...character.gear, back },
      })),
    },
  };
  state = editProgram(state, 1, program).state;
  return send(state, { mapId: "forestDeep", characterId: 1 }, seedMs).state;
}

let loads = 0;
let atHeight = 0;
let putOn = 0;
let most = 0;
let fights = 0;
for (let seed = 0; seed < 150; seed += 1) {
  const now = 1760000000000 + seed * 7919;
  let state = started(now, seed % 2 === 0 ? "hideCarrier" : null);
  const wore = state.run.character.gear.back;
  // Every tile is revealed and stocked, and the body is set back each minute, so that the character
  // lives to fill its backpack and to be attacked; the backpack is moved by the game alone.
  const body = state.run.body;
  state = {
    ...state,
    run: {
      ...state.run,
      tiles: state.run.tiles.map((tile) => ({
        ...tile,
        revealed: true,
        stock: { stick: 60, berry: 60, fiber: 60, moss: 60 },
      })),
    },
  };
  for (let minute = 0; minute < 500; minute += 1) {
    if (state.run.death || state.run.completion) break;
    state = { ...state, run: { ...state.run, body } };
    state = advanceMinutes(setPaused(state, false).state, 1).state;
    // A death is saved settled: the load refuses an unsettled one (D-221).
    if (state.run.death) state = settleDeath(state, now).state;
    const { character } = state.run;
    const count = backpackCount(character.backpack);
    most = Math.max(most, count);
    if (count === backpackCap(character)) atHeight += 1;
    const loaded = loadSavedGame(savedGame(withSaveTime(state, now)));
    assert.equal(loaded.ok, true, `seed ${seed}, minute ${state.run.minute}: ${loaded.reason}, ${count} pieces`);
    loads += 1;
  }
  if (wore === null && state.run.character.gear.back === "hideCarrier") putOn += 1;
  fights += state.run.defeatedAttacks;
}
assert.ok(most === 20 && atHeight > 0 && putOn > 0 && fights > 0, `reach: most ${most}, at height ${atHeight}, put on ${putOn}, fights ${fights}`);
console.log(`probe ok: ${loads} states loaded, ${atHeight} of them with a full backpack, most ${most} pieces, ${putOn} runs put the carrier on, ${fights} attacks beaten`);
