// Joins the parts of each craftsman into the finished sheets of standing, running, bending and dying,
// as variants the drawings page shows (D-601). It is run by hand before a commit, never by the build.
//
//   node scripts/craftsman-variants.mjs
//
// From every directory `assets/sprite-sources/craftsman-<label>/`, which holds what
// `mage-materials.mjs` reads for a mage, it makes the plain craftsman and the craftsman in the
// kaftan, each with its `variant.json`, in `assets/sprite-variants/characters/craftsman/<label>/`
// and `<label>-kaftan/`. The directory `craftsman/`, with no label, holds the materials of
// `craftsman-sprites.mjs` and is passed over. Nothing is written unless all of them join. Built-in
// modules, the mage's reading and joining and the skill's picture code only.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { Refusal } from "../.claude/skills/loop2-scene-art/cli.mjs";
import { writePicture } from "../.claude/skills/loop2-scene-art/image.mjs";
import { readFigure } from "./mage-materials.mjs";
import { joinFigure } from "./mage-sprites.mjs";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));
const USAGE = "usage: node scripts/craftsman-variants.mjs";
const FRAME = 64;
const MATERIALS = /^craftsman-(.*)$/;
const LABEL = /^[A-Za-z0-9-]+$/;
// The suffix of a variant's label and what the craftsman wears over the starting clothes in it.
const VARIANTS = [
  ["", []],
  ["-kaftan", ["kaftan"]],
];

export class UsageError extends Error {}

const sourcesOf = (repository) => join(repository, "assets", "sprite-sources");

// The labels of the craftsmen whose materials the repository holds, none included.
function labelsOf(sources) {
  let entries;
  try {
    entries = readdirSync(sources, { withFileTypes: true });
  } catch (error) {
    throw new Refusal(
      `${sources}: cannot be read (${error.code ?? error.name})`,
    );
  }
  const labels = [];
  for (const entry of entries) {
    const found = MATERIALS.exec(entry.name);
    if (!found || !entry.isDirectory()) continue;
    if (!LABEL.test(found[1]))
      throw new Refusal(
        `${join(sources, entry.name)}: unknown name: a label is letters without diacritics, digits and hyphens`,
      );
    labels.push(found[1]);
  }
  for (const label of labels) {
    const taken = labels.find((other) => label === `${other}-kaftan`);
    if (taken !== undefined)
      throw new Refusal(
        `${join(sources, `craftsman-${label}`)}: its plain variant would take the directory of craftsman ${taken} in the kaftan`,
      );
  }
  return labels.sort();
}

/** Every variant of every craftsman of the repository, joined in memory: its directory and its files. */
export function makeVariants(repository = REPOSITORY) {
  const sources = sourcesOf(repository);
  return labelsOf(sources).flatMap((label) => {
    const figure = readFigure(join(sources, `craftsman-${label}`));
    return VARIANTS.map(([suffix, worn]) => {
      const { sheets } = joinFigure(figure, worn);
      return {
        directory: `assets/sprite-variants/characters/craftsman/${label}${suffix}`,
        sheets,
        description: {
          frames: Object.fromEntries(
            Object.entries(sheets).map(([name, sheet]) => [
              name,
              sheet.width / FRAME,
            ]),
          ),
        },
      };
    });
  });
}

/** Writes the variants, after all of them have joined; returns the files written. */
export function makeSprites(repository = REPOSITORY) {
  const variants = makeVariants(repository);
  if (variants.length === 0)
    throw new Refusal(
      `${sourcesOf(repository)}: it holds no directory craftsman-<label>`,
    );
  const written = [];
  for (const { directory, sheets, description } of variants) {
    mkdirSync(join(repository, directory), { recursive: true });
    for (const [name, sheet] of Object.entries(sheets)) {
      writePicture(join(repository, directory, `${name}.png`), sheet);
      written.push(`${directory}/${name}.png`);
    }
    writeFileSync(
      join(repository, directory, "variant.json"),
      `${JSON.stringify(description, null, 2)}\n`,
    );
    written.push(`${directory}/variant.json`);
  }
  return written;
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
