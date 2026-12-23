import assert from "node:assert/strict";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import {
  pixelAt,
  readPicture,
  writePicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";
import { makeSprites, makeVariants } from "../scripts/craftsman-variants.mjs";
import {
  assertUsage,
  copyFromRepository,
  runScript,
  scratchDirectory,
} from "./node-script-support.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const POINTS = {
  farArm: ["pivot", "hand"],
  farLeg: ["pivot"],
  nearLeg: ["pivot"],
  torso: ["base", "neck", "nearShoulder", "farShoulder", "nearHip", "farHip"],
  head: ["neck"],
  nearArm: ["pivot", "hand"],
};
const PARTS = Object.keys(POINTS);
const BODY = [200, 0, 0, 255];
const KAFTAN = [0, 0, 200, 255];
const CELL = 8;

// Materials of one figure: a row of cells, one for each part, whose drawing "one" is a pixel of the
// body at 3,3 where all its points stand; the kaftan lays its own colour over the torso's pixel. The
// torso's base is at 20,40 in every frame, so every part's pixel falls there.
function writeMaterials(root, name) {
  const directory = join(root, "assets", "sprite-sources", name);
  mkdirSync(directory, { recursive: true });
  const width = PARTS.length * CELL;
  for (const layer of ["body", "start", "kaftan"]) {
    const data = new Uint8Array(width * CELL * 4);
    for (const [column, part] of PARTS.entries()) {
      const at = (3 * width + column * CELL + 3) * 4;
      if (layer === "body") data.set(BODY, at);
      if (layer === "kaftan" && part === "torso") data.set(KAFTAN, at);
    }
    writePicture(join(directory, `${layer}.png`), {
      width,
      height: CELL,
      data,
    });
  }
  const split = {
    cell: [CELL, CELL],
    order: ["farArm", "farLeg", "nearLeg", "head", "nearArm", "torso"],
    gear: {
      start: Object.fromEntries(PARTS.map((part) => [part, "legs"])),
      kaftan: "torso",
    },
    cells: PARTS.map((part, column) => ({
      at: [column, 0],
      part,
      drawing: "one",
      points: Object.fromEntries(POINTS[part].map((point) => [point, [3, 3]])),
    })),
  };
  const frame = {
    base: [20, 40],
    parts: Object.fromEntries(PARTS.map((part) => [part, { drawing: "one" }])),
  };
  writeFileSync(join(directory, "parts.json"), JSON.stringify(split));
  writeFileSync(
    join(directory, "frames.json"),
    JSON.stringify({
      idle: [frame],
      run: [frame, frame],
      bend: [frame],
      death: [frame, frame],
    }),
  );
  return directory;
}

const variantsOf = (root) =>
  join(root, "assets", "sprite-variants", "characters", "craftsman");

// Runs the script of a scratch repository that holds its own copy of it.
function runCopy(root, args) {
  copyFromRepository(root, [
    "scripts/craftsman-variants.mjs",
    "scripts/mage-sprites.mjs",
    "scripts/mage-materials.mjs",
    ".claude/skills/loop2-scene-art",
  ]);
  return runScript(join(root, "scripts", "craftsman-variants.mjs"), args);
}

test("the command writes the plain craftsman and the one in the kaftan of every labelled directory", (t) => {
  const root = scratchDirectory(t);
  writeMaterials(root, "craftsman-1");
  writeMaterials(root, "craftsman-1b");
  // Today's craftsman and the mage, neither of which this command reads.
  mkdirSync(join(root, "assets", "sprite-sources", "craftsman"));
  mkdirSync(join(root, "assets", "sprite-sources", "mage-1"));
  const result = runCopy(root, []);
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(readdirSync(join(variantsOf(root), "..")), ["craftsman"]);
  assert.deepEqual(readdirSync(variantsOf(root)).sort(), [
    "1",
    "1-kaftan",
    "1b",
    "1b-kaftan",
  ]);
  for (const [label, colour] of [
    ["1", BODY],
    ["1-kaftan", KAFTAN],
  ]) {
    const directory = join(variantsOf(root), label);
    assert.deepEqual(
      JSON.parse(readFileSync(join(directory, "variant.json"), "utf8")),
      { frames: { idle: 1, run: 2, bend: 1, death: 2 } },
    );
    const run = readPicture(join(directory, "run.png"));
    assert.deepEqual([run.width, run.height], [128, 64]);
    assert.deepEqual(pixelAt(run, 84, 40), colour, label);
  }
});

test("the command with an argument refuses with a usage line and writes nothing", (t) => {
  const root = scratchDirectory(t);
  writeMaterials(root, "craftsman-1");
  assertUsage(runCopy(root, ["surplus"]));
  assert.equal(existsSync(join(root, "assets", "sprite-variants")), false);
});

// Each case: the second directory of materials, how it is spoiled, and what the refusal says.
const REFUSED = {
  "materials that do not join": [
    "craftsman-2",
    (directory) => rmSync(join(directory, "frames.json")),
    /frames\.json: cannot be read/,
  ],
  "a label the drawings page does not take": [
    "craftsman-2_b",
    () => {},
    /unknown name/,
  ],
  "a label that is another craftsman's kaftan variant": [
    "craftsman-1-kaftan",
    () => {},
    /would take the directory of craftsman 1 in the kaftan/,
  ],
};

for (const [what, [name, spoil, message]] of Object.entries(REFUSED))
  test(`refused with nothing written: ${what}`, (t) => {
    const root = scratchDirectory(t);
    writeMaterials(root, "craftsman-1");
    const directory = writeMaterials(root, name);
    spoil(directory);
    assert.throws(
      () => makeSprites(root),
      (error) =>
        error instanceof Refusal &&
        error.message.includes(directory) &&
        message.test(error.message),
    );
    assert.equal(existsSync(join(root, "assets", "sprite-variants")), false);
  });

test("with no materials of a craftsman the script refuses", (t) => {
  const root = scratchDirectory(t);
  mkdirSync(join(root, "assets", "sprite-sources", "craftsman"), {
    recursive: true,
  });
  assert.throws(
    () => makeSprites(root),
    (error) =>
      error instanceof Refusal &&
      /holds no directory craftsman-<label>/.test(error.message),
  );
  assert.equal(existsSync(join(root, "assets", "sprite-variants")), false);
});

// The variant directories under `root` are those the script makes of its materials, file for file.
function assertCommitted(root) {
  const variants = makeVariants(root);
  assert.deepEqual(
    existsSync(variantsOf(root)) ? readdirSync(variantsOf(root)).sort() : [],
    variants.map(({ directory }) => directory.split("/").at(-1)).sort(),
  );
  for (const { directory, sheets, description } of variants) {
    assert.deepEqual(
      JSON.parse(readFileSync(join(root, directory, "variant.json"), "utf8")),
      description,
      directory,
    );
    for (const [name, sheet] of Object.entries(sheets)) {
      const file = `${directory}/${name}.png`;
      const picture = readPicture(join(root, file));
      assert.deepEqual(
        [picture.width, picture.height],
        [sheet.width, sheet.height],
        file,
      );
      assert.ok(
        Buffer.from(picture.data).equals(Buffer.from(sheet.data)),
        file,
      );
    }
  }
}

test("the committed variants of the craftsman are what the script makes of the committed materials", () => {
  assertCommitted(REPOSITORY);
});

test("a committed variant of the craftsman with no materials is found", (t) => {
  const root = scratchDirectory(t);
  mkdirSync(join(root, "assets", "sprite-sources"), { recursive: true });
  mkdirSync(join(variantsOf(root), "1"), { recursive: true });
  assert.throws(() => assertCommitted(root), assert.AssertionError);
});
