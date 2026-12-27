// The furnace of a map (D-991, D-992, D-993): where a map run holds it, how it burns out into
// embers and what it warms. No map of the game holds one yet, so each case composes its own.
import assert from "node:assert/strict";
import { test } from "node:test";
import { composeMaps, MAPS } from "../../dist/browser/sim/data/maps.js";
import { neighbours, offsetToAxial } from "../../dist/browser/sim/hex.js";
import {
  minuteBeforePick,
  newMapRun,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENT, HEADQUARTERS } from "./saved-game-fixture.mjs";

// Las is 4 × 4 tiles with an ambient of 25 °C, so a body cools by 0.024 °C a minute (D-387), and a
// burning furnace warms by 0.5 °C a minute (D-58).
const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);
const IDLE = programFromRules();

/** A map run at minute 0 on `map`, its character standing on `at` with a cold body. */
function started(map, at = furnaceAt) {
  const { run } = newMapRun(map, 3, IDLE, { mapId: "forest", characterId: 1 });
  return {
    ...run,
    character: { ...run.character, at },
    body: { temperature: 5, satiety: 100, health: 100 },
  };
}

/** The run of `withFurnace` with `minutesLeft` minutes of burning left in its furnace. */
function burning(minutesLeft, at) {
  const run = started(withFurnace, at);
  return { ...run, furnace: { ...run.furnace, minutesLeft } };
}

function after(run, minutes) {
  let current = run;
  for (let i = 0; i < minutes; i += 1)
    current = stepMinute(current, withFurnace, IDLE).run;
  return current;
}

const close = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test("a map run holds the furnace of its map cold on its tile, and none on a map without one", () => {
  assert.deepEqual(started(withFurnace).furnace, {
    at: furnaceAt,
    minutesLeft: 0,
    emberMinutesLeft: 0,
  });
  assert.equal(started(MAPS.forest).furnace, null);
});

test("a burning furnace warms its tile, goes out and leaves 60 minutes of embers that run down and warm nothing", () => {
  const one = after(burning(2), 1);
  close(one.body.temperature, 5.476);
  assert.equal(one.furnace.minutesLeft, 1);
  assert.equal(one.furnace.emberMinutesLeft, 0);

  const out = after(one, 1);
  close(out.body.temperature, 5.952);
  assert.equal(out.furnace.minutesLeft, 0);
  assert.equal(out.furnace.emberMinutesLeft, 60);

  const next = after(out, 1);
  close(next.body.temperature, 5.928);
  assert.equal(next.furnace.emberMinutesLeft, 59);

  assert.equal(after(out, 59).furnace.emberMinutesLeft, 1);
  assert.equal(after(out, 61).furnace.emberMinutesLeft, 0);
  assert.equal(after(out, 61).furnace.minutesLeft, 0);
});

test("a burning furnace warms no other tile", () => {
  const beside = neighbours(started(withFurnace).tiles, furnaceAt)[0].at;
  close(after(burning(10, beside), 1).body.temperature, 4.976);
});

test("a burning furnace and a burning campfire on one tile warm together", () => {
  // decision: D-58 "A burning furnace warms the character on its tile"
  const run = {
    ...burning(10),
    campfires: [{ at: furnaceAt, minutesLeft: 10 }],
  };
  close(after(run, 1).body.temperature, 5.976);
});

test("the furnace burns and its embers run down in a minute of a fight", () => {
  // decision: D-71 "Its embers, 60 minutes from the moment it goes out, lose a minute"
  const minute = (run) =>
    minuteBeforePick({ ...run, current: null, activeCombat: {} }, withFurnace)
      .run;
  const out = minute(burning(1));
  assert.equal(out.furnace.minutesLeft, 0);
  assert.equal(out.furnace.emberMinutesLeft, 60);
  assert.equal(minute(out).furnace.emberMinutesLeft, 59);
});

test("a rung takes the furnace of its opener", () => {
  const { rung } = composeMaps({
    opener: withFurnace,
    rung: {
      opensAfter: "opener",
      layout: withFurnace.layout,
      time: withFurnace.time,
      weather: withFurnace.weather,
      solvingText: "x",
      goalText: "x",
      completionText: "x",
    },
  });
  assert.deepEqual(rung.furnace, { col: 2, row: 1 });
});

test("a map whose furnace does not lie on it is refused where the maps are composed", () => {
  for (const furnace of [
    { col: 4, row: 0 },
    { col: 0, row: 4 },
    { col: -1, row: 0 },
    { col: 0, row: -1 },
    { col: 1.5, row: 0 },
    { col: 0, row: 1.5 },
  ])
    assert.throws(
      () => composeMaps({ field: { ...MAPS.forest, furnace } }),
      /furnace/,
      JSON.stringify(furnace),
    );
});

test("a saved map run with a furnace on a map without one is refused", () => {
  // invariant: save-version
  for (const [source, runOf] of [
    [DOCUMENT, (game) => game.run],
    [HEADQUARTERS, (game) => game.loops[1].run],
  ])
    for (const furnace of [
      { at: { q: 0, r: 0 }, minutesLeft: 0, emberMinutesLeft: 0 },
      0,
      {},
    ]) {
      const document = structuredClone(source);
      runOf(document.game).furnace = furnace;
      assert.deepEqual(
        loadSavedGame(document),
        { ok: false, reason: "shape" },
        JSON.stringify(furnace),
      );
    }
});
