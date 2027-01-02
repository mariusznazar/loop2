import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { crc32, deflateSync } from "node:zlib";
import { readDrawingVariants } from "../scripts/drawing-variants.mjs";

// The data the variants are read against: the motions of each figure, the parts of the things, the
// props' keys, the frames of each picture of a held thing, the pictures of the kind of place and the
// label of the picture the game has now. The names are the game's own, written out here.
const KNOWN = {
  presentLabel: "obecny",
  characters: {
    elementalMage: ["idle", "run", "death"],
    craftsman: ["idle", "run", "death"],
  },
  creatures: {
    wolf: ["idle", "run", "bite", "death"],
    bear: ["idle", "run", "bite", "death"],
  },
  things: { campfire: ["full", "low"], dust: ["picture"] },
  props: ["chest"],
  held: { "held-pickaxe": { frames: 2, width: 20 } },
  landscapes: { forest: ["pineTall2", "oakRound"] },
};

const SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, "latin1"), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
}

// A PNG of the given size: 8 bits, four channels, every pixel clear. `extra` chunks go after IHDR.
function picture(width, height, extra = []) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 6, 0, 0, 0], 8);
  const rows = Buffer.alloc(height * (1 + 4 * width));
  return Buffer.concat([
    SIGNATURE,
    chunk("IHDR", header),
    ...extra,
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const json = (value) => JSON.stringify(value);

// Writes the files under a directory of their own, runs the check there and removes the directory.
function inTree(files, check) {
  const root = mkdtempSync(join(tmpdir(), "drawing-variants-"));
  try {
    const directory = join(root, "sprite-variants");
    mkdirSync(directory);
    for (const [name, content] of Object.entries(files)) {
      mkdirSync(dirname(join(directory, name)), { recursive: true });
      writeFileSync(join(directory, name), content);
    }
    return check(directory);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

// The message of the refusal the reader gives for the files, or null where it gives none.
function refusalOf(files, known = KNOWN) {
  return inTree(files, (directory) => {
    try {
      readDrawingVariants(directory, known);
    } catch (error) {
      if (!/ is no (drawing variant|PNG image)/.test(error.message))
        throw error;
      return error.message;
    }
    return null;
  });
}

function readTree(files, known = KNOWN) {
  return inTree(files, (directory) => readDrawingVariants(directory, known));
}

const FULL = {
  "README.md": "A note.\n",
  "characters/craftsman/c-1/idle.png": picture(256, 64),
  "characters/craftsman/c-1/run.png": picture(384, 64),
  "characters/craftsman/c-1/death.png": picture(512, 64),
  "characters/craftsman/c-1/variant.json": json({
    frames: { idle: 4, run: 6, death: 8 },
  }),
  "creatures/bear/b-1/idle.png": picture(64, 64),
  "creatures/bear/b-1/run.png": picture(320, 64),
  "creatures/bear/b-1/bite.png": picture(192, 64),
  "creatures/bear/b-1/death.png": picture(256, 64),
  "creatures/bear/b-1/variant.json": json({
    frames: { idle: 1, run: 5, bite: 3, death: 4 },
    sink: 4,
  }),
  "creatures/wolf/w-1/idle.png": picture(64, 32),
  "creatures/wolf/w-1/run.png": picture(320, 32),
  "creatures/wolf/w-1/variant.json": json({ frames: { idle: 1, run: 5 } }),
  "things/campfire/c-1/full.png": picture(256, 64),
  "things/campfire/c-1/low.png": picture(128, 64),
  "things/campfire/c-1/variant.json": json({ frames: { full: 4, low: 2 } }),
  "things/dust/d-1/picture.png": picture(64, 64),
  "things/chest/p-1/picture.png": picture(26, 21),
  "landscapes/forest/a/pineTall2.png": picture(40, 80),
  "landscapes/forest/a/oakRound.png": picture(30, 60),
};

// The files sorted by their part, so that the assertions do not pin the order the folder lists them in.
const byPart = (files) => [...files].sort((a, b) => (a.part < b.part ? -1 : 1));

function entryOf(list, kind, identifier, label) {
  const found = list.find(
    (each) =>
      each.kind === kind &&
      each.identifier === identifier &&
      each.label === label,
  );
  assert.ok(found, `no variant ${kind}/${identifier}/${label}`);
  return found;
}

test("a full variant of each kind is read with its frame sizes and addresses", () => {
  const list = readTree(FULL);

  assert.deepEqual(
    byPart(entryOf(list, "characters", "craftsman", "c-1").files),
    [
      {
        part: "death",
        address: "sprite-variants/characters/craftsman/c-1/death.png",
        width: 64,
        height: 64,
        frames: 8,
      },
      {
        part: "idle",
        address: "sprite-variants/characters/craftsman/c-1/idle.png",
        width: 64,
        height: 64,
        frames: 4,
      },
      {
        part: "run",
        address: "sprite-variants/characters/craftsman/c-1/run.png",
        width: 64,
        height: 64,
        frames: 6,
      },
    ],
  );
  const bear = entryOf(list, "creatures", "bear", "b-1");
  assert.equal(bear.sink, 4);
  assert.deepEqual(
    byPart(bear.files).map((file) => [
      file.part,
      file.width,
      file.height,
      file.frames,
    ]),
    [
      ["bite", 64, 64, 3],
      ["death", 64, 64, 4],
      ["idle", 64, 64, 1],
      ["run", 64, 64, 5],
    ],
  );
  assert.equal(entryOf(list, "creatures", "wolf", "w-1").sink, 0);
  assert.equal(
    "sink" in entryOf(list, "characters", "craftsman", "c-1"),
    false,
  );
  assert.deepEqual(
    byPart(entryOf(list, "things", "campfire", "c-1").files).map((file) => [
      file.part,
      file.width,
      file.frames,
    ]),
    [
      ["full", 64, 4],
      ["low", 64, 2],
    ],
  );
  assert.deepEqual(entryOf(list, "things", "dust", "d-1").files, [
    {
      part: "picture",
      address: "sprite-variants/things/dust/d-1/picture.png",
      width: 64,
      height: 64,
      frames: 1,
    },
  ]);
  assert.deepEqual(entryOf(list, "things", "chest", "p-1").files, [
    {
      part: "picture",
      address: "sprite-variants/things/chest/p-1/picture.png",
      width: 26,
      height: 21,
      frames: 1,
    },
  ]);
  assert.deepEqual(
    byPart(entryOf(list, "landscapes", "forest", "a").files).map((file) => [
      file.part,
      file.width,
      file.height,
    ]),
    [
      ["oakRound", 30, 60],
      ["pineTall2", 40, 80],
    ],
  );
});

test("a variant of a held thing is read with the frames of its picture", () => {
  const list = readTree({
    "things/held-pickaxe/B/picture.png": picture(40, 20),
  });

  assert.deepEqual(entryOf(list, "things", "held-pickaxe", "B").files, [
    {
      part: "picture",
      address: "sprite-variants/things/held-pickaxe/B/picture.png",
      width: 20,
      height: 20,
      frames: 2,
    },
  ]);
});

test("a variant of a held thing the data do not know is refused with its name", () => {
  assert.match(
    refusalOf({ "things/held-shovel/B/picture.png": picture(40, 20) }),
    /held-shovel/,
  );
});

// Catches a variant the page would draw with a frame the picture of the game does not have.
test("a held thing's variant of other frames than its picture is refused by the description's name", () => {
  assert.match(
    refusalOf({
      "things/held-pickaxe/B/picture.png": picture(40, 20),
      "things/held-pickaxe/B/variant.json": json({ frames: { picture: 1 } }),
    }),
    /variant\.json/,
  );
});

// Catches a single drawing of a held thing cut in half and shown as its two.
test("a held thing's variant of one drawing is refused by its picture's name", () => {
  assert.match(
    refusalOf({ "things/held-pickaxe/B/picture.png": picture(20, 20) }),
    /picture\.png/,
  );
});

test("a motion left out of a variant is a gap, not a refusal", () => {
  const list = readTree({
    "characters/elementalMage/b-2/idle.png": picture(64, 64),
    "characters/elementalMage/b-2/variant.json": json({
      frames: { idle: 1 },
    }),
  });

  assert.deepEqual(
    entryOf(list, "characters", "elementalMage", "b-2").files.map(
      (file) => file.part,
    ),
    ["idle"],
  );
});

test("the page's README beside the kinds is passed over", () => {
  assert.equal(refusalOf({ "README.md": "A note.\n" }), null);
});

test("a picture that holds more than pixels is refused by its name", () => {
  // invariant: sprite-file-content
  const text = chunk("tEXt", Buffer.from("Comment\0note"));
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64, [text]),
      "characters/elementalMage/b-1/variant.json": json({
        frames: { idle: 1 },
      }),
    }),
    /idle\.png/,
  );
});

test("a description that cannot be read is refused by its name", () => {
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": "{ frames: ",
    }),
    /variant\.json/,
  );
});

test("a frame count that is not whole and fitting is refused by the description's name", () => {
  for (const frames of [1.5, 0, "4", 65]) {
    assert.match(
      refusalOf({
        "characters/elementalMage/b-1/idle.png": picture(64, 64),
        "characters/elementalMage/b-1/variant.json": json({
          frames: { idle: frames },
        }),
      }),
      /variant\.json/,
      `frames ${frames}`,
    );
  }
});

test("a width the frames do not divide is refused by the picture's name", () => {
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(100, 64),
      "characters/elementalMage/b-1/variant.json": json({
        frames: { idle: 3 },
      }),
    }),
    /idle\.png/,
  );
});

test("a sink on anything but a creature is refused by the description's name", () => {
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": json({
        frames: { idle: 1 },
        sink: 2,
      }),
    }),
    /variant\.json/,
  );
});

test("a creature's sink that is not whole or does not fit its frame is refused", () => {
  for (const sink of [1.5, -1, 64, null]) {
    assert.match(
      refusalOf({
        "creatures/bear/b-1/idle.png": picture(64, 64),
        "creatures/bear/b-1/variant.json": json({
          frames: { idle: 1 },
          sink,
        }),
      }),
      /variant\.json/,
      `sink ${sink}`,
    );
  }
});

test("a motion that is there without its frames is refused by the description's name", () => {
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": json({ frames: {} }),
    }),
    /variant\.json/,
  );
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64),
    }),
    /variant\.json/,
  );
});

test("frames given for a file that is not there are refused by the description's name", () => {
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": json({
        frames: { idle: 1, run: 5 },
      }),
    }),
    /variant\.json/,
  );
});

test("an unknown kind, identifier or part is refused by its name", () => {
  assert.match(
    refusalOf({ "plants/fern/a/idle.png": picture(64, 64) }),
    /plants/,
  );
  assert.match(
    refusalOf({
      "characters/nobody/b-1/idle.png": picture(64, 64),
      "characters/nobody/b-1/variant.json": json({ frames: { idle: 1 } }),
    }),
    /nobody/,
  );
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/fly.png": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": json({ frames: { fly: 1 } }),
    }),
    /fly\.png/,
  );
});

test("a label of other letters than ASCII letters, digits and hyphens is refused by its name", () => {
  for (const label of ["a_b", "Bł", "b 2"]) {
    const message = refusalOf({
      [`characters/elementalMage/${label}/idle.png`]: picture(64, 64),
      [`characters/elementalMage/${label}/variant.json`]: json({
        frames: { idle: 1 },
      }),
    });
    assert.ok(message?.includes(label), `label ${label}: ${message}`);
  }
});

test("a stray file at any level is refused by its name, not skipped", () => {
  assert.match(refusalOf({ "notes.txt": "x" }), /notes\.txt/);
  assert.match(refusalOf({ "characters/readme.txt": "x" }), /readme\.txt/);
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/idle.png": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": json({
        frames: { idle: 1 },
      }),
      "characters/elementalMage/b-1/notes.txt": "x",
    }),
    /notes\.txt/,
  );
  assert.match(
    refusalOf({
      "characters/elementalMage/b-1/IDLE.PNG": picture(64, 64),
      "characters/elementalMage/b-1/variant.json": json({ frames: {} }),
    }),
    /IDLE\.PNG/,
  );
});

test("a prop whose key is campfire or dust is refused by its name", () => {
  assert.match(
    refusalOf(
      { "things/campfire/a/picture.png": picture(26, 21) },
      { ...KNOWN, props: ["campfire"] },
    ),
    /campfire/,
  );
});

test("a prop keyed campfire or dust stops the command with no variant of it on disk", () => {
  for (const key of ["campfire", "dust"]) {
    assert.match(
      refusalOf({}, { ...KNOWN, props: [key] }),
      new RegExp(key),
      `prop ${key} with no folder`,
    );
  }
  assert.match(
    refusalOf(
      { "things/chest/p-1/picture.png": picture(26, 21) },
      { ...KNOWN, props: ["chest", "campfire"] },
    ),
    /campfire/,
  );
});

test("a label obecny is refused by its name, since the page's own cell has it", () => {
  assert.match(
    refusalOf({
      "characters/elementalMage/obecny/idle.png": picture(64, 64),
      "characters/elementalMage/obecny/variant.json": json({
        frames: { idle: 1 },
      }),
    }),
    /obecny/,
  );
});

test("a reader not handed the label of the present drawing stops the command, since no variant could be checked against it", () => {
  const known = { ...KNOWN };
  delete known.presentLabel;
  assert.throws(
    () =>
      inTree({ "README.md": "A note.\n" }, (directory) =>
        readDrawingVariants(directory, known),
      ),
    /present drawing/,
  );
});

test("a landscape's picture has one frame: other frames are refused by the description's name", () => {
  const files = (frames) => ({
    "landscapes/forest/a/pineTall2.png": picture(80, 80),
    "landscapes/forest/a/variant.json": json({ frames: { pineTall2: frames } }),
  });
  assert.equal(refusalOf(files(1)), null);
  assert.match(refusalOf(files(2)), /variant\.json/);
});
