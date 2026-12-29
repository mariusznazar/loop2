// The embers of a campfire (D-1024): a campfire that goes out with its embers unused keeps them 60
// game minutes and loses one in each later minute; a burning campfire has none; a lighting makes it
// new, with its embers unused; a feeding that brings the fire back does not change whether they were
// used. Every number below is written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial, sameHex } from "../../dist/browser/sim/hex.js";
import {
  newMapRun,
  pickActivity,
  stepMinute,
} from "../../dist/browser/sim/run.js";
import { worldMinute } from "../../dist/browser/sim/world.js";
import { programFromRules } from "./program-fixture.mjs";

const forest = MAPS.forest;
const entrance = offsetToAxial(forest.entrance.col, forest.entrance.row);
const IDLE = programFromRules();
const LIGHT = { kind: "lightCampfire" };
const FEED = { kind: "feedCampfire", item: "stick" };

/** A world of the forest holding one campfire on the entrance, with nothing else on the map. */
function worldWith(campfire) {
  return {
    campfires: [{ at: entrance, ...campfire }],
    burningItems: [],
    furnace: null,
    tiles: [],
  };
}

/** The campfire on the entrance after `count` game minutes of the world, one minute each. */
function afterMinutes(campfire, count) {
  let world = worldWith(campfire);
  for (let minute = 1; minute <= count; minute += 1)
    world = worldMinute(world, forest, minute);
  return world.campfires[0];
}

/** A run of the forest with its character on the entrance, the campfire given and the sticks. */
function atEntrance({ campfire, sticks }) {
  const { run } = newMapRun(
    forest,
    3,
    IDLE,
    { mapId: "forest", characterId: 1 },
    { skills: {}, hasNatureEnergy: false },
  );
  const empty = Object.fromEntries(
    Object.keys(run.character.backpack).map((id) => [id, 0]),
  );
  return {
    ...run,
    tiles: run.tiles.map((tile) =>
      sameHex(tile.at, entrance) ? { ...tile, revealed: true } : tile,
    ),
    campfires: [{ at: entrance, ...campfire }],
    character: {
      ...run.character,
      backpack: { ...empty, stick: sticks },
      backpackPieces: [],
    },
  };
}

/** `run` after it picks `action` and carries it to its end. */
function carriedOut(run, action) {
  const program = programFromRules({
    condition: { kind: "always" },
    action,
  });
  let current = pickActivity(run, program).run;
  assert.deepEqual(current.current.activity.action, action, "precondition");
  const { endMinute } = current.current;
  while (current.minute < endMinute)
    current = stepMinute(current, forest, IDLE).run;
  return current;
}

/** `run` after `minutes` game minutes with no program rule. */
function idleMinutes(run, minutes) {
  let current = run;
  for (let i = 0; i < minutes; i += 1)
    current = stepMinute(current, forest, IDLE).run;
  return current;
}

test("a campfire going out with its embers unused keeps 60 of them, one less each later minute", () => {
  // decision: D-1024 "The one exception is a try on the embers: a character with „Gotowanie na żarze” (D-1026) may start one cooking within 60 game minutes after the campfire went out."
  const start = { minutesLeft: 1, emberMinutesLeft: 0, embersUsed: false };
  const out = afterMinutes(start, 1);
  assert.equal(out.minutesLeft, 0, "precondition: the campfire went out");
  assert.equal(out.emberMinutesLeft, 60);
  assert.equal(out.embersUsed, false);
  // Minute 1 gives 60; minute 61 is the sixtieth minute after it, which leaves none.
  assert.equal(afterMinutes(start, 60).emberMinutesLeft, 1);
  assert.equal(afterMinutes(start, 61).emberMinutesLeft, 0);
  assert.equal(afterMinutes(start, 90).emberMinutesLeft, 0, "never below 0");
});

test("a burning campfire holds no embers", () => {
  // decision: D-1024 "The one exception is a try on the embers: a character with „Gotowanie na żarze” (D-1026) may start one cooking within 60 game minutes after the campfire went out."
  const burning = afterMinutes(
    { minutesLeft: 5, emberMinutesLeft: 9, embersUsed: false },
    1,
  );
  assert.equal(burning.minutesLeft, 4, "precondition: still burning");
  assert.equal(burning.emberMinutesLeft, 0);
});

test("a campfire that never burned has no embers", () => {
  // decision: D-1024 "The one exception is a try on the embers: a character with „Gotowanie na żarze” (D-1026) may start one cooking within 60 game minutes after the campfire went out."
  const unlit = afterMinutes(
    { minutesLeft: 0, emberMinutesLeft: 0, embersUsed: false },
    10,
  );
  assert.equal(unlit.emberMinutesLeft, 0);
  assert.equal(unlit.embersUsed, false);
});

test("embers used before stay used at the next going out and last no minutes", () => {
  // decision: D-1024 "Only a lighting renews it, and a feeding that brings the fire back does not."
  const out = afterMinutes(
    { minutesLeft: 1, emberMinutesLeft: 0, embersUsed: true },
    1,
  );
  assert.equal(out.emberMinutesLeft, 0);
  assert.equal(out.embersUsed, true);
  assert.equal(afterMinutes(out, 5).emberMinutesLeft, 0);
});

test("a lighting makes the campfire new, with its embers unused", () => {
  // decision: D-1024 "Only a lighting renews it, and a feeding that brings the fire back does not."
  const run = atEntrance({
    campfire: { minutesLeft: 0, emberMinutesLeft: 30, embersUsed: true },
    sticks: 2,
  });
  const lit = carriedOut(run, LIGHT);
  const [campfire] = lit.campfires;
  assert.equal(campfire.minutesLeft, 60, "precondition: lit for 60 minutes");
  assert.equal(campfire.emberMinutesLeft, 0);
  assert.equal(campfire.embersUsed, false);
});

test("a feeding that brings the fire back keeps the embers used, and unused ones last 60 minutes again", () => {
  // decision: D-1024 "Only a lighting renews it, and a feeding that brings the fire back does not."
  // A campfire with 4 minutes left goes out during the feeding of one stick, which adds 20 minutes at its end.
  for (const embersUsed of [true, false]) {
    const fed = carriedOut(
      atEntrance({
        campfire: { minutesLeft: 4, emberMinutesLeft: 0, embersUsed },
        sticks: 1,
      }),
      FEED,
    );
    const [campfire] = fed.campfires;
    assert.equal(campfire.minutesLeft, 20, `${embersUsed}: burns 20 again`);
    assert.equal(
      campfire.emberMinutesLeft,
      0,
      `${embersUsed}: none while burning`,
    );
    assert.equal(campfire.embersUsed, embersUsed);

    const out = idleMinutes(fed, 20).campfires[0];
    assert.equal(out.minutesLeft, 0, `${embersUsed}: out after 20 minutes`);
    assert.equal(
      out.emberMinutesLeft,
      embersUsed ? 0 : 60,
      `${embersUsed}: embers`,
    );
    assert.equal(out.embersUsed, embersUsed);
  }
});
