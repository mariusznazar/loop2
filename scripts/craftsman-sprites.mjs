// Joins the parts of the craftsman into the pictures the game takes: for the body, the starting clothes
// of each gear place and each worn item a picture of its frames of standing, running and dying and one
// of every drawing of the parts (D-539, D-711). It is run by hand before a commit, never by the build.
//
//   node scripts/craftsman-sprites.mjs
//
// From the materials in `assets/sprite-sources/craftsman/`, whose files `mage-materials.mjs` reads, it
// writes `assets/sprites/craftsman-<layer>.png` and `craftsman-<layer>-parts.png` of each layer.
// Nothing is written unless everything joins. It also names, and leaves in place, each `craftsman-`
// picture there that it no longer makes. After a change of an input, run it,
// remove the files it names as obsolete and commit all it wrote; none of it is edited by hand.
// Built-in modules and the mage's joining only.
//
// A new worn thing, `<name>` being its item's identifier in lower-case words with hyphens:
// 1. Draw `<name>.png` in the materials of every character, `assets/sprite-sources/mage/`,
//    `assets/sprite-sources/craftsman/` and `assets/sprite-sources/cook/`, in the cell of every drawing
//    of the parts of its place.
// 2. Add `<name>` to `gear.worn` in `parts.json` of each.
// 3. Run `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs` and
//    `node scripts/cook-sprites.mjs`.
// 4. Add the item's entry, `layer("<name>")`, to `worn` in `src/browser/sim/data/worn-things.ts`.
// 5. Name its six files in `README.md` and in `PACK_OF_SPRITE` of `tests/view/icons.test.mjs`.
// 6. Look at it on the drawings page (`npm run drawings`).
// 7. Run `worn-coverage` and `icons` of `tests/view/`, `tests/mage-sprites.test.mjs` and
//    `tests/cook-sprites.test.mjs`, which name what is missing, and add it to the lists of
//    `scene-pictures`, `standing-figure`, `drawings-list` and `drawings-page` there.
import { existsSync, realpathSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { makePictures, reportOf } from "./mage-sprites.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/craftsman-sprites.mjs";

export class UsageError extends Error {}

/** Writes the pictures of the craftsman; returns what `makePictures` returns. */
export function makeSprites(repository = REPOSITORY) {
  return makePictures(repository, "craftsman");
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
