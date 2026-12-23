// Builds the drawings page (D-600) into dist/drawings/ and writes nothing outside it. Without
// --build-only it then serves that directory on 127.0.0.1 under /rysunki/ and opens it in the
// default browser.
//
//   node scripts/drawings.mjs [--build-only]
//
// The output holds all the page asks for under addresses relative to it, so a copy of the directory
// works under any subdirectory: the page and its code, its stylesheets, the pictures of the game,
// the pictures of the page's own directory under pictures/, the variants of the drawings with their
// list, and the licence of three.js. The compiler emits the page's modules into a staging directory;
// the data of the game and the list of what the page shows are read from there, and esbuild joins
// the page into one file. A command that stops leaves no dist/drawings/, so no half-made or outdated
// page is there to copy anywhere.
import { spawn, spawnSync } from "node:child_process";
import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { readDrawingVariants } from "./drawing-variants.mjs";
import {
  checkPictureFiles,
  checkSpriteFiles,
  copySpriteFiles,
  copyThreeLicence,
} from "./static-files.mjs";

export class UsageError extends Error {}

// The pictures of the page's own directory, and where they stand in the output. A drawing of the
// list names one by its address: "pictures/" and the file's place below that directory.
const OWN_DIRECTORY = "src/browser/drawings/";
const OWN_ADDRESS = "pictures/";

export function parseArguments(argv) {
  const values = {};
  for (const name of argv) {
    if (name !== "--build-only")
      throw new UsageError(`unknown argument ${name}`);
    if (name in values) throw new UsageError(`${name} given twice`);
    values[name] = true;
  }
  return { buildOnly: "--build-only" in values };
}

function compile(root) {
  const compiler = new URL("node_modules/typescript-compiler/bin/tsc", root);
  const result = spawnSync(
    process.execPath,
    [fileURLToPath(compiler), "-p", "tsconfig.drawings.json"],
    { cwd: fileURLToPath(root), stdio: "inherit" },
  );
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error("The drawings page does not compile.");
}

// What the data know of each thing a variant can stand for: its parts, by kind and key.
function knownParts({ characters, creatures, props, landscapes }) {
  const keysOf = (record, parts) =>
    Object.fromEntries(
      Object.entries(record).map(([key, value]) => [
        key,
        Object.keys(parts(value)),
      ]),
    );
  return {
    characters: keysOf(characters, (sheets) => sheets),
    creatures: keysOf(creatures, (sheets) => sheets),
    things: { campfire: ["full", "low"], dust: ["picture"] },
    props: Object.keys(props),
    landscapes: keysOf(landscapes, (landscape) => landscape.treePictures),
  };
}

// The list without variants takes pictures from the game's data alone, each under `/sprites/` or,
// from the page's own directory, under `pictures/`. The names are compared as they are written,
// since a server that tells cases apart would not find a file that differs in case.
async function checkPicturesOfData(root, groups, ownPictures) {
  const names = new Set(await readdir(new URL("assets/sprites/", root)));
  const own = new Set(ownPictures);
  const loads = groups
    .flatMap((group) => group.rows)
    .flatMap((row) => row.cells)
    .flatMap((cell) => cell.loads ?? []);
  for (const { address } of loads) {
    // The page asks for the address as it is written, where "#" and "?" end a name and "%" starts
    // a code, so it would get another file or none.
    if (/[#?%]/.test(address))
      throw new Error(
        `the page cannot ask for ${address}: its name holds "#", "?" or "%"`,
      );
    if (address.startsWith(OWN_ADDRESS)) {
      const name = address.slice(OWN_ADDRESS.length);
      if (!own.has(name))
        throw new Error(
          `${OWN_DIRECTORY} holds no ${name}, which the data name`,
        );
      continue;
    }
    const name = address.slice("/sprites/".length);
    if (!names.has(name) || !name.endsWith(".png"))
      throw new Error(`assets/sprites/ holds no ${name}, which the data name`);
  }
}

// The fonts stand at addresses from the root of the domain, which a copy under a subdirectory does
// not have, so the page goes without them and its text takes the next font of the token's list.
function withoutFontFaces(css) {
  const rule =
    /@font-face\s*\{(?:\/\*[\s\S]*?\*\/|"[^"]*"|[^}"/]|\/(?!\*))*\}/gi;
  const stripped = css.replace(rule, "");
  if (/@font-face/i.test(stripped))
    throw new Error("src/browser/tokens.css keeps an @font-face rule");
  return stripped;
}

async function bundle(root, staging, out) {
  const { build } = await import("esbuild");
  await build({
    absWorkingDir: fileURLToPath(root),
    entryPoints: [fileURLToPath(new URL("drawings/drawings.js", staging))],
    outfile: fileURLToPath(new URL("drawings.js", out)),
    bundle: true,
    format: "esm",
    platform: "browser",
    target: "es2022",
    minify: true,
    // React's packages choose their production build by this value.
    define: { "process.env.NODE_ENV": '"production"' },
  });
}

async function copyOwnPictures(root, out, names) {
  const source = fileURLToPath(new URL(OWN_DIRECTORY, root));
  const target = fileURLToPath(new URL(OWN_ADDRESS, out));
  for (const name of names) {
    await mkdir(dirname(join(target, name)), { recursive: true });
    await copyFile(join(source, name), join(target, name));
  }
}

async function copyPage(root, out, variants) {
  const tokens = await readFile(
    new URL("src/browser/tokens.css", root),
    "utf8",
  );
  await writeFile(new URL("tokens.css", out), withoutFontFaces(tokens));
  for (const source of [
    "styles.css",
    "drawings/index.html",
    "drawings/drawings.css",
  ])
    await copyFile(
      new URL(`src/browser/${source}`, root),
      new URL(source.replace("drawings/", ""), out),
    );
  // The address of a file of a variant is its place below assets/ and below the output alike.
  for (const { address } of variants.flatMap((variant) => variant.files)) {
    await mkdir(new URL("./", new URL(address, out)), { recursive: true });
    await copyFile(new URL(`assets/${address}`, root), new URL(address, out));
  }
  await writeFile(
    new URL("variants.json", out),
    `${JSON.stringify(variants, null, 2)}\n`,
  );
  await copySpriteFiles(root, out);
  await copyThreeLicence(root, out);
}

async function writeDrawings(root, out) {
  await checkSpriteFiles(root);
  const ownPictures = await checkPictureFiles(new URL(OWN_DIRECTORY, root), {
    recursive: true,
  });
  const staging = new URL("staging/", out);
  compile(root);
  const load = (name) => import(new URL(`drawings/${name}.js`, staging).href);
  const { drawingsList, GAME_DRAWINGS } = await load("drawings-list");
  const { TRIAL } = await load("trial-movement");
  const variants = readDrawingVariants(
    fileURLToPath(new URL("assets/sprite-variants/", root)),
    knownParts(GAME_DRAWINGS),
  );
  // The trial joins the data as it does on the page, so that its picture is checked too.
  const shown = drawingsList({ ...GAME_DRAWINGS, trial: TRIAL }, []);
  await checkPicturesOfData(root, shown, ownPictures);
  await bundle(root, staging, out);
  await copyPage(root, out, variants);
  await copyOwnPictures(root, out, ownPictures);
  await rm(staging, { recursive: true, force: true });
}

/** Builds the page of the repository at `root`, a URL ending in "/". */
export async function buildDrawings(root) {
  const out = new URL("dist/drawings/", root);
  await rm(out, { recursive: true, force: true });
  try {
    await writeDrawings(root, out);
  } catch (error) {
    await rm(out, { recursive: true, force: true });
    throw error;
  }
}

// Serves the built page on 127.0.0.1 alone, under /rysunki/, at a port the system picks, and
// resolves to the listening server. Nothing else is served: a path outside that subdirectory gets
// no file, and express.static refuses a path that leads out of the directory (drawings-server-access).
// express is imported here, not at the top, so importing this file needs no node_modules.
export async function serveDrawings(directory) {
  const { default: express } = await import("express");
  const app = express();
  app.use("/rysunki", express.static(directory));
  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1");
    server.once("listening", () => resolve(server));
    server.once("error", reject);
  });
}

// A launch that fails is no error: the address printed above stays.
function openInBrowser(url) {
  const [command, args] =
    process.platform === "win32"
      ? ["cmd", ["/c", "start", "", url]]
      : process.platform === "darwin"
        ? ["open", [url]]
        : ["xdg-open", [url]];
  try {
    const child = spawn(command, args, { stdio: "ignore", windowsHide: true });
    child.on("error", () => {});
    child.unref();
  } catch {
    // The address stays printed for the developer to open.
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let options;
  try {
    options = parseArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    console.error("usage: node scripts/drawings.mjs [--build-only]");
    process.exit(2);
  }
  const root = new URL("../", import.meta.url);
  await buildDrawings(root);
  if (!options.buildOnly) {
    const server = await serveDrawings(
      fileURLToPath(new URL("dist/drawings/", root)),
    );
    const url = `http://127.0.0.1:${server.address().port}/rysunki/`;
    console.log(`Drawings page: ${url} (Ctrl+C stops it)`);
    openInBrowser(url);
  }
}
