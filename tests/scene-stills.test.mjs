import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  coloursOf,
  crop,
  hex,
  pixelAt,
  readPicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";
import { SCENE_KINDS } from "../dist/browser/sim/data/scene-landscape.js";
import { composeStill, firstLayouts } from "../scripts/scene-stills.mjs";
import {
  assertUsage,
  runScript,
  scratchDirectory,
} from "./node-script-support.mjs";

const script = fileURLToPath(
  new URL("../scripts/scene-stills.mjs", import.meta.url),
);
const sprites = fileURLToPath(new URL("../assets/sprites/", import.meta.url));
const tokens = fileURLToPath(
  new URL("../src/browser/tokens.css", import.meta.url),
);
const FOREST = "forest-scene.png";
const KINDS = Object.values(SCENE_KINDS);

const samePixels = (a, b) =>
  a.width === b.width &&
  a.height === b.height &&
  Buffer.from(a.data).equals(Buffer.from(b.data));

/** The colour of the sky as the token file writes it, "#rrggbb". */
function skyColour() {
  const colour = /--scene-sky:\s*(#[0-9a-f]{6});/.exec(
    readFileSync(tokens, "utf8"),
  );
  assert.ok(colour, "tokens.css holds no --scene-sky");
  return colour[1];
}

const coloursIn = (name) => [
  ...coloursOf(readPicture(join(sprites, name))).keys(),
];

test("the committed still pictures, one for each kind of the data, are what the script draws", async (t) => {
  // decision: D-551 "Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the landscape of the map's kind of place, one file for each kind"
  const directory = scratchDirectory(t);
  const result = runScript(script, [directory]);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(
    (await readdir(directory)).sort(),
    KINDS.map(({ still }) => still).sort(),
  );
  for (const { still } of KINDS) {
    const committed = readPicture(join(sprites, still));
    assert.deepEqual([committed.width, committed.height], [336, 152], still);
    assert.ok(
      samePixels(readPicture(join(directory, still)), committed),
      `${still} differs from the data: run npm run build and node scripts/scene-stills.mjs, and commit its output`,
    );
  }
});

// Catches a light, a shadow, a fog or a tint laid over a picture, and a smoothing between pixels:
// each would bring a colour that no source holds.
test("every pixel of a still picture is opaque and holds the sky's colour or a colour of a picture of its kind, unchanged", () => {
  // decision: D-551 "Where the browser cannot draw the scene, or stops being able to during a map run, the map run goes on, and in the place of the scene stands a still picture of the landscape of the map's kind of place, one file for each kind"
  // decision: D-315 "The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file."
  for (const { still, ground, pictures } of KINDS) {
    const picture = readPicture(join(sprites, still));
    const sources = new Set([skyColour()]);
    for (const { file } of [ground, ...Object.values(pictures)])
      for (const colour of coloursIn(file)) sources.add(colour);
    assert.ok(
      picture.data.every((value, at) => at % 4 !== 3 || value === 255),
      still,
    );
    assert.deepEqual(
      [...coloursOf(picture).keys()].filter((colour) => !sources.has(colour)),
      [],
      still,
    );
  }
});

// The build copies the file to the players, so it may carry no text, profile or other chunk (D-273).
test("a still picture holds pixels alone", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  for (const { still } of KINDS) {
    const bytes = readFileSync(join(sprites, still));
    const chunks = [];
    // After the signature of 8 bytes each chunk is its length, its type, its data and its checksum.
    for (let at = 8; at < bytes.length; at += bytes.readUInt32BE(at) + 12)
      chunks.push(bytes.toString("latin1", at + 4, at + 8));
    assert.equal(chunks.at(0), "IHDR", still);
    assert.equal(chunks.at(-1), "IEND", still);
    assert.deepEqual(
      chunks.filter((type) => !["IHDR", "IDAT", "IEND"].includes(type)),
      [],
      still,
    );
  }
});

test("the sky fills the top of the forest's picture and the snow its foot", () => {
  const picture = readPicture(join(sprites, FOREST));
  // No tree reaches the first line, and none stands as low as the last.
  assert.deepEqual(
    [...coloursOf(crop(picture, 0, 0, 336, 1, FOREST)).keys()],
    [skyColour()],
  );
  const snow = new Set(coloursIn("forest-ground.png"));
  const foot = [...coloursOf(crop(picture, 0, 151, 336, 1, FOREST)).keys()];
  assert.deepEqual(
    foot.filter((colour) => !snow.has(colour)),
    [],
  );
});

test("the picture of a kind shows the layout of its first map in the order of the maps", () => {
  // decision: D-551 "The still picture shows the layout of the first map of its kind in the order of the game's data"
  const maps = {
    a: { kind: "ravine", layout: "ravine2" },
    b: { kind: "forest", layout: "forest1" },
    c: { kind: "ravine", layout: "ravine1" },
  };
  assert.deepEqual(firstLayouts(maps, { forest: {}, ravine: {} }), [
    "forest1",
    "ravine2",
  ]);
});

const SKY = [1, 2, 3];
const GROUND = "#102030";
const A = "#aa0000";
const B = "#00bb00";
const C = "#0000cc";
const D = "#dddd00";
const skyHex = "#010203";

/** A made-up picture: `colourAt` gives "#rrggbb" for a pixel, or null for a transparent one. */
function made(file, width, height, colourAt) {
  const data = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const colour = colourAt(x, y);
      if (colour === null) continue;
      const rgb = [1, 3, 5].map((at) => parseInt(colour.slice(at, at + 2), 16));
      data.set([...rgb, 255], (y * width + x) * 4);
    }
  const picture = { width, height, data };
  return { element: { file, width, height, frames: 1 }, picture };
}

const tile = made("tile.png", 8, 8, () => GROUND);
const strip = made("strip.png", 10, 20, (x) => (x === 0 ? B : A));
const mark = made("mark.png", 40, 2, (x, y) => (y === 0 ? C : D));
const wall = made("wall.png", 6, 30, () => B);
const bush = made("bush.png", 4, 4, () => C);
const PICTURES = new Map(
  [tile, strip, mark, wall, bush].map((m) => [m.element.file, m.picture]),
);

const compose = async (parts, farScale) =>
  composeStill({
    layout: {
      strips: [],
      marks: [],
      things: [],
      walls: [],
      groundEnd: null,
      ...parts,
    },
    ground: tile.element,
    sky: SKY,
    pictureOf: (file) => PICTURES.get(file),
    farScale,
  });

const colourAt = (frame, x, y) => hex(pixelAt(frame, x, y));

test("a far strip stands on the sky at the size of its picture and the ground covers its foot", async () => {
  const strips = [{ picture: strip.element, x: 50, y: 90, mirrored: false }];
  for (const farScale of ["perspective", "equal"]) {
    // The box runs from column 45 to 54 and from line 70 to 89.
    const frame = await compose({ strips }, farScale);
    assert.equal(colourAt(frame, 45, 75), B);
    assert.equal(colourAt(frame, 54, 75), A);
    assert.equal(colourAt(frame, 55, 75), skyHex);
    assert.equal(colourAt(frame, 50, 69), skyHex);
    assert.equal(colourAt(frame, 50, 79), A);
    assert.equal(colourAt(frame, 50, 80), GROUND);
  }
  const mirrored = await compose(
    { strips: [{ ...strips[0], mirrored: true }] },
    "equal",
  );
  assert.equal(colourAt(mirrored, 54, 75), B);
});

test("the ground stops at the end the layout gives, with the sky above it", async () => {
  const frame = await compose({ groundEnd: 100 });
  assert.equal(colourAt(frame, 10, 99), skyHex);
  assert.equal(colourAt(frame, 10, 100), GROUND);
});

test("a mark lies between its two lines, narrowing and packing its rows with the distance, and only stretched at equal scale", async () => {
  const marks = [
    { picture: mark.element, x: 168, near: 136, far: 108, mirrored: false },
  ];
  const equal = await compose({ marks }, "equal");
  // Columns 148 to 187 on every line, its upper row down to line 121.
  assert.equal(colourAt(equal, 148, 108), C);
  assert.equal(colourAt(equal, 147, 108), GROUND);
  assert.equal(colourAt(equal, 160, 117), C);
  assert.equal(colourAt(equal, 160, 122), D);
  assert.equal(colourAt(equal, 160, 136), GROUND);
  assert.equal(colourAt(equal, 160, 107), GROUND);
  const perspective = await compose({ marks });
  // Half as wide on its far line, columns 158 to 177, and the rows part between lines 116 and 117.
  assert.equal(colourAt(perspective, 157, 108), GROUND);
  assert.equal(colourAt(perspective, 158, 108), C);
  assert.equal(colourAt(perspective, 148, 135), D);
  assert.equal(colourAt(perspective, 168, 116), C);
  assert.equal(colourAt(perspective, 168, 117), D);
});

test("a wall stands at its side of the frame, among the standing things by line", async () => {
  const walls = [
    { picture: wall.element, side: "left", y: 140, mirrored: false },
    { picture: wall.element, side: "right", y: 140, mirrored: false },
  ];
  // At equal scale a thing has the size of its picture: a square of 4 with its foot in the middle.
  const things = [
    { picture: bush.element, x: 4, y: 130, mirrored: false },
    { picture: bush.element, x: 332, y: 142, mirrored: false },
  ];
  const frame = await compose({ walls, things }, "equal");
  assert.equal(colourAt(frame, 0, 110), B);
  assert.equal(colourAt(frame, 0, 109), GROUND);
  assert.equal(colourAt(frame, 6, 120), GROUND);
  assert.equal(colourAt(frame, 330, 120), B);
  assert.equal(colourAt(frame, 329, 120), GROUND);
  assert.equal(colourAt(frame, 3, 128), B, "the nearer wall covers the thing");
  assert.equal(
    colourAt(frame, 332, 139),
    C,
    "the nearer thing covers the wall",
  );
});

test("--layout and --equal draw into a directory of the maker's", async (t) => {
  const committed = readPicture(join(sprites, FOREST));
  const layout = scratchDirectory(t);
  assert.equal(runScript(script, ["--layout", "forest1", layout]).status, 0);
  assert.deepEqual(await readdir(layout), [FOREST]);
  assert.ok(samePixels(readPicture(join(layout, FOREST)), committed));
  const equal = scratchDirectory(t);
  assert.equal(runScript(script, ["--equal", equal]).status, 0);
  assert.ok(!samePixels(readPicture(join(equal, FOREST)), committed));
});

test("a layout the data do not hold ends the command with its name and nothing written", async (t) => {
  const directory = scratchDirectory(t);
  const result = runScript(script, ["--layout", "no-such-layout", directory]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /^error: .*no-such-layout/);
  assert.deepEqual(await readdir(directory), []);
});

async function listing() {
  const names = (await readdir(sprites)).sort();
  return Promise.all(
    names.map(async (name) => [
      name,
      (await stat(join(sprites, name))).mtimeMs,
    ]),
  );
}

test("the command with arguments it does not take refuses with a usage line and writes nothing", async (t) => {
  const elsewhere = scratchDirectory(t);
  const before = await listing();
  for (const args of [
    ["one", "two"],
    [elsewhere, elsewhere],
    [join(sprites, "no-such-directory")],
    [join(sprites, FOREST)],
    ["--unknown"],
    [elsewhere, "--layout"],
    ["--equal", "--equal", elsewhere],
    // An option draws what no committed file holds, so it needs a directory outside the sprites.
    ["--equal"],
    ["--layout", "forest1"],
    ["--equal", sprites],
    ["--layout", "forest1", join(sprites, ".")],
  ]) {
    assertUsage(runScript(script, args));
  }
  assert.deepEqual(await listing(), before);
  assert.deepEqual(await readdir(elsewhere), []);
});
