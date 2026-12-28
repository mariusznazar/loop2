// What the two conditions of the furnace read (D-376): „Czas palenia pieca” the minutes left of the
// furnace of the map, from any tile, and „Piec tutaj” the tile the character stands on.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { neighbours, offsetToAxial } from "../../dist/browser/sim/hex.js";
import { conditionHolds } from "../../dist/browser/sim/program.js";
import { newMapRun } from "../../dist/browser/sim/run.js";
import { programFromRules } from "./program-fixture.mjs";

// The cases compose their own map with a furnace.
const withFurnace = { ...MAPS.forest, furnace: { col: 2, row: 1 } };
const furnaceAt = offsetToAxial(2, 1);

/** A map run on `map` with its character standing on `at`. */
function standing(map, at) {
  const { run } = newMapRun(map, 3, programFromRules(), {
    mapId: "forest",
    characterId: 1,
  });
  return { ...run, character: { ...run.character, at } };
}

/** `run` with the minutes of burning and of embers of its furnace replaced. */
const withMinutes = (run, minutesLeft, emberMinutesLeft) => ({
  ...run,
  furnace: { ...run.furnace, minutesLeft, emberMinutesLeft },
});

/** Whether `condition` holds in `run`, without a direction and with the opposite one. */
const holds = (run, condition) => [
  conditionHolds(run, condition),
  conditionHolds(run, { ...condition, opposite: true }),
];

const beside = neighbours(standing(withFurnace, furnaceAt).tiles, furnaceAt)[0]
  .at;

test("„Czas palenia pieca” reads the minutes left of the furnace from any tile", () => {
  // decision: D-992 "The condition „Czas palenia pieca” reads from any tile the minutes of burning the furnace of the map has left"
  for (const at of [furnaceAt, beside, offsetToAxial(0, 3)]) {
    const run = withMinutes(standing(withFurnace, at), 30, 0);
    const where = JSON.stringify(at);
    assert.deepEqual(
      holds(run, { kind: "furnaceLeftBelow", value: 30 }),
      [false, true],
      where,
    );
    assert.deepEqual(
      holds(run, { kind: "furnaceLeftBelow", value: 31 }),
      [true, false],
      where,
    );
  }
});

test("„Czas palenia pieca” reads 0 for a cold furnace, for embers and for a map without one", () => {
  // decision: D-376 "„Czas palenia pieca” takes the range, the step and the first number of „Czas palenia ogniska”, and a furnace that does not burn, or a map with none, is 0 minutes of burning for it (D-992)."
  for (const [name, run] of [
    ["a cold furnace", standing(withFurnace, furnaceAt)],
    ["embers", withMinutes(standing(withFurnace, furnaceAt), 0, 60)],
    ["a map without a furnace", standing(MAPS.forest, furnaceAt)],
  ]) {
    assert.deepEqual(
      holds(run, { kind: "furnaceLeftBelow", value: 1 }),
      [true, false],
      name,
    );
    assert.deepEqual(
      holds(run, { kind: "furnaceLeftBelow", value: 0 }),
      [false, true],
      name,
    );
  }
});

test("„Piec tutaj” reads the tile of the character, whether the furnace burns or not", () => {
  // decision: D-992 "„Piec tutaj” reads whether the furnace stands on the tile of the character."
  const away = { kind: "awayFromFurnace" };
  const cold = standing(withFurnace, furnaceAt);
  assert.deepEqual(holds(cold, away), [false, true]);
  assert.deepEqual(holds(withMinutes(cold, 30, 0), away), [false, true]);
  assert.deepEqual(holds(standing(withFurnace, beside), away), [true, false]);
  assert.deepEqual(holds(standing(MAPS.forest, furnaceAt), away), [
    true,
    false,
  ]);
});
