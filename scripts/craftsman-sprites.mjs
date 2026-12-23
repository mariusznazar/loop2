// Joins the parts of the craftsman into the finished sheets of standing, running, bending and dying
// that the game draws (D-539). It is run by hand before a commit, never by the build.
//
//   node scripts/craftsman-sprites.mjs
//
// From the materials in `assets/sprite-sources/craftsman/`, whose files `mage-materials.mjs` reads,
// it makes the craftsman in his starting clothes and writes `assets/sprites/craftsman-idle.png`,
// `craftsman-run.png`, `craftsman-bend.png` and `craftsman-death.png`, which are not edited by hand.
// Nothing is written unless all four sheets join. Built-in modules, the mage's reading and joining
// and the skill's picture code only.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { writePicture } from "../.claude/skills/loop2-scene-art/image.mjs";
import { readFigure } from "./mage-materials.mjs";
import { joinFigure } from "./mage-sprites.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/craftsman-sprites.mjs";

export class UsageError extends Error {}

/** Writes the sheets of the craftsman, after all of them have joined; returns the files written. */
export function makeSprites(repository = REPOSITORY) {
  const materials = join(repository, "assets", "sprite-sources", "craftsman");
  const { sheets } = joinFigure(readFigure(materials), []);
  mkdirSync(join(repository, "assets", "sprites"), { recursive: true });
  return Object.entries(sheets).map(([name, sheet]) => {
    const file = `assets/sprites/craftsman-${name}.png`;
    writePicture(join(repository, file), sheet);
    return file;
  });
}

export function readArguments(argv) {
  if (argv.length > 0)
    throw new UsageError(`expected no argument, got ${argv.length}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try {
    readArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    for (const path of makeSprites()) console.log(`wrote ${path}`);
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
