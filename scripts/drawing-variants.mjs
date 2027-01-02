import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { checkPng } from "./png-check.mjs";

// Reads the variants of the drawings from `<kind>/<identifier>/<label>/`, each holding one PNG per
// part and an optional `variant.json` (D-601). It checks every picture with
// `checkPng`, measures a frame from the picture and the frames the description gives, and returns the
// variants with the addresses the page loads them from. A file that is missing is no refusal: the page
// shows it as a gap. Any other file it refuses by its name. Nothing runs when the module is imported.
//
// `known` gives what the data know: `characters` and `creatures` map a key to its motions, `things`
// maps `campfire` and `dust` to their parts, `props` lists the keys of the props, each with the part
// `picture`, `held` maps each picture of a thing a hand holds, by its file name without the ending, to
// its frames and the width of one, which a variant of it has too, with the part `picture`, and `landscapes` maps a kind of
// place to the keys of its pictures. `presentLabel` is the label of the picture the game has now, which
// the page shows in every row, so a variant cannot take it.

const KINDS = ["characters", "creatures", "things", "landscapes"];
const RESERVED = ["campfire", "dust"];
const LABEL = /^[A-Za-z0-9-]+$/;
const README = "README.md";
const DESCRIPTION = "variant.json";
const DESCRIPTION_KEYS = ["frames", "sink"];

function refuse(path, reason) {
  throw new Error(`${path} is no drawing variant: ${reason}`);
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function entriesOf(path) {
  return readdirSync(path, { withFileTypes: true })
    .map((entry) => {
      const full = join(path, entry.name);
      if (entry.isDirectory())
        return { name: entry.name, path: full, directory: true };
      if (entry.isFile())
        return { name: entry.name, path: full, directory: false };
      return refuse(full, "it is neither a file nor a folder");
    })
    .sort((a, b) => (a.name < b.name ? -1 : 1));
}

function foldersOf(path) {
  return entriesOf(path).map((entry) => {
    if (!entry.directory)
      refuse(entry.path, "a file stands where a folder is expected");
    return entry;
  });
}

// The parts a key of a kind has, or the refusal of a key the data do not know.
function partsOf(kind, identifier, path, known) {
  if (kind === "things") {
    if (known.props.includes(identifier)) return ["picture"];
    if (Object.hasOwn(known.held, identifier)) return ["picture"];
  }
  if (!Object.hasOwn(known[kind], identifier))
    refuse(path, `the data know no ${kind} named ${identifier}`);
  return known[kind][identifier];
}

// The description of a label: its frames and its sink, or the empty one where the file is missing.
function readDescription(folder, kind, entries) {
  const found = entries.find((entry) => entry.name === DESCRIPTION);
  if (found === undefined)
    return { path: join(folder, DESCRIPTION), frames: {}, sink: undefined };
  if (found.directory)
    refuse(found.path, "it is a folder, not the description");
  let value;
  try {
    value = JSON.parse(readFileSync(found.path, "utf8"));
  } catch {
    refuse(found.path, "it cannot be read as JSON");
  }
  if (!isObject(value)) refuse(found.path, "it is not an object");
  for (const key of Object.keys(value))
    if (!DESCRIPTION_KEYS.includes(key))
      refuse(found.path, `it gives ${key}, which no description gives`);
  if (value.frames !== undefined && !isObject(value.frames))
    refuse(found.path, "its frames are not an object");
  if ("sink" in value && kind !== "creatures")
    refuse(found.path, `a sink belongs to a creature, not to a ${kind}`);
  return {
    path: found.path,
    frames: value.frames ?? {},
    sink: value.sink,
  };
}

// The frames a variant has, and the width of one, because the game's picture has them: a held thing's
// alone, which the hand grips at a pixel the data give.
function fixedFrames(kind, identifier, known) {
  return kind === "things" && Object.hasOwn(known.held, identifier)
    ? known.held[identifier]
    : undefined;
}

function readFiles(
  kind,
  identifier,
  label,
  entries,
  parts,
  description,
  fixed,
) {
  const pictures = [];
  for (const entry of entries) {
    if (entry.name === DESCRIPTION) continue;
    if (entry.directory)
      refuse(entry.path, "a folder stands where a picture is expected");
    if (!entry.name.endsWith(".png"))
      refuse(entry.path, "it is neither a PNG picture nor the description");
    const part = entry.name.slice(0, -".png".length);
    if (!parts.includes(part))
      refuse(entry.path, `the data know no part named ${part}`);
    pictures.push({ part, path: entry.path });
  }

  const { frames } = description;
  for (const part of Object.keys(frames))
    if (!pictures.some((picture) => picture.part === part))
      refuse(
        description.path,
        `it gives frames for ${part}, which is not there`,
      );
  if (kind === "characters" || kind === "creatures")
    for (const { part } of pictures)
      if (!Object.hasOwn(frames, part))
        refuse(description.path, `it gives no frames for ${part}`);

  return pictures.map(({ part, path }) => {
    const bytes = readFileSync(path);
    checkPng(bytes, path);
    const width = bytes.readUInt32BE(16);
    const height = bytes.readUInt32BE(20);
    const count = Object.hasOwn(frames, part)
      ? frames[part]
      : (fixed?.frames ?? 1);
    if (kind === "landscapes" && count !== 1)
      refuse(description.path, "a landscape's pictures have one frame each");
    if (!Number.isInteger(count) || count < 1 || count > width)
      refuse(
        description.path,
        `the frames of ${part} are not a whole number that fits its picture`,
      );
    if (fixed !== undefined && count !== fixed.frames)
      refuse(
        description.path,
        `the picture of ${identifier} has ${fixed.frames} frames`,
      );
    if (width % count !== 0)
      refuse(path, `its width ${width} is not divided by its ${count} frames`);
    if (fixed !== undefined && width / count !== fixed.width)
      refuse(
        path,
        `its width ${width} does not hold ${count} frames of ${fixed.width}`,
      );
    return {
      part,
      address: `sprite-variants/${kind}/${identifier}/${label}/${part}.png`,
      width: width / count,
      height,
      frames: count,
    };
  });
}

function readVariant(kind, identifier, labelEntry, parts, fixed, presentLabel) {
  const label = labelEntry.name;
  if (!LABEL.test(label))
    refuse(
      labelEntry.path,
      "its label is not letters without diacritics, digits and hyphens",
    );
  if (label === presentLabel)
    refuse(
      labelEntry.path,
      `the label ${presentLabel} is the present drawing's own`,
    );
  const entries = entriesOf(labelEntry.path);
  const description = readDescription(labelEntry.path, kind, entries);
  const files = readFiles(
    kind,
    identifier,
    label,
    entries,
    parts,
    description,
    fixed,
  );
  const variant = { kind, identifier, label, files };
  if (kind === "creatures") {
    const sink = description.sink === undefined ? 0 : description.sink;
    const lowest = Math.min(Infinity, ...files.map((file) => file.height));
    if (!Number.isInteger(sink) || sink < 0 || sink >= lowest)
      refuse(
        description.path,
        "its sink is not a whole number of rows that fits the frame",
      );
    variant.sink = sink;
  }
  return variant;
}

/**
 * The variants in the directory `sprite-variants`, in the order of their kinds, keys and labels. The
 * directory's README is passed over; any other file, folder or name the data do not know is refused.
 * A directory that does not exist holds no variants.
 */
export function readDrawingVariants(directory, known) {
  // A variant is checked against the label of the present drawing, and a missing label would let the
  // variant named as that drawing pass, so a reader not handed the label stops the command.
  if (typeof known.presentLabel !== "string")
    refuse(directory, "the label of the present drawing is not handed over");
  // A prop of the data keyed like the campfire or the dust would share its group on the page, so the
  // data alone stop the command, whether or not a variant of the prop is on disk.
  for (const key of known.props)
    if (RESERVED.includes(key))
      refuse(
        directory,
        `a prop's key is ${key}, which the things keep for themselves`,
      );
  if (!existsSync(directory)) return [];
  const variants = [];
  for (const kindEntry of entriesOf(directory)) {
    if (!kindEntry.directory && kindEntry.name === README) continue;
    if (!kindEntry.directory || !KINDS.includes(kindEntry.name))
      refuse(kindEntry.path, "it is neither the README nor a kind of drawing");
    for (const identifierEntry of foldersOf(kindEntry.path)) {
      const parts = partsOf(
        kindEntry.name,
        identifierEntry.name,
        identifierEntry.path,
        known,
      );
      const fixed = fixedFrames(kindEntry.name, identifierEntry.name, known);
      for (const labelEntry of foldersOf(identifierEntry.path))
        variants.push(
          readVariant(
            kindEntry.name,
            identifierEntry.name,
            labelEntry,
            parts,
            fixed,
            known.presentLabel,
          ),
        );
    }
  }
  return variants;
}
