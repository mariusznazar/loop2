// The minutes left of a warm meal in the saved game state (D-58): each map run holds them or null.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
} from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT, HEADQUARTERS } from "./saved-game-fixture.mjs";

const PLACES = [
  ["the manual map run", DOCUMENT, (game) => game.run],
  ["the map run of an earning loop", HEADQUARTERS, (game) => game.loops[1].run],
];

/** A copy of `source` with `change` applied to the map run `runOf` picks. */
function withRun(source, runOf, change) {
  const document = structuredClone(source);
  change(runOf(document.game));
  return document;
}

for (const [place, source, runOf] of PLACES) {
  test(`a warm meal of any whole minutes from 1, or none, loads back in ${place}`, () => {
    assert.equal(source.version, SAVED_GAME_VERSION, "precondition");
    for (const warmMeal of [
      null,
      { minutesLeft: 1 },
      { minutesLeft: 37 },
      { minutesLeft: 60 },
      // Longer than the meal of today's game (D-58): the load compares it with no data (D-386).
      { minutesLeft: 61 },
      { minutesLeft: 100_000 },
    ]) {
      const document = withRun(source, runOf, (run) => {
        run.warmMeal = warmMeal;
      });
      const loaded = loadSavedGame(document);
      assert.equal(loaded.ok, true, JSON.stringify(warmMeal));
      assert.deepEqual(runOf(loaded.state).warmMeal, warmMeal);
    }
  });

  test(`a warm meal badly formed, or no field of it, is refused in ${place}`, () => {
    for (const warmMeal of [
      { minutesLeft: 0 },
      { minutesLeft: 36.5 },
      { minutesLeft: "37" },
      { minutesLeft: 37, kind: "timed" },
      {},
      37,
    ])
      assert.deepEqual(
        loadSavedGame(
          withRun(source, runOf, (run) => {
            run.warmMeal = warmMeal;
          }),
        ),
        { ok: false, reason: "shape" },
        JSON.stringify(warmMeal),
      );
    assert.deepEqual(
      loadSavedGame(
        withRun(source, runOf, (run) => {
          delete run.warmMeal;
        }),
      ),
      { ok: false, reason: "shape" },
    );
  });
}
