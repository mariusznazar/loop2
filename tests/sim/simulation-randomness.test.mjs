// Invariant simulation-randomness: No file of the simulation draws a random number from any source
// other than a generator seeded from the map run's state, from the camp seed the game state keeps for
// a character or from the seed of a journey's world.
//
// The files of the simulation are the files under `src/browser/sim/` (the part `simulation`'s
// source) and, for the run, the modules `npm run build` places under `dist/browser/sim/`.
//
// Covers:
// - static: every such source file, with its comments and the text of its string and template
//   literals and regular expressions removed, names none of `Math.random`, `Math[` (computed
//   access to Math), `crypto`, `getRandomValues`, `randomUUID`, and holds no string literal
//   `crypto` or `node:crypto` (a module specifier); no such file other than
//   `src/browser/sim/random.ts` holds the increment constant of the mulberry32 generator step,
//   `0x6D2B79F5` (decimal 1831565813), so that no second generator step stands beside the seeded
//   one;
// - a control of the static scan: made-up source holding each forbidden form in turn is flagged,
//   and made-up source holding the same names only in comments, strings, template text and a
//   regular expression is not;
// - dynamic: this test replaces `Math.random`, `crypto.getRandomValues`, `crypto.randomUUID` and
//   the random functions of `node:crypto` with functions that count their calls and throw, first
//   proving each replacement fires on a direct call, then, with the replacements in place, loads
//   every module under `dist/browser/sim/` (the first load of the process, so that a call at the
//   top of a module is seen too) and drives the public functions of `game.js`, starting from a
//   game whose Understanding holds everything the built data modules list, as `newKnowingGame`
//   of `understanding-fixture.mjs` gives it, so that the rules of the program stay what the check
//   drives: a character created, a send, 235 game minutes with a program whose only rule is to
//   wander, then a program mixing every action of the closed list (gathering, which draws from
//   the gathering generator, included), a restart, an end and a second send, no map run going
//   past game minute 235; then a second run, on Las — głębiej, whose wolf attacks within 250 game
//   minutes of the map run, with a program that explores and kicks, through the attack and the
//   combat to its end; then a third, beside whose map run another character works at the camp
//   through `passLoops` of `loop.js`, lighting the campfire with a flint and making things kept
//   piece by piece; no input may raise and no replaced function may be called, and the second
//   run must have met the attack and the end of its combat;
// - control: two sends with different real times give different wandering paths over the same
//   200 game minutes, and a send repeated with the same real time gives the same path, so the
//   draws depend on the seed's generator; likewise, with the program mixing every action, the
//   gathering generator's state moves on as the character gathers, a send repeated with the same
//   real time gives the same gatherings, piece by piece, and a send with another real time other
//   ones; the generator of extraction of a map run starts alike at two sends with the same real
//   time, and at a state none of the map run's other generators starts from; the work at the camp
//   draws the same again from the same camp seed and otherwise from another one, and a map run
//   draws beside it what it draws without it; the tiles of a journey's world, asked of
//   `journey-tiles.js` with the replacements in place, call no replaced function, are the same for
//   one seed of a world and other for another one.
//
// Does NOT cover: a home-made generator seeded from something other than the map run's state,
// a camp seed or a world's seed that uses none of the names above and not the mulberry32 constant; randomness reached through names
// built at run time; the view.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import * as cryptoNamespace from "node:crypto";
import { createRequire, syncBuiltinESMExports } from "node:module";
import { join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { programWithRules, programRules } from "./program-fixture.mjs";
import { splitSource } from "./source-text.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const SOURCE_DIRECTORY = "src/browser/sim/";
const GENERATOR_FILE = "src/browser/sim/random.ts";
const BUILT_DIRECTORY = join(ROOT, "dist", "browser", "sim");
const CODE_EXTENSIONS = [".ts", ".mts", ".cts", ".js", ".mjs", ".cjs"];

/** Comments removed, the content of strings, template text and regular expressions blanked. */
function codeOnly(text) {
  return splitSource(text).code.replace(/@S\d+@/g, " '' ");
}

/**
 * The texts of every string literal and every piece of template text, each as the readings a scan
 * for a name must not miss: a string with its escapes taken off (`'cry\pto'` reads `crypto`); a
 * template piece as written and with every backtick, `$`, `{` and `}` taken off its two ends. A
 * reading equal to another of the same piece stands once.
 */
function stringValues(text) {
  const { strings, kinds } = splitSource(text);
  return strings.flatMap((value, index) => {
    const readings =
      kinds[index] === "template"
        ? [value, value.replace(/^[`${}]+|[`${}]+$/g, "")]
        : [value];
    return readings.filter(
      (reading, at) => !readings.slice(0, at).includes(reading),
    );
  });
}

const FORBIDDEN_NAMES = [
  [/\bMath\s*\.\s*random\b/, "Math.random"],
  [/\bMath\s*\?\.\s*random\b/, "Math?.random"],
  [/\bMath\s*\[/, "Math[...]"],
  [/\bcrypto\b/, "crypto"],
  [/\bgetRandomValues\b/, "getRandomValues"],
  [/\brandomUUID\b/, "randomUUID"],
];
const FORBIDDEN_STRINGS = ["crypto", "node:crypto"];
const GENERATOR_CONSTANT = [
  [/\b0[xX]0*6[dD]2[bB]79[fF]5n?\b/, "0x6D2B79F5"],
  [/\b1831565813n?\b/, "1831565813"],
];

/** What the static rule finds in one file's text: a list of descriptions. */
function findings(relativePath, text) {
  const found = [];
  const isCode = CODE_EXTENSIONS.some((extension) =>
    relativePath.endsWith(extension),
  );
  const code = isCode ? codeOnly(text) : text;
  const strings = isCode ? stringValues(text) : [];
  for (const [pattern, name] of FORBIDDEN_NAMES) {
    if (pattern.test(code)) found.push(`${relativePath} names ${name}`);
  }
  for (const value of strings) {
    if (FORBIDDEN_STRINGS.includes(value)) {
      found.push(`${relativePath} holds the string '${value}'`);
    }
  }
  if (relativePath !== GENERATOR_FILE) {
    for (const [pattern, name] of GENERATOR_CONSTANT) {
      if (pattern.test(code)) {
        found.push(`${relativePath} holds the generator step constant ${name}`);
      }
    }
  }
  return found;
}

const CONSTANT_SOURCE =
  "export function step(s: number) { return (s + 0x6D2B79F5) | 0; }\n";
// Made-up sources for the control of the scan: each alone must be flagged in a file other than the
// generator's file.
const FLAGGED_SOURCES = [
  "export const u = Math.random();\n",
  "export const u = Math . random();\n",
  "export const u = Math?.random();\n",
  "export const u = Math['random']();\n",
  "export const b = globalThis.crypto.getRandomValues(new Uint32Array(1));\n",
  "export const b = crypto.randomUUID();\n",
  "import { randomInt } from 'node:crypto';\n",
  'import * as c from "crypto";\n',
  "const c = await import(`node:crypto`);\n",
  CONSTANT_SOURCE,
  "export function step(s: number) { return (s + 1831565813) | 0; }\n",
  "export const t = `${Math.random()}`;\n",
];
// Made-up source holding the names only where the scan must not look.
const CLEAN_SOURCE =
  "// Math.random() and crypto.getRandomValues are not used here.\n" +
  "/* randomUUID, 0x6D2B79F5, node:crypto */\n" +
  "export const label = 'Math.random crypto getRandomValues randomUUID';\n" +
  'export const other = "it\'s crypto-free";\n' +
  "export const text = `no Math.random() ${1 + 2} here, nor crypto`;\n" +
  "export const pattern = /Math\\.random|crypto['\"]/g;\n" +
  "export const half = 10 / 2 / 1;\n";

/** Every file below a directory, as paths relative to the root with `/`, sorted. */
function filesUnder(directory) {
  if (!existsSync(join(ROOT, directory))) return [];
  return readdirSync(join(ROOT, directory), { recursive: true })
    .map((name) => join(directory, String(name)).replaceAll("\\", "/"))
    .filter((path) => statSync(join(ROOT, path)).isFile())
    .sort();
}

// Programs, in the shape `src/browser/sim/types.ts` exports: conditions from the closed list of
// D-23, actions of D-25 and D-26.
const ALWAYS = { kind: "always" };
const rule = (condition, action) => ({ condition, action });
const below = (kind, value) => ({ kind, value });
const itemBelow = (item, value) => ({ kind: "itemBelow", item, value });
const gather = (resource) => ({ kind: "gather", resource });
const walkTo = (resource) => ({ kind: "walkTo", resource });

const WANDER_ONLY = programWithRules([rule(ALWAYS, { kind: "wander" })]);
// Every action of the closed list: the acceptance program of tests/sim/acceptance.test.mjs.
const MIXED = programWithRules([
  rule(below("satietyBelow", 35), { kind: "eat", item: "berry" }),
  rule(below("temperatureBelow", 36), { kind: "lightCampfire" }),
  rule(below("temperatureBelow", 36.5), {
    kind: "feedCampfire",
    item: "stick",
  }),
  rule(below("temperatureBelow", 35.2), { kind: "walkToCampfire" }),
  rule(below("campfireLeftBelow", 1), { kind: "craftCampfire" }),
  rule(itemBelow("berry", 1), gather("berry")),
  rule(itemBelow("berry", 1), walkTo("berry")),
  rule({ kind: "hereBelow", resource: "berry", value: 1 }, { kind: "explore" }),
  rule(itemBelow("berry", 1), { kind: "wander" }),
  rule(itemBelow("stick", 8), gather("stick")),
  rule(itemBelow("stick", 8), walkTo("stick")),
  rule(below("temperatureBelow", 36), { kind: "lightItem", item: "stick" }),
  rule(ALWAYS, { kind: "explore" }),
  rule({ kind: "awayFromCampfire" }, { kind: "walkToCampfire" }),
  rule(ALWAYS, gather("stick")),
  rule(ALWAYS, gather("berry")),
  rule(ALWAYS, { kind: "wander" }),
]);
// The map sent to, as the data files name it (D-18), and the character sent: the first one a new
// game creates, which takes the id 1.
const SENT = { mapId: "forest", characterId: 1 };
const CREATE = ["createCharacter", "Ala"];
const T = 1760000000000;
const T_OTHER = 1760000123456;

const PATH_MINUTES = 200;
const LONG_RUN = [
  ["newGame"],
  CREATE,
  ["setProgram", WANDER_ONLY],
  ["send", SENT, T],
  ...Array(PATH_MINUTES).fill(["advanceMinutes", 1]),
  ["advanceMinutes", 25],
  ["passRealTime", 5000],
  ["setProgram", MIXED],
  ["advanceMinutes", 5],
  ["restart"],
  ["advanceMinutes", 200],
  ["end"],
  ["send", SENT, T_OTHER],
  ["advanceMinutes", 200],
];
const LONG_RUN_MINUTES_BEFORE_RESTART = 235;

// The map run of the wolf: the map Las — głębiej, which Las, solved, opens, sent to at this real
// time, on which the first attack of the wolf comes in game minute 240 of the map run, from the
// draws of the attack generator seeded by the map run. The program is the mixed one with a rule
// that kicks at its end: a combat verb is carried out in a combat only, and only a combat verb is.
const DEEP = { mapId: "forestDeep", characterId: 1 };
const T_WOLF = 1760000000026;
const WOLF_MIXED = programWithRules([
  ...programRules(MIXED),
  rule(ALWAYS, { kind: "kick" }),
]);
const WOLF_RUN = [
  ["newGame"],
  CREATE,
  ["setProgram", WOLF_MIXED],
  ["solveMaps", ["forest"]],
  ["send", DEEP, T_WOLF],
  ["advanceMinutes", 250],
];

// The camp beside a map run: the second character of the team strikes the fire and makes clubs, one
// real minute at the camp for each game minute of the map run of the first.
const CAMP_MINUTES = 200;
const MIN = 60_000;
const CAMP_WORK = programWithRules([
  rule(below("campfireLeftBelow", 1), { kind: "flintCampfire" }),
  rule(ALWAYS, { kind: "craft", item: "club" }),
]);

/** `state` made at the moment given, its camp furnished for the work of the character 2. */
function withCampWork(state, madeAtMs) {
  return {
    ...state,
    madeAtMs,
    programs: [
      ...state.programs,
      {
        id: 90,
        name: "Obóz",
        kind: "camp",
        program: CAMP_WORK,
        contentRevision: 1,
      },
    ],
    nextProgramId: 91,
    campPrograms: { 2: 90 },
    team: {
      ...state.team,
      characters: state.team.characters.map((character) =>
        character.id === 2
          ? {
              ...character,
              skills: {
                ...character.skills,
                // The branch by which a lighting draws whether the flint's use is spared.
                fireStriking: { practice: 0, ranks: { slowFlint: 2 } },
              },
            }
          : character,
      ),
      chest: { pieces: { stick: 20, stone: 12, rope: 12, flint: 1 } },
      chestPieces: [
        { kind: "flint", numbers: { shortening: 0, uses: 20 }, wear: 0 },
      ],
    },
  };
}

function campSteps(madeAtMs, campStep = "passCampMinute") {
  return [
    ["newGame"],
    CREATE,
    ["createCharacter", "Ola", "craftsman"],
    ["setProgram", MIXED],
    ["furnishCamp", madeAtMs],
    ["send", SENT, T],
    ...Array.from({ length: CAMP_MINUTES }, (_, minute) => [
      ["advanceMinutes", 1],
      [campStep, T + minute * MIN],
    ]).flat(),
  ];
}

function pathSteps(realMs, program = WANDER_ONLY) {
  return [
    ["newGame"],
    CREATE,
    ["setProgram", program],
    ["send", SENT, realMs],
    ...Array(PATH_MINUTES).fill(["advanceMinutes", 1]),
  ];
}

/** A value as text with the keys of every object in order, so that equal values read equal. */
function canonical(value) {
  return JSON.stringify(value, (_key, inner) =>
    inner !== null && typeof inner === "object" && !Array.isArray(inner)
      ? Object.fromEntries(
          Object.entries(inner).sort(([a], [b]) => (a < b ? -1 : 1)),
        )
      : inner,
  );
}

/** Replaces the property `name` of `target` and returns what puts the original back. */
function replaceProperty(target, name, replacement) {
  const original = Object.getOwnPropertyDescriptor(target, name);
  Object.defineProperty(target, name, {
    value: replacement,
    writable: true,
    configurable: true,
    enumerable: true,
  });
  return () => {
    if (original === undefined) delete target[name];
    else Object.defineProperty(target, name, original);
  };
}

const MARK =
  "simulation-randomness check: a replaced source of random numbers was called: ";
const NODE_CRYPTO_FUNCTIONS = [
  "randomBytes",
  "pseudoRandomBytes",
  "randomInt",
  "randomUUID",
  "randomFill",
  "randomFillSync",
  "generatePrime",
  "generatePrimeSync",
];

/**
 * Replaces every source of random numbers with a function that counts its call and throws, proves
 * each replacement fires on a direct call, and returns the proofs, the count of calls since the
 * proofs and `restore`, which puts every original back.
 */
function replaceSources() {
  const state = { calls: 0 };
  const replacement = (name) =>
    function replaced() {
      state.calls += 1;
      throw new Error(MARK + name);
    };
  const restores = [];
  const replace = (target, name, label) =>
    restores.push(replaceProperty(target, name, replacement(label)));
  const nodeCrypto = createRequire(import.meta.url)("node:crypto");

  replace(Math, "random", "Math.random");
  replace(globalThis.crypto, "getRandomValues", "crypto.getRandomValues");
  replace(globalThis.crypto, "randomUUID", "crypto.randomUUID");
  for (const name of NODE_CRYPTO_FUNCTIONS) {
    if (typeof nodeCrypto[name] === "function") {
      replace(nodeCrypto, name, `node:crypto.${name}`);
    }
  }
  syncBuiltinESMExports();

  const proofs = {};
  const prove = (label, call) => {
    const before = state.calls;
    try {
      call();
      proofs[label] = "returned";
    } catch (error) {
      proofs[label] =
        String(error && error.message).startsWith(MARK) &&
        state.calls === before + 1
          ? "threw"
          : `other: ${String(error)}`;
    }
  };
  const ns = cryptoNamespace;
  prove("Math.random", () => Math.random());
  prove("globalThis.crypto.getRandomValues", () =>
    globalThis.crypto.getRandomValues(new Uint8Array(4)),
  );
  prove("globalThis.crypto.randomUUID", () => globalThis.crypto.randomUUID());
  prove("node:crypto randomBytes", () => ns.randomBytes(4));
  prove("node:crypto randomInt", () => ns.randomInt(10));
  prove("node:crypto randomUUID", () => ns.randomUUID());
  prove("node:crypto randomFillSync", () =>
    ns.randomFillSync(new Uint8Array(4)),
  );
  prove("node:crypto getRandomValues", () =>
    ns.getRandomValues(new Uint8Array(4)),
  );
  prove("node:crypto webcrypto.getRandomValues", () =>
    ns.webcrypto.getRandomValues(new Uint8Array(4)),
  );
  prove("node:crypto webcrypto.randomUUID", () => ns.webcrypto.randomUUID());
  prove("node:crypto default randomBytes", () => ns.default.randomBytes(4));
  state.calls = 0;

  return {
    proofs,
    calls: () => state.calls,
    restore() {
      for (const restore of restores.reverse()) restore();
      syncBuiltinESMExports();
    },
  };
}

// What each replaced source must do when called directly before the simulation is loaded.
const PROOFS = [
  "Math.random",
  "globalThis.crypto.getRandomValues",
  "globalThis.crypto.randomUUID",
  "node:crypto randomBytes",
  "node:crypto randomInt",
  "node:crypto randomUUID",
  "node:crypto randomFillSync",
  "node:crypto getRandomValues",
  "node:crypto webcrypto.getRandomValues",
  "node:crypto webcrypto.randomUUID",
  "node:crypto default randomBytes",
];

/** Every module file below a directory, as absolute paths, sorted. */
function modulePaths(directory) {
  return readdirSync(directory, { recursive: true })
    .map((name) => join(directory, String(name)))
    .filter((path) => statSync(path).isFile() && /\.m?js$/.test(path))
    .sort();
}

let loaded;

/**
 * Loads the built simulation. It runs with the replacements in place and nothing of the built
 * game imported before it (this file imports none statically), so that this is the first load of
 * every module in the process; each module is also imported again under a query, which evaluates
 * it once more, so that a call at the top of a module is seen even where a module was loaded
 * before.
 */
async function loadSimulation() {
  if (!existsSync(join(BUILT_DIRECTORY, "game.js"))) {
    throw new Error(
      "`npm run build` placed no dist/browser/sim/game.js, so the simulation cannot be driven",
    );
  }
  const fixture = await import("./understanding-fixture.mjs");
  const paths = modulePaths(BUILT_DIRECTORY);
  for (const path of paths) await import(pathToFileURL(path).href);
  for (const path of paths)
    await import(`${pathToFileURL(path).href}?randomness`);
  const [game, loop] = await Promise.all(
    ["game.js", "loop.js"].map(
      (name) => import(pathToFileURL(join(BUILT_DIRECTORY, name)).href),
    ),
  );
  return {
    game,
    loop,
    fixture,
    modules: paths.map((path) =>
      relative(BUILT_DIRECTORY, path).replaceAll("\\", "/"),
    ),
  };
}

/** The steps of a scenario carried out on the built simulation with its sources replaced. */
async function drive(steps) {
  const guard = replaceSources();
  const result = {
    proofs: guard.proofs,
    modules: [],
    records: [],
    error: null,
    calls: 0,
  };
  try {
    loaded ??= await loadSimulation();
    const { game, loop, fixture } = loaded;
    result.modules = loaded.modules;
    let state;
    for (const [name, ...args] of steps) {
      if (name === "newGame") {
        state = fixture.withEdgeSolved(fixture.newKnowingGame());
      } else if (name === "solveMaps") {
        state = { ...state, solvedMaps: [...state.solvedMaps, ...args[0]] };
      } else if (name === "furnishCamp") {
        state = withCampWork(state, ...args);
      } else if (name === "passCampMinute") {
        state = loop.passLoops(state, args[0], args[0] + MIN).state;
      } else if (name !== "skipCampMinute") {
        state = game[name](state, ...args).state;
      }
      const run = state.run;
      result.records.push(
        JSON.parse(
          JSON.stringify({
            step: name,
            minute: run ? run.minute : null,
            at: run ? run.character.at : null,
            backpack: run ? run.character.backpack : null,
            seed: run ? run.seed : null,
            gatherRandom: run ? run.gatherRandom : null,
            flintRandom: run ? run.flintRandom : null,
            extractionRandom: run ? run.extractionRandom : null,
            wanderRandom: run ? run.wanderRandom : null,
            pieceRandom: run ? run.pieceRandom : null,
            attackRandom: run ? run.attackRandom : null,
            lastCombat: run ? run.lastCombat : null,
            camp: state.camp.characters,
            chestPieces: state.team.chestPieces,
          }),
        ),
      );
    }
  } catch (error) {
    result.error = String((error && error.stack) || error);
  }
  result.calls = guard.calls();
  guard.restore();
  return result;
}

/** The tiles of a journey's world asked for with every other source of random numbers replaced. */
async function driveJourney(seed) {
  const guard = replaceSources();
  const result = { proofs: guard.proofs, tiles: [], error: null, calls: 0 };
  try {
    loaded ??= await loadSimulation();
    const { journeyTile } = await import(
      pathToFileURL(join(BUILT_DIRECTORY, "journey-tiles.js")).href
    );
    for (let q = -12; q <= 12; q += 1)
      for (let r = -12; r <= 12; r += 1)
        result.tiles.push(journeyTile(seed, { q, r }));
  } catch (error) {
    result.error = String((error && error.stack) || error);
  }
  result.calls = guard.calls();
  guard.restore();
  return result;
}

function wanderPath(result) {
  return result.records.slice(3).map((record) => canonical(record.at));
}

/** The backpack after each game minute of the run, from its send on. */
function gatherings(result) {
  return result.records.slice(2).map((record) => canonical(record.backpack));
}

function assertCleanRun(result) {
  for (const label of PROOFS) {
    assert.equal(
      result.proofs[label],
      "threw",
      `the replacement of ${label} did not fire on a direct call, so a call of it from the ` +
        "simulation would go unseen",
    );
  }
  assert.equal(
    result.error,
    null,
    `driving the simulation raised:\n${result.error}`,
  );
  assert.equal(
    result.calls,
    0,
    "the simulation called a replaced source of random numbers",
  );
}

test("the source of the simulation names no other source of random numbers", () => {
  // invariant: simulation-randomness
  const files = filesUnder(SOURCE_DIRECTORY);
  assert.ok(
    files.length > 0,
    `the working tree holds no file under ${SOURCE_DIRECTORY}, so the simulation's source cannot be scanned`,
  );
  const found = files.flatMap((path) =>
    findings(path, readFileSync(join(ROOT, path), "utf8")),
  );
  assert.deepEqual(
    found,
    [],
    "the simulation's source names another source of random numbers or a second generator step",
  );
});

test("control: the scan flags each forbidden form", () => {
  // invariant: simulation-randomness
  for (const text of FLAGGED_SOURCES) {
    assert.ok(
      findings("src/browser/sim/probe.ts", text).length > 0,
      `the scan does not flag ${JSON.stringify(text)}`,
    );
  }
  assert.deepEqual(
    findings("src/browser/sim/probe.ts", CLEAN_SOURCE),
    [],
    "the scan flags names standing only in comments, strings, template text or a regular expression",
  );
  assert.deepEqual(
    findings(GENERATOR_FILE, CONSTANT_SOURCE),
    [],
    "the scan flags the generator step constant in the generator's file",
  );
});

test("a run calls no other source of random numbers", async () => {
  // invariant: simulation-randomness
  const result = await drive(LONG_RUN);
  assertCleanRun(result);
  assert.ok(result.modules.includes("game.js"));
  assert.equal(result.records.length, LONG_RUN.length);
  const restartAt = result.records
    .map((record) => record.step)
    .indexOf("restart");
  assert.ok(
    result.records[restartAt - 1].minute >= LONG_RUN_MINUTES_BEFORE_RESTART,
    "the run did not cover the minutes it is meant to",
  );
});

test("a run with a wolf attack calls no other source of random numbers", async () => {
  // invariant: simulation-randomness
  const result = await drive(WOLF_RUN);
  assertCleanRun(result);
  assert.equal(result.records.length, WOLF_RUN.length);
  const combat = result.records[result.records.length - 1].lastCombat;
  assert.ok(
    combat !== null,
    "the map run met no attack of the wolf, so the draws of the attack and of the combat were not driven",
  );
  assert.ok(
    combat.result !== null,
    "the combat of the attack did not come to its end",
  );
});

test("control: the draws follow the seed", async () => {
  // invariant: simulation-randomness
  const first = await drive(pathSteps(T));
  const again = await drive(pathSteps(T));
  const other = await drive(pathSteps(T_OTHER));
  for (const result of [first, again, other]) assertCleanRun(result);
  const path = wanderPath(first);
  assert.ok(new Set(path).size > 1, "the wandering character never moves");
  assert.deepEqual(
    wanderPath(again),
    path,
    "two sends with the same real time give different wandering paths",
  );
  assert.notDeepEqual(
    wanderPath(other),
    path,
    `sends with real times ${T} and ${T_OTHER} give the same wandering path, so the draws do not show a dependence on the seed`,
  );
});

test("control: the gathering draws follow the seed", async () => {
  // invariant: simulation-randomness
  const first = await drive(pathSteps(T, MIXED));
  const again = await drive(pathSteps(T, MIXED));
  const other = await drive(pathSteps(T_OTHER, MIXED));
  for (const result of [first, again, other]) assertCleanRun(result);
  const states = new Set(
    first.records.slice(2).map((record) => record.gatherRandom),
  );
  assert.ok(states.size > 3, "the gathering generator never moves on");
  assert.ok(
    new Set(gatherings(first)).size > 3,
    "the character gathers no piece",
  );
  assert.deepEqual(
    gatherings(again),
    gatherings(first),
    "two sends with the same real time give different gatherings",
  );
  assert.notDeepEqual(
    gatherings(other),
    gatherings(first),
    `sends with real times ${T} and ${T_OTHER} give the same gatherings, so the draws do not show a dependence on the seed`,
  );
});

test("control: the flint's generator starts from the seed of its map run, at each send", async () => {
  // invariant: simulation-randomness
  const { streamState } = await import("../../dist/browser/sim/random.js");
  const first = await drive(pathSteps(T));
  const other = await drive(pathSteps(T_OTHER));
  for (const result of [first, other]) assertCleanRun(result);
  const seeded = [first, other].flatMap((result) =>
    result.records.filter((record) => record.seed !== null),
  );
  assert.ok(seeded.length > 0, "no record holds a map run");
  for (const record of seeded) {
    assert.equal(
      record.flintRandom,
      streamState(record.seed, "sparing"),
      `the flint's generator of the map run with seed ${record.seed} does not start from that seed`,
    );
  }
  const seedOf = (result) =>
    result.records.find((record) => record.seed !== null).seed;
  assert.notEqual(seedOf(first), seedOf(other), "two real times give one seed");
});

// Catches a generator of extraction that starts differently in two map runs of one seed, or from the
// stream of another kind of draw.
test("control: two map runs of one seed start the generator of extraction alike, apart from the others", async () => {
  // invariant: simulation-randomness
  // decision: D-22 "Every random draw of a map run comes from generators seeded by the seed saved in the map run's state, one generator for each kind of draw"
  const startOf = async () => {
    const result = await drive(pathSteps(T));
    assertCleanRun(result);
    return result.records.find((record) => record.step === "send");
  };
  const first = await startOf();
  const again = await startOf();
  assert.equal(again.seed, first.seed, "precondition: one seed");
  assert.ok(Number.isInteger(first.extractionRandom));
  assert.equal(again.extractionRandom, first.extractionRandom);
  const others = [
    first.wanderRandom,
    first.gatherRandom,
    first.pieceRandom,
    first.flintRandom,
    first.attackRandom,
  ];
  assert.ok(others.every(Number.isInteger), "precondition: the other states");
  assert.ok(!others.includes(first.extractionRandom));
});

test("the work at the camp calls no other source of random numbers, and its draws follow the camp seed", async () => {
  // invariant: simulation-randomness
  const first = await drive(campSteps(T));
  const again = await drive(campSteps(T));
  const other = await drive(campSteps(T_OTHER));
  for (const result of [first, again, other]) assertCleanRun(result);
  const last = (result) => result.records.at(-1);
  const clubs = (result) =>
    last(result).chestPieces.filter((piece) => piece.kind === "club");
  assert.ok(clubs(first).length > 3, "precondition: clubs made at the camp");
  const states = (key) =>
    new Set(
      first.records
        .filter((record) => Object.hasOwn(record.camp, 2))
        .map((record) => record.camp[2][key]),
    );
  assert.equal(states("flintRandom").size, 2, "one lighting draws once");
  assert.ok(states("pieceRandom").size > 3, "each club draws");
  assert.deepEqual(last(again), last(first));
  assert.notDeepEqual(clubs(other), clubs(first));
});

// Catches a draw of the camp taken from a generator of the map run, or one that moves it.
test("control: a map run draws beside the work at the camp what it draws without it", async () => {
  // decision: D-22 "Every random draw of a character's work at the camp comes from generators seeded by the camp seed the game state keeps for that character, one generator for each kind of draw, and moves no draw of a map run."
  // invariant: simulation-randomness
  const beside = await drive(campSteps(T));
  const alone = await drive(campSteps(T, "skipCampMinute"));
  for (const result of [beside, alone]) assertCleanRun(result);
  const mapRun = (result) =>
    result.records.map((record) => ({
      ...record,
      step: null,
      camp: null,
      chestPieces: null,
    }));
  assert.ok(mapRun(beside).at(-1).minute > 0, "precondition: a map run");
  assert.deepEqual(mapRun(beside), mapRun(alone));
});

// Catches a draw of a journey's world taken from anything but the seed of the world.
test("the tiles of a journey's world are drawn from the seed of the world alone", async () => {
  // invariant: simulation-randomness
  const first = await driveJourney(12345);
  const again = await driveJourney(12345);
  const other = await driveJourney(54321);
  for (const result of [first, again, other]) assertCleanRun(result);
  assert.equal(first.tiles.length, 625);
  assert.deepEqual(again.tiles, first.tiles);
  assert.notDeepEqual(other.tiles, first.tiles);
});
