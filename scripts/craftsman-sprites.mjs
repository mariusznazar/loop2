// Joins the craftsman's body strips and its outfit layers into the four finished sprite files of
// assets/sprites/ (D-539), so that the game takes them as it takes the mage's.
//
//   node scripts/craftsman-sprites.mjs [directory with body-idle.png, body-run.png, body-bend.png and body-death.png]
//
// The body strips, cut from the pack with the skill loop2-scene-art, lie beside the outfit layers in
// assets/sprite-sources/craftsman/ (D-539); a directory named as the argument gives other strips.
// Nothing is written unless all four sheets join. Built-in modules and the skill's picture code only.
import { statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import {
  readPicture,
  writePicture,
} from "../.claude/skills/loop2-scene-art/image.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE =
  "usage: node scripts/craftsman-sprites.mjs [directory with body-idle.png, body-run.png, body-bend.png and body-death.png]";
export const FRAME = 64;

const sources = (repository) =>
  join(repository, "assets", "sprite-sources", "craftsman");

// Per sheet: its frames and, for each frame, the shift in whole pixels across and down that puts
// the figure where the mage's stands: the lowest pixel on the last row, as in every frame of the
// mage. The pack draws the frames of one sheet to different last rows, so a frame has its own shift.
export const SHEETS = [
  { name: "idle", frames: 4, shifts: repeat([0, 16], 4) },
  {
    name: "run",
    frames: 6,
    shifts: [
      [0, 17],
      [0, 16],
      [0, 16],
      [0, 18],
      [0, 17],
      [0, 17],
    ],
  },
  { name: "bend", frames: 6, shifts: repeat([0, 16], 6) },
  {
    name: "death",
    frames: 8,
    shifts: [
      [0, 16],
      [0, 16],
      [0, 16],
      [0, 14],
      [0, 15],
      [0, 15],
      [0, 9],
      [0, 10],
    ],
  },
];

export class UsageError extends Error {}

function repeat(shift, count) {
  return Array.from({ length: count }, () => [...shift]);
}

function placeOf(sheet, frame) {
  return frame === undefined
    ? `craftsman ${sheet.name}`
    : `craftsman ${sheet.name}, frame ${frame + 1}`;
}

function checkSize(sheet, what, picture, width) {
  if (picture.width !== width || picture.height !== FRAME)
    throw new Refusal(
      `${placeOf(sheet)}: the ${what} is ${picture.width} x ${picture.height}, where ${sheet.frames} frames give ${width} x ${FRAME}`,
    );
}

// The finished picture of one sheet. An opaque outfit pixel replaces the body's, a transparent
// one leaves it, and the result moves by the shift of its frame.
export function joinSheet(sheet, body, outfit) {
  const width = sheet.frames * FRAME;
  checkSize(sheet, "body", body, width);
  checkSize(sheet, "outfit", outfit, width);
  const data = new Uint8Array(width * FRAME * 4);
  for (let y = 0; y < FRAME; y++)
    for (let x = 0; x < width; x++) {
      const at = (y * width + x) * 4;
      const frame = Math.floor(x / FRAME);
      const column = x % FRAME;
      const alpha = outfit.data[at + 3];
      if (alpha !== 0 && alpha !== 255)
        throw new Refusal(
          `${placeOf(sheet, frame)}: the outfit pixel at ${column},${y} is partly transparent (alpha ${alpha})`,
        );
      const source = alpha === 255 ? outfit.data : body.data;
      if (source[at + 3] === 0) continue;
      const [dx, dy] = sheet.shifts[frame];
      const movedColumn = column + dx;
      const movedRow = y + dy;
      if (
        movedColumn < 0 ||
        movedColumn >= FRAME ||
        movedRow < 0 ||
        movedRow >= FRAME
      )
        throw new Refusal(
          `${placeOf(sheet, frame)}: the visible pixel at ${column},${y} would leave the frame under the shift ${dx},${dy}`,
        );
      data.set(
        source.subarray(at, at + 4),
        (movedRow * width + frame * FRAME + movedColumn) * 4,
      );
    }
  return { width, height: FRAME, data };
}

export function readArguments(argv) {
  if (argv.length > 1)
    throw new UsageError(
      `expected at most one argument, the directory of the body strips, got ${argv.length}`,
    );
  return argv[0] ?? sources(REPOSITORY);
}

const bodyName = (sheet) => `body-${sheet.name}.png`;

function isFile(path) {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function missingBodyStrips(directory) {
  return SHEETS.map(bodyName).filter((name) => !isFile(join(directory, name)));
}

// Joins all four sheets before it writes any, so a refusal leaves every file as it was.
export function makeSprites(directory, repository = REPOSITORY) {
  const joined = SHEETS.map((sheet) => ({
    name: `craftsman-${sheet.name}.png`,
    picture: joinSheet(
      sheet,
      readPicture(join(directory, bodyName(sheet))),
      readPicture(join(sources(repository), `outfit-${sheet.name}.png`)),
    ),
  }));
  for (const { name, picture } of joined)
    writePicture(join(repository, "assets", "sprites", name), picture);
  return joined.map(({ name }) => name);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let directory;
  try {
    directory = readArguments(process.argv.slice(2));
    const missing = missingBodyStrips(directory);
    if (missing.length > 0)
      throw new UsageError(`${directory} lacks ${missing.join(", ")}`);
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    for (const name of makeSprites(directory)) console.log(`wrote ${name}`);
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
