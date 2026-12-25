// The fingerprint of the balance instrument: what a result was counted from, as a digest, so that a
// saved result is taken only in place of the very same count (D-981). A line is all that one start
// gives: one kind of chunk with one set of arguments less its seeds or its take lists. The key of a
// line covers the code of the game the counting functions load, the code of the instrument and the
// version of Node.js, the game's tables after the overlays, the maps the line plays with the maps that
// open them, the set of the resources that lie on any map, and the start. A result taken wrongly gives
// no symptom, so every doubt here ends in counting: a line whose key cannot be made whole has none, and
// the answer says why. The game's files are read from the root given, while the tables are the ones in
// memory, on which the command has laid its overlays, so a fingerprint is taken after they are laid.
// Nothing here writes a file or reads the clock, and the values given are not changed.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, realpathSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import {
  listWithoutHoles,
  ownData,
} from "../dist/browser/sim/document-checks.js";
import {
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
} from "../tests/sim/reference-programs.mjs";
import { archetypeOfProgram } from "./counted-programs.mjs";
import { prerequisitesOf } from "./engine.mjs";
import { OVERLAY_TABLES } from "./overlay.mjs";
import { needsOf } from "./program-needs.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const INSTRUMENT = "balance/";
const MAPS_FILE = "dist/browser/sim/data/maps.js";
const PROGRAMS_FILE = "tests/sim/reference-programs.mjs";
const SIMULATION_FILE = /^dist\/browser\/sim\/.+\.js$/;
const CODE_FILE = /\.(?:[mc]?[jt]s|tsx)$/;

/** The file that defines each chunk function a line is counted by; the list of loaded files starts from them. */
export const CHUNK_FILES = {
  runSeeds: "balance/engine.mjs",
  stockAttempts: "balance/stock.mjs",
  fedAttempts: "balance/stock.mjs",
};

/**
 * Of each chunk, the argument that is no part of the start of its line, and the maps the line plays. The
 * lines watch the reads of every other map by it too, so that the watch and the key speak of the same maps.
 */
export const LINES = {
  runSeeds: { spared: "seeds", played: ({ mapId }) => [mapId] },
  stockAttempts: {
    spared: "takes",
    played: ({ candidate }) => [candidate.mapId],
  },
  fedAttempts: {
    spared: "entries",
    played: ({ candidate }) => [candidate.mapId, candidate.feed.mapId],
  },
};

/** Why a fingerprint cannot be made; any other error is a fault of the code and goes on. */
class NoFingerprint extends Error {}

/** What `work` gives as a value that can be asked for later, or the reason it gives none. */
function settled(work) {
  try {
    return { value: work() };
  } catch (error) {
    if (!(error instanceof NoFingerprint)) throw error;
    return { reason: error.message };
  }
}

/** The value of a part made by `settled`; what stands on a part that has none has none itself. */
function need(part) {
  if (part.reason !== undefined) throw new NoFingerprint(part.reason);
  return part.value;
}

/** The answer to a caller: `{ digest }` of the texts `work` gives, or `{ reason }` where there is none. */
function digested(work) {
  const part = settled(work);
  return part.reason === undefined
    ? { digest: sha256(JSON.stringify(part.value)) }
    : part;
}

export function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

/** The entries of an object as text, in the order they stand in, which can matter to the game. */
function entriesText(object, place, holders, spared) {
  const texts = [];
  for (const key of Reflect.ownKeys(object)) {
    if (key === spared) continue;
    const at = `${place}.${String(key)}`;
    const data = ownData(object, key);
    if (typeof key === "symbol" || !data)
      throw new NoFingerprint(`${at} is no plain data`);
    if (!Object.prototype.propertyIsEnumerable.call(object, key))
      throw new NoFingerprint(`${at} is hidden, so it is no plain data`);
    texts.push(`${JSON.stringify(key)}:${textOf(data.value, at, holders)}`);
  }
  return `{${texts.join(",")}}`;
}

/**
 * The text of plain data, the same for no two values that differ. Refuses, naming its `place`, a value
 * JSON would drop, change or take for another. `spared` is a key of the outermost object left unread.
 */
function textOf(value, place, holders = [], spared = undefined) {
  if (value === null || ["string", "boolean"].includes(typeof value))
    return JSON.stringify(value);
  if (typeof value === "number") {
    if (!Number.isFinite(value) || Object.is(value, -0))
      throw new NoFingerprint(`${place} is a number JSON cannot give back`);
    return JSON.stringify(value);
  }
  if (typeof value !== "object")
    throw new NoFingerprint(`${place} is ${typeof value}, no plain data`);
  if (holders.includes(value))
    throw new NoFingerprint(`${place} holds itself, so it is no plain data`);
  const inside = [...holders, value];
  if (Array.isArray(value)) {
    const items = listWithoutHoles(value);
    if (!items) throw new NoFingerprint(`${place} is no plain list`);
    return `[${items.map((item, index) => textOf(item, `${place}[${index}]`, inside)).join(",")}]`;
  }
  if (Object.getPrototypeOf(value) !== Object.prototype)
    throw new NoFingerprint(`${place} is an object of a class, no plain data`);
  return entriesText(value, place, inside, spared);
}

function bytesOf(root, file) {
  try {
    return readFileSync(path.join(root, file));
  } catch (error) {
    throw new NoFingerprint(`${file} cannot be read: ${error.message}`);
  }
}

/** Each of the files of `root` with the digest of its bytes. */
function hashedFiles(root, files) {
  return files.map((file) => [file, sha256(bytesOf(root, file))]);
}

/** Every code file of the instrument, also one no run needs: a simpler rule that errs towards counting. */
function instrumentFiles(root) {
  let entries;
  try {
    entries = readdirSync(path.join(root, INSTRUMENT), {
      recursive: true,
      withFileTypes: true,
    });
  } catch (error) {
    throw new NoFingerprint(`${INSTRUMENT} cannot be read: ${error.message}`);
  }
  return entries
    .filter((entry) => !entry.isDirectory() && CODE_FILE.test(entry.name))
    .map((entry) =>
      path
        .relative(root, path.join(entry.parentPath, entry.name))
        .replaceAll("\\", "/"),
    )
    .sort();
}

const BUNDLE = {
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  outdir: "never-written",
  logLevel: "silent",
  logLimit: 0,
  tsconfigRaw: {},
};

/**
 * The files the chunk functions load, import after import, as esbuild lists them (environment fact
 * esbuild-metafile-inputs), each with its imports. An import esbuild leaves out of the list, a package
 * of Node.js or an address known only at run time, is a doubt like an error of the listing.
 */
export async function loadedFiles(root = REPOSITORY) {
  let listed;
  try {
    listed = await build({
      ...BUNDLE,
      absWorkingDir: realpathSync(root),
      entryPoints: [...new Set(Object.values(CHUNK_FILES))],
      metafile: true,
      logOverride: {
        "unsupported-dynamic-import": "warning",
        "unsupported-require-call": "warning",
        "indirect-require": "warning",
      },
    });
  } catch (error) {
    throw new NoFingerprint(
      `esbuild cannot list the loaded files: ${error.message}`,
    );
  }
  const [warning] = listed.warnings;
  if (warning)
    throw new NoFingerprint(
      `esbuild warns of the loaded files: ${warning.location?.file}: ${warning.text}`,
    );
  const { inputs } = listed.metafile;
  for (const [file, { imports }] of Object.entries(inputs))
    for (const each of imports)
      if (each.external)
        throw new NoFingerprint(
          `${file} loads ${each.path}, which is no file of the list`,
        );
  return inputs;
}

/** A plugin that gives `source` in place of the maps' file and leaves every other import out. */
function mapsReplacedBy(root, source) {
  const mapsFile = path.join(root, MAPS_FILE);
  return {
    name: "maps-replaced",
    setup({ onLoad, onResolve }) {
      onResolve({ filter: /.*/ }, ({ kind, path: name, resolveDir }) => {
        if (kind === "entry-point") return undefined;
        return path.resolve(resolveDir, name) === mapsFile
          ? { path: MAPS_FILE, namespace: "replaced" }
          : { path: name, external: true };
      });
      onLoad({ filter: /.*/, namespace: "replaced" }, () => ({
        contents: source,
        loader: "js",
      }));
    },
  };
}

/** The errors esbuild reports of each file, by file, where the maps' file holds `source`. */
async function errorsByFile(root, files, source, loader) {
  let errors = [];
  try {
    await build({
      ...BUNDLE,
      absWorkingDir: root,
      entryPoints: files,
      plugins: [mapsReplacedBy(root, source)],
      loader: { ".js": loader, ".mjs": loader },
    });
  } catch (error) {
    if (!error.errors) throw error;
    errors = error.errors;
  }
  const counts = new Map(files.map((file) => [file, 0]));
  for (const { location } of errors)
    counts.set(location?.file, (counts.get(location?.file) ?? 0) + 1);
  return counts;
}

/**
 * Whether each file of `inputs` that imports the maps' file takes from it the one name `MAPS` and
 * hands it on to no other file. esbuild tells it by its errors, with the maps' file replaced: one that
 * exports `MAPS` alone leaves an error for any other name; one that exports nothing leaves an error for
 * each name imported, so a statement with no error is a namespace, a bare import or a re-export of all;
 * and read as TypeScript, where a missing name handed on may be a type, a re-export leaves none. A file
 * with more than one import of the maps is not told apart, so it counts as taking another name.
 */
async function takeMapsAlone(root, inputs) {
  const importers = Object.entries(inputs)
    .map(([file, { imports }]) => ({
      file,
      kinds: imports
        .filter((each) => each.path === MAPS_FILE)
        .map(({ kind }) => kind),
    }))
    .filter(({ kinds }) => kinds.length > 0);
  if (importers.length === 0) return true;
  if (importers.some(({ kinds }) => kinds.join() !== "import-statement"))
    return false;
  const files = importers.map(({ file }) => file);
  const [others, names, kept] = await Promise.all([
    errorsByFile(root, files, "export const MAPS = {};", "js"),
    errorsByFile(root, files, "export {};", "js"),
    errorsByFile(root, files, "export {};", "ts"),
  ]);
  return (
    [others, names, kept].every((counts) => counts.size === files.length) &&
    files.every(
      (file) =>
        others.get(file) === 0 &&
        names.get(file) > 0 &&
        names.get(file) === kept.get(file),
    )
  );
}

/**
 * Whether `source`, the text of a module esbuild has read, is plain data and nothing else: constants
 * exported by name, each a list, an object with written keys, a string, a number, a boolean or null. The
 * text is reduced step by step, each such value to one `0`, so whatever is not known here stays in it and
 * the answer is no: also a value that is written another way than the game's data are.
 */
function isPlainDataModule(source) {
  let text = source
    .replace(
      /"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\/\/.*|\/\*[\s\S]*?\*\//g,
      (part) => (part.startsWith("/") ? " " : "0"),
    )
    .replace(/(?<![\w$.])-?\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?(?![\w$.])/gi, "0")
    .replace(/\s*([[\]{}:,;=])\s*/g, "$1")
    .replace(/(?<=[{,])[\w$]+:/g, ":")
    .replace(/(?<=[[,:=])(?:true|false|null)(?=[\]},;])/g, "0");
  for (let before; before !== text;) {
    before = text;
    text = text.replace(/\[(?:0,)*0?\]|\{(?::0,)*(?::0)?\}/g, "0");
  }
  return /^(?:export const [\w$]+=0;)+$/.test(text.trim());
}

/**
 * The files of plain data that only the maps' file loads, by a plain import. While the maps' file is left
 * out of the code, nothing of them reaches a run but through the values of `MAPS`, so they are left out
 * with it.
 */
function dataOfMapsAlone(root, inputs) {
  const importsOf = (file) =>
    Object.entries(inputs).flatMap(([importer, { imports }]) =>
      imports
        .filter((each) => each.path === file)
        .map(({ kind }) => ({ importer, kind })),
    );
  return Object.keys(inputs).filter((file) => {
    const taken = importsOf(file);
    return (
      taken.length > 0 &&
      taken.every(
        ({ importer, kind }) =>
          importer === MAPS_FILE && kind === "import-statement",
      ) &&
      isPlainDataModule(bytesOf(root, file).toString("utf8"))
    );
  });
}

/**
 * The code of the game: each loaded file outside the instrument with its digest. The maps' file is left
 * out only while its importers take `MAPS` alone and `MAPS` is plain data: then no function of it can
 * run once it has loaded, and what it did while loading stands in the values; the files of data that it
 * alone loads are left out with it. Else it counts as code, and the values of all the maps with it,
 * `everyMap`, since its functions could read any of them past the table; where those have no text either,
 * nothing can be told of what such a function reads.
 */
async function gameCode(root, inputs, ofInstrument, everyMap) {
  const files = Object.keys(inputs).filter(
    (file) => !ofInstrument.includes(file),
  );
  const stranger = files.find(
    (file) => !SIMULATION_FILE.test(file) && file !== PROGRAMS_FILE,
  );
  if (stranger !== undefined)
    throw new NoFingerprint(
      `${stranger} is loaded and is no file of the built simulation or the instrument`,
    );
  const alone = await takeMapsAlone(root, inputs);
  const byValue = alone && everyMap.reason === undefined;
  const leftOut = byValue ? [MAPS_FILE, ...dataOfMapsAlone(root, inputs)] : [];
  const hashed = files.filter((file) => !leftOut.includes(file)).sort();
  return {
    files: hashedFiles(root, hashed),
    everyMap: alone ? null : need(everyMap),
  };
}

/** The identifiers of the resources that lie on any map, once each: the one fact a run reads of all maps. */
function resourcesOnMaps() {
  const ids = new Set();
  for (const [mapId, { resources }] of Object.entries(MAPS))
    for (const { id } of resources) {
      if (typeof id !== "string")
        throw new NoFingerprint(`a resource of ${mapId} has no identifier`);
      ids.add(id);
    }
  return [...ids].sort();
}

/** What every fingerprint of one measurement stands on, read once, so that a later change in memory cannot part them. */
async function takenParts(root, node) {
  const instrument = settled(() => {
    const files = instrumentFiles(root);
    return { node, files: hashedFiles(root, files) };
  });
  const everyMap = settled(() => textOf(MAPS, "MAPS"));
  const tables = settled(() => {
    const others = Object.entries(OVERLAY_TABLES).filter(
      ([name]) => name !== "MAPS",
    );
    return others.map(([name, table]) => [name, textOf(table, name)]);
  });
  let code;
  try {
    const ofInstrument = need(instrument).files.map(([file]) => file);
    const inputs = await loadedFiles(root);
    code = { value: await gameCode(root, inputs, ofInstrument, everyMap) };
  } catch (error) {
    if (!(error instanceof NoFingerprint)) throw error;
    code = { reason: error.message };
  }
  const maps = new Map(
    Object.keys(MAPS).map((mapId) => [
      mapId,
      {
        data: settled(() => textOf(MAPS[mapId], `MAPS.${mapId}`)),
        openers: prerequisitesOf(mapId),
      },
    ]),
  );
  const resources = settled(resourcesOnMaps);
  return { instrument, code, tables, everyMap, maps, resources };
}

/** The own items of a fed attempt, which its entries share: part of the start, though its take lists are not. */
function ownItemsText(entries) {
  const [own, ...others] = new Set(
    entries.map(({ ownItems }) => textOf(ownItems, "the own items")),
  );
  if (own === undefined || others.length > 0)
    throw new NoFingerprint("the entries of a fed attempt share no own items");
  return own;
}

/** What the key of the line of the chunk `name` with the arguments `args` is a digest of. */
function lineMaterial(parts, name, args) {
  if (!Object.hasOwn(LINES, name))
    throw new NoFingerprint(`${name} is no chunk a line is counted by`);
  const { spared, played } = LINES[name];
  const start = textOf(args, "the start", [], spared);
  return {
    chunk: name,
    instrument: need(parts.instrument),
    code: need(parts.code),
    tables: need(parts.tables),
    resources: need(parts.resources),
    start,
    ownItems: name === "fedAttempts" ? ownItemsText(args.entries) : null,
    played: played(args).map((mapId) => {
      const map = parts.maps.get(mapId);
      if (map === undefined) throw new NoFingerprint(`${mapId} is no map`);
      return [mapId, need(map.data), map.openers];
    }),
  };
}

/** What the fingerprint of the game is a digest of, for a measurement of `choice`. */
function gameMaterial(parts, choice) {
  const given = Object.fromEntries(
    Object.entries(choice).filter(([, value]) => value !== undefined),
  );
  return {
    code: need(parts.code),
    tables: need(parts.tables),
    maps: need(parts.everyMap),
    choice: textOf(given, "the choice"),
    programs: choice.programIds.map((programId) =>
      textOf(
        {
          program: REFERENCE_PROGRAMS[programId],
          mapId: REFERENCE_PROGRAM_MAPS[programId],
          archetype: archetypeOfProgram(programId),
          needs: needsOf(programId),
        },
        `the program ${programId}`,
      ),
    ),
  };
}

/**
 * The fingerprints of one measurement, from the code under `root` and the tables in memory as they stand
 * now, so it is asked after the overlays are laid. Each is `{ digest }`, or `{ reason }`, a phrase that
 * says why there is none: `instrument`, of the instrument's code and the version of Node.js;
 * `keyOf(name, args)`, the key of the line of the chunk `name` with the arguments of the chunk whole,
 * its seeds or take lists being left out here; and `gameOf(choice)`, of the game in a full measurement,
 * where `choice` holds what was resolved to measure: `programIds` with the maps, the seeds and what else
 * the command chose, an undefined entry counting as one not given.
 */
export async function takeFingerprint({
  root = REPOSITORY,
  node = process.version,
} = {}) {
  const parts = await takenParts(realpathSync(root), node);
  return {
    instrument: digested(() => need(parts.instrument)),
    keyOf: (name, args) => digested(() => lineMaterial(parts, name, args)),
    gameOf: (choice) => digested(() => gameMaterial(parts, choice)),
  };
}
