// Joins the parts of the cook into the pictures the game takes: for the body, the starting clothes
// of each gear place and each worn item a picture of its frames of standing, running and dying and one
// of every drawing of the parts (D-539, D-711). It is run by hand before a commit, never by the build.
//
//   node scripts/cook-sprites.mjs
//
// From the materials in `assets/sprite-sources/cook/`, whose files `mage-materials.mjs` reads, it
// writes `assets/sprites/cook-<layer>.png` and `cook-<layer>-parts.png` of each layer.
// Nothing is written unless everything joins. It also names, and leaves in place, each `cook-`
// picture there that it no longer makes. After a change of an input, run it,
// remove the files it names as obsolete and commit all it wrote; none of it is edited by hand.
// Built-in modules and the mage's joining only.
//
// The steps of a new worn thing are in the header of `scripts/mage-sprites.mjs`, the same for every
// character.
import { existsSync, realpathSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { makePictures, reportOf } from "./mage-sprites.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/cook-sprites.mjs";

export class UsageError extends Error {}

/** Writes the pictures of the cook; returns what `makePictures` returns. */
export function makeSprites(repository = REPOSITORY) {
  return makePictures(repository, "cook");
}

export function readArguments(argv) {
  if (argv.length > 0)
    throw new UsageError(`expected no argument, got ${argv.length}`);
}

// Node.js loads a script by its real path, so a path that leads through a link is
// resolved before the two are compared; a plain comparison would do nothing and end with 0.
if (
  existsSync(process.argv[1] ?? "") &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  try {
    readArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    for (const line of reportOf(makeSprites())) console.log(line);
  } catch (error) {
    console.error(
      `error: ${error instanceof Error ? error.message : String(error)}`,
    );
    process.exit(1);
  }
}
