// Draws the still picture of each kind of place, the file its kind names in assets/sprites/, from what
// the scene draws: the layout of the kind's first map in the order of the maps, the one place of far
// scale and the colour of the sky of the token file (D-551).
//
//   node scripts/scene-stills.mjs [--layout <key>] [--equal] [existing directory to write into]
//
// Without an option it writes every picture, into assets/sprites/ where no directory is named. Two
// options serve the maker of a kind, and each needs a directory outside assets/sprites/: --layout
// draws that layout alone, under the file name of its kind, and --equal draws at equal scale.
//
// The data and the far scale are read from the built game, so build it first. Whoever changes a
// layout, a picture of a kind, the far scale or --scene-sky runs `npm run build` and then this script
// and commits its output, which is never edited by hand; a test fails while a file differs from the
// data. A new kind gets its picture the same way, once its row names the file in `still` and the
// layout of its first map is in the data.
//
// Each pixel of the frame takes the nearest pixel of its source picture, in the order of the stage:
// the sky, the far strips, the ground with the marks on it, then the standing things and the side
// walls from the farthest line to the nearest. No light, shadow, haze, fog, weather, prop or fire is
// added. Built-in modules and the skill's picture code only.
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import {
  parseHex,
  readPicture,
  writePicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const SPRITES = join(REPOSITORY, "assets", "sprites");
const USAGE =
  "usage: node scripts/scene-stills.mjs [--layout <key>] [--equal] [existing directory to write into; needed with an option, outside assets/sprites/]";

export class UsageError extends Error {}

export function parseArguments(argv) {
  let layout;
  let farScale;
  const directories = [];
  for (let at = 0; at < argv.length; at++) {
    const argument = argv[at];
    if (argument === "--layout") {
      if (layout !== undefined) throw new UsageError("--layout given twice");
      layout = argv[++at];
      if (layout === undefined)
        throw new UsageError("--layout needs the key of a layout");
    } else if (argument === "--equal") {
      if (farScale !== undefined) throw new UsageError("--equal given twice");
      farScale = "equal";
    } else if (argument.startsWith("--")) {
      throw new UsageError(`unknown option ${argument}`);
    } else directories.push(argument);
  }
  if (directories.length > 1)
    throw new UsageError(
      `expected at most one directory, got ${directories.length}`,
    );
  const [directory] = directories;
  if (directory !== undefined && !isDirectory(directory))
    throw new UsageError(`${directory} is not an existing directory`);
  const forMaker = layout !== undefined || farScale !== undefined;
  if (forMaker && (directory === undefined || isAmongSprites(directory)))
    throw new UsageError(
      "--layout and --equal need a directory outside assets/sprites/",
    );
  return { directory: directory ?? SPRITES, layout, farScale };
}

function isDirectory(path) {
  try {
    return statSync(path).isDirectory();
  } catch {
    return false;
  }
}

function isAmongSprites(directory) {
  const from = relative(
    realpathSync.native(SPRITES),
    realpathSync.native(directory),
  );
  return !isAbsolute(from) && from !== ".." && !from.startsWith(`..${sep}`);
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

/** For each kind the layout of its first map in the order of the maps. */
export function firstLayouts(maps, kinds) {
  return Object.keys(kinds).map(
    (kind) => Object.values(maps).find((map) => map.kind === kind)?.layout,
  );
}

const wrap = (value, size) => ((value % size) + size) % size;

/** Puts a pixel of a picture on a pixel of the frame, unless it is transparent. */
function put(frame, x, y, picture, column, row) {
  const at = (row * picture.width + column) * 4;
  if (picture.data[at + 3] < 128) return;
  frame.data.set(picture.data.subarray(at, at + 3), (y * frame.width + x) * 4);
}

/** Calls for each pixel of the frame with the place of its centre. */
function eachPixel(frame, call) {
  for (let y = 0; y < frame.height; y++)
    for (let x = 0; x < frame.width; x++) call(x, y, x + 0.5, y + 0.5);
}

/** Lays an upright picture over its box of the frame. */
function drawUpright(frame, { left, top, width, height }, picture, mirrored) {
  eachPixel(frame, (x, y, middleX, middleY) => {
    const across = (middleX - left) / width;
    const down = (middleY - top) / height;
    if (across < 0 || across >= 1 || down < 0 || down >= 1) return;
    const column = Math.floor(across * picture.width);
    put(
      frame,
      x,
      y,
      picture,
      mirrored ? picture.width - 1 - column : column,
      Math.floor(down * picture.height),
    );
  });
}

function drawGround(frame, tile, end, pointAt) {
  eachPixel(frame, (x, y, middleX, middleY) => {
    if (middleY < end) return;
    const point = pointAt(middleX, middleY);
    put(
      frame,
      x,
      y,
      tile,
      wrap(Math.floor(point.x), tile.width),
      wrap(Math.floor(point.y), tile.height),
    );
  });
}

function drawMark(frame, mark, picture, rowAt) {
  eachPixel(frame, (x, y, middleX, line) => {
    if (line < mark.far || line >= mark.near) return;
    const { middle, width, down } = rowAt(line);
    const across = (middleX - (middle - width / 2)) / width;
    if (across < 0 || across >= 1) return;
    const column = Math.floor(across * picture.width);
    put(
      frame,
      x,
      y,
      picture,
      mark.mirrored ? picture.width - 1 - column : column,
      Math.floor(down * picture.height),
    );
  });
}

/**
 * The frame of one layout on the tile of its ground, under the sky's colour as [r, g, b].
 * `pictureOf` gives the pixels of a picture by its file; `farScale` left out is the scene's own.
 */
export async function composeStill({
  layout,
  ground,
  sky,
  pictureOf,
  farScale,
}) {
  const { SCENE } = await builtModule("sim/data/scene.js");
  const depth = await builtModule("view/scene-depth.js");
  const { width, height } = SCENE;
  const frame = {
    width,
    height,
    data: new Uint8Array(width * height * 4).fill(255),
  };
  eachPixel(frame, (x, y) => frame.data.set(sky, (y * width + x) * 4));
  const upright = ({ picture, mirrored }, box) =>
    drawUpright(frame, box, pictureOf(picture.file), mirrored);
  // Each sort is stable: of two on one line the later one in the data stands in front.
  for (const strip of [...layout.strips].sort((a, b) => a.y - b.y))
    upright(strip, depth.stripBox(strip));
  drawGround(
    frame,
    pictureOf(ground.file),
    layout.groundEnd ?? depth.HORIZON_LINE,
    (x, y) => depth.groundPoint(x, y, farScale),
  );
  for (const mark of [...layout.marks].sort((a, b) => a.near - b.near))
    drawMark(frame, mark, pictureOf(mark.picture.file), (line) =>
      depth.markRow(mark, line, farScale),
    );
  const standing = [
    ...layout.things.map((thing) => [thing, depth.thingBox(thing, farScale)]),
    ...layout.walls.map((wall) => [wall, depth.wallBox(wall)]),
  ];
  for (const [element, box] of standing.sort(([a], [b]) => a.y - b.y))
    upright(element, box);
  return frame;
}

/** The pictures to write, each with the name of its file. */
async function drawStills({ layout, farScale }) {
  const { MAPS } = await builtModule("sim/data/maps.js");
  const { SCENE_KINDS, SCENE_LAYOUTS } = await builtModule(
    "sim/data/scene-landscape.js",
  );
  const sky = skyColour();
  const pictureOf = (file) => readPicture(join(SPRITES, file));
  const keys =
    layout === undefined ? firstLayouts(MAPS, SCENE_KINDS) : [layout];
  return Promise.all(
    keys.map(async (key) => {
      if (!Object.hasOwn(SCENE_LAYOUTS, key))
        throw new Refusal(`the data hold no layout ${key}`);
      const drawn = SCENE_LAYOUTS[key];
      const kind = SCENE_KINDS[drawn.kind];
      if (kind === undefined)
        throw new Refusal(`the data hold no kind ${drawn.kind}`);
      const frame = await composeStill({
        layout: drawn,
        ground: kind.ground,
        sky,
        pictureOf,
        farScale,
      });
      return { file: kind.still, frame };
    }),
  );
}

// Node.js loads a script by its real path, so a path that leads through a link is
// resolved before the two are compared; a plain comparison would do nothing and end with 0.
if (
  existsSync(process.argv[1] ?? "") &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  let given;
  try {
    given = parseArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    for (const { file, frame } of await drawStills(given)) {
      writePicture(join(given.directory, file), frame);
      console.log(`wrote ${file}`);
    }
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
