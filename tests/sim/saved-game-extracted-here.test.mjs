// The count of the ore extracted on a map in a saved game (D-136, D-213): the strict load reads it as
// the number of made pieces of any counted item, from 1 up to the ores the backpack of the map run
// holds. The numbers are written out by hand.
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadSavedGame, savedGame } from "../../dist/browser/sim/saved-game.js";
import { DOCUMENT } from "./saved-game-fixture.mjs";

/** `DOCUMENT` with three ores in the backpacks of the manual run and of Ola's loop, and `counts`. */
function oreDocument(at, counts, held = 3) {
  const document = structuredClone(DOCUMENT);
  const mapRun = [document.game.run, document.game.loops[2].run][at];
  mapRun.character.backpack.ore = held;
  mapRun.madeHereCounts = counts;
  return document;
}

const load = (document) => loadSavedGame(structuredClone(document));

test("a count of ore from 1 up to the ores of the backpack loads and saves back as it stands", () => {
  // decision: D-213 "The load refuses a document only where it is badly formed"
  for (const counted of [1, 3])
    for (const at of [0, 1]) {
      const document = oreDocument(at, { ore: counted });
      const loaded = load(document);
      assert.equal(loaded.ok, true, `${counted} in run ${at}`);
      assert.deepEqual(savedGame(loaded.state), document);
    }
});

test("a count of ore that the backpack cannot hold is refused", () => {
  // invariant: save-version
  const refused = {
    "more than the backpack holds": oreDocument(0, { ore: 4 }),
    "more than the backpack of a loop holds": oreDocument(1, { ore: 4 }),
    "a count with no ore in the backpack": oreDocument(0, { ore: 1 }, 0),
    "a count of 0": oreDocument(0, { ore: 0 }),
    "a fraction": oreDocument(0, { ore: 1.5 }),
    "a number as text": oreDocument(0, { ore: "1" }),
  };
  for (const [name, document] of Object.entries(refused))
    assert.deepEqual(load(document), { ok: false, reason: "shape" }, name);
});
