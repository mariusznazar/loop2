import { spawnSync } from "node:child_process";
import { existsSync, realpathSync } from "node:fs";
import { copyFile, readdir, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  checkSpriteFiles,
  copySpriteFiles,
  copyStaticFiles,
} from "./static-files.mjs";

const root = new URL("../", import.meta.url);
const compiler = fileURLToPath(
  new URL("node_modules/typescript-compiler/bin/tsc", root),
);
const USAGE = "usage: node scripts/build.mjs [--check]";

export class UsageError extends Error {}

export function readArguments(argv) {
  if (argv.length > 1 || (argv.length === 1 && argv[0] !== "--check"))
    throw new UsageError(`unknown or repeated argument: ${argv.join(" ")}`);
  return { checkOnly: argv.length === 1 };
}

// A module left by an earlier build would be served or imported silently (D-266). A build that stops
// removes the same two directories, so nothing of the page or of a variant stays from it (D-600).
async function removeBuildOutput() {
  for (const directory of ["dist/public/", "dist/browser/"])
    await rm(new URL(directory, root), { recursive: true, force: true });
}

async function stopBuild(message) {
  console.error(message);
  await removeBuildOutput();
  return 1;
}

// The drawings page is compiled with the rest of the browser's code into dist/browser/drawings/,
// since tsconfig.browser.json does not keep out a module that game code imports (D-600).
async function compiledDrawings() {
  let names;
  try {
    names = await readdir(new URL("dist/browser/drawings/", root), {
      recursive: true,
    });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  return names.map(
    (name) => `dist/browser/drawings/${name.replaceAll("\\", "/")}`,
  );
}

// Gives the exit code for the end of the command to set. Nothing here calls process.exit: in Node.js
// 24 it waits for the threads that compile JavaScript in the background, and one of them may wait for
// the main thread, so that now and then a stopped build never ends (nodejs/node#64274).
async function buildGame(checkOnly) {
  const { build } = await import("esbuild");

  // A sprite file that holds more than pixels stops the build, naming it, before anything is removed
  // or written (D-273); the check of --check stays as it is.
  if (!checkOnly) {
    try {
      await checkSpriteFiles(root);
    } catch (error) {
      console.error(error.message);
      return 1;
    }
  }

  if (!checkOnly) await removeBuildOutput();

  // The simulation is checked first and on its own, with the library of the JavaScript language alone
  // and no ambient types, so a name of the page or of Node.js in it stops the build before anything is
  // emitted. The configuration emits nothing: the browser's configuration compiles those files.
  for (const config of [
    "tsconfig.sim.json",
    "tsconfig.browser.json",
    "tsconfig.server.json",
  ]) {
    const result = spawnSync(
      process.execPath,
      [compiler, "-p", config, ...(checkOnly ? ["--noEmit"] : [])],
      {
        cwd: fileURLToPath(root),
        stdio: "inherit",
      },
    );
    if (result.error) throw result.error;
    if (result.status !== 0) return result.status ?? 1;
  }

  if (!checkOnly) {
    const page = await compiledDrawings();
    if (page.length > 0)
      return stopBuild(
        `The drawings page must not be in the game's build (D-600), yet game code brings in: ${page.join(", ")}`,
      );

    const out = new URL("dist/public/", root);
    const { metafile } = await build({
      absWorkingDir: fileURLToPath(root),
      entryPoints: ["dist/browser/main.js"],
      outfile: "dist/public/main.js",
      bundle: true,
      format: "esm",
      platform: "browser",
      target: "es2022",
      minify: true,
      metafile: true,
      // A PNG the code imports is written into the bundle as a data address, so it needs no request
      // of its own (D-552).
      loader: { ".png": "dataurl" },
      // React's packages choose their production build by this value, which esbuild
      // sets by itself only while all of its minifying stays on.
      define: { "process.env.NODE_ENV": '"production"' },
    });
    // A variant of a drawing stays out of the game until the human chooses it (D-601), and a file of
    // the drawings page stays out of it too (D-600), so the bundle must not take one in, whatever the
    // code imports. The compiled modules of the page are stopped above; a picture is not compiled.
    // The case of letters does not count, since a file system that does not tell cases apart takes an
    // import written in another.
    const keptOut = Object.keys(metafile.inputs).filter((input) =>
      /^(assets\/sprite-variants|src\/browser\/drawings)\//i.test(
        input.replaceAll("\\", "/"),
      ),
    );
    if (keptOut.length > 0)
      return stopBuild(
        `The game's code imports a variant of a drawing or a file of the drawings page, which must stay out of the build (D-600, D-601): ${keptOut.join(", ")}`,
      );
    await copyFile(
      new URL("src/browser/index.html", root),
      new URL("index.html", out),
    );
    await copyStaticFiles(root, out);
    await copySpriteFiles(root, out);
  }
  return 0;
}

// Node.js loads a script by its real path, so a path that leads through a link is
// resolved before the two are compared; a plain comparison would do nothing and end with 0.
if (
  existsSync(process.argv[1] ?? "") &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  let given;
  try {
    given = readArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  try {
    process.exitCode = await buildGame(given.checkOnly);
  } catch (error) {
    // Left to Node.js, a failure nothing handles may end as process.exit does, that is never.
    console.error(error);
    process.exitCode = 1;
  }
}
