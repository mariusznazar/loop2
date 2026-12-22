import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtemp, readdir, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import {
  FRAME,
  SHEETS,
  UsageError,
  joinSheet,
  readArguments,
} from "../scripts/craftsman-sprites.mjs";

const script = fileURLToPath(
  new URL("../scripts/craftsman-sprites.mjs", import.meta.url),
);
const sprites = fileURLToPath(new URL("../assets/sprites/", import.meta.url));
const CLEAR = [0, 0, 0, 0];
const WHITE = [255, 255, 255, 255];
const RED = [255, 0, 0, 255];
const GREEN = [0, 255, 0, 255];
const BLUE = [0, 0, 255, 255];
const NO_SHIFT = {
  name: "test",
  frames: 2,
  shifts: [
    [0, 0],
    [0, 0],
  ],
};
const SHIFTED = {
  name: "test",
  frames: 2,
  shifts: [
    [0, 0],
    [1, 2],
  ],
};

// A picture of `frames` frames of 64 x 64, each pixel painted by `paint(x, y)` as [r, g, b, a].
function paintPicture(frames, paint) {
  const width = frames * FRAME;
  const data = new Uint8Array(width * FRAME * 4);
  for (let y = 0; y < FRAME; y++)
    for (let x = 0; x < width; x++) data.set(paint(x, y), (y * width + x) * 4);
  return { width, height: FRAME, data };
}

// The pixel at (x, y) of a picture, read by its row and column alone.
function pixelAt(picture, x, y) {
  const at = (y * picture.width + x) * 4;
  return [...picture.data.subarray(at, at + 4)];
}

function run(args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    encoding: "utf8",
    timeout: 60000,
  });
  assert.equal(result.error, undefined, result.error?.message);
  return result;
}

function assertUsage(result) {
  assert.equal(result.status, 2, result.stderr);
  assert.equal(result.stdout, "");
  assert.ok(
    result.stderr.split("\n").some((line) => line.startsWith("usage:")),
    result.stderr,
  );
}

async function listing() {
  const names = (await readdir(sprites)).sort();
  return Promise.all(
    names.map(async (name) => [
      name,
      (await stat(join(sprites, name))).mtimeMs,
    ]),
  );
}

test("the table gives the four sheets with 4, 6, 6 and 8 frames, one shift for each", () => {
  assert.deepEqual(
    SHEETS.map((sheet) => [sheet.name, sheet.frames]),
    [
      ["idle", 4],
      ["run", 6],
      ["bend", 6],
      ["death", 8],
    ],
  );
  for (const sheet of SHEETS) {
    assert.equal(sheet.shifts.length, sheet.frames, sheet.name);
    for (const shift of sheet.shifts) {
      assert.equal(shift.length, 2, sheet.name);
      assert.ok(shift.every(Number.isInteger), sheet.name);
    }
  }
});

test("an opaque outfit pixel replaces the body's pixel in its frame", () => {
  const body = paintPicture(2, () => RED);
  const outfit = paintPicture(2, (x, y) => (x === 5 && y === 5 ? BLUE : CLEAR));
  const joined = joinSheet(NO_SHIFT, body, outfit);
  assert.deepEqual(pixelAt(joined, 5, 5), BLUE);
  assert.deepEqual(pixelAt(joined, 6, 5), RED);
});

test("a transparent outfit pixel keeps the body's pixel, opaque or not", () => {
  const body = paintPicture(2, (x, y) => ((x + y) % 2 === 0 ? GREEN : CLEAR));
  const outfit = paintPicture(2, () => CLEAR);
  const joined = joinSheet(NO_SHIFT, body, outfit);
  assert.deepEqual(joined.data, body.data);
});

test("the shift of a frame moves its body pixels by that frame's shift and no other", () => {
  const body = paintPicture(2, (x, y) =>
    (x === 10 && y === 10) || (x === 74 && y === 10) ? WHITE : CLEAR,
  );
  const joined = joinSheet(
    SHIFTED,
    body,
    paintPicture(2, () => CLEAR),
  );
  assert.deepEqual(
    pixelAt(joined, 10, 10),
    WHITE,
    "frame 1 keeps its shift of 0",
  );
  assert.deepEqual(pixelAt(joined, 11, 12), CLEAR);
  assert.deepEqual(
    pixelAt(joined, 75, 12),
    WHITE,
    "frame 2 moves 1 across and 2 down",
  );
  assert.deepEqual(pixelAt(joined, 74, 10), CLEAR);
});

test("the outfit moves with the body, so the two still lie on each other", () => {
  const body = paintPicture(2, (x, y) => (x === 74 && y === 10 ? RED : CLEAR));
  const outfit = paintPicture(2, (x, y) =>
    x === 74 && y === 10 ? BLUE : CLEAR,
  );
  const joined = joinSheet(SHIFTED, body, outfit);
  assert.deepEqual(pixelAt(joined, 75, 12), BLUE);
  assert.deepEqual(pixelAt(joined, 74, 10), CLEAR);
});

test("a body of another width is refused, naming the sheet", () => {
  const narrow = paintPicture(1, () => RED);
  const outfit = paintPicture(2, () => CLEAR);
  assert.throws(
    () => joinSheet(NO_SHIFT, narrow, outfit),
    (error) =>
      error instanceof Refusal &&
      /test/.test(error.message) &&
      /body/.test(error.message),
  );
});

test("an outfit of another height is refused, naming the sheet and the outfit", () => {
  const body = paintPicture(2, () => RED);
  const short = { width: 128, height: 32, data: new Uint8Array(128 * 32 * 4) };
  assert.throws(
    () => joinSheet(NO_SHIFT, body, short),
    (error) =>
      error instanceof Refusal &&
      /test/.test(error.message) &&
      /outfit/.test(error.message),
  );
});

test("a partly transparent outfit pixel is refused, naming the sheet and its frame", () => {
  const body = paintPicture(2, () => RED);
  const outfit = paintPicture(2, (x, y) =>
    x === 64 + 3 && y === 3 ? [0, 0, 255, 128] : CLEAR,
  );
  assert.throws(
    () => joinSheet(NO_SHIFT, body, outfit),
    (error) =>
      error instanceof Refusal &&
      /test/.test(error.message) &&
      /frame 2/.test(error.message),
  );
});

test("a shift that pushes a visible pixel out of its frame is refused, naming the frame", () => {
  const sheet = {
    name: "test",
    frames: 2,
    shifts: [
      [0, 0],
      [1, 0],
    ],
  };
  const body = paintPicture(2, (x, y) =>
    x === 127 && y === 0 ? WHITE : CLEAR,
  );
  const outfit = paintPicture(2, () => CLEAR);
  assert.throws(
    () => joinSheet(sheet, body, outfit),
    (error) =>
      error instanceof Refusal &&
      /test/.test(error.message) &&
      /frame 2/.test(error.message),
  );
});

test("the argument is one directory: none or more than one is a usage error", () => {
  assert.throws(() => readArguments([]), UsageError);
  assert.throws(() => readArguments(["one", "two"]), UsageError);
  assert.equal(readArguments(["one"]), "one");
});

test("the command with no argument refuses with a usage line and writes no sprite", async () => {
  const before = await listing();
  assertUsage(run([]));
  assert.deepEqual(await listing(), before);
});

test("the command with two arguments refuses with a usage line and writes no sprite", async () => {
  const before = await listing();
  assertUsage(run(["one", "two"]));
  assert.deepEqual(await listing(), before);
});

test("the command with a directory that does not exist refuses with a usage line", async (t) => {
  const before = await listing();
  const directory = await mkdtemp(join(tmpdir(), "loop2-craftsman-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  assertUsage(run([join(directory, "missing")]));
  assert.deepEqual(await listing(), before);
});

test("the command with a directory lacking one body strip refuses with a usage line", async (t) => {
  const before = await listing();
  const directory = await mkdtemp(join(tmpdir(), "loop2-craftsman-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const name of ["body-idle.png", "body-run.png", "body-bend.png"])
    await writeFile(join(directory, name), "");
  assertUsage(run([directory]));
  assert.deepEqual(await listing(), before);
});
