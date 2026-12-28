import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import {
  crop,
  pixelAt,
  readPicture,
  writePicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";
import { ARCHETYPE_FIGURES } from "../dist/browser/sim/data/figures.js";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { SCENE_MAGES } from "../dist/browser/sim/data/scene.js";
import {
  ARCHETYPE_LAYERS,
  LAYER_ORDER,
  WORN_PLACES,
} from "../dist/browser/sim/data/worn-things.js";
import { figureLayers } from "../dist/browser/view/scene-figure.js";
import { dressOf, readyFrame } from "../dist/browser/view/worn-layers.js";
import { PARTS as PART_RULES, readFigure } from "../scripts/mage-materials.mjs";
import {
  joinFigure,
  joinLayerFrames,
  joinLayerParts,
  makeSprites,
} from "../scripts/mage-sprites.mjs";
import {
  assertUsage,
  copyFromRepository,
  runScript,
  scratchDirectory,
} from "./node-script-support.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const PARTS = ["farArm", "farLeg", "nearLeg", "torso", "head", "nearArm"];
const POINTS = {
  farArm: ["pivot", "hand"],
  farLeg: ["pivot"],
  nearLeg: ["pivot"],
  torso: ["base", "neck", "nearShoulder", "farShoulder", "nearHip", "farHip"],
  head: ["neck"],
  nearArm: ["pivot", "hand"],
};
const COLOURS = {
  farArm: [200, 0, 0, 255],
  farLeg: [0, 200, 0, 255],
  nearLeg: [0, 0, 200, 255],
  torso: [200, 200, 0, 255],
  head: [0, 200, 200, 255],
  nearArm: [200, 0, 200, 255],
};
const CLEAR = [0, 0, 0, 0];
const CLOTHES_PIXEL = [90, 90, 90, 255];
const CELL = 8;
// The layers of a figure in its starting clothes.
const DRESSED = ["body", "start-head", "start-torso", "start-legs"];

// A picture of one cell with the colour at each of the pixels [x, y].
function cellPicture(pixels, colour) {
  const data = new Uint8Array(CELL * CELL * 4);
  for (const [x, y] of pixels) data.set(colour, (y * CELL + x) * 4);
  return { width: CELL, height: CELL, data };
}

// A drawing whose body is the given pixels, with no clothes; every point of the part stands at
// [3, 3] unless `points` moves it.
function drawing(part, pixels, points = {}) {
  return {
    points: Object.fromEntries(
      POINTS[part].map((name) => [name, points[name] ?? [3, 3]]),
    ),
    layers: {
      body: cellPicture(pixels, COLOURS[part]),
      start: cellPicture([], CLEAR),
      "fiber-tunic": cellPicture([], CLEAR),
    },
  };
}

// A figure in memory with a standing sheet. `drawings` gives each part's one drawing named "one",
// each of `frames` the base of the torso and, by part, turns and shifts.
function figure(drawings, ...frames) {
  return {
    name: "test figure",
    order: PARTS,
    gear: {
      start: {
        farArm: "torso",
        farLeg: "legs",
        nearLeg: "legs",
        torso: "torso",
        head: "head",
        nearArm: "torso",
      },
      worn: ["fiber-tunic"],
    },
    drawings: new Map(
      PARTS.map((part) => [part, new Map([["one", drawings[part]]])]),
    ),
    sheets: {
      idle: (frames.length === 0 ? [{}] : frames).map((frame) => ({
        base: frame.base ?? [20, 40],
        order: frame.order ?? PARTS,
        parts: Object.fromEntries(
          PARTS.map((part) => [
            part,
            { drawing: "one", turns: 0, shift: [0, 0], ...frame[part] },
          ]),
        ),
      })),
    },
  };
}

// Each part is a run of pixels to the right of its point, the part furthest back the longest, so the
// colour at each step of the run names the part that lies on top there.
const runs = () =>
  Object.fromEntries(
    PARTS.map((part, rank) => [
      part,
      drawing(
        part,
        Array.from({ length: PARTS.length - rank }, (_, step) => [step, 3]),
        Object.fromEntries(POINTS[part].map((name) => [name, [0, 3]])),
      ),
    ]),
  );

test("the parts lie from back to front in the figure's order", () => {
  const sheet = joinFigure(figure(runs()), DRESSED).sheets.idle;
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5].map((step) => pixelAt(sheet, 20 + step, 40)),
    [
      COLOURS.nearArm,
      COLOURS.head,
      COLOURS.torso,
      COLOURS.nearLeg,
      COLOURS.farLeg,
      COLOURS.farArm,
    ],
  );
});

test("a frame's own order takes the place of the figure's", () => {
  const reversed = [...PARTS].reverse();
  const sheet = joinFigure(figure(runs(), { order: reversed }), DRESSED).sheets
    .idle;
  assert.deepEqual(pixelAt(sheet, 20, 40), COLOURS.farArm);
});

// Figures whose parts are one pixel each at their placing point, on a torso whose points differ.
// The torso's own pixel lies four across and four down from its base.
function dots(head = [[3, 3]], nearArm = [[3, 3]], hand = [3, 3]) {
  return {
    torso: drawing("torso", [[7, 7]], {
      neck: [3, 1],
      nearShoulder: [5, 1],
      farShoulder: [1, 1],
      nearHip: [4, 3],
      farHip: [2, 3],
    }),
    head: drawing("head", head),
    nearArm: drawing("nearArm", nearArm, { hand }),
    farArm: drawing("farArm", [[3, 3]], { hand: [3, 6] }),
    nearLeg: drawing("nearLeg", [[3, 3]]),
    farLeg: drawing("farLeg", [[3, 3]]),
  };
}

// Every visible pixel of the sheet, by its colour's part.
function seen(sheet) {
  const found = [];
  for (let y = 0; y < sheet.height; y++)
    for (let x = 0; x < sheet.width; x++) {
      const colour = pixelAt(sheet, x, y);
      if (colour[3] === 0) continue;
      const part = PARTS.find(
        (name) => String(COLOURS[name]) === String(colour),
      );
      found.push(`${part} ${x},${y}`);
    }
  return found.sort();
}

test("each part's point lands on the torso's point for it, frame by frame", () => {
  const { sheets } = joinFigure(
    figure(dots(), {}, { base: [30, 50] }),
    DRESSED,
  );
  assert.deepEqual([sheets.idle.width, sheets.idle.height], [128, 64]);
  assert.deepEqual(seen(sheets.idle), [
    "farArm 18,38",
    "farArm 92,48",
    "farLeg 19,40",
    "farLeg 93,50",
    "head 20,38",
    "head 94,48",
    "nearArm 22,38",
    "nearArm 96,48",
    "nearLeg 21,40",
    "nearLeg 95,50",
    "torso 24,44",
    "torso 98,54",
  ]);
});

test("a shift moves a part from its point by whole pixels", () => {
  const frame = {
    head: { shift: [2, -1] },
    nearArm: { shift: [-2, 2] },
    farLeg: { shift: [1, 1] },
  };
  const joined = joinFigure(figure(dots(), frame), DRESSED);
  assert.deepEqual(seen(joined.sheets.idle), [
    "farArm 18,38",
    "farLeg 20,41",
    "head 22,37",
    "nearArm 20,40",
    "nearLeg 21,40",
    "torso 24,44",
  ]);
  assert.deepEqual(joined.hands.idle[0].nearArm, [20, 40]);
});

test("a quarter turn of the torso carries its points and turns no part on them", () => {
  // The head has a second pixel above the one on the neck, which stays above it.
  const parts = dots([
    [3, 3],
    [3, 2],
  ]);
  const joined = joinFigure(figure(parts, { torso: { turns: 1 } }), DRESSED);
  assert.deepEqual(seen(joined.sheets.idle), [
    "farArm 18,42",
    "farLeg 20,41",
    "head 18,39",
    "head 18,40",
    "nearArm 18,38",
    "nearLeg 20,39",
    "torso 24,36",
  ]);
});

test("the hand points fall where the arms' drawings have them, after their turns", () => {
  const arm = [
    [3, 3],
    [3, 6],
  ];
  // Hanging, forward, up and back: the hand below, ahead, above and behind the shoulder at 22,38.
  const expected = [
    [22, 41],
    [25, 38],
    [22, 35],
    [19, 38],
  ];
  for (const [turns, hand] of expected.entries()) {
    const parts = dots(undefined, arm, [3, 6]);
    const joined = joinFigure(figure(parts, { nearArm: { turns } }), DRESSED);
    assert.deepEqual(joined.hands.idle[0], {
      nearArm: hand,
      farArm: [18, 41],
    });
    assert.deepEqual(
      pixelAt(joined.sheets.idle, ...hand),
      COLOURS.nearArm,
      `turns ${turns}`,
    );
  }
});

// Materials on disk: a cell of 8 x 8 for each part in one row, its drawing "one" a single pixel of
// the body at 3,3 where all its points stand, and the other layers clear.
function materials() {
  const width = PARTS.length * CELL;
  const layer = () => ({
    width,
    height: CELL,
    data: new Uint8Array(width * CELL * 4),
  });
  const layers = { body: layer(), start: layer(), "fiber-tunic": layer() };
  for (const [column, part] of PARTS.entries())
    layers.body.data.set(COLOURS[part], (3 * width + column * CELL + 3) * 4);
  const split = {
    cell: [CELL, CELL],
    order: [...PARTS],
    gear: figure(dots()).gear,
    cells: PARTS.map((part, column) => ({
      at: [column, 0],
      part,
      drawing: "one",
      points: Object.fromEntries(POINTS[part].map((name) => [name, [3, 3]])),
    })),
  };
  const frame = () => ({
    base: [20, 40],
    parts: Object.fromEntries(PARTS.map((part) => [part, { drawing: "one" }])),
  });
  const frames = {
    idle: [frame()],
    run: [frame(), frame()],
    death: [frame(), frame()],
  };
  return { layers, split, frames };
}

// A repository of its own, with no finished sprite.
function scratch(t) {
  const root = scratchDirectory(t);
  mkdirSync(join(root, "assets", "sprite-sources"), { recursive: true });
  return root;
}

const materialsOf = (root) => join(root, "assets", "sprite-sources", "mage");
const spritesOf = (root) => join(root, "assets", "sprites");

function writeMaterials(root, change = () => {}) {
  const directory = materialsOf(root);
  mkdirSync(directory);
  const given = materials();
  change(given);
  for (const [name, picture] of Object.entries(given.layers))
    writePicture(join(directory, `${name}.png`), picture);
  writeFileSync(join(directory, "parts.json"), JSON.stringify(given.split));
  writeFileSync(join(directory, "frames.json"), JSON.stringify(given.frames));
  return directory;
}

// A change of the materials, and what the refusal of the changed ones says.
const cellOf = (given, part) =>
  given.split.cells.find((cell) => cell.part === part);
const REFUSED = {
  "a part with no drawing": [
    ({ split }) => split.cells.pop(),
    /parts\.json: cells: the part nearArm is missing/,
  ],
  "a missing part in a frame": [
    ({ frames }) => delete frames.run[1].parts.head,
    /frames\.json: run, frame 2, parts: head is missing/,
  ],
  "a missing sheet": [
    ({ frames }) => delete frames.death,
    /frames\.json: death is missing/,
  ],
  "layers of different sizes": [
    ({ layers }) => {
      layers.start = { width: 8, height: 8, data: new Uint8Array(256) };
    },
    /start\.png: it is 8 x 8, where body\.png is 48 x 8/,
  ],
  "a missing point": [
    (given) => delete cellOf(given, "torso").points.neck,
    /\(torso one\)\.points: neck is missing/,
  ],
  "a point outside its cell": [
    (given) => (cellOf(given, "head").points.neck = [8, 3]),
    /\(head one\), point neck: misplaced: 8,3 lies outside the cell/,
  ],
  "a point on a transparent pixel of the body": [
    (given) => (cellOf(given, "farArm").points.hand = [3, 4]),
    /\(farArm one\), point hand: misplaced: 3,4 is transparent/,
  ],
  "a shift over its limit": [
    ({ frames }) => (frames.run[0].parts.head.shift = [0, -3]),
    /run, frame 1, head: the shift 0,-3 is over the limit/,
  ],
  "a shift in the first standing frame": [
    ({ frames }) => (frames.idle[0].parts.nearArm.shift = [1, 0]),
    /idle, frame 1, nearArm: the first standing frame shifts nothing/,
  ],
  "a drawing the part does not have": [
    ({ frames }) => (frames.death[0].parts.farLeg.drawing = "two"),
    /death, frame 1, farLeg: unknown name two/,
  ],
  "an unknown part": [
    ({ split }) => (split.order[0] = "tail"),
    /parts\.json: order: unknown name tail/,
  ],
  "an unknown point": [
    (given) => (cellOf(given, "nearLeg").points.knee = [3, 3]),
    /\(nearLeg one\)\.points: unknown name knee/,
  ],
  "an unknown gear place": [
    ({ split }) => (split.gear.start.head = "cloak"),
    /parts\.json: gear\.start\.head: unknown name cloak/,
  ],
  "a partly transparent pixel": [
    ({ layers }) => layers["fiber-tunic"].data.set([1, 2, 3, 128], 4),
    /fiber-tunic\.png: the pixel at 1,0 is partly transparent/,
  ],
  "a listed layer with no file": [
    ({ split }) => split.gear.worn.push("fur-tunic"),
    /fur-tunic\.png: cannot be read \(ENOENT\)/,
  ],
  "a picture that is not listed": [
    ({ split }) => (split.gear.worn = []),
    /fiber-tunic\.png: gear\.worn does not list it/,
  ],
  "a worn layer's name that is no file name of an item": [
    ({ split }) => split.gear.worn.push("../body"),
    /parts\.json: gear\.worn\[1\]: it is not lower-case words with hyphens/,
  ],
  "a worn layer listed twice": [
    ({ split }) => split.gear.worn.push("fiber-tunic"),
    /parts\.json: gear\.worn\[1\]: fiber-tunic is listed twice/,
  ],
  "a worn layer named as the body": [
    ({ split }) => split.gear.worn.push("body"),
    /parts\.json: gear\.worn\[1\]: body names another layer/,
  ],
  "a worn layer's pixel that would leave the frame": [
    ({ layers, frames }) => {
      // Four right of the far arm's point, so only the tunic passes the frame's edge.
      layers["fiber-tunic"].data.set(CLOTHES_PIXEL, (3 * 48 + 7) * 4);
      frames.death[1].base = [60, 40];
    },
    /death, frame 2: the visible pixel at 7,3 of the farArm's one in the fiber-tunic layer would leave the frame/,
  ],
  "a visible pixel that would leave the frame": [
    ({ frames }) => (frames.death[1].base = [64, 40]),
    /death, frame 2: the visible pixel at 3,3 of the farArm's one in the body layer would leave the frame/,
  ],
};

// The script refuses the materials, naming them, and writes no sprite, not even the sheets that
// join before the bad one.
function assertRefused(root, directory, message) {
  assert.throws(
    () => makeSprites(root),
    (error) =>
      error instanceof Refusal &&
      error.message.includes(directory) &&
      message.test(error.message),
  );
  assert.equal(existsSync(spritesOf(root)), false);
}

for (const [what, [change, message]] of Object.entries(REFUSED))
  test(`refused with nothing written: ${what}`, (t) => {
    const root = scratch(t);
    assertRefused(root, writeMaterials(root, change), message);
  });

for (const file of [
  "body.png",
  "start.png",
  "fiber-tunic.png",
  "parts.json",
  "frames.json",
])
  test(`refused with nothing written: no ${file}`, (t) => {
    const root = scratch(t);
    const directory = writeMaterials(root);
    rmSync(join(directory, file));
    assertRefused(root, directory, /cannot be read \(ENOENT\)/);
  });

// Runs the script of a scratch repository that holds its own copy of it.
function runCopy(root, args) {
  copyFromRepository(root, [
    "scripts/mage-sprites.mjs",
    "scripts/mage-materials.mjs",
    ".claude/skills/loop2-scene-art",
  ]);
  return runScript(join(root, "scripts", "mage-sprites.mjs"), args);
}

// The pictures the command makes of a figure with one worn layer, `fiber-tunic`.
const madeOf = (character) =>
  [...DRESSED, "fiber-tunic"]
    .flatMap((layer) => [layer, `${layer}-parts`])
    .map((name) => `${character}-${name}.png`)
    .sort();

test("the command writes the two pictures of each layer of the mage", (t) => {
  // decision: D-539 "Each of the three writes the body without clothes, the starting clothes of each gear place and each worn item as finished files of their own, and the game lays them over one another."
  const root = scratch(t);
  writeMaterials(root, ({ layers }) => {
    // The tunic lies one pixel right of the near arm's body pixel, which no other picture may show.
    layers["fiber-tunic"].data.set(CLOTHES_PIXEL, (3 * 48 + 5 * CELL + 4) * 4);
    // The starting clothes of the head lie over its body pixel.
    layers.start.data.set(CLOTHES_PIXEL, (3 * 48 + 4 * CELL + 3) * 4);
  });
  const result = runCopy(root, []);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(readdirSync(spritesOf(root)).sort(), madeOf("mage"));
  const made = (name) => readPicture(join(spritesOf(root), `mage-${name}.png`));
  // A column for each standing, running and dying frame, a row for each depth; the near arm of the
  // second running frame stands in the third column of the last row.
  const body = made("body");
  assert.deepEqual([body.width, body.height], [5 * 64, 6 * 64]);
  assert.deepEqual(pixelAt(body, 148, 360), COLOURS.nearArm);
  assert.deepEqual(pixelAt(body, 149, 360), CLEAR);
  assert.deepEqual(pixelAt(made("fiber-tunic"), 149, 360), CLOTHES_PIXEL);
  assert.deepEqual(pixelAt(made("fiber-tunic"), 148, 360), CLEAR);
  // A cell for each part in one row, from the far arm to the near one.
  const parts = made("body-parts");
  assert.deepEqual([parts.width, parts.height], [48, CELL]);
  assert.deepEqual(
    [3, 11, 19, 27, 35, 43].map((x) => pixelAt(parts, x, 3)),
    PARTS.map((part) => COLOURS[part]),
  );
  assert.deepEqual(pixelAt(parts, 44, 3), CLEAR);
  assert.deepEqual(pixelAt(made("fiber-tunic-parts"), 44, 3), CLOTHES_PIXEL);
  assert.deepEqual(pixelAt(made("start-head-parts"), 35, 3), CLOTHES_PIXEL);
  assert.deepEqual(pixelAt(made("start-torso-parts"), 35, 3), CLEAR);
});

test("the command names a file of its character that it no longer makes, and leaves it", (t) => {
  const root = scratch(t);
  writeMaterials(root);
  mkdirSync(spritesOf(root));
  const others = ["craftsman-idle.png", "mage-idle.png", "wolf-idle.png"];
  for (const file of others)
    writeFileSync(join(spritesOf(root), file), "as before");
  const result = runCopy(root, []);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(
    result.stdout.split("\n").filter((line) => line.startsWith("obsolete")),
    ["obsolete assets/sprites/mage-idle.png: remove it"],
  );
  for (const file of others)
    assert.equal(
      readFileSync(join(spritesOf(root), file), "utf8"),
      "as before",
      file,
    );
});

test("the command with an argument it does not know refuses with a usage line and writes nothing", (t) => {
  const root = scratch(t);
  writeMaterials(root);
  assertUsage(runCopy(root, ["surplus"]));
  assert.equal(existsSync(spritesOf(root)), false);
});

test("the command with --standing writes the first standing frame in the starting clothes to the file named, and no picture of the game", (t) => {
  const root = scratch(t);
  writeMaterials(root, ({ layers, frames }) => {
    // The starting clothes lie one pixel right of the near arm's body pixel, and the tunic, which
    // the mage does not start in, one pixel right of them.
    layers.start.data.set(CLOTHES_PIXEL, (3 * 48 + 5 * CELL + 4) * 4);
    layers["fiber-tunic"].data.set(CLOTHES_PIXEL, (3 * 48 + 5 * CELL + 5) * 4);
    // A second standing frame ten pixels to the right, which the picture does not hold.
    frames.idle.push({ ...frames.idle[0], base: [30, 40] });
  });
  const file = join(root, ".runs", "look", "mage.png");
  const result = runCopy(root, ["--standing", file]);
  assert.equal(result.status, 0, result.stderr);
  const standing = readPicture(file);
  assert.deepEqual([standing.width, standing.height], [64, 64]);
  assert.deepEqual(
    [20, 21, 22, 30].map((x) => pixelAt(standing, x, 40)),
    [COLOURS.nearArm, CLOTHES_PIXEL, CLEAR, CLEAR],
  );
  assert.equal(existsSync(spritesOf(root)), false);
});

test("the command refuses --standing with no file, twice or into assets/sprites/, and writes nothing", (t) => {
  const root = scratch(t);
  writeMaterials(root);
  const outside = join(root, "mage.png");
  for (const args of [
    ["--standing"],
    ["--standing", outside, "--standing", outside],
    ["--standing", join(spritesOf(root), "mage-body.png")],
  ]) {
    assertUsage(runCopy(root, args));
    assert.equal(existsSync(outside), false, args.join(" "));
    assert.equal(existsSync(spritesOf(root)), false, args.join(" "));
  }
});

test("the committed pictures of the mage are what the script makes of the committed materials", (t) => {
  // decision: D-539 "A second script, run by hand before the commit and never by the build, joins the parts of the mage into its finished files of `assets/sprites/`"
  // decision: D-539 "Each of the three also makes, for the body and for each of these clothes and items, one finished file that holds every drawing of its figure's parts, each in a cell of its own"
  const root = scratchDirectory(t);
  copyFromRepository(root, ["assets/sprite-sources/mage"]);
  const result = runCopy(root, []);
  assert.equal(result.status, 0, result.stderr);
  for (const file of madeOf("mage")) {
    const [width, height] = file.endsWith("-parts.png")
      ? [22 * 48, 48]
      : [16 * 64, 6 * 64];
    const written = readPicture(join(spritesOf(root), file));
    const committed = readPicture(join(spritesOf(REPOSITORY), file));
    assert.deepEqual(
      [committed.width, committed.height],
      [width, height],
      file,
    );
    assert.deepEqual(
      [written.width, written.height],
      [committed.width, committed.height],
      file,
    );
    assert.ok(
      Buffer.from(written.data).equals(Buffer.from(committed.data)),
      file,
    );
  }
});

for (const [archetype, character] of [
  ["elementalMage", "mage"],
  ["cook", "cook"],
  ["craftsman", "craftsman"],
])
  test(`the figure ${archetype} in the game's data has each drawing of the body alone, with its points, and the starting clothes' layers clothe it as the materials do`, () => {
    // decision: D-711 "The scene puts the figure of a described movement (D-710) together from the part drawings of its archetype"
    const { torso, parts } = ARCHETYPE_FIGURES[archetype];
    const materials = join(REPOSITORY, "assets", "sprite-sources", character);
    const { cells } = JSON.parse(
      readFileSync(join(materials, "parts.json"), "utf8"),
    );
    const [body, start] = ["body", "start"].map((layer) =>
      readPicture(join(materials, `${layer}.png`)),
    );
    const named = Object.values(parts).reduce(
      (sum, drawings) => sum + Object.keys(drawings).length,
      Object.keys(torso).length,
    );
    assert.equal(named, cells.length);
    for (const { at, part, drawing, points } of cells) {
      const drawn = part === "torso" ? torso[drawing] : parts[part][drawing];
      const name = `${part} ${drawing}`;
      assert.deepEqual(
        Object.fromEntries(
          Object.entries(drawn.points).map(([point, { x, y }]) => [
            point,
            [x, y],
          ]),
        ),
        points,
        name,
      );
      const sprite = ({ file }) =>
        readPicture(join(spritesOf(REPOSITORY), file));
      const picture = sprite(drawn.picture);
      const worn = Object.values(ARCHETYPE_LAYERS[archetype].start).map(
        (layer) => sprite(layer.parts),
      );
      for (let y = 0; y < 48; y++)
        for (let x = 0; x < 48; x++) {
          const from = [at[0] * 48 + x, at[1] * 48 + y];
          const clothes = pixelAt(start, ...from);
          const cell = [drawn.cell * 48 + x, y];
          const bare = pixelAt(picture, ...cell);
          assert.deepEqual(
            bare,
            pixelAt(body, ...from),
            `${name} at ${x},${y}`,
          );
          const over = worn
            .map((layer) => pixelAt(layer, ...cell))
            .find((pixel) => pixel[3] !== 0);
          assert.deepEqual(
            over ?? bare,
            clothes[3] === 0 ? pixelAt(body, ...from) : clothes,
            `${name} clothed at ${x},${y}`,
          );
        }
    }
  });

test("the committed tunic joins the committed mage in every frame", () => {
  const mage = readFigure(materialsOf(REPOSITORY));
  const plain = joinFigure(mage, DRESSED).sheets;
  const clad = joinFigure(mage, [
    "body",
    "start-head",
    "start-legs",
    "fiber-tunic",
  ]).sheets;
  for (const [name, sheet] of Object.entries(clad))
    for (let left = 0; left < sheet.width; left += 64) {
      const frameOf = (picture) => crop(picture, left, 0, 64, 64, name).data;
      assert.notDeepEqual(
        frameOf(sheet),
        frameOf(plain[name]),
        `${name}, frame ${left / 64 + 1}`,
      );
    }
});

// Each part of the made-up figure of dots carries starting clothes over its body pixel, so the colour
// at the part's place says whether the part shows its clothes or its body.
const PLACES = {
  farArm: [18, 38],
  farLeg: [19, 40],
  head: [20, 38],
  nearArm: [22, 38],
  nearLeg: [21, 40],
  torso: [24, 44],
};
function clothedDots() {
  const parts = dots();
  for (const { layers } of Object.values(parts)) {
    const { data } = layers.body;
    layers.start = {
      width: CELL,
      height: CELL,
      data: data.map((value, at) =>
        data[at - (at % 4) + 3] === 0 ? value : CLOTHES_PIXEL[at % 4],
      ),
    };
  }
  return parts;
}
for (const [place, dressed] of Object.entries({
  head: ["head"],
  torso: ["farArm", "torso", "nearArm"],
  legs: ["farLeg", "nearLeg"],
}))
  test(`the starting clothes of the gear place ${place} lie on the parts of that place and on no other`, () => {
    // decision: D-640 "A worn item takes the place of the starting clothes of its gear place and of no other."
    const sheet = joinFigure(figure(clothedDots()), ["body", `start-${place}`])
      .sheets.idle;
    for (const [part, at] of Object.entries(PLACES))
      assert.deepEqual(
        pixelAt(sheet, ...at),
        dressed.includes(part) ? CLOTHES_PIXEL : COLOURS[part],
        part,
      );
  });

test("the layers are joined from back to front as the list gives them, and nothing else is drawn", () => {
  const parts = clothedDots();
  parts.head.layers["fiber-tunic"] = cellPicture([[3, 3]], COLOURS.farArm);
  const at = (layers) =>
    pixelAt(joinFigure(figure(parts), layers).sheets.idle, ...PLACES.head);
  assert.deepEqual(at(["start-head", "fiber-tunic"]), COLOURS.farArm);
  assert.deepEqual(at(["fiber-tunic", "start-head"]), CLOTHES_PIXEL);
  assert.deepEqual(at(["start-head", "body"]), COLOURS.head);
  assert.deepEqual(at(["start-legs"]), CLEAR);
});

test("a layer the figure does not have is refused by its name", () => {
  for (const name of ["start", "start-back", "fur-tunic"])
    assert.throws(
      () => joinFigure(figure(dots()), ["body", name]),
      (error) =>
        error instanceof Refusal && error.message.includes(`no layer ${name}`),
      name,
    );
});

test("a layer's frames picture holds each part at the depth of its rank in the frame's own order", () => {
  const reversed = [...PARTS].reverse();
  const given = figure(dots(), {}, { base: [30, 50], order: reversed });
  const [first, second] = given.sheets.idle;
  // One column each, in the order standing, running, dying.
  given.sheets = {
    idle: [first],
    run: [second],
    death: [first],
  };
  const picture = joinLayerFrames(given, "body");
  assert.deepEqual([picture.width, picture.height], [3 * 64, 6 * 64]);
  const at = (column, depth, part, [x, y]) =>
    `${part} ${column * 64 + x},${depth * 64 + y}`;
  const plain = (column) => [
    at(column, 0, "farArm", [18, 38]),
    at(column, 1, "farLeg", [19, 40]),
    at(column, 2, "nearLeg", [21, 40]),
    at(column, 3, "torso", [24, 44]),
    at(column, 4, "head", [20, 38]),
    at(column, 5, "nearArm", [22, 38]),
  ];
  assert.deepEqual(
    seen(picture),
    [
      ...plain(0),
      at(1, 0, "nearArm", [32, 48]),
      at(1, 1, "head", [30, 48]),
      at(1, 2, "torso", [34, 54]),
      at(1, 3, "nearLeg", [31, 50]),
      at(1, 4, "farLeg", [29, 50]),
      at(1, 5, "farArm", [28, 48]),
      ...plain(2),
    ].sort(),
  );
});

test("a layer's parts picture holds a cell for each drawing, with that layer alone", () => {
  const picture = joinLayerParts(figure(clothedDots()), "start-legs");
  assert.deepEqual([picture.width, picture.height], [6 * CELL, CELL]);
  assert.equal(
    picture.data.filter((value, at) => at % 4 === 3 && value !== 0).length,
    2,
  );
  // The cells of the far and the near leg, the second and the third.
  assert.deepEqual(pixelAt(picture, CELL + 3, 3), CLOTHES_PIXEL);
  assert.deepEqual(pixelAt(picture, 2 * CELL + 3, 3), CLOTHES_PIXEL);
});

// The layers of a ready frame laid depth over depth, within a depth from back to front, give the
// frame the layers joined at once give.
for (const [character, columns] of [
  ["mage", 16],
  ["cook", 18],
  ["craftsman", 18],
])
  test(`the layer pictures of the ${character} give the joined frames when laid depth over depth`, () => {
    const made = readFigure(
      join(REPOSITORY, "assets", "sprite-sources", character),
    );
    const layers = ["body", "start-head", "start-legs", "fiber-tunic"];
    const pictures = layers.map((layer) => joinLayerFrames(made, layer));
    for (const picture of pictures)
      assert.deepEqual([picture.width, picture.height], [columns * 64, 6 * 64]);
    const { sheets } = joinFigure(made, layers);
    const frames = ["idle", "run", "death"].flatMap((name) =>
      Array.from({ length: sheets[name].width / 64 }, (_, index) =>
        crop(sheets[name], index * 64, 0, 64, 64, name),
      ),
    );
    for (const [column, expected] of frames.entries()) {
      const laid = new Uint8Array(64 * 64 * 4);
      for (let depth = 0; depth < 6; depth++)
        for (const picture of pictures) {
          const { data } = crop(
            picture,
            column * 64,
            depth * 64,
            64,
            64,
            character,
          );
          for (let at = 0; at < data.length; at += 4)
            if (data[at + 3] !== 0) laid.set(data.subarray(at, at + 4), at);
        }
      assert.ok(
        Buffer.from(laid).equals(Buffer.from(expected.data)),
        `column ${column}`,
      );
    }
  });

// What the game lays of the committed files of every character, against what the script joins of
// their materials, in every outfit the game's data allow.
const FRAME = 64;
const DEPTHS = [0, 1, 2, 3, 4, 5];
// The motions drawn from the layers, in the order their columns lie in.
const motionsOf = (archetype) => {
  const { idle, run, death } = SCENE_MAGES[archetype];
  return { idle, run, death };
};
const CLOTHED = ["head", "torso", "legs"];
const CHARACTERS = {
  elementalMage: "mage",
  cook: "cook",
  craftsman: "craftsman",
};
// The columns each archetype stands within; the cook is the wider one.
const STANDING_COLUMNS = {
  elementalMage: [20, 44],
  cook: [16, 47],
  craftsman: [20, 44],
};

// An item's layer is named by its identifier in lower-case words with hyphens.
const layerName = (item) =>
  item.replace(/[A-Z]/g, (capital) => `-${capital.toLowerCase()}`);

const pictures = new Map();
function pictureOf(file) {
  if (!pictures.has(file))
    pictures.set(file, readPicture(`${REPOSITORY}assets/sprites/${file}`));
  return pictures.get(file);
}

const committedFigure = (character) =>
  readFigure(`${REPOSITORY}assets/sprite-sources/${character}`);

const wornItems = (archetype) => Object.keys(ARCHETYPE_LAYERS[archetype].worn);

// Every gear the data allow: for each place nothing or one of its items.
const outfits = (archetype) =>
  Object.keys(WORN_PLACES).reduce(
    (gears, place) =>
      gears.flatMap((gear) =>
        [
          null,
          ...wornItems(archetype).filter((item) => ITEMS[item].fits === place),
        ].map((item) => ({ ...gear, [place]: item })),
      ),
    [{}],
  );

// The layers the script joins for a gear, from the order of the data.
const layersFor = (gear) =>
  LAYER_ORDER.flatMap((entry) => {
    if (entry === "held") return [];
    if (entry === "body") return ["body"];
    if (gear[entry]) return [layerName(gear[entry])];
    return CLOTHED.includes(entry) ? [`start-${entry}`] : [];
  });

// One ready frame laid from the committed files, as the view lays it.
function laidFrame(cells) {
  const data = new Uint8Array(FRAME * FRAME * 4);
  for (const { picture, cell, x, y, turns, mirrored } of cells) {
    assert.deepEqual([x, y, turns, mirrored], [0, 0, 0, false]);
    const sheet = pictureOf(picture.file);
    const left = (cell % picture.frames) * FRAME;
    const top = Math.floor(cell / picture.frames) * FRAME;
    for (let row = 0; row < FRAME; row++)
      for (let column = 0; column < FRAME; column++) {
        const at = ((top + row) * sheet.width + left + column) * 4;
        if (sheet.data[at + 3] !== 0)
          data.set(sheet.data.subarray(at, at + 4), (row * FRAME + column) * 4);
      }
  }
  return data;
}

for (const [archetype, character] of Object.entries(CHARACTERS))
  test(`every ready frame of the ${character} laid from the committed files is what the script joins, in each outfit`, () => {
    // decision: D-539 "Each of the three writes the body without clothes, the starting clothes of each gear place and each worn item as finished files of their own, and the game lays them over one another."
    const made = committedFigure(character);
    const gears = [...outfits(archetype), null];
    for (const item of wornItems(archetype))
      gears.push({ [ITEMS[item].fits]: item });
    let frames = 0;
    for (const gear of gears) {
      const { sheets } = joinFigure(made, layersFor(gear ?? {}));
      const dress = dressOf(archetype, gear);
      for (const [sheet, { first, frames: count }] of Object.entries(
        motionsOf(archetype),
      )) {
        assert.equal(count, made.sheets[sheet].length, sheet);
        for (let index = 0; index < count; index++, frames++)
          assert.ok(
            Buffer.from(
              laidFrame(readyFrame(dress, first + index, false)),
            ).equals(
              Buffer.from(
                crop(sheets[sheet], index * FRAME, 0, FRAME, FRAME, sheet).data,
              ),
            ),
            `${JSON.stringify(gear)}: ${sheet}, frame ${index + 1}`,
          );
      }
    }
    // The cook and the craftsman fall in eight frames, the mage in six.
    assert.equal(frames, gears.length * (character === "mage" ? 16 : 18));
  });

const PART_CELL = 48;
// Where the cell of a part stands in the frame the script draws it alone into.
const INSET = 8;

// One part's drawing laid from the committed parts files, as the view lays it in a described movement.
function laidPart(layers, cell) {
  const own = layers.filter((layer) => layer.cell === cell);
  assert.ok(own.length > 0);
  const data = new Uint8Array(PART_CELL * PART_CELL * 4);
  for (const { picture, x, y, turns, mirrored } of own) {
    assert.match(picture.file, /-parts\.png$/);
    assert.deepEqual([x, y, turns, mirrored], [own[0].x, own[0].y, 0, false]);
    const sheet = pictureOf(picture.file);
    for (let row = 0; row < PART_CELL; row++)
      for (let column = 0; column < PART_CELL; column++) {
        const at = (row * sheet.width + cell * PART_CELL + column) * 4;
        if (sheet.data[at + 3] !== 0)
          data.set(
            sheet.data.subarray(at, at + 4),
            (row * PART_CELL + column) * 4,
          );
      }
  }
  return data;
}

// The same drawing joined by the script: a frame of the part alone, its cell at the inset.
function joinedPart(figure, part, drawing, layers) {
  const first = (name) => figure.drawings.get(name).keys().next().value;
  const parts = Object.fromEntries(
    [...figure.drawings.keys()].map((name) => [
      name,
      {
        drawing: name === part ? drawing : first(name),
        turns: 0,
        shift: [0, 0],
      },
    ]),
  );
  const torso = figure.drawings.get("torso").get(parts.torso.drawing);
  const { points } = figure.drawings.get(part).get(drawing);
  const pivot = points[PART_RULES[part].placedBy];
  const { on } = PART_RULES[part];
  // The shift takes back the way from the torso's base to the point the part is placed on.
  if (on !== null)
    parts[part].shift = [0, 1].map(
      (axis) => torso.points.base[axis] - torso.points[on][axis],
    );
  const probe = [
    { base: [pivot[0] + INSET, pivot[1] + INSET], order: [part], parts },
  ];
  const { sheets } = joinFigure({ ...figure, sheets: { probe } }, layers);
  const data = new Uint8Array(PART_CELL * PART_CELL * 4);
  for (let row = 0; row < PART_CELL; row++) {
    const at = ((INSET + row) * FRAME + INSET) * 4;
    data.set(
      sheets.probe.data.subarray(at, at + PART_CELL * 4),
      row * PART_CELL * 4,
    );
  }
  return data;
}

for (const [archetype, character] of Object.entries(CHARACTERS))
  test(`every part cell of the ${character} laid from the committed files is what the script joins, in each outfit`, () => {
    const made = committedFigure(character);
    const { torso, parts } = ARCHETYPE_FIGURES[archetype];
    const cells = { torso, ...parts };
    const standing = Object.fromEntries(
      Object.entries(cells).map(([part, own]) => [
        part,
        { drawing: Object.keys(own)[0] },
      ]),
    );
    const gears = [...outfits(archetype), null];
    for (const item of wornItems(archetype))
      gears.push({ [ITEMS[item].fits]: item });
    let laidCells = 0;
    for (const gear of gears) {
      const dress = dressOf(archetype, gear);
      const layers = layersFor(gear ?? {});
      for (const [part, own] of Object.entries(cells))
        for (const [drawing, { cell }] of Object.entries(own)) {
          const image = { parts: { ...standing, [part]: { drawing } } };
          const worn = figureLayers(
            ARCHETYPE_FIGURES[archetype],
            image,
            {},
            {},
            "right",
            dress,
          );
          assert.ok(
            Buffer.from(laidPart(worn, cell)).equals(
              Buffer.from(joinedPart(made, part, drawing, layers)),
            ),
            `${JSON.stringify(gear)}: the ${part}'s ${drawing}`,
          );
          laidCells++;
        }
    }
    assert.equal(laidCells, gears.length * 22);
  });

// Every filled pixel of a picture, in the cell of the given size it lies in.
function* filled({ width, data }, size) {
  for (let at = 0; at < data.length / 4; at++) {
    if (data[at * 4 + 3] === 0) continue;
    const [x, y] = [at % width, Math.floor(at / width)];
    yield {
      column: Math.floor(x / size),
      line: Math.floor(y / size),
      x: x % size,
      y: y % size,
    };
  }
}

// The layers of an archetype beside its body, each with its place.
const placedLayers = (archetype) => [
  ...Object.entries(ARCHETYPE_LAYERS[archetype].start),
  ...Object.entries(ARCHETYPE_LAYERS[archetype].worn).map(([item, layer]) => [
    ITEMS[item].fits,
    layer,
  ]),
];

const boxOf = (archetype, part, drawing) => {
  const { torso, parts } = ARCHETYPE_FIGURES[archetype];
  return part === "torso" ? torso[drawing].box : parts[part]?.[drawing].box;
};

for (const [archetype, character] of Object.entries(CHARACTERS))
  test(`no layer of the ${character} leaves the parts and depths of its place, the figure's box or the standing envelope`, () => {
    const made = committedFigure(character);
    const drawings = [...made.drawings].flatMap(([part, own]) =>
      [...own.keys()].map((drawing) => ({ part, drawing })),
    );
    const orders = Object.values(motionsOf(archetype)).reduce(
      (all, { first }, at) => {
        const name = Object.keys(motionsOf(archetype))[at];
        made.sheets[name].forEach((frame, index) => {
          all[first + index] = frame.order;
        });
        return all;
      },
      [],
    );
    const standing = SCENE_MAGES[archetype].idle;
    const [left, right] = STANDING_COLUMNS[archetype];
    for (const [place, layer] of placedLayers(archetype)) {
      const { parts, depths } = WORN_PLACES[place];
      const { file } = layer.frames;
      const frames = pictureOf(file);
      assert.deepEqual(
        [frames.width, frames.height],
        [orders.length * FRAME, DEPTHS.length * FRAME],
        file,
      );
      for (const { column, line, x, y } of filled(frames, FRAME)) {
        const where = `${file}: pixel ${x},${y} of column ${column}, depth ${line}`;
        assert.ok(depths.includes(line), where);
        assert.ok(parts.includes(orders[column][line]), where);
        if (column < standing.first + standing.frames)
          assert.ok(x >= left && x <= right && y >= 30 && y <= 63, where);
      }
      const cells = layer.parts.file;
      for (const { column, x, y } of filled(pictureOf(cells), 48)) {
        const { part, drawing } = drawings[column];
        const where = `${cells}: pixel ${x},${y} of the ${part}'s ${drawing}`;
        assert.ok(parts.includes(part), where);
        const box = boxOf(archetype, part, drawing);
        if (box !== undefined) assert.ok(y <= box.bottom, where);
      }
    }
  });
