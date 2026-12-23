import assert from "node:assert/strict";
import { test } from "node:test";
import { Scene } from "three";
import {
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../../dist/browser/sim/data/scene-landscape.js";
import { groundPlace } from "../../dist/browser/view/stage-camera.js";
import { spriteOf } from "../../dist/browser/view/scene-sprite.js";
import { addLandscape } from "../../dist/browser/view/stage-landscape.js";
import { addLight } from "../../dist/browser/view/stage-light.js";

// Pictures that exist only for this test: the stage must draw them and no other tree.
const FIRST_TREE = {
  file: "made-tree-first.png",
  width: 10,
  height: 20,
  frames: 1,
};
const SECOND_TREE = {
  file: "made-tree-second.png",
  width: 12,
  height: 30,
  frames: 1,
};
const SNOW = { file: "made-snow.png", width: 8, height: 8, frames: 1 };

/** A landscape of two made-up trees, the nearer one mirrored, and another tile of snow. */
const LANDSCAPE = {
  kind: { ground: SNOW },
  layout: {
    strips: [],
    marks: [],
    things: [
      { picture: SECOND_TREE, x: 200, y: 120, mirrored: true },
      { picture: FIRST_TREE, x: 50, y: 90, mirrored: false },
    ],
    walls: [],
    groundEnd: null,
  },
};

/** The look as the stage reads it, with plain values; only what the landscape and the light take. */
const LOOK = {
  sky: "#102030",
  daylightAbove: { colour: "#ffffff", strength: 1 },
  daylightSide: { colour: "#ffffff", strength: 1 },
  shadowStrength: 0.5,
  firelight: { colour: "#ff8800", strength: 1, smallShare: 0.5 },
  fogStrength: 0.5,
};

/** A picture of the page's set, stood for by an object that names the file it is of. */
function standIn(picture) {
  return { file: picture.file, width: picture.width, height: picture.height };
}

/** The set of pictures the stage is given: the made-up ones and every picture of the forest. */
function pictureSet() {
  const pictures = new Map();
  for (const picture of [
    FIRST_TREE,
    SECOND_TREE,
    SNOW,
    ...Object.values(SCENE_TREE_PICTURES),
    SCENE_SNOW,
  ])
    pictures.set(spriteOf(picture).href, standIn(picture));
  return pictures;
}

/** The meshes of the scene that draw a card of one unit, the trees, in the order the scene holds them. */
function treesOf(scene) {
  const trees = [];
  scene.traverse((object) => {
    if (object.geometry?.type === "PlaneGeometry") trees.push(object);
  });
  return trees;
}

test("the stage plants the two trees it is given, in the order of their lines, and no other tree of the forest", () => {
  const scene = new Scene();
  addLandscape(scene, {
    pictures: pictureSet(),
    look: LOOK,
    landscape: LANDSCAPE,
  });
  const trees = treesOf(scene);
  assert.equal(trees.length, 2);
  // Ordered by line: the first tree stands at line 90, the second at 120.
  assert.equal(trees[0].material.map.image.file, FIRST_TREE.file);
  assert.equal(trees[1].material.map.image.file, SECOND_TREE.file);
});

test("a tree the stage is given mirrored is drawn mirrored, and the other not", () => {
  const scene = new Scene();
  addLandscape(scene, {
    pictures: pictureSet(),
    look: LOOK,
    landscape: LANDSCAPE,
  });
  const [first, second] = treesOf(scene);
  assert.ok(first.scale.x > 0);
  assert.ok(second.scale.x < 0);
});

test("the ground repeats the tile of snow it is given, and no other", () => {
  const scene = new Scene();
  addLandscape(scene, {
    pictures: pictureSet(),
    look: LOOK,
    landscape: LANDSCAPE,
  });
  const ground = [];
  scene.traverse((object) => {
    if (object.geometry?.type === "BufferGeometry") ground.push(object);
  });
  assert.equal(ground.length, 1);
  assert.equal(ground[0].material.map.image.file, SNOW.file);
});

test("the shadows reach the ground of the farthest tree the stage is given, at its left and right ends", () => {
  const scene = new Scene();
  addLight(scene, { look: LOOK, landscape: LANDSCAPE });
  let sun = null;
  scene.traverse((object) => {
    if (object.isDirectionalLight) sun = object;
  });
  assert.ok(sun, "the scene holds a sun");
  const camera = sun.shadow.camera;
  // The farthest tree of the landscape stands on line 90; its ground is seen inside the picture of the shadows.
  for (const x of [0, 336]) {
    const seen = camera.worldToLocal(groundPlace(x, 90).position);
    assert.ok(seen.x >= camera.left && seen.x <= camera.right, `x ${x} across`);
    assert.ok(seen.y >= camera.bottom && seen.y <= camera.top, `x ${x} up`);
  }
});
