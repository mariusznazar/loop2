import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";

/** The oldest version whose fields are checked; the reader carries versions 24 and 25 too (D-206). */
const FIRST_CHECKED = 26;

test("each older version of the saved game from 26 up has its own file of the test of the fields", () => {
  assert.ok(SAVED_GAME_VERSION > FIRST_CHECKED, "precondition: older versions");
  const missing = [];
  for (let version = FIRST_CHECKED; version < SAVED_GAME_VERSION; version += 1)
    if (
      !existsSync(
        new URL(`carried-fields-${version}.test.mjs`, import.meta.url),
      )
    )
      missing.push(version);
  assert.deepEqual(missing, [], "versions with no carried-fields-<version>");
});
