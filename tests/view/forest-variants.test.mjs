// The three forests of the game's own that wait for the human's choice (D-601): each has all the trees
// of the forest and keeps the rules of a layout where the present trees stand. The change that brings
// the chosen one into the game removes the variants and this file.
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  SCENE_KINDS,
  SCENE_LAYOUTS,
} from "../../dist/browser/sim/data/scene-landscape.js";
import { layoutFaults } from "./layout-rules.mjs";
import { decodePng } from "./png-pixels.mjs";

const LABELS = ["a", "b", "c"];
const TREES = [
  "pineLow",
  "pineLow2",
  "pineTall",
  "pineTall2",
  "saplingSnow",
  "treeSnow",
];

/** The place of a variant as seen from the game's sprites, where the pictures of a layout are read. */
const placeOf = (label) => `../sprite-variants/landscapes/forest/${label}`;

function filesOf(label) {
  const folder = fileURLToPath(
    new URL(`../../assets/sprites/${placeOf(label)}/`, import.meta.url),
  );
  return existsSync(folder) ? readdirSync(folder).sort() : [];
}

/** The forest with the trees of a variant, on the feet of the present ones. */
function forestOf(label) {
  const pictures = Object.fromEntries(
    TREES.map((key) => {
      const file = `${placeOf(label)}/${key}.png`;
      const { width, height } = decodePng(file);
      return [key, { file, width, height, frames: 1 }];
    }),
  );
  const present = Object.entries(SCENE_KINDS.forest.pictures);
  const things = SCENE_LAYOUTS.forest1.things.map((tree) => {
    const [key] = present.find(([, picture]) => picture === tree.picture);
    return { ...tree, picture: pictures[key] };
  });
  return {
    kind: { ...SCENE_KINDS.forest, pictures },
    layout: { ...SCENE_LAYOUTS.forest1, things },
  };
}

for (const label of LABELS) {
  test(`the variant ${label} of the forest has a picture of every tree`, () => {
    assert.deepEqual(
      filesOf(label),
      TREES.map((key) => `${key}.png`),
    );
  });

  test(`the variant ${label} keeps the rules of a layout on the feet of the present trees`, () => {
    assert.notDeepEqual(filesOf(label), [], "the variant has no pictures");
    const { kind, layout } = forestOf(label);
    assert.deepEqual(layoutFaults(layout, kind), []);
  });
}

test("no tree of a variant is a picture of the present forest or of another variant", () => {
  const files = [
    ...Object.values(SCENE_KINDS.forest.pictures).map(({ file }) => file),
    ...LABELS.flatMap((label) =>
      filesOf(label).map((name) => `${placeOf(label)}/${name}`),
    ),
  ];
  assert.equal(files.length, (LABELS.length + 1) * TREES.length);
  const drawings = files.map((file) => JSON.stringify(decodePng(file).pixels));
  assert.equal(new Set(drawings).size, files.length);
});
