// The test of the fields of the current saved document (D-206); what it shares with the older versions,
// the skipped fields among them, stands in `carried-fields-fixture.mjs`.
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import {
  BRANCH_ALLOWED,
  faults,
  made,
  observed,
  SKIPPED,
  withJourneys,
} from "./carried-fields-fixture.mjs";
import { DOCUMENTS, JOURNEY_DOCUMENTS } from "./saved-game-documents.mjs";

test("a made-up field added to a document fails with its name, and so does a row that names none", () => {
  const document = structuredClone(DOCUMENTS["headquarters with no outing"]);
  document.game.team.characters[0].madeUp = "x";
  const name = "game.team.characters.*.madeUp";
  const field = observed([document]).get(name);
  assert.deepEqual(faults(new Map([[name, field]]), []), [
    `${name}: neither carried nor listed as skipped`,
  ]);
  assert.deepEqual(
    faults(new Map(), [{ name: "game.nothing", reason: "made up" }]),
    ["game.nothing: listed as skipped, held by no document"],
  );
});

test("every field of a full document of the current version is carried or listed as skipped", () => {
  // invariant: saved-game-reader
  for (const [kind, document] of Object.entries({
    ...DOCUMENTS,
    ...JOURNEY_DOCUMENTS,
  }))
    assert.equal(
      loadSavedGame(structuredClone(document)).ok,
      true,
      `precondition: ${kind} is a document of the current version`,
    );
  assert.deepEqual(
    SKIPPED.filter((row) => row.branch && !BRANCH_ALLOWED.test(row.name)),
    [],
  );
  assert.deepEqual(faults(observed([...made, ...withJourneys]), SKIPPED), []);
});
