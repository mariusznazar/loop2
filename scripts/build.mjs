import { spawnSync } from "node:child_process";
import { copyFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import {
  checkSpriteFiles,
  copySpriteFiles,
  copyStaticFiles,
} from "./static-files.mjs";

const root = new URL("../", import.meta.url);
const compiler = fileURLToPath(
  new URL("node_modules/typescript-compiler/bin/tsc", root),
);
const checkOnly = process.argv.includes("--check");

// A sprite file that holds more than pixels stops the build, naming it, before anything is removed
// or written (D-273); the check of --check stays as it is.
if (!checkOnly) {
  try {
    await checkSpriteFiles(root);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

// A module left by an earlier build would be served or imported silently (D-266).
if (!checkOnly) {
  for (const directory of ["dist/public/", "dist/browser/"])
    await rm(new URL(directory, root), { recursive: true, force: true });
}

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
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (!checkOnly) {
  const out = new URL("dist/public/", root);
  await build({
    absWorkingDir: fileURLToPath(root),
    entryPoints: ["dist/browser/main.js"],
    outfile: "dist/public/main.js",
    bundle: true,
    format: "esm",
    platform: "browser",
    target: "es2022",
    minify: true,
    // A PNG the code imports is written into the bundle as a data address, so it needs no request
    // of its own (D-552).
    loader: { ".png": "dataurl" },
    // React's packages choose their production build by this value, which esbuild
    // sets by itself only while all of its minifying stays on.
    define: { "process.env.NODE_ENV": '"production"' },
  });
  await copyFile(
    new URL("src/browser/index.html", root),
    new URL("index.html", out),
  );
  await copyStaticFiles(root, out);
  await copySpriteFiles(root, out);
}
