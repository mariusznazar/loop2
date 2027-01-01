// The goal of those fed (D-136): a number of game minutes in a row in which none of them is hungry,
// asked beside the other requirements of a map's solving condition. Each case composes
// its own map; the numbers are written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { FED_GROUPS } from "../../dist/browser/sim/data/fed-people.js";
import { composeMaps, MAPS } from "../../dist/browser/sim/data/maps.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import {
  meetsSolving,
  solvingRequirements,
} from "../../dist/browser/sim/solving.js";
import { programFromRules } from "./program-fixture.mjs";

const FED = { at: { col: 2, row: 1 }, people: ["oldMan", "girl"] };
const IDLE = programFromRules();

/** A map run map row: Las with those fed and a goal of 240 minutes of streak and of them fed. */
const row = (fields = {}) => ({
  ...MAPS.forest,
  fed: FED,
  foodFromChest: "none",
  solving: { streak: 240, fedStreak: 240 },
  ...fields,
});

const composed = (fields) => composeMaps({ trial: row(fields) }).trial;
const trial = composed();

function started(map = trial) {
  return newMapRun(map, 3, IDLE, { mapId: "forest", characterId: 1 }).run;
}

test("the requirement of those fed counts their streak against the number the map asks, right after the streak", () => {
  // decision: D-133 "Where the condition asks that those fed on the map stay fed (D-136), a bar named after those on the map, „Najedzeni wędrowcy” or „Najedzone rysie”, stands right after the streak"
  const map = composed({
    solving: { streak: 240, fedStreak: 240, defeatedAttacks: 2 },
  });
  const run = { ...started(map), streak: 10, fedStreak: 239 };
  assert.deepEqual(
    solvingRequirements(run, map).map(({ kind }) => kind),
    ["streak", "fedStreak", "defeatedAttacks"],
  );
  assert.deepEqual(solvingRequirements(run, map)[1], {
    kind: "fedStreak",
    group: FED_GROUPS.wanderers,
    count: 239,
    required: 240,
    met: false,
  });
  assert.equal(
    solvingRequirements({ ...run, fedStreak: 240 }, map)[1].met,
    true,
  );
});

test("the map is solved only where the streak and the count of those fed are both met", () => {
  // decision: D-136 "A condition may also ask that those whom the character feeds on the map, people or animals, stay fed for a number of game minutes in a row that the map's data give"
  const run = started();
  const meets = (streak, fedStreak) =>
    meetsSolving({ ...run, streak, fedStreak }, trial);
  assert.equal(meets(240, 0), false);
  assert.equal(meets(0, 240), false);
  assert.equal(meets(240, 240), true);
});

test("a map run ends in the game minute in which both requirements are met together, and in no other", () => {
  const next = (streak, fedStreak) =>
    stepMinute({ ...started(), streak, fedStreak }, trial, IDLE).run;
  assert.deepEqual(next(239, 239).completion, { minute: 1 });
  assert.equal(next(239, 100).completion, null);
  assert.equal(next(100, 239).completion, null);
});

test("a map that asks for those fed with nobody to feed in its data is refused", () => {
  assert.throws(() => composed({ fed: undefined }), /fed/);
});

test("a number of minutes that is no whole number above 0 is refused", () => {
  for (const fedStreak of [0, -1, 1.5])
    assert.throws(
      () => composed({ solving: { streak: 240, fedStreak } }),
      /fed/,
      String(fedStreak),
    );
});

test("a tile of those fed that does not lie on the map is refused", () => {
  const { width, height } = MAPS.forest;
  for (const at of [
    { col: width, row: 1 },
    { col: 1, row: height },
    { col: -1, row: 1 },
    { col: 0.5, row: 1 },
  ])
    assert.throws(
      () => composed({ fed: { ...FED, at } }),
      /fed/,
      JSON.stringify(at),
    );
});

test("an empty list of those fed is refused", () => {
  assert.throws(() => composed({ fed: { ...FED, people: [] } }), /fed/);
});

test("a rung composes the number of those fed as it does the other numbers of the condition", () => {
  const rung = {
    opensAfter: "trial",
    layout: MAPS.forest.layout,
    time: MAPS.forest.time,
    weather: MAPS.forest.weather,
    solving: { fedStreak: 300 },
    solvingText: "x",
    goalText: "x",
    completionText: "x",
  };
  const maps = composeMaps({ trial: row(), trialNext: rung });
  assert.deepEqual(maps.trialNext.solving, { streak: 240, fedStreak: 300 });
});
