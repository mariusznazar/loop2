import assert from "node:assert/strict";
import { test } from "node:test";
import { Color, Scene, ShaderLib, Vector3 } from "three";
import {
  SCENE_LAYOUTS,
  SCENE_SNOW,
  SCENE_TREE_PICTURES,
} from "../../dist/browser/sim/data/scene-landscape.js";
import {
  createStageCamera,
  groundPlace,
} from "../../dist/browser/view/stage-camera.js";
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
  haze: 0,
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

const made = (file, width, height) => ({
  file: `made-${file}.png`,
  width,
  height,
  frames: 1,
});
const PEAKS = made("peaks", 60, 20);
const SLOPE = made("slope", 80, 10);
const STREAM = made("stream", 40, 30);
const TRACKS = made("tracks", 16, 6);
const ROCK = made("rock", 28, 56);
const LEFT_WALL = made("left-wall", 40, 100);
const RIGHT_WALL = made("right-wall", 30, 90);

/** A layout with every part, each listed nearest first, and a rock on the line of the left wall. */
const EVERY_PART = {
  strips: [
    { picture: SLOPE, x: 200, y: 90, mirrored: true },
    { picture: PEAKS, x: 150, y: 80, mirrored: false },
  ],
  marks: [
    { picture: STREAM, x: 268, near: 136, far: 94, mirrored: false },
    { picture: TRACKS, x: 100, near: 108, far: 94, mirrored: true },
  ],
  things: [
    { picture: ROCK, x: 200, y: 120, mirrored: true },
    { picture: ROCK, x: 100, y: 94, mirrored: false },
  ],
  walls: [
    { picture: LEFT_WALL, side: "left", y: 120, mirrored: false },
    { picture: RIGHT_WALL, side: "right", y: 110, mirrored: true },
  ],
  groundEnd: 88,
};

/** The scene with a landscape, its meshes in the order they are drawn, and the call that gives all back. */
function landscapeOf(layout, farScale, look = LOOK) {
  const scene = new Scene();
  const elements = [layout.strips, layout.marks, layout.things, layout.walls];
  const pictures = new Map(
    [SNOW, ...elements.flat().map(({ picture }) => picture)].map((picture) => [
      spriteOf(picture).href,
      standIn(picture),
    ]),
  );
  const landscape = { kind: { ground: SNOW }, layout };
  const parts = { pictures, look, landscape };
  const release = addLandscape(scene, parts, farScale);
  scene.updateMatrixWorld(true);
  const meshes = [];
  scene.traverse((object) => {
    if (object.isMesh) meshes.push(object);
  });
  meshes.sort((a, b) => a.renderOrder - b.renderOrder);
  return { scene, meshes, release };
}

const fileOf = (mesh) => mesh.material.map.image.file;

/** The corners of a mesh as the camera sees them, in the pixels of the frame, with the point of the picture at each. */
function cornersOf(mesh) {
  const camera = createStageCamera();
  camera.updateMatrixWorld();
  const { position, uv } = mesh.geometry.attributes;
  return Array.from({ length: position.count }, (_, index) => {
    const seen = new Vector3()
      .fromBufferAttribute(position, index)
      .applyMatrix4(mesh.matrixWorld)
      .project(camera);
    return {
      x: ((seen.x + 1) * 336) / 2,
      y: ((1 - seen.y) * 152) / 2,
      across: uv.getX(index),
      up: uv.getY(index),
    };
  });
}

// A picture stands 1/64 of a pixel to the left of its place.
const near = (actual, expected, of) =>
  assert.ok(
    Math.abs(actual - expected) < 0.02,
    `${of}: ${actual}, not ${expected}`,
  );

/** That the corners given bound the box: its left, top, right and bottom edge. */
function assertBox(corners, box, of) {
  const xs = corners.map(({ x }) => x);
  const ys = corners.map(({ y }) => y);
  const edges = [
    Math.min(...xs),
    Math.min(...ys),
    Math.max(...xs),
    Math.max(...ys),
  ];
  edges.forEach((edge, index) =>
    near(edge, box[index], `${of}, edge ${index}`),
  );
}

// Catches a part left out, and one drawn over what should cover it.
test("the stage draws the far strips, the ground, the marks on it, then things and walls together, each from the farthest line, over the sky", () => {
  const { scene, meshes } = landscapeOf(EVERY_PART);
  assert.equal(scene.background.getHexString(), "102030");
  assert.deepEqual(meshes.map(fileOf), [
    "made-peaks.png",
    "made-slope.png",
    "made-snow.png",
    "made-tracks.png",
    "made-stream.png",
    "made-rock.png",
    "made-right-wall.png",
    // On one line the things come before the walls.
    "made-rock.png",
    "made-left-wall.png",
  ]);
});

// The scales of the lines 120 and 94 are 40/56 and 14/56, and a thing has twice its picture at the scale 1.
for (const [farScale, farRock, nearRock] of [
  ["perspective", [93, 66, 107, 94], [180, 40, 220, 120]],
  ["equal", [86, 38, 114, 94], [186, 64, 214, 120]],
])
  test(`every strip, thing and wall is drawn whole in its place at the far scale ${farScale}`, () => {
    // decision: D-622 "An element names its picture and its place and holds no size, since the one place in the code that gives the scene its perspective (D-349) gives every size, and a landscape stays whole where that place gives all its things one scale."
    const { meshes } = landscapeOf(EVERY_PART, farScale);
    const [peaks, slope, , , , far, rightWall, close, leftWall] = meshes;
    for (const [mesh, box, mirrored] of [
      [peaks, [120, 60, 180, 80], false],
      [slope, [160, 80, 240, 90], true],
      [far, farRock, false],
      [rightWall, [306, 20, 336, 110], true],
      [close, nearRock, true],
      [leftWall, [0, 20, 40, 120], false],
    ]) {
      const corners = cornersOf(mesh);
      assertBox(corners, box, fileOf(mesh));
      for (const { x, y, across, up } of corners) {
        const atLeft = x < (box[0] + box[2]) / 2;
        assert.equal(
          across,
          atLeft === mirrored ? 1 : 0,
          `${fileOf(mesh)} across`,
        );
        assert.equal(
          up,
          y < (box[1] + box[3]) / 2 ? 1 : 0,
          `${fileOf(mesh)} up`,
        );
      }
    }
  });

// The edges of a mark and the share of its picture under them, line by line: the stream, then the tracks.
for (const [farScale, stream, tracks] of [
  [
    "perspective",
    { 136: [248, 288, 0], 108: [208, 228, 1 / 3], 94: [188, 198, 1] },
    { 108: [96, 104, 0], 94: [132, 136, 1] },
  ],
  [
    "equal",
    { 136: [248, 288, 0], 115: [248, 288, 0.5], 94: [248, 288, 1] },
    { 108: [92, 108, 0], 101: [92, 108, 0.5], 94: [92, 108, 1] },
  ],
])
  test(`a mark lies whole on the ground between its two lines at the far scale ${farScale}`, () => {
    // decision: D-622 "An element names its picture and its place and holds no size, since the one place in the code that gives the scene its perspective (D-349) gives every size, and a landscape stays whole where that place gives all its things one scale."
    const { meshes } = landscapeOf(EVERY_PART, farScale);
    for (const [mesh, lines, mirrored] of [
      [meshes[4], stream, false],
      [meshes[3], tracks, true],
    ]) {
      const corners = cornersOf(mesh);
      const ys = corners.map(({ y }) => y);
      const ends = Object.keys(lines).map(Number);
      near(Math.min(...ys), Math.min(...ends), "the far line");
      near(Math.max(...ys), Math.max(...ends), "the near line");
      for (const [line, [left, right, up]] of Object.entries(lines)) {
        const row = corners.filter(({ y }) => Math.abs(y - line) < 0.02);
        assertBox(row, [left, line, right, line], `line ${line}`);
        for (const corner of row) {
          near(corner.up, up, `line ${line} up`);
          const share = (corner.x - left) / (right - left);
          near(
            corner.across,
            mirrored ? 1 - share : share,
            `line ${line} across`,
          );
        }
      }
    }
  });

// Between the corners the card spreads a picture as it lies in the world, which at equal scale is not how it
// lies in the frame; so there every pixel of the mark has corners of its own.
test("at equal scale a mark has a corner at each pixel of its picture", () => {
  const { meshes } = landscapeOf(EVERY_PART, "equal");
  const row = cornersOf(meshes[4]).filter(({ y }) => Math.abs(y - 115) < 0.02);
  assert.equal(row.length, 41);
});

test("the ground reaches from the lower edge of the frame up to its end, or to the horizon where the layout gives none", () => {
  for (const [groundEnd, top] of [
    [88, 88],
    [null, 80],
  ]) {
    const { meshes } = landscapeOf({ ...EVERY_PART, groundEnd });
    assertBox(cornersOf(meshes[2]), [0, top, 336, 152], `the end ${groundEnd}`);
  }
});

// Catches a distant treeline hidden by the fog or shaded by a near tree, and a mark that shines in a shadow.
test("strips stand outside shadows and fog, things and walls throw shadows, the ground and its marks take them", () => {
  const { meshes } = landscapeOf(EVERY_PART);
  const strip = { throws: false, takes: false, fog: false };
  const flat = { throws: false, takes: true, fog: true };
  const standing = { throws: true, takes: false, fog: true };
  assert.deepEqual(
    meshes.map(({ castShadow, receiveShadow, material }) => ({
      throws: castShadow,
      takes: receiveShadow,
      fog: material.fog,
    })),
    [strip, strip, flat, flat, flat, standing, standing, standing, standing],
  );
});

/** The colour a material shows of a picture's colour in white light: its own share and what it adds. */
const shownBy = ({ color, emissive, emissiveIntensity }, picture) =>
  new Color(picture)
    .multiply(color)
    .add(emissive.clone().multiplyScalar(emissiveIntensity));

// Catches a haze laid over the near things too, and one that dims a strip and gives it no colour of the sky.
test("the haze of a weather gives a far strip its share of the colour of the sky, and nothing else of the landscape", () => {
  const look = { ...LOOK, sky: "#ffffff", haze: 0.25 };
  const { meshes } = landscapeOf(EVERY_PART, undefined, look);
  meshes.forEach(({ material }, at) => {
    const [black, white] = ["#000000", "#ffffff"].map((picture) =>
      shownBy(material, picture),
    );
    // A strip black by itself shows a quarter of the white sky, and one as white as the sky stays white.
    assert.equal(black.r, at < 2 ? 0.25 : 0);
    assert.equal(white.r, 1);
  });
});

/** The shader of a mesh of the landscape, as its material changes that of the installed library. */
function shaderOf(mesh) {
  const { vertexShader, fragmentShader } = ShaderLib.lambert;
  const shader = { vertexShader, fragmentShader, uniforms: {} };
  mesh.material.onBeforeCompile(shader);
  return shader;
}

/** The most of the colour of the sky a mesh of the ground takes, by its shader: all of it where nothing holds the fog back. */
function mostFogOf(mesh) {
  const { fragmentShader, uniforms } = shaderOf(mesh);
  const heldBack =
    /#include <fog_fragment>[^#]*mix\( unfogged, fogColor, min\( fogFactor, mostFog \) \)/;
  return heldBack.test(fragmentShader) ? uniforms.mostFog.value : 1;
}

// Catches a treeline that hangs over a band of plain sky, since the fog hides the ground under it whole
// while the strip has none of its own.
test("in any weather the ground and its marks take no more of the sky than the foot of a far strip, and in clear weather most of their colour stays", () => {
  const files = [SNOW, STREAM, TRACKS].map(({ file }) => file);
  for (const [haze, share] of [
    [0, 0.35],
    [0.05, 0.35],
    [0.2, 0.8],
    [0.5, 1],
  ]) {
    const { meshes } = landscapeOf(EVERY_PART, "perspective", {
      ...LOOK,
      haze,
    });
    const flat = meshes.filter((mesh) => files.includes(fileOf(mesh)));
    assert.equal(flat.length, 3);
    for (const mesh of flat)
      near(mostFogOf(mesh), share, `${fileOf(mesh)} at haze ${haze}`);
    const strip = meshes.find((mesh) => fileOf(mesh) === PEAKS.file);
    near(shaderOf(strip).uniforms.footHaze.value, share, "the strip");
  }
});

// Catches the far wall of a ravine whose foot the mist takes whole, so that its top hangs in the sky.
test("a layout bounds how much of the sky the foot of its strips, the ground and what stands before them take, and only two ravines and one lair do", () => {
  const shares = [0, 0.1, 0.5].map((haze) => {
    const { meshes } = landscapeOf(
      { ...EVERY_PART, mostFootHaze: 0.5 },
      "perspective",
      { ...LOOK, haze },
    );
    // Two strips come first, then the ground and its two marks, then what stands.
    const [strip, , ...others] = meshes;
    const taken = new Set(others.map(mostFogOf));
    return [shaderOf(strip).uniforms.footHaze.value, ...taken];
  });
  assert.deepEqual(shares, [
    [0.35, 0.35],
    [0.4, 0.4],
    [0.5, 0.5],
  ]);
  const { meshes } = landscapeOf(EVERY_PART);
  for (const mesh of meshes.slice(5)) assert.equal(mostFogOf(mesh), 1);

  const bounded = Object.entries(SCENE_LAYOUTS).filter(
    ([, { mostFootHaze }]) => mostFootHaze !== undefined,
  );
  assert.deepEqual(bounded.map(([id]) => id).toSorted(), [
    "lair3",
    "ravine1",
    "ravine3",
  ]);
  for (const [id, { mostFootHaze }] of bounded)
    assert.ok(mostFootHaze < 1, `${id} keeps some of its own colour`);
});

test("with no far strip the fog hides the far ground whole, as in the forest", () => {
  const { meshes } = landscapeOf({ ...EVERY_PART, strips: [] }, "perspective");
  const ground = meshes.find((mesh) => fileOf(mesh) === SNOW.file);
  assert.equal(mostFogOf(ground), 1);
});

test("every upright picture takes the light of the ground under it", () => {
  const { meshes } = landscapeOf(EVERY_PART);
  for (const mesh of [...meshes.slice(0, 2), ...meshes.slice(5)]) {
    assert.match(shaderOf(mesh).vertexShader, /litPlace/, fileOf(mesh));
  }
});

test("the landscape gives back every shape, material and picture it holds of the graphics card", () => {
  const { meshes, release } = landscapeOf(EVERY_PART);
  const held = new Set(
    meshes.flatMap(({ geometry, material }) => [
      geometry,
      material,
      material.map,
    ]),
  );
  for (const one of [...held])
    one.addEventListener("dispose", () => held.delete(one));
  release();
  assert.equal(held.size, 0);
});

/** The sun of a landscape with this layout. */
function sunOver(layout) {
  const scene = new Scene();
  addLight(scene, {
    look: LOOK,
    landscape: { kind: { ground: SNOW }, layout },
  });
  const suns = [];
  scene.traverse((object) => {
    if (object.isDirectionalLight) suns.push(object);
  });
  assert.equal(suns.length, 1);
  return suns[0];
}

/** That the picture of the shadows holds a place of the ground. */
function assertShaded(sun, place, of) {
  const { camera } = sun.shadow;
  const seen = camera.worldToLocal(place.clone());
  assert.ok(seen.x >= camera.left && seen.x <= camera.right, `${of} across`);
  assert.ok(seen.y >= camera.bottom && seen.y <= camera.top, `${of} up`);
}

const BARE = { ...EVERY_PART, strips: [], marks: [], things: [], walls: [] };

// The berry bush, 29 × 27 pixels at column 252 of line 122, stands farthest of the props. Its own shadow lies
// far from the edges of the picture of the shadows, so columns where another prop as tall may stand on its line
// are held too, from the one whose shadow ends at the left edge of the frame.
test("a layout with neither things nor walls still holds the whole shadow of the berry bush, wherever on its line it stands", () => {
  const sun = sunOver(BARE);
  const way = sun.position.clone().sub(sun.target.position);
  for (const x of [19, 252, 281, 336]) {
    const { position, perPixel } = groundPlace(x, 122);
    const top = position.clone().setY(27 * perPixel);
    const end = top.clone().addScaledVector(way, -top.y / way.y);
    assertShaded(sun, end, `column ${x}`);
  }
});

test("the shadows reach the ground of the farthest wall", () => {
  const wall = { picture: LEFT_WALL, side: "left", y: 100, mirrored: false };
  const sun = sunOver({ ...BARE, walls: [wall] });
  for (const x of [0, 336])
    assertShaded(sun, groundPlace(x, 100).position, `column ${x}`);
});
