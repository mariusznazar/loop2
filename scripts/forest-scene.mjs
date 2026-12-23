// Draws the still picture of the forest, assets/sprites/forest-scene.png, from what the scene draws:
// the forest as data, the one place of far scale and the colour of the sky of the token file (D-551).
//
//   node scripts/forest-scene.mjs [existing directory to write the picture into]
//
// The data and the far scale are read from the built game, so build it first. Whoever changes the
// forest, the far scale or --scene-sky runs `npm run build` and then this script and commits its
// output, which is never edited by hand; a test fails while the file differs from the data.
//
// Each pixel of the frame takes the nearest pixel of its source picture: the sky above the horizon,
// the tile of snow below it, then the trees from the farthest to the nearest. No light, shadow, fog,
// tint, prop or fire is added. Built-in modules and the skill's picture code only.
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import {
  parseHex,
  readPicture,
  writePicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE =
  "usage: node scripts/forest-scene.mjs [existing directory to write forest-scene.png into]";

export class UsageError extends Error {}

export function parseArguments(argv) {
  if (argv.length > 1)
    throw new UsageError(
      `expected at most one argument, a directory, got ${argv.length}`,
    );
  if (argv.length === 0) return join(REPOSITORY, "assets", "sprites");
  if (!isDirectory(argv[0]))
    throw new UsageError(`${argv[0]} is not an existing directory`);
  return argv[0];
}

function isDirectory(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

function skyColour() {
  const text = readFileSync(
    join(REPOSITORY, "src", "browser", "tokens.css"),
    "utf8",
  );
  const colour = /--scene-sky:\s*([^;]*);/.exec(text);
  if (!colour) throw new Refusal("src/browser/tokens.css holds no --scene-sky");
  return parseHex(colour[1], "--scene-sky");
}

const builtModule = (path) =>
  import(pathToFileURL(join(REPOSITORY, "dist", "browser", path)).href);

const wrap = (value, size) => ((value % size) + size) % size;

/** The colour at a place of the frame given by the centre of a pixel: the sky or the snow. */
function background(x, y, { horizon, snow, snowPoint, sky }) {
  if (y < horizon) return sky;
  const point = snowPoint(x, y);
  const column = wrap(Math.floor(point.x), snow.width);
  const row = wrap(Math.floor(point.y), snow.height);
  const at = (row * snow.width + column) * 4;
  return snow.data.subarray(at, at + 3);
}

/** Lays one tree over the frame, its foot in the middle of its bottom edge. */
function drawTree(frame, tree, picture, size) {
  const left = tree.x - size.width / 2;
  const top = tree.y - size.height;
  for (let y = 0; y < frame.height; y++)
    for (let x = 0; x < frame.width; x++) {
      const across = (x + 0.5 - left) / size.width;
      const down = (y + 0.5 - top) / size.height;
      if (across < 0 || across >= 1 || down < 0 || down >= 1) continue;
      const column = Math.floor(across * picture.width);
      const source = tree.mirrored ? picture.width - 1 - column : column;
      const at =
        (Math.floor(down * picture.height) * picture.width + source) * 4;
      if (picture.data[at + 3] < 128) continue;
      frame.data.set(
        picture.data.subarray(at, at + 3),
        (y * frame.width + x) * 4,
      );
    }
}

async function drawForest() {
  const { SCENE } = await builtModule("sim/data/scene.js");
  const { SCENE_FOREST, SCENE_SNOW } = await builtModule(
    "sim/data/scene-landscape.js",
  );
  const { HORIZON_LINE, snowPoint, treeSize } = await builtModule(
    "view/scene-depth.js",
  );
  const sprite = (file) =>
    readPicture(join(REPOSITORY, "assets", "sprites", file));
  const ground = {
    horizon: HORIZON_LINE,
    snow: sprite(SCENE_SNOW.file),
    snowPoint,
    sky: skyColour(),
  };
  const { width, height } = SCENE.background;
  const frame = {
    width,
    height,
    data: new Uint8Array(width * height * 4).fill(255),
  };
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      frame.data.set(background(x + 0.5, y + 0.5, ground), (y * width + x) * 4);
  // A stable sort: of two trees on one line the later one in the data stands in front.
  for (const tree of [...SCENE_FOREST].sort((a, b) => a.y - b.y))
    drawTree(
      frame,
      tree,
      sprite(tree.picture.file),
      treeSize(tree.picture, tree.y),
    );
  return frame;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let directory;
  try {
    directory = parseArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    writePicture(join(directory, "forest-scene.png"), await drawForest());
    console.log("wrote forest-scene.png");
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
