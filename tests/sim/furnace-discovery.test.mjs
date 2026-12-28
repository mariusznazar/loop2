// What a furnace brings into the Understanding (D-118, D-121, D-996): the first game minute on a
// map with a furnace brings the furnace itself, and a finished lighting of it is a revealing event
// of its own. The cases that play a game lay a furnace on Las for their own time.
import assert from "node:assert/strict";
import { test } from "node:test";
import { carriedSave } from "../../dist/browser/sim/carried-save.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
  setPaused,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { happened } from "../../dist/browser/sim/revealing-events.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { withEdgeSolved } from "./understanding-fixture.mjs";

const REAL_MS = 1760000000003;
const FURNACE_AT = { col: 2, row: 1 };

/** Runs `body` while Las holds a furnace, and takes it away after. */
function withFurnaceOnLas(body) {
  MAPS.forest.furnace = FURNACE_AT;
  try {
    body();
  } finally {
    delete MAPS.forest.furnace;
  }
}

/** A new game whose one character has just entered Las. */
function entered() {
  let state = withEdgeSolved(newGame(REAL_MS));
  state = createCharacter(state, "Ala").state;
  return send(state, { mapId: "forest", characterId: 1 }, REAL_MS).state;
}

const discoveries = (events) =>
  events.filter((event) => event.kind === "discovered");

test("the first minute on a map with a furnace brings the furnace into the Understanding and stops the time once", () => {
  // decision: D-996 "The first game minute passed on a map whose data place a furnace brings the furnace"
  // decision: D-118 "The condition „Zawsze”, the action „Eksploruj” and the archetype of the mage are in the Understanding from the start of a new game"
  withFurnaceOnLas(() => {
    const first = advanceMinutes(entered(), 10);
    assert.equal(first.state.run.minute, 1);
    assert.deepEqual(first.state.understanding.items, ["furnace"]);
    assert.deepEqual(
      discoveries(first.events).map((event) => event.items),
      [["furnace"]],
    );

    const next = advanceMinutes(setPaused(first.state, false).state, 10);
    assert.equal(next.state.run.minute, 11);
    assert.deepEqual(discoveries(next.events), []);
  });
});

test("minutes on a map without a furnace bring no furnace and stop no time", () => {
  const { state, events } = advanceMinutes(entered(), 10);
  assert.equal(state.run.minute, 10);
  assert.deepEqual(state.understanding.items, []);
  assert.deepEqual(discoveries(events), []);
});

test("a furnace that goes from cold to burning in a minute is a finished lighting of it", () => {
  withFurnaceOnLas(() => {
    const { run } = entered();
    const holding = (minutesLeft) => ({
      ...run,
      furnace: { ...run.furnace, minutesLeft },
    });
    const lit = (before, after) =>
      happened(holding(before), holding(after), []).some(
        (event) => event.kind === "furnaceLit",
      );
    assert.equal(lit(0, 60), true);
    // Neither a cold furnace that stays cold, nor a burning one that burns down or is fed.
    assert.equal(lit(0, 0), false);
    assert.equal(lit(30, 29), false);
    assert.equal(lit(30, 90), false);
  });
});

test("the load and the carrying keep a furnace the Understanding holds", () => {
  // invariant: saved-game-reader
  withFurnaceOnLas(() => {
    const state = withSaveTime(advanceMinutes(entered(), 1).state, REAL_MS);
    const loaded = loadSavedGame(savedGame(state));
    assert.equal(loaded.ok, true);
    assert.deepEqual(loaded.state.understanding.items, ["furnace"]);
    assert.deepEqual(loaded.state.discovery.items, ["furnace"]);

    const carrying = carriedSave(savedGame(state), REAL_MS);
    assert.equal(carrying.kind, "carried");
    assert.deepEqual(carrying.state.understanding.items, ["furnace"]);
    assert.deepEqual(
      carrying.report.lost.filter((loss) => loss.kind === "discovery"),
      [],
    );
  });
});
