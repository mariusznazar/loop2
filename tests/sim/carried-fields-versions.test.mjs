import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import { SHARES } from "./carried-sweep-fixture.mjs";

/** The oldest version whose fields are checked; the reader carries versions 24 and 25 too (D-206). */
const FIRST_CHECKED = 26;

/**
 * The numbers between the versions that no saved game bears here: 46 is kept for another change of the
 * shape, and version 47 follows 45. The change that writes version 46 takes its number out of this list
 * and brings its file.
 */
const WRITTEN_BY_NONE = [46];

test("each older version of the saved game from 26 up that a game was saved under has its own file of the test of the fields", () => {
  assert.ok(SAVED_GAME_VERSION > FIRST_CHECKED, "precondition: older versions");
  const missing = [];
  for (let version = FIRST_CHECKED; version < SAVED_GAME_VERSION; version += 1)
    if (
      !existsSync(
        new URL(`carried-fields-${version}.test.mjs`, import.meta.url),
      )
    )
      missing.push(version);
  assert.deepEqual(
    missing,
    WRITTEN_BY_NONE,
    "versions with no carried-fields-<version>",
  );
});

test("each share of the sweep of the reader has its own file", () => {
  const missing = [];
  for (let share = 1; share <= SHARES; share += 1)
    if (
      !existsSync(new URL(`carried-sweep-${share}.test.mjs`, import.meta.url))
    )
      missing.push(share);
  assert.ok(SHARES > 1, "precondition: the sweep is shared");
  assert.deepEqual(missing, [], "shares with no carried-sweep-<share>");
});
