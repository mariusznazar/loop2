// „Idź — piec” (D-991): a walk to the furnace of the map, over tiles not revealed. No map of the
// game holds a furnace yet, so each case composes its own.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { offsetToAxial } from "../../dist/browser/sim/hex.js";
import { actionRefusal } from "../../dist/browser/sim/program.js";
import { newMapRun, stepMinute } from "../../dist/browser/sim/run.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { programFromRules } from "./program-fixture.mjs";
import { DOCUMENT } from "./saved-game-fixture.mjs";

// The entrance of Las with seed 3 is the tile of column 1 and row 1; every step takes 5 minutes,
// and the furnace stands three steps from the entrance.
const withFurnace = { ...MAPS.forest, furnace: { col: 3, row: 3 } };
const entranceAt = offsetToAxial(1, 1);
const furnaceAt = offsetToAxial(3, 3);
const TO_FURNACE = { kind: "walkToFurnace" };
const PROGRAM = programFromRules({
  condition: { kind: "always" },
  action: TO_FURNACE,
});

function sent(map, skills = {}) {
  return newMapRun(
    map,
    3,
    PROGRAM,
    { mapId: "forest", characterId: 1 },
    { skills },
  ).run;
}

/** The game minute at which the character of `run` first stands on the tile of the furnace. */
function arrivalMinute(run) {
  let current = run;
  while (
    current.character.at.q !== furnaceAt.q ||
    current.character.at.r !== furnaceAt.r
  ) {
    assert.ok(current.minute < 60, "the furnace was not reached");
    current = stepMinute(current, withFurnace, PROGRAM).run;
  }
  return current.minute;
}

test("a character walks from the entrance to a furnace on a tile not revealed", () => {
  // decision: D-991 "The player sees it from the entry onto the map, before its tile is revealed, and „Idź — piec” leads the character to it from the first game minute, over tiles not yet revealed too"
  const run = sent(withFurnace);
  assert.deepEqual(run.character.at, entranceAt);
  assert.equal(
    run.tiles.find((tile) => tile.col === 3 && tile.row === 3).revealed,
    false,
  );
  assert.deepEqual(run.current.activity.action, TO_FURNACE);
  assert.equal(arrivalMinute(run), 15);
});

test("„Długi krok” shortens each step to the furnace", () => {
  // decision: D-379 "Each rank of a branch gives the effect below, and the ranks of a branch cost the points listed, in order"
  for (const [rank, minutes] of [
    [1, 9],
    [2, 3],
  ]) {
    const skills = {
      exploration: { practice: 200, ranks: { longStep: rank } },
    };
    assert.equal(arrivalMinute(sent(withFurnace, skills)), minutes);
  }
});

test("„Idź — piec” does not start on the tile of the furnace or on a map without one", () => {
  const run = sent(withFurnace);
  const onFurnace = {
    ...run,
    character: { ...run.character, at: furnaceAt },
  };
  assert.equal(actionRefusal(run, TO_FURNACE), null);
  assert.equal(actionRefusal(onFurnace, TO_FURNACE), "już przy piecu");
  assert.equal(actionRefusal(sent(MAPS.forest), TO_FURNACE), "nie ma tu pieca");
});

test("a saved walk to the furnace holds the target tile of its step", () => {
  // invariant: save-version
  const loaded = (stepTo) => {
    const document = structuredClone(DOCUMENT);
    document.game.run.current.activity.action = { ...TO_FURNACE };
    document.game.run.current.stepTo = stepTo;
    return loadSavedGame(document);
  };
  const beside = { q: 2, r: 1 };
  const result = loaded(beside);
  assert.equal(result.ok, true);
  assert.deepEqual(result.state.run.current.stepTo, beside);
  assert.deepEqual(loaded(null), { ok: false, reason: "shape" });
});
