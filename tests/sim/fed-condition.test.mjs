// What the player writes about those fed on a map (D-1090): „Sytość podopiecznych”, which reads the
// lowest satiety among them, and „Idź — podopieczni”, the walk to their tile, over tiles not revealed.
// Each case lays them on a map of its choice for its own time.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import {
  checkProgram,
  checkStoredProgram,
  ProgramCheckError,
} from "../../dist/browser/sim/program-check.js";
import {
  actionRefusal,
  conditionHolds,
} from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { withLaidMap } from "./laid-map.mjs";
import { programFromRules } from "./program-fixture.mjs";

const TO_WANDERERS = { kind: "walkToWanderers" };
const PROGRAM = programFromRules({
  condition: { kind: "always" },
  action: TO_WANDERERS,
});

// The entrance of Las with seed 3 is the tile of column 1 and row 1; every step takes 5 minutes,
// and those fed stand three steps from the entrance.
const FED = { at: { col: 3, row: 3 }, people: ["oldMan", "girl"] };
const entranceAt = offsetToAxial(1, 1);
const fedAt = offsetToAxial(3, 3);

/** A test whose map Las holds those fed for the time of its body. */
const fedTest = (name, body) =>
  test(name, () => withLaidMap("forest", { fed: FED }, body));

const sent = (program = PROGRAM) =>
  newMapRun(MAPS.forest, 3, program, { mapId: "forest", characterId: 1 }).run;

/** `run` with the satieties of those fed as given. */
const fedWith = (run, ...satieties) => ({
  ...run,
  fed: satieties.map((satiety) => ({ satiety, dish: null })),
});

/** Whether „Sytość podopiecznych” 50 holds „poniżej” and „co najmniej”. */
const holds = (run, value = 50) => {
  const condition = { kind: "fedSatietyBelow", value };
  return [
    conditionHolds(run, condition),
    conditionHolds(run, { ...condition, opposite: true }),
  ];
};

fedTest(
  "„Sytość podopiecznych” compares the lowest satiety of those fed",
  () => {
    // decision: D-1095 "„Sytość podopiecznych” reads the lowest satiety among those fed on the map (D-1090)"
    const run = sent(programFromRules());
    assert.deepEqual(holds(fedWith(run, 49, 49)), [true, false]);
    assert.deepEqual(holds(fedWith(run, 50, 50)), [false, true]);
    assert.deepEqual(holds(fedWith(run, 40, 90)), [true, false]);
    assert.deepEqual(holds(fedWith(run, 90, 40)), [true, false]);
    assert.deepEqual(holds(fedWith(run, 60, 90)), [false, true]);
  },
);

test("„Sytość podopiecznych” holds in neither direction on a map with nobody to feed", () => {
  // decision: D-1095 "On a map with nobody to feed it holds in neither direction."
  const run = sent(programFromRules());
  assert.deepEqual(holds(run), [false, false]);
  assert.deepEqual(holds(run, 0), [false, false]);
});

test("a program takes „Sytość podopiecznych” from 0 to 100 and a camp program does not", () => {
  // decision: D-1095 "„Sytość podopiecznych” reads the lowest satiety among those fed on the map (D-1090) and takes the range, the step and the first number of „Sytość”, from 0 to 100 % in steps of 1 with 50 at first"
  const withValue = (value) =>
    programFromRules({
      condition: { kind: "fedSatietyBelow", value, opposite: true },
      action: TO_WANDERERS,
    });
  for (const value of [0, 100])
    assert.deepEqual(
      checkProgram(withValue(value), null).groups[0].rules[0].condition,
      { kind: "fedSatietyBelow", value, opposite: true },
    );
  // The editor reads a number the player wrote against the range and the step; the load takes any
  // finite number as stored (D-213), and nothing else.
  for (const value of [-1, 101, 50.5])
    assert.throws(
      () => checkProgram(withValue(value), null),
      ProgramCheckError,
      String(value),
    );
  for (const value of ["50", undefined])
    assert.throws(
      () => checkStoredProgram(withValue(value)),
      ProgramCheckError,
      String(value),
    );
  assert.throws(
    () => checkStoredProgram(withValue(50), "camp"),
    ProgramCheckError,
  );
});

fedTest(
  "a character walks from the entrance to those fed on a tile not revealed",
  () => {
    // decision: D-1090 "The player sees them from the entry onto the map, before their tile is revealed, and „Idź — podopieczni” leads the character to them from the first game minute, over tiles not yet revealed too"
    let run = sent();
    assert.deepEqual(run.character.at, entranceAt);
    assert.equal(
      run.tiles.find((tile) => tile.col === 3 && tile.row === 3).revealed,
      false,
    );
    assert.deepEqual(run.current.activity.action, TO_WANDERERS);
    while (run.character.at.q !== fedAt.q || run.character.at.r !== fedAt.r) {
      assert.ok(run.minute < 60, "those fed were not reached");
      run = stepMinute(run, MAPS.forest, PROGRAM).run;
    }
    assert.equal(run.minute, 15);
  },
);

test("„Idź — podopieczni” does not start on their tile or on a map without them", () => {
  assert.equal(
    actionRefusal(sent(programFromRules()), TO_WANDERERS),
    "nie ma tu podopiecznych",
  );
  withLaidMap("forest", { fed: FED }, () => {
    const run = sent(programFromRules());
    assert.equal(actionRefusal(run, TO_WANDERERS), null);
    const there = { ...run, character: { ...run.character, at: fedAt } };
    assert.equal(actionRefusal(there, TO_WANDERERS), "już przy podopiecznych");
  });
});
