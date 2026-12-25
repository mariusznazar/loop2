// How the stage draws a figure of layers as one thing (D-711): the plane its layers stand in, their
// edges and pixels, their shadows and the glow of Otulina under them, and which thing of a scene the
// timeline names as the character. The pictures are made up; every place is written out here, for a
// ground line on row 136 of a frame 336 pixels wide.
import assert from "node:assert/strict";
import { test } from "node:test";
import { Scene, Vector3 } from "three";
import { spriteOf } from "../../dist/browser/view/scene-sprite.js";
import {
  createStageCamera,
  frameCamera,
} from "../../dist/browser/view/stage-camera.js";
import { addThings } from "../../dist/browser/view/stage-things.js";
import {
  characterOf,
  doing,
  sceneOf,
  sent,
  withRun,
} from "./scene-timeline-fixture.mjs";

const BODY = { file: "made-body.png", width: 6, height: 10, frames: 1 };
/** Two cells, each 8 wide and 4 high. */
const ARM = { file: "made-arm.png", width: 8, height: 4, frames: 2 };
const STONE = { file: "made-stone.png", width: 20, height: 20, frames: 1 };
/** Three lines of two cells, each cell 8 wide and 4 high. */
const LINED = {
  file: "made-lined.png",
  width: 8,
  height: 4,
  frames: 2,
  rows: 3,
};

const LOOK = {
  otulinaGlow: { colour: 0xffffff, coreOpacity: 0.5, rimOpacity: 0.2 },
};

const PICTURES = new Map(
  [BODY, ARM, STONE, LINED].map((picture) => [
    spriteOf(picture).href,
    { file: picture.file, width: picture.width, height: picture.height },
  ]),
);

const layer = (picture, x, y, rest = {}) => ({
  picture,
  cell: 0,
  x,
  y,
  turns: 0,
  mirrored: false,
  ...rest,
});

/** A figure whose frame, 16 by 16, has its left edge at `x` and stands on the ground line. */
const figureOf = (layers, place = {}) => ({
  x: 100,
  y: 136,
  faces: "right",
  width: 16,
  height: 16,
  sink: 0,
  layers,
  ...place,
});

const stone = {
  picture: spriteOf(STONE),
  frame: 0,
  x: 10,
  y: 136,
  faces: "right",
  mirrored: false,
  grey: false,
};

/** The meshes that show, from the lowest to the topmost. */
function drawn(shown, pixel = 1, view = undefined) {
  const scene = new Scene();
  const stage = addThings(scene, { pictures: PICTURES, look: LOOK });
  stage.show({ character: null, glow: null, ...shown }, pixel, view);
  const meshes = [];
  scene.traverse((object) => {
    if (object.isMesh && object.visible) meshes.push(object);
  });
  return meshes.sort((one, other) => one.renderOrder - other.renderOrder);
}

/**
 * The place of a card on the frame of a thing that stands on the ground line, where one unit of the
 * world is one pixel of the scene: its left and right edges, its top and bottom rows and its depth.
 */
function placeOf({ position, scale }) {
  const left = position.x + 168 - Math.abs(scale.x) / 2;
  const bottom = 136 - position.y;
  return {
    left,
    right: left + Math.abs(scale.x),
    top: bottom - scale.y,
    bottom,
    depth: position.z,
  };
}

/** The same, with the small move that settles a left edge taken back. */
function rounded(mesh) {
  const { left, right, top, bottom, depth } = placeOf(mesh);
  return [left + 1 / 64, right + 1 / 64, top, bottom, depth];
}

/**
 * What of its picture a card shows at each of its corners, in the order top left, top right, bottom
 * left, bottom right, as shares of the picture from its left edge and its lower edge.
 */
function corners({ geometry, scale }) {
  const at = geometry.getAttribute("position");
  const uv = geometry.getAttribute("uv");
  return Array.from({ length: at.count }, (_, index) => ({
    x: at.getX(index) * scale.x,
    y: at.getY(index) * scale.y,
    uv: [uv.getX(index), uv.getY(index)],
  }))
    .sort((one, other) => other.y - one.y || one.x - other.x)
    .map(({ uv: shown }) => shown);
}

test("the layers of a figure with a raised arm stand in one plane at the line of its feet", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head"
  // The arm ends 9 rows above the feet, as a raised one does.
  const figure = figureOf([layer(ARM, 8, 3), layer(BODY, 4, 6)]);
  const [arm, body] = drawn({ things: [figure] }).map(rounded);
  assert.deepEqual(body, [104, 110, 126, 136, 0]);
  assert.deepEqual(arm, [108, 116, 123, 127, 0]);
});

test("the rows of a figure's frame below its line reach under the feet in the same plane", () => {
  const figure = figureOf([layer(BODY, 0, 6)], { sink: 3 });
  const [body] = drawn({ things: [figure] }).map(rounded);
  assert.deepEqual(body, [100, 106, 129, 139, 0]);
});

test("every layer of a figure throws a shadow", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head"
  const figure = figureOf([layer(ARM, 8, 3), layer(BODY, 4, 6)]);
  assert.deepEqual(
    drawn({ things: [figure] }).map((mesh) => mesh.castShadow),
    [true, true],
  );
});

test("no gap opens between the layers of a figure that stands at no whole pixel", () => {
  // The body's right edge is the arm's left one, and its lower edge the arm's top.
  const figure = figureOf([layer(BODY, 0, 2), layer(ARM, 6, 12)], {
    x: 100.3,
    y: 135.7,
  });
  const [body, arm] = drawn({ things: [figure] }, 1.3).map(placeOf);
  assert.ok(
    Math.abs(body.right - arm.left) < 1e-9,
    `${body.right} ${arm.left}`,
  );
  assert.ok(
    Math.abs(body.bottom - arm.top) < 1e-9,
    `${body.bottom} ${arm.top}`,
  );
});

// Cell 1 of the arm's picture: from half of its width to its end, from its lower edge to its top.
const [L, R, TOP, LOW] = [0.5, 1, 1, 0];

for (const [name, turns, mirrored, size, shown] of [
  [
    "as drawn",
    0,
    false,
    [8, 4],
    [
      [L, TOP],
      [R, TOP],
      [L, LOW],
      [R, LOW],
    ],
  ],
  [
    "mirrored",
    0,
    true,
    [8, 4],
    [
      [R, TOP],
      [L, TOP],
      [R, LOW],
      [L, LOW],
    ],
  ],
  [
    "turned once",
    1,
    false,
    [4, 8],
    [
      [R, TOP],
      [R, LOW],
      [L, TOP],
      [L, LOW],
    ],
  ],
  [
    "turned twice",
    2,
    false,
    [8, 4],
    [
      [R, LOW],
      [L, LOW],
      [R, TOP],
      [L, TOP],
    ],
  ],
  [
    "turned thrice",
    3,
    false,
    [4, 8],
    [
      [L, LOW],
      [L, TOP],
      [R, LOW],
      [R, TOP],
    ],
  ],
  // Mirrored first and turned after.
  [
    "mirrored and turned once",
    1,
    true,
    [4, 8],
    [
      [L, TOP],
      [L, LOW],
      [R, TOP],
      [R, LOW],
    ],
  ],
]) {
  test(`a cell ${name} keeps its size in pixels, each corner of the card showing one of the cell`, () => {
    // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head"
    const figure = figureOf([layer(ARM, 2, 3, { cell: 1, turns, mirrored })]);
    const [card] = drawn({ things: [figure] });
    const { left, right, top, bottom } = placeOf(card);
    assert.deepEqual([right - left, bottom - top], size);
    assert.deepEqual([left + 1 / 64, top], [102, 123]);
    assert.deepEqual(corners(card), shown);
  });
}

// Cell 1 of the arm's picture, a part of it: the card shows the part alone, where it lies in the cell.
// Mirrored first and turned after, so the rows of the cell turn into columns of the card.
const HALF = 0.5;

for (const [name, turns, mirrored, part, place, shown] of [
  [
    "as drawn",
    0,
    false,
    { left: 0, top: 2, width: 8, height: 2 },
    [102, 110, 125, 127],
    [
      [L, HALF],
      [R, HALF],
      [L, LOW],
      [R, LOW],
    ],
  ],
  [
    "mirrored, at the left end of the cell as drawn",
    0,
    true,
    { left: 0, top: 0, width: 2, height: 4 },
    [108, 110, 123, 127],
    [
      [0.625, TOP],
      [L, TOP],
      [0.625, LOW],
      [L, LOW],
    ],
  ],
  [
    "turned once",
    1,
    false,
    { left: 0, top: 2, width: 8, height: 2 },
    [104, 106, 123, 131],
    [
      [R, HALF],
      [R, LOW],
      [L, HALF],
      [L, LOW],
    ],
  ],
  [
    "turned twice",
    2,
    false,
    { left: 0, top: 2, width: 2, height: 2 },
    [108, 110, 123, 125],
    [
      [0.625, LOW],
      [L, LOW],
      [0.625, HALF],
      [L, HALF],
    ],
  ],
  [
    "mirrored and turned thrice",
    3,
    true,
    { left: 0, top: 0, width: 2, height: 1 },
    [105, 106, 129, 131],
    [
      [0.625, 0.75],
      [0.625, TOP],
      [L, 0.75],
      [L, TOP],
    ],
  ],
]) {
  // Catches a card that shows the whole cell, or another part of it, or stands where the whole cell would.
  test(`a piece ${name} shows its own part of the cell at its place`, () => {
    const piece = layer(ARM, 2, 3, { cell: 1, turns, mirrored, part });
    const [card] = drawn({ things: [figureOf([piece])] });
    const { left, right, top, bottom } = placeOf(card);
    assert.deepEqual([left + 1 / 64, right + 1 / 64, top, bottom], place);
    assert.deepEqual(corners(card), shown);
  });
}

// Catches pieces drawn with the geometry of the whole cell, or of the other half.
test("two halves of one cell and the whole cell are three different pictures", () => {
  const half = (top) => ({ left: 0, top, width: 8, height: 2 });
  const [whole, upper, lower] = drawn({
    things: [
      figureOf([
        layer(ARM, 0, 0),
        layer(ARM, 0, 0, { part: half(0) }),
        layer(ARM, 0, 0, { part: half(2) }),
      ]),
    ],
  }).map(corners);
  assert.deepEqual(upper[2], [0, 0.5]);
  assert.deepEqual(lower[0], [0, 0.5]);
  assert.deepEqual(whole[0], [0, 1]);
  assert.deepEqual(whole[2], [0, 0]);
});

// Cell 3 is the second of the middle line, cell 4 the first of the last one.
for (const [name, cell, mirrored, [left, right, top, low]] of [
  ["on the middle line", 3, false, [0.5, 1, 2 / 3, 1 / 3]],
  ["on the last line", 4, false, [0, 0.5, 1 / 3, 0]],
  ["on the middle line, mirrored", 3, true, [1, 0.5, 2 / 3, 1 / 3]],
]) {
  test(`a cell ${name} of a picture of several lines shows that line`, () => {
    const figure = figureOf([layer(LINED, 2, 3, { cell, mirrored })]);
    const shown = corners(drawn({ things: [figure] })[0]).flat();
    const expected = [left, top, right, top, left, low, right, low];
    assert.equal(shown.length, expected.length);
    for (const [at, value] of shown.entries())
      assert.ok(Math.abs(value - expected[at]) < 1e-6, `${shown}`);
  });
}

/** The share of grey the material's shader gets. */
function greyShareOf({ material }) {
  const shader = {
    vertexShader: "#include <fog_vertex>\n",
    fragmentShader: "void main() {\n#include <map_fragment>\n}",
    uniforms: {},
  };
  material.onBeforeCompile(shader);
  return shader.uniforms.greyShare.value;
}

test("a grey figure is grey in the cards of every layer, and a figure in colour in none", () => {
  // decision: D-322 "In the three moments in which time stands still, a discovery, a death and a completion, the scene plays an effect once"
  const layers = [layer(ARM, 8, 3), layer(BODY, 4, 6)];
  const grey = figureOf(layers, { grey: true });
  const colour = figureOf(layers, { x: 200, grey: false });
  assert.deepEqual(
    drawn({ things: [grey, colour] }).map(greyShareOf),
    [1, 1, 0, 0],
  );
});

test("the glow lies right under the thing named as the character, under all its layers", () => {
  // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype, moved by whole pixels and turned by quarter turns alone, and the figure is one for its shadow, for the glow of Otulina and for the badge over its head"
  const character = figureOf([layer(ARM, 8, 3), layer(BODY, 4, 6)]);
  const meshes = drawn({
    things: [stone, character, figureOf([layer(BODY, 0, 6)], { x: 200 })],
    character,
    glow: { x: 90, y: 148, width: 51, height: 56, lying: false },
  });
  assert.deepEqual(
    meshes.map((mesh) =>
      mesh.material.map.isDataTexture ? "glow" : mesh.material.map.image.file,
    ),
    [
      "made-stone.png",
      "glow",
      "made-arm.png",
      "made-body.png",
      "made-body.png",
    ],
  );
});

test("the glow lies under a character of one picture, whatever its address", () => {
  const character = { ...stone, x: 100 };
  const meshes = drawn({
    things: [character, stone],
    character,
    glow: { x: 90, y: 148, width: 51, height: 56, lying: false },
  });
  assert.equal(meshes[0].material.map.isDataTexture, true);
});

// The closer view against the right side of the scene: 336 / 1.28 by 152 / 1.28 pixels.
const CLOSE = { x: 73.5, y: 33.25, width: 262.5, height: 118.75 };

/** The edges of a card on a canvas of 672 × 304 pixels, as the camera that looks at the view sees them. */
function onCanvas(mesh, view) {
  const camera = createStageCamera();
  if (view !== undefined) frameCamera(camera, view);
  camera.updateMatrixWorld();
  const at = (x, y) => {
    const { position, scale } = mesh;
    const corner = new Vector3(
      position.x + x * scale.x,
      position.y + y * scale.y,
      position.z,
    ).project(camera);
    return [(corner.x + 1) * 336, (1 - corner.y) * 152];
  };
  const [left, top] = at(-0.5, 1);
  const [right, bottom] = at(0.5, 0);
  return { left, right, top, bottom };
}

const isNear = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-3, `${actual} ${expected}`);

// Catches a camera that shows another part than the one asked for, and a figure rounded to whole pixels
// of the usual view, which lies between two pixels of the closer one.
test("seen through the closer view a figure's card is enlarged and lies on whole pixels of the canvas", () => {
  const figure = figureOf([layer(BODY, 0, 6)]);
  const [card] = drawn({ things: [figure] }, 2, CLOSE);
  const { left, right, top, bottom } = onCanvas(card, CLOSE);
  // The feet's left end is (100 - 73.5) * 2.56 = 67.84 and (136 - 33.25) * 2.56 = 263.04 on the canvas.
  // The card is 6 × 10 pixels of the scene, 2.56 of the canvas each, and its left edge is settled by
  // 1/64 of a pixel of the scene, 0.04 of the canvas.
  isNear(left, 68 - 0.04);
  isNear(bottom, 263);
  isNear(right, 68 - 0.04 + 15.36);
  isNear(top, 263 - 25.6);
});

test("a camera given the whole frame again shows it as one given no view", () => {
  const [card] = drawn({ things: [figureOf([layer(BODY, 0, 6)])] }, 2);
  const whole = { x: 0, y: 0, width: 336, height: 152 };
  for (const view of [undefined, whole]) {
    const { left, bottom } = onCanvas(card, view);
    isNear(left, 200 - 1 / 32);
    isNear(bottom, 272);
  }
});

// --- the character the timeline names --------------------------------------------------------------

test("the timeline names the character, standing, in a fight and dead", () => {
  const COMBAT = { creatureId: "wolf", attackMinute: 181, resolveMinute: 186 };
  const fighting = withRun(sent(), {
    current: null,
    minute: 181,
    activeCombat: COMBAT,
    lastCombat: { ...COMBAT, result: null },
  });
  const explore = doing({ kind: "explore" });
  const dead = sceneOf(explore).read(
    0,
    doing({ kind: "explore" }, { death: { minute: 4, cause: "cold" } }),
  );
  for (const [name, scene] of [
    ["standing", sceneOf(explore)],
    ["fighting", sceneOf(fighting)],
    ["dead", dead],
  ]) {
    const shown = scene.at(0);
    assert.ok(characterOf(shown), name);
    assert.equal(shown.character, characterOf(shown), name);
  }
});
