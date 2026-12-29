// Runs each deliberate breakage of the reader or of the tests' data against the test file meant to
// detect it, in a directory that holds package.json, dist/ and tests/sim/ of one state of the code.
//   node breakages.mjs <directory> <before|after> <output.json> [only,these,names]
// Every edit is undone after its run.
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [dir, state, output, only] = process.argv.slice(2);
const SAVE = "dist/browser/sim/carried-save.js";
const TEAM = "dist/browser/sim/carried-team.js";
const FIXTURE = "tests/sim/carried-fields-fixture.mjs";
const START = "const base = newGame(nowMs);";
const HOOKED = `${START} globalThis.V = version;`;
const HOOK = [SAVE, START, HOOKED];
const at = (code) => [SAVE, HOOKED, `${HOOKED} ${code}`];
const READ_RESETS = 'orNothing(() => count(ownField(raw, "judgingResets"))) ?? 0';
const resets = (code) => [TEAM, `judgingResets: ${READ_RESETS},`, `judgingResets: ${code},`];
const PACE = 'pace: BALANCE.paces.includes(field("pace"))';
// Makes the pace 1 where `test` holds, for a place the reader starts to read.
const pace = (test) => [SAVE, PACE, `pace: (${test}) ? 1 : BALANCE.paces.includes(field("pace"))`];
const CAMPFIRE = 'orNothing(() => count(ownField(value, "campfireMinutes"))) ?? 0;';
const DOC_32 = "checkFieldsOfVersion(DOCUMENT_OF_32";
const v = (n) => `carried-fields-${n}`;

const BREAKAGES = {
  "carried-lost-33": [
    v(33),
    "a carried field lost in version 33 alone",
    HOOK,
    resets(`globalThis.V === 33 ? 0 : ${READ_RESETS}`),
  ],
  "carried-lost-26": [
    v(26),
    "the programs picked for a character lost in version 26 alone",
    HOOK,
    [SAVE, '...assigned("pickedPrograms", "map"),', '...(version === 26 ? {} : assigned("pickedPrograms", "map")),'],
  ],
  "carried-lost-34": [
    v(34),
    "the programs used last lost in version 34 alone",
    HOOK,
    [SAVE, '...assigned("lastUsedPrograms", "map"),', '...(version === 34 ? {} : assigned("lastUsedPrograms", "map")),'],
  ],
  "carried-lost-40": [
    v(40),
    "the carrying capacity lost in version 40 alone; one full document alone shows the field",
    HOOK,
    [
      TEAM,
      'traits: carriedTraits(ownField(raw, "traits")),',
      'traits: carriedTraits(globalThis.V === 40 ? undefined : ownField(raw, "traits")),',
    ],
  ],
  "carried-lost-41": [
    "carried-fields",
    "a carried field lost in the current version alone",
    HOOK,
    resets(`globalThis.V === 41 ? 0 : ${READ_RESETS}`),
  ],
  "skipped-read-33": [
    v(33),
    "a skipped field read in version 33 alone",
    HOOK,
    pace('version === 33 && field("lastSeed") === undefined'),
  ],
  "skipped-read-deep-36": [
    v(36),
    "a skipped name in the last group of a loop's program read in version 36 alone",
    HOOK,
    pace(
      'version === 36 && Object.values(field("loops") ?? {}).some((l) => l?.program?.groups?.length > 0 && l.program.groups.at(-1).name === undefined)',
    ),
  ],
  "skipped-read-beside-38": [
    v(38),
    "a skipped field read in version 38 alone, of a value that the document of the version lacks",
    HOOK,
    pace(
      'version === 38 && field("run")?.completionSettlement && field("run").completionSettlement.kind === undefined',
    ),
  ],
  "skipped-hide-each-other-35": [
    v(35),
    "two skipped fields read in version 35 alone, where the absence of both together changes nothing",
    HOOK,
    pace('version === 35 && (field("lastSeed") === undefined) !== (field("paused") === undefined)'),
  ],
  "skipped-read-41": [
    "carried-fields",
    "a skipped field read in the current version alone",
    HOOK,
    pace('version === 41 && field("lastSeed") === undefined'),
  ],
  "new-field-40": [
    v(40),
    "a new field in the document of version 40, neither carried nor listed",
    ["tests/sim/carried-document-40.mjs", "pace: 8,", "pace: 8, madeUp: 5,"],
  ],
  "new-field-deep-32": [
    v(32),
    "a new field at a character of the document of version 32",
    [
      "tests/sim/carried-fields-32.test.mjs",
      DOC_32,
      `DOCUMENT_OF_32.game.team.characters[1].madeUp = { deep: [1] };\n  ${DOC_32}`,
    ],
  ],
  "row-gone-40": [
    v(40),
    "the row of a skipped field gone from the list, seen by version 40",
    [FIXTURE, '"game.lastSeed",', ""],
  ],
  "row-gone-41": [
    "carried-fields",
    "the same row gone, seen by the current version",
    [FIXTURE, '"game.lastSeed",', ""],
  ],
  "row-of-carried-39": [
    v(39),
    "a carried field listed as skipped, seen by version 39",
    [FIXTURE, '"game.lastSeed",', '"game.lastSeed", "game.pace",'],
  ],
  "throws-33": [
    v(33),
    "the reader throws in version 33 alone where a field is missing",
    HOOK,
    resets(
      `(() => { if (globalThis.V === 33 && ownField(raw, "judgingResets") === undefined) throw new Error("breakage"); return ${READ_RESETS}; })()`,
    ),
  ],
  "throws-later-place-31": [
    v(31),
    "the reader throws in version 31 alone where the generation of the second character is missing",
    HOOK,
    at(
      'if (version === 31 && game.team?.characters?.[1] && game.team.characters[1].generation === undefined) throw new Error("breakage");',
    ),
  ],
  "throws-beside-39": [
    v(39),
    "the reader throws in version 39 alone where the start of a loop's waiting is missing",
    HOOK,
    at(
      'if (version === 39 && Object.values(game.loops ?? {}).some((l) => l?.waiting && l.waiting.sinceMs === undefined)) throw new Error("breakage");',
    ),
  ],
  "refused-37": [
    v(37),
    "a missing pace gives in version 37 alone a game the load refuses",
    HOOK,
    [SAVE, ": base.pace,", ": version === 37 ? 7 : base.pace,"],
  ],
  "refused-later-place-29": [
    v(29),
    "a missing name of the second program gives in version 29 alone a game the load refuses",
    HOOK,
    at(
      "globalThis.BAD = version === 29 && game.programs?.[1] && game.programs[1].name === undefined;",
    ),
    [
      SAVE,
      "const loaded = loadSavedGame(savedGame(state));",
      "const loaded = globalThis.BAD ? { ok: false, reason: 'shape' } : loadSavedGame(savedGame(state));",
    ],
  ],
  "death-reads-missing-uses": [
    v(33),
    "the reader throws in version 33 alone where a death waits for its settlement and the team lacks the uses of the resurrection",
    HOOK,
    at(
      'if (version === 33 && game.run?.death && !game.run.deathSettlement && game.team?.resurrectionUsesSpent === undefined) throw new Error("breakage");',
    ),
  ],
  "death-reads-missing-generation": [
    v(33),
    "the reader throws in version 33 alone where the character of a run that ended in a death lacks its generation",
    HOOK,
    at(
      'if (version === 33 && game.run?.death && game.team?.characters?.some((c) => c.id === game.run.character?.id && c.generation === undefined)) throw new Error("breakage");',
    ),
  ],
  "one-of-two-missing": [
    v(33),
    "the reader throws in version 33 alone where exactly one character after the first lacks its generation",
    HOOK,
    at(
      'if (version === 33 && game.team?.characters?.slice(1).filter((c) => c.generation === undefined).length === 1) throw new Error("breakage");',
    ),
  ],
  "sweep-throws": [
    "sweep",
    "the reader throws for one value at one place: 1.5 as the pace",
    HOOK,
    at('if (game.pace === 1.5) throw new Error("breakage");'),
  ],
  "sweep-refused": [
    "sweep",
    "one value at one place, true as the minutes of the campfire, gives a game the load refuses",
    HOOK,
    [SAVE, CAMPFIRE, `ownField(value, "campfireMinutes") === true ? -1 : ${CAMPFIRE}`],
  ],
};

const results = {};
for (const [name, [file, what, ...edits]] of Object.entries(BREAKAGES)) {
  if (only && !only.split(",").includes(name)) continue;
  const kept = new Map();
  for (const [path, from, to] of edits) {
    const full = join(dir, path);
    const text = readFileSync(full, "utf8");
    if (!kept.has(full)) kept.set(full, text);
    const times = text.split(from).length - 1;
    if (times !== 1) throw new Error(`${name}: "${from}" stands ${times} times`);
    writeFileSync(full, text.replace(from, () => to));
  }
  let files = [file];
  if (file === "sweep")
    files = state === "before" ? ["carried-save"] : [1, 2, 3, 4].map((n) => `carried-sweep-${n}`);
  const args = ["--test", "--test-concurrency=1"];
  if (file === "sweep") args.push("--test-name-pattern=no value a document can hold");
  if (file === "carried-fields") args.push("--test-name-pattern=every field of a full");
  const started = Date.now();
  const run = spawnSync(
    process.execPath,
    [...args, ...files.map((f) => join("tests/sim", `${f}.test.mjs`))],
    { cwd: dir, encoding: "utf8" },
  );
  for (const [full, text] of kept) writeFileSync(full, text);
  const failure = run.stdout.slice(run.stdout.indexOf("failing tests:"));
  results[name] = {
    what,
    files,
    exit: run.status,
    seconds: Math.round((Date.now() - started) / 1000),
    failure: run.status ? failure.slice(0, 1500) : "",
  };
  writeFileSync(output, JSON.stringify(results, null, 1));
  console.log(state, name, run.status, results[name].seconds);
}
