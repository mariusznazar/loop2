// What the strict load admits of the waiting of an earning loop for its whole set (D-179, D-213): the
// switch of a trip plan, a waiting loop in place of its map run, and what a report line says of it.
// invariant: save-version
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  setProgram,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { catchUp, passLoops, startLoop } from "../../dist/browser/sim/loop.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { campEntry, under } from "./camp-fixture.mjs";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENT } from "./saved-game-fixture.mjs";
import { completedByAll, newKnowingGame } from "./understanding-fixture.mjs";

const MIN = 60_000;
const T0 = 1_760_000_800_000;
const entry = (item, count) => ({ item, count });
const TAKE = [entry("stick", 2), entry("moss", 3), entry("rope", 1)];
const SHORT = { stick: 2, moss: 3 };

/**
 * A knowing game whose Ala waits on Las for a rope her chest lacks, in the middle of making one at the
 * camp.
 */
function waitingGame() {
  const program = {
    ...programFromRules(),
    tripPlan: { take: TAKE, bring: [], waitForAll: true },
  };
  let state = setProgram(newKnowingGame(), program).state;
  state = createCharacter(state, "Ala", "elementalMage").state;
  state = completedByAll({ ...state, solvedMaps: ["forestEdge", "forest"] });
  const atCamp = campEntry({
    satiety: 55,
    natureEnergy: 10,
    current: under({ kind: "craft", item: "rope" }, 30, 20),
  });
  state = {
    ...state,
    camp: { ...state.camp, characters: { 1: atCamp } },
    team: { ...state.team, chest: { pieces: { ...SHORT, fiber: 9 } } },
  };
  const ids = { mapId: "forest", characterId: 1 };
  return withSaveTime(startLoop(state, ids, T0).state, T0);
}

/** What a save and a load give of `state`. */
const reloaded = (state) =>
  loadSavedGame(JSON.parse(JSON.stringify(savedGame(state))));

test("a waiting loop survives a save and a load", () => {
  const state = waitingGame();
  assert.equal(state.loops[1].run, null, "precondition: it waits");
  assert.deepEqual(reloaded(state), { ok: true, state });
});

test("a game saved in the middle of an action of a waiting character passes on as if never closed", () => {
  // decision: D-241 "In every game state the browser view holds or a saved game state admits, the map run of an earning loop is going on or the earning loop waits for the things of its list „Zabierz” (D-179)"
  const state = passLoops(waitingGame(), T0, T0 + 3 * MIN).state;
  assert.ok(state.camp.characters[1].current, "precondition: in an action");
  const loaded = reloaded(state);
  assert.equal(loaded.ok, true);
  const later = (from) => passLoops(from, T0 + 3 * MIN, T0 + 60 * MIN).state;
  assert.equal(later(state).loops[1].run === null, false, "precondition");
  assert.deepEqual(later(loaded.state), later(state));
});

test("the report of a loop that waited loads as it was saved, also with nothing missing", () => {
  const { state } = catchUp(waitingGame(), T0 + 5 * MIN);
  assert.ok(state.awayReport[0].waited, "precondition: it says it waited");
  assert.deepEqual(reloaded(state), { ok: true, state });
  const [line] = state.awayReport;
  for (const missing of [null, []]) {
    const other = {
      ...state,
      awayReport: [{ ...line, waited: { minutes: line.minutes, missing } }],
    };
    assert.deepEqual(reloaded(other), { ok: true, state: other });
  }
});

/** Fails unless a document of `state` changed by `change` is refused as of a shape. */
function assertRefused(name, state, change) {
  const document = JSON.parse(JSON.stringify(savedGame(state)));
  change(document.game);
  assert.deepEqual(
    loadSavedGame(document),
    { ok: false, reason: "shape" },
    name,
  );
}

test("a badly formed waiting loop is refused", () => {
  // decision: D-490 "A character runs an earning loop only on a map it has completed itself."
  const state = waitingGame();
  const wait = (change) => (game) => change(game.loops[1].waiting);
  const changes = {
    "no wait": (game) => delete game.loops[1].waiting,
    "a wait that is null": (game) => (game.loops[1].waiting = null),
    "a foreign key": wait((waiting) => (waiting.more = 1)),
    "no map": wait((waiting) => delete waiting.mapId),
    "a map the data lack": wait((waiting) => (waiting.mapId = "nowhere")),
    "a map the character has not completed": wait(
      (waiting) => (waiting.mapId = "forestDeep"),
    ),
    "no seed": wait((waiting) => delete waiting.seed),
    "a seed beyond 32 bits": wait((waiting) => (waiting.seed = 2 ** 32)),
    "a negative seed": wait((waiting) => (waiting.seed = -1)),
    "a fraction of a seed": wait((waiting) => (waiting.seed = 1.5)),
    "no moment": wait((waiting) => delete waiting.sinceMs),
    "a fraction of a moment": wait((waiting) => (waiting.sinceMs = 1.5)),
    "a moment past safe integers": wait(
      (waiting) => (waiting.sinceMs = 2 ** 53),
    ),
    "a program without the switch": (game) =>
      delete game.loops[1].program.tripPlan.waitForAll,
    "as many completed runs as its number": (game) =>
      (game.loops[1].completed = game.loops[1].runNumber),
    "a changed slot": (game) =>
      (game.team.characters[0].changedSlots = ["mainHand"]),
  };
  for (const [name, change] of Object.entries(changes))
    assertRefused(name, state, change);
});

test("a map run that goes on beside a wait is refused", () => {
  const state = passLoops(waitingGame(), T0, T0 + 60 * MIN).state;
  assert.ok(state.loops[1].run, "precondition: a map run goes on");
  assertRefused("both", state, (game) => {
    game.loops[1].waiting = { mapId: "forest", seed: 1, sinceMs: T0 };
  });
});

test("the switch is refused at any value but true and in a camp program", () => {
  const camp = DOCUMENT.game.programs.findIndex(({ kind }) => kind === "camp");
  const state = waitingGame();
  for (const value of [false, 1, "true", null])
    assertRefused(`the switch as ${String(value)}`, state, (game) => {
      game.programs[0].program.tripPlan.waitForAll = value;
    });
  const document = structuredClone(DOCUMENT);
  document.game.programs[camp].program.tripPlan.waitForAll = true;
  assert.deepEqual(loadSavedGame(document), { ok: false, reason: "shape" });
});

test("a badly formed wait of a report line is refused", () => {
  const { state } = catchUp(waitingGame(), T0 + 5 * MIN);
  const { minutes } = state.awayReport[0];
  const flint = entry("flint", 1);
  const waits = {
    null: null,
    "no minutes": { missing: null },
    "no missing": { minutes: 1 },
    "a foreign key": { minutes: 1, missing: null, more: 1 },
    "no minute waited": { minutes: 0, missing: null },
    "more minutes than the line's": { minutes: minutes + 1, missing: null },
    "missing that is no list": { minutes: 1, missing: {} },
    "an item the data lack": { minutes: 1, missing: [entry("nothing", 1)] },
    "an item twice": { minutes: 1, missing: [flint, flint] },
    "none of an item": { minutes: 1, missing: [entry("flint", 0)] },
    "a fraction of an item": { minutes: 1, missing: [entry("flint", 1.5)] },
  };
  for (const [name, waited] of Object.entries(waits))
    assertRefused(name, state, (game) => (game.awayReport[0].waited = waited));
});
