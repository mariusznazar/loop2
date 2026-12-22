// The load of the archetypes the Understanding holds (D-206, D-213, D-403): a document whose
// Understanding names no archetype cannot go on, and a document whose character has an archetype its
// own Understanding does not know disagrees with itself. Expectations are written out here; the
// refusals are the ones foundations/decisions.md (D-213, D-206) and guidelines/coding-saved-game.md give.
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  createCharacter,
  newGame,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { newKnowingGame } from "./understanding-fixture.mjs";

/** The moment the saved game is written, a safe integer as the browser gives one. */
const SAVED_AT_MS = 1_700_000_000_000;

/**
 * A saved document of the current version: a game that knows every list of the data and holds one
 * character named Jan, whose archetype and the archetypes of its Understanding are given here.
 */
function documentWith(understandingArchetypes, characterArchetype) {
  const { state } = createCharacter(newKnowingGame(), "Jan");
  const document = savedGame(withSaveTime(state, SAVED_AT_MS));
  document.game.understanding.archetypes = understandingArchetypes;
  document.game.team.characters[0].archetypeId = characterArchetype;
  return document;
}

/**
 * A saved document of the current version whose team has no character: a new game, which holds no
 * character, with the archetypes of its Understanding given here.
 */
function documentWithoutCharacters(understandingArchetypes) {
  const document = savedGame(withSaveTime(newGame(), SAVED_AT_MS));
  document.game.understanding.archetypes = understandingArchetypes;
  return document;
}

/** A refusal of the load with its reason, and no throw. */
function assertRefused(name, document, reason) {
  let result;
  assert.doesNotThrow(() => {
    result = loadSavedGame(document);
  }, `${name}: the load threw`);
  assert.deepEqual(result, { ok: false, reason }, name);
}

// invariant: save-version
test("a document whose Understanding holds no archetype is refused as shape, the game being unable to go on", () => {
  // decision: D-213 "The one exception is the refusal of a game state in which the game cannot go on, today only the Understanding without „Zawsze” and „Eksploruj” (D-403) and the Understanding without any archetype"
  // decision: D-206 "A saved game state whose character names an archetype missing from the data is also discarded whole"
  assertRefused(
    "no archetype in the Understanding, the character a mage",
    documentWith([], "elementalMage"),
    "shape",
  );
  assertRefused(
    "no archetype in the Understanding, the character a craftsman",
    documentWith([], "craftsman"),
    "shape",
  );
  assertRefused(
    "no archetype in the Understanding, no character at all",
    documentWithoutCharacters([]),
    "shape",
  );
});

// invariant: save-version
test("a document whose Understanding knows the craftsman alone, or a list that does not start with the mage, loads as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed — a key missing, foreign or not its own, a number of a wrong type or out of its range, an identifier the game's data do not hold, a reference the simulation follows that leads nowhere, a hole in a list, or a count of pieces other than the pieces in the places they stand in — and it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing"
  const emptyTeam = loadSavedGame(documentWithoutCharacters(["craftsman"]));
  assert.equal(emptyTeam.ok, true, "a team without characters loads");
  const alone = documentWith(["craftsman"], "craftsman");
  const result = loadSavedGame(alone);
  assert.equal(result.ok, true, "the craftsman alone loads");
  assert.deepEqual(result.state.understanding.archetypes, ["craftsman"]);
  assert.equal(result.state.team.characters[0].archetypeId, "craftsman");
  const reordered = loadSavedGame(
    documentWith(["craftsman", "elementalMage"], "craftsman"),
  );
  assert.equal(
    reordered.ok,
    true,
    "a list that does not start with the mage loads",
  );
  assert.deepEqual(reordered.state.understanding.archetypes, [
    "craftsman",
    "elementalMage",
  ]);
});

// invariant: save-version
test("a character whose archetype the document's Understanding does not know is refused as shape", () => {
  // decision: D-213 "The agreement of fields of the same document with each other that reads no game data belongs to the build of the document, and a document whose fields disagree so is refused"
  // decision: D-206 "A saved game state whose character names an archetype missing from the data is also discarded whole"
  assertRefused(
    "the craftsman character, the Understanding knows the mage alone",
    documentWith(["elementalMage"], "craftsman"),
    "shape",
  );
  assertRefused(
    "the mage character, the Understanding knows the craftsman alone",
    documentWith(["craftsman"], "elementalMage"),
    "shape",
  );
});

// invariant: save-version
test("an archetype named twice or missing from the data in the Understanding is refused as shape", () => {
  // decision: D-206 "A saved game state whose character names an archetype missing from the data is also discarded whole"
  // decision: D-213 "The load refuses a document only where it is badly formed — a key missing, foreign or not its own, a number of a wrong type or out of its range, an identifier the game's data do not hold, a reference the simulation follows that leads nowhere, a hole in a list, or a count of pieces other than the pieces in the places they stand in — and it loads as it stands a well-formed game state that today's rules and data of the game would not make, trimming and repairing nothing"
  assertRefused(
    "the craftsman named twice",
    documentWith(["craftsman", "craftsman"], "craftsman"),
    "shape",
  );
  assertRefused(
    "an archetype the data lack in the Understanding",
    documentWith(["craftsman", "hunter"], "craftsman"),
    "shape",
  );
});

// invariant: save-version
test("a character whose archetype the data lack is refused as archetype, before the Understanding is read", () => {
  // decision: D-206 "A saved game state whose character names an archetype missing from the data is also discarded whole"
  assertRefused(
    "a character of an archetype the data lack",
    documentWith(["craftsman"], "hunter"),
    "archetype",
  );
});

// invariant: save-version
test("a document of version 24, the version before the current one, is refused as version", () => {
  // decision: D-206 "The game discards a saved game state of any other version, loading none of it as a game, and starts the player anew"
  // The small document of the previous version (guidelines/coding-saved-game.md, "Wersja podnoszona razem z kształtem").
  const previous = { version: 24, game: { programs: [] } };
  assertRefused("version 24", previous, "version");
});
