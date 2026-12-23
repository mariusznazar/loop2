// The unit that finds the landscape of a map: the kind and the layout the data give it, and the
// forest for a map whose kind has none yet.
import assert from "node:assert/strict";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import {
  SCENE_KINDS,
  SCENE_LAYOUTS,
} from "../../dist/browser/sim/data/scene-landscape.js";
import { mapLandscape } from "../../dist/browser/view/map-landscape.js";

/** Tables made up so that a case does not depend on which kinds are drawn. */
function madeUpTables() {
  return {
    kinds: { forest: { name: "Las" }, ravine: { name: "Jar" } },
    layouts: { forest1: { kind: "forest" }, ravine2: { kind: "ravine" } },
  };
}

test("a map is shown in the kind and the layout the data give it", () => {
  const tables = madeUpTables();
  const found = mapLandscape({ kind: "ravine", layout: "ravine2" }, tables);
  assert.equal(found.kind, tables.kinds.ravine);
  assert.equal(found.layout, tables.layouts.ravine2);
});

test("a map whose kind has no landscape in the data is shown in the landscape of the forest", () => {
  const tables = madeUpTables();
  const found = mapLandscape({ kind: "ridge", layout: "ridge1" }, tables);
  assert.equal(found.kind, tables.kinds.forest);
  assert.equal(found.layout, tables.layouts.forest1);
});

test("a map of a drawn kind whose layout the data lack is refused, not shown as the forest", () => {
  assert.throws(() =>
    mapLandscape({ kind: "ravine", layout: "ravine1" }, madeUpTables()),
  );
});

test("the landscapes come from the tables of the game where none are given", () => {
  const found = mapLandscape(MAPS.forest);
  assert.equal(found.kind, SCENE_KINDS.forest);
  assert.equal(found.layout, SCENE_LAYOUTS.forest1);
  for (const map of Object.values(MAPS)) assert.ok(mapLandscape(map).layout);
});
