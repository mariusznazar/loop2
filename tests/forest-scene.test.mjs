import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { mkdtemp, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import {
  coloursOf,
  crop,
  readPicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";

const script = fileURLToPath(
  new URL("../scripts/forest-scene.mjs", import.meta.url),
);
const sprites = fileURLToPath(new URL("../assets/sprites/", import.meta.url));
const tokens = fileURLToPath(
  new URL("../src/browser/tokens.css", import.meta.url),
);
const PICTURE = "forest-scene.png";

function run(args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    encoding: "utf8",
    timeout: 60000,
  });
  assert.equal(result.error, undefined, result.error?.message);
  return result;
}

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

test("the committed still picture is what the script draws from the forest, the far scale and the sky", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), "loop2-forest-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const result = run([directory]);
  assert.equal(result.status, 0, result.stderr);
  const written = readPicture(join(directory, PICTURE));
  const committed = readPicture(join(sprites, PICTURE));
  assert.deepEqual([written.width, written.height], [336, 152]);
  assert.deepEqual([committed.width, committed.height], [336, 152]);
  assert.ok(
    Buffer.from(written.data).equals(Buffer.from(committed.data)),
    `${PICTURE} differs from the data: run npm run build and node scripts/forest-scene.mjs, and commit its output`,
  );
});

// Catches a light, a shadow, a fog or a tint laid over the picture, and a smoothing between pixels:
// each would bring a colour that no source holds.
test("every pixel is opaque and holds the sky's colour or a colour of the snow or of a tree, unchanged", async () => {
  // decision: D-315 "The light and the warmth of the scene fall on everything the scene draws and stand in no picture's file."
  const picture = readPicture(join(sprites, PICTURE));
  const sources = new Set([skyColour()]);
  for (const name of await readdir(sprites))
    if (/^forest-(?!scene).+\.png$/.test(name))
      for (const colour of coloursIn(name)) sources.add(colour);
  assert.ok(picture.data.every((value, at) => at % 4 !== 3 || value === 255));
  assert.deepEqual(
    [...coloursOf(picture).keys()].filter((colour) => !sources.has(colour)),
    [],
  );
});

// The build copies the file to the players, so it may carry no text, profile or other chunk (D-273).
test("the still picture holds pixels alone", () => {
  // decision: D-271 "A sprite file holds pixels alone"
  const bytes = readFileSync(join(sprites, PICTURE));
  const chunks = [];
  // After the signature of 8 bytes each chunk is its length, its type, its data and its checksum.
  for (let at = 8; at < bytes.length; at += bytes.readUInt32BE(at) + 12)
    chunks.push(bytes.toString("latin1", at + 4, at + 8));
  assert.equal(chunks.at(0), "IHDR");
  assert.equal(chunks.at(-1), "IEND");
  assert.deepEqual(
    chunks.filter((type) => !["IHDR", "IDAT", "IEND"].includes(type)),
    [],
  );
});

test("the sky fills the top of the frame and the snow its foot", () => {
  const picture = readPicture(join(sprites, PICTURE));
  // No tree reaches the first line, and none stands as low as the last.
  assert.deepEqual(
    [...coloursOf(crop(picture, 0, 0, 336, 1, PICTURE)).keys()],
    [skyColour()],
  );
  const snow = new Set(coloursIn("forest-ground.png"));
  const foot = [...coloursOf(crop(picture, 0, 151, 336, 1, PICTURE)).keys()];
  assert.deepEqual(
    foot.filter((colour) => !snow.has(colour)),
    [],
  );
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

test("the command with two arguments, or with one that is no directory, refuses with a usage line and writes nothing", async () => {
  const before = await listing();
  for (const args of [
    ["one", "two"],
    [join(sprites, "no-such-directory")],
    [join(sprites, PICTURE)],
  ]) {
    const result = run(args);
    assert.equal(result.status, 2, result.stderr);
    assert.equal(result.stdout, "");
    assert.ok(
      result.stderr.split("\n").some((line) => line.startsWith("usage:")),
      result.stderr,
    );
  }
  assert.deepEqual(await listing(), before);
});
