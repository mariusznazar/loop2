import assert from "node:assert/strict";
import { test } from "node:test";
import {
  EXPLORING,
  GATHERING,
  TYPICAL,
  worstOf,
} from "./journey-size-fixture.mjs";
import { DOCUMENT, JOURNEY } from "./saved-game-fixture.mjs";
import { JOURNEY_DOCUMENTS } from "./saved-game-documents.mjs";

const LIMIT = 16384;
/** The server keeps a game of at most 64 KiB as its text and a larger one packed (D-1700); these stay 8 KiB below. */
const SAVE_LIMIT = 57344;

test("the saved world of a journey of 1800 minutes stays within 16 KB", (t) => {
  const [exploring, gathering, typical] = [EXPLORING, GATHERING, TYPICAL].map(
    (journey) => worstOf(journey, 1800).size,
  );
  t.diagnostic(
    `saved bytes: exploring ${exploring}, gathering ${gathering}, typical ${typical}`,
  );
  // Preconditions: the saved form holds the hundreds of tiles such a journey reveals.
  assert.ok(exploring > 4000 && gathering > 4000);
  assert.ok(exploring <= LIMIT, `exploring ${exploring}`);
  assert.ok(gathering <= LIMIT, `gathering ${gathering}`);
});

/**
 * The bytes of the whole save of `DOCUMENT` beside the journey in `world`, whose copy, with the unsaved
 * changes of the manual map run, is the largest one a full document of the tests holds.
 */
function saveWith(world) {
  const { copy, ruleCounts } =
    JOURNEY_DOCUMENTS["a journey going on with unsaved changes of its copy"]
      .game.journey;
  const journey = { ...JOURNEY, seed: world.seed, world, copy, ruleCounts };
  const document = { ...DOCUMENT, game: { ...DOCUMENT.game, journey } };
  return Buffer.byteLength(JSON.stringify(document));
}

test("the whole save with the worst journey of 1800 minutes and with a typical one of 3600 stays within 56 KB", (t) => {
  const exploring = saveWith(worstOf(EXPLORING, 1800).world);
  const gathering = saveWith(worstOf(GATHERING, 1800).world);
  const typical = saveWith(worstOf(TYPICAL, 3600).world);
  const without = Buffer.byteLength(JSON.stringify(DOCUMENT));
  t.diagnostic(
    `saved bytes: no journey ${without}, exploring ${exploring}, gathering ${gathering}, typical of 3600 minutes ${typical}`,
  );
  for (const [name, size] of Object.entries({ exploring, gathering, typical }))
    assert.ok(size <= SAVE_LIMIT, `${name} ${size}`);
});
