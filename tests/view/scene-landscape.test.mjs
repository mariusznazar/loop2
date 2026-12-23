import assert from "node:assert/strict";
import { test } from "node:test";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { ARCHETYPES } from "../../dist/browser/sim/data/archetypes.js";
import { CREATURES } from "../../dist/browser/sim/data/creatures.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import {
  SCENE,
  SCENE_FIRE,
  SCENE_MOMENTS,
  SCENE_PROPS,
} from "../../dist/browser/sim/data/scene.js";
import {
  SCENE_FOREST,
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../../dist/browser/sim/data/scene-landscape.js";
import {
  depthOfLine,
  HORIZON_LINE,
  snowPoint,
  treeSize,
} from "../../dist/browser/view/scene-depth.js";
import { momentOf } from "../../dist/browser/view/scene-moments.js";
import { decodePng } from "./png-pixels.mjs";

const FRAME = { width: 336, height: 152 };
const BOTH = ["perspective", "equal"];
const TALL = [SCENE_TREE_PICTURES.pineTall, SCENE_TREE_PICTURES.pineTall2];

/** The box of a tree in the frame: its foot in the middle of the bottom edge. */
function boxOf(tree, farScale) {
  const { width, height } = treeSize(tree.picture, tree.y, farScale);
  return {
    left: tree.x - width / 2,
    right: tree.x + width / 2,
    top: tree.y - height,
    bottom: tree.y,
  };
}

const overlap = (a, b) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

const named = (tree) => `${tree.picture.file} at ${tree.x},${tree.y}`;

test("the camera: the scale of the ground falls evenly from 1 at line 136 to 0 at the horizon on line 80", () => {
  assert.equal(HORIZON_LINE, 80);
  assert.equal(depthOfLine(136), 240);
  assert.equal(depthOfLine(108), 480);
  assert.equal(depthOfLine(94), 960);
});

// Catches a forest of one scale where the setting asks for perspective, and a wrong factor.
test("a tree has twice its picture in the plane of the characters, less the farther it stands, and at equal scale its picture", () => {
  // decision: D-349 "The scene draws its landscape in perspective, what stands farther away in it smaller"
  const picture = { file: "x.png", width: 28, height: 56, frames: 1 };
  assert.deepEqual(treeSize(picture, 136, "perspective"), {
    width: 56,
    height: 112,
  });
  assert.deepEqual(treeSize(picture, 108, "perspective"), {
    width: 28,
    height: 56,
  });
  assert.deepEqual(treeSize(picture, 94, "perspective"), {
    width: 14,
    height: 28,
  });
  assert.deepEqual(treeSize(picture, 94, "equal"), { width: 28, height: 56 });
  assert.deepEqual(treeSize(picture, 94), { width: 14, height: 28 });
});

// Catches a snow whose pixels do not shrink away from the viewer, or grow about another column.
test("the snow's pattern is the frame itself on the ground line, spreads about the middle column farther away, and is even at equal scale", () => {
  assert.deepEqual(snowPoint(268, 136, "perspective"), { x: 268, y: 136 });
  assert.deepEqual(snowPoint(268, 108, "perspective"), { x: 368, y: -104 });
  assert.deepEqual(snowPoint(68, 108, "perspective"), { x: -32, y: -104 });
  assert.deepEqual(snowPoint(268, 108, "equal"), { x: 268, y: 108 });
});

test("the data name the six pictures of the trees and the tile of snow with the sizes of the files, and every picture stands", () => {
  // decision: D-314 "The background of the scene is a forest in snow, composed from the pictures of the pack Pixel Crawler that the predecessor game, loop, cut out, each tree standing in the scene by itself on a repeated tile of snow."
  assert.equal(Object.keys(SCENE_TREE_PICTURES).length, 6);
  for (const picture of [...Object.values(SCENE_TREE_PICTURES), SCENE_SNOW]) {
    const { width, height } = decodePng(picture.file);
    assert.deepEqual(
      [picture.width, picture.height, picture.frames],
      [width, height, 1],
      picture.file,
    );
  }
  assert.deepEqual(
    new Set(SCENE_FOREST.map((tree) => tree.picture.file)),
    new Set(Object.values(SCENE_TREE_PICTURES).map((p) => p.file)),
  );
  for (const tree of SCENE_FOREST)
    assert.deepEqual(Object.keys(tree).sort(), [
      "mirrored",
      "picture",
      "x",
      "y",
    ]);
});

test("every tree lies whole inside the frame with sky above its crown, at both scales", () => {
  for (const farScale of BOTH)
    for (const tree of SCENE_FOREST) {
      const box = boxOf(tree, farScale);
      assert.ok(
        box.left >= 0 && box.right <= FRAME.width && box.top > 0,
        `${farScale}: ${named(tree)}`,
      );
      assert.ok(box.bottom <= FRAME.height, named(tree));
    }
});

test("every tree stands between the horizon and the ground line, so behind the characters", () => {
  for (const tree of SCENE_FOREST)
    assert.ok(tree.y > 80 && tree.y < 136, named(tree));
});

test("no tree covers a prop or the fire: it stands farther, or their boxes do not touch, at both scales", () => {
  const things = [...Object.values(SCENE_PROPS), SCENE_FIRE];
  for (const farScale of BOTH)
    for (const tree of SCENE_FOREST)
      for (const { picture, place } of things) {
        const box = {
          left: place.x,
          right: place.x + picture.width,
          top: place.y - picture.height,
          bottom: place.y,
        };
        assert.ok(
          tree.y < place.y || !overlap(boxOf(tree, farScale), box),
          `${farScale}: ${named(tree)} over ${picture.file}`,
        );
      }
});

/**
 * The share of the opaque pixels of each tree that no nearer tree hides, sampled at the frame of
 * twice the scene's size. A tree drawn later of one line stands over an earlier one.
 */
function visibleShares(farScale) {
  const k = 2;
  const owner = new Int16Array(FRAME.width * k * FRAME.height * k).fill(-1);
  const own = SCENE_FOREST.map(() => 0);
  const order = SCENE_FOREST.map((tree, id) => [tree, id]).sort(
    (a, b) => a[0].y - b[0].y,
  );
  for (const [tree, id] of order) {
    const { pixels } = decodePng(tree.picture.file);
    const { picture } = tree;
    const box = boxOf(tree, farScale);
    for (let y = 0; y < FRAME.height * k; y++)
      for (let x = 0; x < FRAME.width * k; x++) {
        const u = ((x + 0.5) / k - box.left) / (box.right - box.left);
        const v = ((y + 0.5) / k - box.top) / (box.bottom - box.top);
        if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
        const column = Math.floor(u * picture.width);
        const px = tree.mirrored ? picture.width - 1 - column : column;
        const py = Math.floor(v * picture.height);
        if (pixels[py][px][3] < 128) continue;
        own[id]++;
        owner[y * FRAME.width * k + x] = id;
      }
  }
  const seen = SCENE_FOREST.map(() => 0);
  for (const id of owner) if (id >= 0) seen[id]++;
  return seen.map((count, id) => count / own[id]);
}

// The spec asks for a tenth; the forest keeps a margin above it.
test("of every tree at least a tenth of its opaque pixels is visible, at both scales", () => {
  for (const farScale of BOTH)
    visibleShares(farScale).forEach((share, id) =>
      assert.ok(
        share >= 0.1,
        `${farScale}: ${named(SCENE_FOREST[id])} shows ${share.toFixed(2)}`,
      ),
    );
});

test("the path of every speck lies on the snow of the clearing and touches no box of a tree, at both scales", () => {
  assert.ok(SCENE_MOMENTS.specks.length > 0);
  for (const { x, y, rise } of SCENE_MOMENTS.specks) {
    const path = { left: x, right: x + 1, top: y - rise, bottom: y + 1 };
    assert.ok(
      path.left >= 104 &&
        path.right <= 248 &&
        path.top >= 113 &&
        path.bottom <= 136,
      `speck ${x},${y} rising ${rise} leaves the clearing`,
    );
    for (const farScale of BOTH)
      for (const tree of SCENE_FOREST)
        assert.ok(
          !overlap(path, boxOf(tree, farScale)),
          `${farScale}: speck ${x},${y} passes over ${named(tree)}`,
        );
  }
});

test("the place each plaque comes out of lies in the upper half of the box of a tall pine, at both scales", () => {
  const places = Object.values(SCENE_MOMENTS.discovery.from);
  assert.equal(places.length, 2);
  for (const { x, y } of places)
    for (const farScale of BOTH)
      assert.ok(
        SCENE_FOREST.some((tree) => {
          if (!TALL.includes(tree.picture)) return false;
          const box = boxOf(tree, farScale);
          return (
            x > box.left &&
            x < box.right &&
            y > box.top &&
            y <= (box.top + box.bottom) / 2
          );
        }),
        `${farScale}: ${x},${y} is in no crown of a tall pine`,
      );
});

// The sizes the stylesheet gives the plaque and the badge, in CSS pixels. At the scene's larger size a
// pixel of the scene is two CSS pixels and the plaque is its 24 px icon in a padding of 4 and a frame
// of 2; at the smaller one a pixel is one CSS pixel and the plaque is its 16 px icon in the frame
// alone. The badge is a line of 12 px text, 1.4 high, in a padding of 4 at both, its bottom edge 56 %
// of the mage's frame above that frame's bottom edge.
const SIZES = [
  { cssPixels: 2, plaque: 24 + 2 * 4 + 2 * 2 },
  { cssPixels: 1, plaque: 16 + 2 * 2 },
];
const BADGE_HEIGHT = 12 * 1.4 + 2 * 4;
const BADGE_BOTTOM = 0.56 * 64;

/** Every plaque a discovery can show at once, and one. */
function discoveries() {
  const everything = {
    trees: [],
    conditions: [],
    actions: Object.keys(ACTIONS),
    items: [...Object.keys(ITEMS), "campfire"],
    creatures: Object.keys(CREATURES),
    archetypes: Object.keys(ARCHETYPES),
  };
  const one = {
    ...everything,
    actions: everything.actions.slice(0, 1),
    items: [],
    creatures: [],
    archetypes: [],
  };
  return [one, everything].map(
    (discovery) => momentOf({ discovery }, { minute: 1 }, "discovery").plaques,
  );
}

// The badge stands at the same height wherever the mage stands or walks and its width follows its
// words, so it is taken as wide as the frame: no place of the mage is left out.
test("the plaques of a discovery and the badge do not overlap, at every place the mage stands, at both sizes of the scene", () => {
  const [one, most] = discoveries();
  assert.equal(one.length, 1);
  assert.ok(most.length > SCENE_MOMENTS.discovery.perRow);
  const bottom = SCENE.groundLine - BADGE_BOTTOM;
  for (const { cssPixels, plaque } of SIZES)
    for (const { x, y } of [...one, ...most])
      assert.ok(
        y + plaque / cssPixels / 2 <= bottom - BADGE_HEIGHT / cssPixels,
        `the plaque at ${x},${y} reaches the badge at ${cssPixels} CSS px a pixel`,
      );
});
