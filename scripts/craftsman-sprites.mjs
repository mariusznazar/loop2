// Joins the parts of the craftsman into the finished sheets of standing, running, bending and dying
// that the game draws, and into the picture of his parts that a described movement puts together
// (D-539, D-711). It is run by hand before a commit, never by the build.
//
//   node scripts/craftsman-sprites.mjs
//
// From the materials in `assets/sprite-sources/craftsman/`, whose files `mage-materials.mjs` reads,
// it makes the craftsman in his starting clothes and writes `assets/sprites/craftsman-idle.png`,
// `craftsman-run.png`, `craftsman-bend.png`, `craftsman-death.png` and `craftsman-parts.png`, which are
// not edited by hand. Nothing is written unless all four sheets join. Built-in modules and the mage's
// joining only.
import { fileURLToPath, pathToFileURL } from "node:url";
import { makePictures } from "./mage-sprites.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/craftsman-sprites.mjs";

export class UsageError extends Error {}

/** Writes the pictures of the craftsman; returns the files written. */
export function makeSprites(repository = REPOSITORY) {
  return makePictures(repository, "craftsman");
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
