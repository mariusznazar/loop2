// The stock of a take list against the room of the chest of the instrument (D-477, D-64): the chest counts
// places, so a list of few pieces can take more than it has. Only the carcasses of the data take more
// than one place, so the case lays 5 places on another thing.
import assert from "node:assert/strict";
import { test } from "node:test";
import { stockFor } from "../../balance/stock.mjs";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import { emptyProgram } from "../../dist/browser/sim/programs.js";

test("a take list that takes more places than the chest has is given up with no run", (t) => {
  ITEMS.wolfHide.places = 5;
  t.after(() => delete ITEMS.wolfHide.places);
  const stock = stockFor({
    take: [{ item: "wolfHide", count: 13 }],
    candidates: [{ mapId: "forest", program: emptyProgram() }],
    practice: {},
    maxRuns: 0,
  });
  assert.equal(stock.complete, false);
  assert.equal(stock.mapId, null);
});
