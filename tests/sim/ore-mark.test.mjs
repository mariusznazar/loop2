// The mark of a map on which things made of a material taken by extraction do not count, read from the
// composed maps, so that a rung is seen with what it takes from its opener. The maps are written out here.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";

// Catches a map that lost the mark or gained it, and a rung that no longer takes it from its opener.
// decision: D-438 "These count on every map measured with the mage save those whose data say that they do not: Las — wataha, Las — matecznik, Las — jar, Martwa strefa and every rung that grows from them say so, and no other map does."
test("Las — wataha, Las — matecznik, Las — jar, Martwa strefa and their rungs say that things of ore do not count there, and no other map does", () => {
  const marked = Object.keys(MAPS).filter((id) =>
    Object.hasOwn(MAPS[id], "withoutOreThings"),
  );
  assert.deepEqual(marked.sort(), [
    "deadZone",
    "deadZone2",
    "deadZone3",
    "forestLair",
    "forestPack",
    "forestPack2",
    "forestPack3",
    "forestRavine",
    "forestRavine2",
    "forestRavine3",
  ]);
  for (const id of marked) assert.equal(MAPS[id].withoutOreThings, true, id);
});
