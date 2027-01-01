// The command line of the balance instrument: `npm run balance -- <command> [flags]`, which builds
// the game and runs this file. The commands are `sweep`, `trace`, `loop`, `campaign`, `programs`,
// `check-map` and `progression`;
// `node balance/cli.mjs help` lists the flags of each. A command prints its result on standard
// output, or writes it to the file the flag `--out` names; `progression` keeps besides its saved
// results in the directory `--saved` names. The instrument writes nothing else and nothing into the
// repository unless a flag names a path there (D-429). A command lays the
// overlays of `--overlay` on the game's data in memory before the measurement and restores them
// after it, so the data files stay as they are. `progression` and `check-map` count on the threads
// that `--jobs` gives, or else that the free memory and the parallelism Node.js estimates allow up to
// a cap, and name their number on standard error (D-483).

import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import { availableParallelism, freemem } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ITEMS } from "../dist/browser/sim/data/items.js";
import { MAPS } from "../dist/browser/sim/data/maps.js";
import { isPlainObject } from "../dist/browser/sim/document-checks.js";
import { checkProgram } from "../dist/browser/sim/program-check.js";
import { REFERENCE_PROGRAMS } from "../tests/sim/reference-programs.mjs";
import { campaignSweep, programsOf } from "./campaign.mjs";
import { renderTable } from "./check-map.mjs";
import { programsWithoutThing } from "./counted-programs.mjs";
import { describePrograms, programLabels } from "./describe.mjs";
import {
  archetypeOf,
  buildGear,
  buildSkills,
  seedRange,
  sweep,
} from "./engine.mjs";
import { takeFingerprint } from "./fingerprint.mjs";
import { savedRecords } from "./lines.mjs";
import { loopSweep } from "./loop.mjs";
import { applyOverlay, readOverlay } from "./overlay.mjs";
import {
  PROGRESSION_SEEDS,
  measureProgression,
  renderProgression,
} from "./progression.mjs";
import { uncountedMap, wallOfAnother } from "./progression-refusals.mjs";
import { fingerprintLines, savedLine } from "./progression-text.mjs";
import {
  BUDGET_TEXT,
  DEFAULT_THREADS_CAP,
  threadLines,
  threadPlan,
  withThreads,
} from "./threads.mjs";
import { trace } from "./trace.mjs";

/** A refusal of what a person typed: its message is a sentence for them, with no stack. */
class UsageError extends Error {}

/** The seeds a command takes where `--seeds` names none. */
const DEFAULT_SEEDS = { text: "1-100", from: 1, to: 100 };
/** The seed of a trace where `--seeds` names none. */
const DEFAULT_TRACE_SEED = 1;
/** The file of the directory of `--saved` that keeps the best program of each map measured last. */
const LAST_BEST_FILE = "last-best.json";

const MEASURE_FLAGS = [
  "map",
  "program",
  "seeds",
  "chest",
  "practice",
  "ranks",
  "gear",
  "overlay",
  "cap",
  "out",
];

/** What each command's flags are; a flag of another command is refused. */
const COMMAND_FLAGS = {
  sweep: MEASURE_FLAGS,
  trace: MEASURE_FLAGS,
  loop: [
    "map",
    "program",
    "seeds",
    "chest",
    "practice",
    "ranks",
    "gear",
    "overlay",
    "hours",
    "no-resurrection",
    "out",
  ],
  campaign: ["player", "seeds", "overlay", "out"],
  programs: ["out"],
  "check-map": [
    "overlay",
    "maps",
    "programs",
    "practice",
    "ranks",
    "gear",
    "jobs",
    "out",
  ],
  progression: [
    "seeds",
    "tuning-seeds",
    "maps",
    "programs",
    "gear",
    "thing-program",
    "holder-programs",
    "full",
    "saved",
    "jobs",
    "out",
  ],
};

/** The flags that stand alone, with no value after them. */
const SWITCH_FLAGS = ["no-resurrection", "full"];

const USAGE = `npm run --silent balance -- <command> [flags]

commands and their flags
${Object.entries(COMMAND_FLAGS)
  .map(
    ([command, flags]) =>
      `  ${command}: ${flags.map((flag) => `--${flag}`).join(" ")}`,
  )
  .join("\n")}

--map         a map of the game, or one an overlay adds
--program     an identifier of the reference programs, or the path of a program file of the game's shape
--seeds       a range (1-500), a list (3,7,12) or both (1-5,9); default ${DEFAULT_SEEDS.text}, for progression 1-500
--tuning-seeds  for progression with --maps, seeds as --seeds gives them, on which the maps of --maps and
              the maps that open them are measured, each with the character the maps before it give,
              those maps measured on --seeds
--chest       the pieces in the chest, as stick=8,berry=7
--practice    the practice of the character's skills, as smallItemGathering=80
--ranks       the bought ranks of the branches, as keenEye=3
--gear        the gear of the character at the start of each map run, as mainHand=stick (a slot and an item that fits it);
              for progression, the gear a reference program names is put on over it
--overlay    overlay files laid on the game's data for the measurement; repeat the flag or list them
--cap         game minutes after which a map run is given up
--hours       real hours of the loop's readings, as 8,24,72
--no-resurrection  the loop starts with every use of the team's resurrection spent, the uses returning as in the game
--player      a player description: an identifier of balance/players/ or a file
--maps        the maps of the overlays to check, as sampleMap; default all of them; for
              progression the maps of the game, as forest,forestDeep; default all of them
--programs    identifiers of the reference programs to check; default all of them; for progression, a
              program counts for a map's best program only on the map it is written for and the maps after
              it, and only for the archetype it is written for
--thing-program  for progression, the reference program that holds the thing the walls of --maps ask for:
              each wall is also measured with its best other program and with this one, both with the
              stock its character has from the maps before it
--holder-programs  for progression with --thing-program, identifiers of the reference programs that hold
              the thing too: they are left out of the best other program and measured everywhere else
--full        for progression, the full measurement: every program on every map to the last seed, with
              --maps on those maps alone and the others counted as in the quick one, with the
              fingerprints of the game and of the instrument under the result; without it the quick one,
              whose first table shows the best program of each map alone
--saved       for progression without --full, a directory of saved results, made where it is not there:
              what was counted from the very same start is taken from it, and what is counted is written to it
--jobs        for check-map and progression, the number of threads to count on, a whole number of 1 or
              more; default the smallest of the parallelism Node.js estimates for a program on
              the computer less one, the threads the free memory at the start holds beyond
              ${BUDGET_TEXT}, and ${DEFAULT_THREADS_CAP}, at least one
--out        a file for the result (a directory for programs); with it nothing is printed
`;

/** A positive whole or fractional number, or a refusal naming the flag. */
function positiveNumber(text, flag) {
  const value = Number(text);
  if (text.trim() === "" || !Number.isFinite(value) || value <= 0)
    throw new UsageError(`${flag}: "${text}" is no number above 0`);
  return value;
}

/** A whole number of `from` or more, or null where the text is none. */
function wholeNumber(text, from = 0) {
  return /^\d+$/.test(text) && Number(text) >= from ? Number(text) : null;
}

/**
 * Seeds from a range (`1-500`), a list (`3,7,12`), one number (`40`) or a list whose items are
 * ranges (`1-5,9`), in the order written.
 */
export function parseSeeds(text, flag = "--seeds") {
  const seeds = [];
  for (const part of String(text).split(",")) {
    const [from, to, ...extra] = part.split("-");
    const start = wholeNumber(from);
    const end = to === undefined ? start : wholeNumber(to);
    if (start === null || end === null || extra.length > 0)
      throw new UsageError(
        `${flag}: "${part}" is no whole number or range of whole numbers`,
      );
    if (end < start)
      throw new UsageError(`${flag}: the range "${part}" runs backwards`);
    seeds.push(...seedRange(start, end));
  }
  return seeds;
}

/** Names with numbers from `stick=12,berry=3`; no text is no pair. `flag` names the flag in a refusal. */
export function parsePairs(text, flag = "pairs") {
  if (text === undefined || text === "") return {};
  const pairs = {};
  for (const pair of text.split(",")) {
    const [name, value, ...extra] = pair.split("=");
    const number = value === undefined || value === "" ? NaN : Number(value);
    if (
      name === "" ||
      extra.length > 0 ||
      !Number.isFinite(number) ||
      number < 0
    )
      throw new UsageError(
        `${flag}: pair "${pair}" is no name=number with a number of 0 or more`,
      );
    if (Object.hasOwn(pairs, name))
      throw new UsageError(`${flag}: pair "${name}" is given twice`);
    pairs[name] = number;
  }
  return pairs;
}

/**
 * The gear a `--gear` text names, from `mainHand=stick,pocket1=bandage`: each pair a slot and an item
 * that fits it, checked against the data. No text is no gear; a pair the data refuses, or a slot given
 * twice, is refused with the usage error.
 */
export function parseGear(text) {
  if (text === undefined || text === "") return {};
  const spec = {};
  for (const pair of text.split(",")) {
    const [slot, item, ...extra] = pair.split("=");
    if (slot === "" || item === undefined || item === "" || extra.length > 0)
      throw new UsageError(`--gear: pair "${pair}" is no slot=item`);
    if (Object.hasOwn(spec, slot))
      throw new UsageError(`--gear: slot "${slot}" is given twice`);
    spec[slot] = item;
  }
  try {
    return buildGear(spec);
  } catch (error) {
    throw new UsageError(`--gear: ${error.message}`);
  }
}

/** The number of threads `--jobs` gives: a whole number of 1 or more. */
function parseJobs(text) {
  const jobs = wholeNumber(text, 1);
  if (jobs === null)
    throw new UsageError(`--jobs: "${text}" is no whole number of 1 or more`);
  return jobs;
}

/** The real hours of the loop's readings from `8,24,72`. */
function parseHours(text) {
  return text.split(",").map((hours) => positiveNumber(hours, "--hours"));
}

/** The options a command reads, from the flags as typed. */
function readOptions(raw) {
  return {
    map: raw.map,
    program: raw.program,
    seeds: raw.seeds === undefined ? undefined : parseSeeds(raw.seeds),
    seedsText: raw.seeds,
    tuningSeeds:
      raw["tuning-seeds"] === undefined
        ? undefined
        : parseSeeds(raw["tuning-seeds"], "--tuning-seeds"),
    chest: parsePairs(raw.chest, "--chest"),
    practice: parsePairs(raw.practice, "--practice"),
    ranks: parsePairs(raw.ranks, "--ranks"),
    gear: parseGear(raw.gear),
    overlays: raw.overlay ?? [],
    cap: raw.cap === undefined ? undefined : positiveNumber(raw.cap, "--cap"),
    hours: raw.hours === undefined ? undefined : parseHours(raw.hours),
    resurrection: raw["no-resurrection"] !== true,
    player: raw.player,
    maps: raw.maps?.split(","),
    programs: raw.programs?.split(","),
    thingProgram: raw["thing-program"],
    holderPrograms: raw["holder-programs"]?.split(","),
    full: raw.full === true,
    saved: raw.saved,
    jobs: raw.jobs === undefined ? undefined : parseJobs(raw.jobs),
    out: raw.out,
  };
}

/**
 * The command and the options of a command line (the arguments after the program's name). A word
 * that is no command, a flag that is none of the command's, a flag with no value or given twice
 * (the overlay excepted) and a value that is no number where one is due are refused.
 */
export function parseArgs(argv) {
  const [command, ...rest] = argv;
  if (command === undefined)
    throw new UsageError(
      `no command given; the commands are ${Object.keys(COMMAND_FLAGS).join(", ")}`,
    );
  if (["help", "--help", "-h"].includes(command))
    return { command: "help", options: {} };
  if (!Object.hasOwn(COMMAND_FLAGS, command))
    throw new UsageError(
      `unknown command ${command}; the commands are ${Object.keys(COMMAND_FLAGS).join(", ")}`,
    );
  const raw = {};
  for (let at = 0; at < rest.length; at += 1) {
    const word = rest[at];
    if (!word.startsWith("--"))
      throw new UsageError(`unexpected word ${word}; a flag starts with --`);
    const flag = word.slice(2);
    if (!COMMAND_FLAGS[command].includes(flag))
      throw new UsageError(`${word} is no flag of ${command}`);
    if (SWITCH_FLAGS.includes(flag)) {
      raw[flag] = true;
      continue;
    }
    const value = rest[at + 1];
    if (value === undefined || value.startsWith("--"))
      throw new UsageError(`${word} needs a value`);
    at += 1;
    if (flag === "overlay")
      raw.overlay = [...(raw.overlay ?? []), ...value.split(",")];
    else if (Object.hasOwn(raw, flag))
      throw new UsageError(`${word} is given twice`);
    else raw[flag] = value;
  }
  return { command, options: readOptions(raw) };
}

/** `value`, or a refusal naming the flag that was due. */
function required(value, flag) {
  if (value === undefined) throw new UsageError(`${flag} is needed`);
  return value;
}

/** The program a `--program` text names: a reference program by identifier, or a program file. */
function loadProgram(text) {
  if (Object.hasOwn(REFERENCE_PROGRAMS, text)) return REFERENCE_PROGRAMS[text];
  if (!existsSync(text))
    throw new UsageError(
      `--program: ${text} is no reference program (the programs command lists them) and no file`,
    );
  try {
    return checkProgram(JSON.parse(readFileSync(text, "utf8")), null);
  } catch (error) {
    throw new UsageError(
      `--program: ${text} is no program of the game: ${error.message}`,
    );
  }
}

/** The skills the flags `--practice` and `--ranks` give the character `mapId` is measured with. */
function skillsOf({ practice, ranks }, mapId) {
  try {
    return buildSkills({ practice, ranks }, archetypeOf(mapId));
  } catch (error) {
    throw new UsageError(`--practice or --ranks: ${error.message}`);
  }
}

/** The measurement the flags of sweep, trace and loop describe, checked against the data in memory. */
function measurementOf(options) {
  const mapId = required(options.map, "--map");
  if (!Object.hasOwn(MAPS, mapId))
    throw new UsageError(
      `--map: no map ${mapId} in the game's data or in the overlays given`,
    );
  const program = loadProgram(required(options.program, "--program"));
  const chest = options.chest ?? {};
  for (const item of Object.keys(chest))
    if (!Object.hasOwn(ITEMS, item))
      throw new UsageError(`--chest: no item ${item} in the game's data`);
  const skills = skillsOf(options, mapId);
  return { mapId, program, chest, skills, gear: options.gear };
}

/** The fields of the header every measurement's result starts with, as the flags gave them. */
function headerOf(command, options) {
  return {
    command,
    map: options.map,
    program: options.program,
    seeds: options.seedsText ?? DEFAULT_SEEDS.text,
    chest: options.chest,
    skills: { practice: options.practice, ranks: options.ranks },
    overlays: options.overlays,
    cap: options.cap ?? null,
  };
}

function json(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

/** The result as it leaves: printed, or in the one file `--out` names with `whole` in it. */
function delivered(options, printed, whole = printed) {
  if (options.out === undefined) return { printed, files: [] };
  return { printed: "", files: [{ path: options.out, content: whole }] };
}

function seedsOf(options) {
  return options.seeds ?? seedRange(DEFAULT_SEEDS.from, DEFAULT_SEEDS.to);
}

function runSweep(options) {
  const { mapId, program, chest, skills, gear } = measurementOf(options);
  const { summary, results } = sweep({
    mapId,
    program,
    seeds: seedsOf(options),
    skills,
    gear,
    chest,
    capMinutes: options.cap,
  });
  const header = { ...headerOf("sweep", options), gear };
  return delivered(
    options,
    json({ header, summary }),
    json({ header, summary, results }),
  );
}

function runTrace(options) {
  const { mapId, program, chest, skills, gear } = measurementOf(options);
  const seeds = options.seeds ?? [DEFAULT_TRACE_SEED];
  if (seeds.length !== 1)
    throw new UsageError(
      `a trace takes one seed; --seeds gave ${seeds.length}`,
    );
  const traced = trace({
    mapId,
    program,
    seed: seeds[0],
    skills,
    gear,
    chest,
    capMinutes: options.cap,
  });
  const cause = traced.cause === null ? "" : `, cause ${traced.cause}`;
  const end = `end: ${traced.outcome} at minute ${traced.minute}${cause}`;
  return delivered(options, `${[...traced.lines, end].join("\n")}\n`);
}

function runLoop(options) {
  const { mapId, program, chest, skills, gear } = measurementOf(options);
  const { perCheckpoint, runs } = loopSweep({
    mapId,
    program,
    seeds: seedsOf(options),
    skills,
    gear,
    chest,
    checkpoints: options.hours,
    resurrectionReady: options.resurrection,
  });
  const header = {
    ...headerOf("loop", options),
    gear,
    hours: options.hours ?? null,
    resurrection: options.resurrection,
  };
  return delivered(
    options,
    json({ header, perCheckpoint }),
    json({ header, perCheckpoint, runs }),
  );
}

/** The player description a `--player` text names: an identifier of `balance/players/`, or a file. */
function loadPlayer(text) {
  const named = fileURLToPath(
    new URL(`./players/${text}.json`, import.meta.url),
  );
  const file = /^[\w-]+$/.test(text) && existsSync(named) ? named : text;
  if (!existsSync(file))
    throw new UsageError(
      `--player: ${text} is no player of the instrument and no file`,
    );
  return JSON.parse(readFileSync(file, "utf8"));
}

function runCampaign(options) {
  const player = loadPlayer(required(options.player, "--player"));
  const { summary, logs } = campaignSweep({
    player,
    programs: programsOf(player, REFERENCE_PROGRAMS),
    seeds: seedsOf(options),
  });
  const header = {
    command: "campaign",
    player: player.name ?? options.player,
    seeds: options.seedsText ?? DEFAULT_SEEDS.text,
    overlays: options.overlays,
  };
  return delivered(
    options,
    json({ header, summary }),
    json({ header, summary, logs }),
  );
}

function runPrograms(options) {
  const words = describePrograms(REFERENCE_PROGRAMS);
  if (options.out === undefined) return { printed: words, files: [] };
  const files = Object.entries(REFERENCE_PROGRAMS).map(([id, program]) => ({
    path: path.join(options.out, `${id}.json`),
    content: json(program),
  }));
  files.push({ path: path.join(options.out, "programs.md"), content: words });
  return { printed: "", files };
}

/**
 * The map check: a row for each map the overlays add and each reference program (or those the flags
 * name), the table printed or written. The maps and programs are checked before any measurement. The
 * rows are counted on `options.threads` threads, one by default, each with the overlays laid
 * (D-483).
 */
async function runCheckMap(options, overlays) {
  if (overlays.length === 0)
    throw new UsageError(
      "--overlay is needed: the map check measures the maps an overlay adds",
    );
  const added = [
    ...new Set(overlays.flatMap((overlay) => Object.keys(overlay.MAPS ?? {}))),
  ];
  const mapIds = options.maps ?? added;
  const unknownMap = mapIds.find((id) => !added.includes(id));
  if (unknownMap !== undefined)
    throw new UsageError(`--maps: ${unknownMap} is no map the overlays add`);
  const programIds = options.programs ?? Object.keys(REFERENCE_PROGRAMS);
  const unknownProgram = programIds.find(
    (id) => !Object.hasOwn(REFERENCE_PROGRAMS, id),
  );
  if (unknownProgram !== undefined)
    throw new UsageError(
      `--programs: ${unknownProgram} is no reference program (the programs command lists them)`,
    );
  const skills = new Map(
    mapIds.map((mapId) => [mapId, skillsOf(options, mapId)]),
  );
  const labels = programLabels(REFERENCE_PROGRAMS);
  const rows = await withThreads(
    { threads: options.threads ?? 1, overlays },
    (measure) =>
      Promise.all(
        mapIds.flatMap((mapId) =>
          programIds.map((programId) =>
            measure.measureRow({
              mapId,
              programLabel: labels[programId],
              program: REFERENCE_PROGRAMS[programId],
              skills: skills.get(mapId),
              gear: options.gear,
            }),
          ),
        ),
      ),
  );
  return delivered(options, renderTable(rows));
}

/**
 * Refuses a program `flag` names that is no reference program, or that `programIds`, the programs
 * measured, leave out.
 */
function checkNamedProgram(programId, flag, programIds) {
  if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
    throw new UsageError(
      `${flag}: ${programId} is no reference program (the programs command lists them)`,
    );
  if (!programIds.includes(programId))
    throw new UsageError(
      `${flag}: ${programId} is not among the programs --programs names`,
    );
}

/**
 * Refuses a `--thing-program` and `--holder-programs` that the comparison of walls cannot take:
 * holders given without a thing program; a thing program given with no walls in `--maps`; a program of
 * either flag that is no reference program or that `--programs` leaves out; the thing program among the
 * holders; and no program among those measured besides the thing program and the holders, to compare
 * it with.
 */
function checkThingProgram(options) {
  const thing = options.thingProgram;
  const holders = options.holderPrograms ?? [];
  if (thing === undefined) {
    if (holders.length > 0)
      throw new UsageError(
        "--holder-programs needs --thing-program: the programs it names hold the thing besides that one",
      );
    return;
  }
  if (options.maps === undefined)
    throw new UsageError(
      "--thing-program needs --maps: the walls whose thing it holds",
    );
  const programIds = options.programs ?? Object.keys(REFERENCE_PROGRAMS);
  checkNamedProgram(thing, "--thing-program", programIds);
  for (const holder of holders) {
    checkNamedProgram(holder, "--holder-programs", programIds);
    if (holder === thing)
      throw new UsageError(
        `--holder-programs: ${holder} is the program --thing-program names, so it is not named again`,
      );
  }
  if (programsWithoutThing(programIds, thing, holders).length === 0) {
    const named =
      holders.length === 0 ? "" : " and those --holder-programs names";
    throw new UsageError(
      `--programs: no program besides ${thing}, which --thing-program names,${named} to compare it with`,
    );
  }
}

/**
 * Refuses programs of `--programs` none of which counts on a map measured, a map of `--maps` or one
 * whose measurement it needs, since each is written for a map after it or for another archetype than the
 * one that measures it (D-427, D-438); and, with `--thing-program`, a wall of `--maps` on which no program
 * besides the thing program and those of `--holder-programs` counts, or that another archetype measures
 * than the one the thing program is written for. The thing program itself counts on the walls whatever
 * map it is written for.
 */
function checkCounting(options) {
  const programIds = options.programs ?? Object.keys(REFERENCE_PROGRAMS);
  const thing = options.thingProgram;
  const holders = options.holderPrograms ?? [];
  const mapIds = options.maps ?? Object.keys(MAPS);
  const uncounted = uncountedMap({
    mapIds,
    ladder: Object.keys(MAPS),
    programIds,
    others:
      thing === undefined
        ? undefined
        : programsWithoutThing(programIds, thing, holders),
  });
  if (uncounted?.wall) {
    const named =
      holders.length === 0 ? "" : " and those --holder-programs names";
    throw new UsageError(
      `--programs: no program besides ${thing}, which --thing-program names,${named} counts on ${uncounted.mapId}, each being written for a map after it or for another archetype`,
    );
  }
  if (uncounted)
    throw new UsageError(
      `--programs: no program it names counts on ${uncounted.mapId}, the map measured first without one, each being written for a map after it or for another archetype than the ${uncounted.archetype}`,
    );
  const strange = thing !== undefined && wallOfAnother(mapIds, thing);
  if (strange)
    throw new UsageError(
      `--thing-program: ${thing} is not written for the ${strange.archetype}, which measures ${strange.mapId}`,
    );
}

/** The directory `--saved` names, made where it is not there, or a refusal where it cannot be one. */
function savedDirectory(directory) {
  try {
    mkdirSync(directory, { recursive: true });
  } catch (error) {
    throw new UsageError(
      `--saved: ${directory} is no directory and cannot be made one: ${error.message}`,
    );
  }
  return directory;
}

/** How many times a rename onto a saved file is tried, and the milliseconds before each next try. */
const RENAME_TRIES = 5;
const RENAME_PAUSE = 20;

/**
 * Writes a file of the saved results whole beside its place and then renames it onto it. Windows
 * refuses the rename while another process has the file open, which lasts a moment, so it is tried
 * again.
 */
function writeSaved(directory, name, text) {
  const target = path.join(directory, name);
  const beside = `${target}.${process.pid}.tmp`;
  writeFileSync(beside, text, "utf8");
  for (let attempt = 1; ; attempt += 1) {
    try {
      renameSync(beside, target);
      return;
    } catch (error) {
      if (attempt === RENAME_TRIES) throw error;
      const never = new Int32Array(new SharedArrayBuffer(4));
      Atomics.wait(never, 0, 0, RENAME_PAUSE);
    }
  }
}

/** The best programs saved last, by map; only a hint of what to play first, so none where unreadable. */
function savedBestPrograms(directory) {
  try {
    const hint = JSON.parse(
      readFileSync(path.join(directory, LAST_BEST_FILE), "utf8"),
    );
    return isPlainObject(hint) ? hint : {};
  } catch {
    return {};
  }
}

/** The lines of the fingerprints of the game and of the instrument for the measurement `measurement`. */
function fingerprintsText(fingerprint, measurement) {
  const {
    mapIds = Object.keys(MAPS),
    programIds = Object.keys(REFERENCE_PROGRAMS),
    seeds = PROGRESSION_SEEDS,
    holderProgramIds = [],
    ...rest
  } = measurement;
  return fingerprintLines({
    game: fingerprint.gameOf({
      ...rest,
      mapIds,
      programIds,
      seeds,
      holderProgramIds,
    }),
    instrument: fingerprint.instrument,
  });
}

/**
 * The quick measurement, with the saved results of the directory `saved` where the command names one:
 * the line of what was taken and counted then goes to standard error after it.
 */
async function quickProgression(measurement, { count, keyOf, saved, atOnce }) {
  const lastBest = saved === undefined ? {} : savedBestPrograms(saved);
  const result = await measureProgression({
    ...measurement,
    atOnce,
    quick: {
      count,
      keyOf,
      lastBest,
      ...(saved !== undefined && {
        read: savedRecords(saved),
        write: (name, text) => writeSaved(saved, name, text),
      }),
    },
  });
  if (saved !== undefined) {
    const best = { ...lastBest, ...result.bestPrograms };
    writeSaved(saved, LAST_BEST_FILE, json(best));
    process.stderr.write(savedLine(result.numbers));
  }
  return result;
}

/**
 * The progression measurement: a row for each map of the game (or those `--maps` names) and each
 * reference program (or those `--programs` names), each map measured from what the maps before it gave,
 * the table and its sentence printed or written, and with `--thing-program` the comparison of each map
 * of `--maps` as a wall (D-468), whose row without the thing leaves out the programs of
 * `--holder-programs` too. The measurement is the quick one unless `--full` asks for the full one,
 * which takes and saves no result and ends in the lines of the fingerprints, and with `--maps` counts
 * those maps alone whole and the others as the quick one does (D-980); the quick one writes those lines on standard error before it counts. The maps, programs and flags are checked
 * before any measurement. The programs of each map are measured on `options.threads` threads, one by
 * default (D-483).
 */
async function runProgression(options, overlays) {
  if (options.full && options.saved !== undefined)
    throw new UsageError(
      "--full takes no saved result and saves none, so it does not go with --saved",
    );
  for (const mapId of options.maps ?? [])
    if (!Object.hasOwn(MAPS, mapId))
      throw new UsageError(`--maps: ${mapId} is no map of the game`);
  for (const programId of options.programs ?? [])
    if (!Object.hasOwn(REFERENCE_PROGRAMS, programId))
      throw new UsageError(
        `--programs: ${programId} is no reference program (the programs command lists them)`,
      );
  if (options.tuningSeeds !== undefined && options.maps === undefined)
    throw new UsageError(
      "--tuning-seeds needs --maps: the maps measured on those seeds",
    );
  checkThingProgram(options);
  checkCounting(options);
  const saved =
    options.saved === undefined ? undefined : savedDirectory(options.saved);
  const measurement = {
    mapIds: options.maps,
    seeds: options.seeds,
    programIds: options.programs,
    gear: options.gear,
    thingProgramId: options.thingProgram,
    holderProgramIds: options.holderPrograms,
    tuningSeeds: options.tuningSeeds,
  };
  // Taken once the overlays are laid, and settled before the counting starts.
  const fingerprint = await takeFingerprint();
  const fingerprints = fingerprintsText(fingerprint, measurement);
  if (!options.full) process.stderr.write(fingerprints);
  const result = await withThreads(
    { threads: options.threads ?? 1, overlays },
    (measure) =>
      options.full
        ? measureProgression({
            ...measurement,
            atOnce: options.threads,
            runProgram: measure.measureProgram,
            runStocks: measure.programStocks,
            quick: options.maps && {
              namedWhole: true,
              count: measure.count,
              keyOf: fingerprint.keyOf,
            },
          })
        : quickProgression(measurement, {
            count: measure.count,
            keyOf: fingerprint.keyOf,
            saved,
            atOnce: options.threads,
          }),
  );
  const under = options.full ? `\n${fingerprints}` : "";
  return delivered(options, `${renderProgression(result)}${under}`);
}

const COMMANDS = {
  sweep: runSweep,
  trace: runTrace,
  loop: runLoop,
  campaign: runCampaign,
  programs: runPrograms,
  "check-map": runCheckMap,
  progression: runProgression,
};

/**
 * Lays the overlay files on the game's data in order, runs `work` with the overlays read, and
 * restores the data in reverse once what `work` gives has settled.
 */
async function withOverlays(files, work) {
  const restores = [];
  const loaded = [];
  try {
    for (const file of files) {
      let overlay;
      try {
        overlay = readOverlay(file);
      } catch (error) {
        throw new UsageError(
          `--overlay: ${file} cannot be read: ${error.message}`,
        );
      }
      loaded.push(overlay);
      restores.push(applyOverlay(overlay));
    }
    return await work(loaded);
  } finally {
    for (const restore of restores.reverse()) restore();
  }
}

/**
 * Runs one command on its options, with the overlays laid for its time. Gives a promise of what is to
 * be printed and the files to be written, `{ printed, files: [{ path, content }] }`, and does neither
 * itself: a result goes to a file only where `--out` named one. `progression` alone writes during the
 * run, into the directory of `--saved`, and writes its lines about the run on standard error. A command that takes `--jobs` counts
 * on `options.threads` threads, one where it is not given.
 */
export async function runCommand(command, options) {
  if (!Object.hasOwn(COMMANDS, command))
    throw new UsageError(`unknown command ${command}`);
  return withOverlays(options.overlays ?? [], (overlays) =>
    COMMANDS[command](options, overlays),
  );
}

/**
 * The options of a command that takes `--jobs`, with the threads it counts on (D-483), from the
 * parallelism Node.js estimates for the computer and its free memory read once, now; the lines about them go to
 * standard error. Another command's options stay as they are.
 */
function withThreadPlan(command, options) {
  if (!COMMAND_FLAGS[command].includes("jobs")) return options;
  const plan = threadPlan({
    jobs: options.jobs,
    processors: availableParallelism(),
    freeBytes: freemem(),
  });
  for (const line of threadLines(plan)) process.stderr.write(`${line}\n`);
  return { ...options, threads: plan.threads };
}

async function main(argv) {
  const { command, options } = parseArgs(argv);
  if (command === "help") {
    process.stdout.write(USAGE);
    return;
  }
  const { printed, files } = await runCommand(
    command,
    withThreadPlan(command, options),
  );
  for (const file of files) {
    mkdirSync(path.dirname(file.path), { recursive: true });
    writeFileSync(file.path, file.content, "utf8");
  }
  process.stdout.write(printed);
  if (files.length > 0)
    process.stderr.write(
      `wrote ${files.length} file${files.length === 1 ? "" : "s"}, the first ${files[0].path}\n`,
    );
}

/** True where this file is the program node was started with, not a module another file imports. */
function isEntryPoint() {
  return (
    process.argv[1] !== undefined &&
    realpathSync.native(process.argv[1]) ===
      realpathSync.native(fileURLToPath(import.meta.url))
  );
}

if (isEntryPoint()) {
  try {
    await main(process.argv.slice(2));
  } catch (error) {
    if (!(error instanceof UsageError)) throw error;
    process.stderr.write(`balance: ${error.message}\n`);
    process.exitCode = 1;
  }
}
