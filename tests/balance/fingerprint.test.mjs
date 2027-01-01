import assert from "node:assert/strict";
import {
  appendFileSync,
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "esbuild";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { ITEMS } from "../../dist/browser/sim/data/items.js";
import * as engine from "../../balance/engine.mjs";
import * as stock from "../../balance/stock.mjs";
import {
  CHUNK_FILES,
  loadedFiles,
  takeFingerprint,
} from "../../balance/fingerprint.mjs";
import { applyOverlay } from "../../balance/overlay.mjs";
import { seedRunsOf } from "../../balance/progression.mjs";
import {
  forestBest,
  REFERENCE_PROGRAMS,
  REFERENCE_PROGRAM_MAPS,
  REFERENCE_PROGRAM_NEEDS,
} from "../sim/reference-programs.mjs";
import { splitSource } from "../sim/source-text.mjs";

// The fingerprint of the balance instrument (D-981): what changes the key of a line and what does not,
// when there is no key, and the two assumptions about the game's code no key can see. The code is
// changed in a copy of the tree, the data by overlays in memory, as a measurement changes them.

const REPOSITORY = fileURLToPath(new URL("../../", import.meta.url));
const SIM = "dist/browser/sim";
const MAPS_FILE = `${SIM}/data/maps.js`;
const PROGRAMS_FILE = "tests/sim/reference-programs.mjs";
/** A loaded file of the game that imports no map, and one no run loads. */
const LOADED = `${SIM}/body.js`;
const NOT_LOADED = `${SIM}/saved-game.js`;

/** A copy of what a fingerprint reads, in a directory of its own that the test's end removes. */
function treeCopy(t) {
  const root = realpathSync(
    mkdtempSync(path.join(tmpdir(), "loop2-fingerprint-")),
  );
  t.after(() => rmSync(root, { recursive: true, force: true }));
  for (const part of [SIM, "balance", PROGRAMS_FILE])
    cpSync(path.join(REPOSITORY, part), path.join(root, part), {
      recursive: true,
    });
  return root;
}

/** Appends `text` to a file of the copy and gives back the function that takes it off again. */
function append(root, file, text) {
  const at = path.join(root, file);
  const before = readFileSync(at);
  appendFileSync(at, text);
  return () => writeFileSync(at, before);
}

/** Lays an overlay until the end of the test. */
function overlaid(t, overlay) {
  const restore = applyOverlay(overlay);
  t.after(restore);
  return restore;
}

const START = {
  skills: engine.buildSkills({ practice: { smallItemGathering: 10 } }),
  gear: {},
  chest: { stick: 2 },
  chestPieces: [],
};
const runs = (mapId, start = {}) => ({
  mapId,
  program: forestBest,
  ...START,
  seeds: [1, 2],
  ...start,
});
const candidateOn = (mapId) => ({ mapId, program: forestBest, branches: [] });
const stockRuns = (mapId) => ({
  practice: {},
  gear: {},
  maxRuns: 100,
  takes: [[{ item: "stick", count: 1 }]],
  candidate: candidateOn(mapId),
});
const BERRY = { item: "berry", count: 2 };
const fedRuns = (mapId, supplier, entries) => ({
  practice: {},
  gear: {},
  maxRuns: 100,
  entries: entries ?? [{ at: 0, take: [BERRY], ownItems: [BERRY] }],
  candidate: {
    ...candidateOn(mapId),
    gear: [],
    enchanted: {},
    standing: [],
    feed: { ...candidateOn(supplier), target: [{ item: "stick", count: 1 }] },
  },
});

/** The lines most tests ask about, by a name that says which maps each plays. */
const LINES = {
  "runs on forestEdge": ["runSeeds", runs("forestEdge")],
  "runs on forest": ["runSeeds", runs("forest")],
  "runs on forestDeep": ["runSeeds", runs("forestDeep")],
  "stock from forest": ["stockAttempts", stockRuns("forest")],
  "stock from forestPack": ["stockAttempts", stockRuns("forestPack")],
  "forestDeep fed by forest": ["fedAttempts", fedRuns("forestDeep", "forest")],
};

/** The key of each line by the fingerprint given; a line with none fails with its reason. */
function keysOf(fingerprint, lines = LINES) {
  return Object.fromEntries(
    Object.entries(lines).map(([name, [chunk, args]]) => {
      const { digest, reason } = fingerprint.keyOf(chunk, args);
      assert.match(digest ?? "", /^[0-9a-f]{64}$/, `${name}: ${reason}`);
      return [name, digest];
    }),
  );
}

/** The names of the lines whose key differs. */
function changed(before, after) {
  return Object.keys(before).filter((name) => before[name] !== after[name]);
}

const ALL = Object.keys(LINES);

test("the same start has the same key whatever its seeds and take lists, and each other start one of its own", async () => {
  const fingerprint = await takeFingerprint();
  const keys = keysOf(fingerprint);
  assert.equal(new Set(Object.values(keys)).size, ALL.length);
  const otherLists = keysOf(await takeFingerprint(), {
    "runs on forest": ["runSeeds", runs("forest", { seeds: [7] })],
    "stock from forest": [
      "stockAttempts",
      { ...stockRuns("forest"), takes: [[], [BERRY]] },
    ],
    "forestDeep fed by forest": [
      "fedAttempts",
      fedRuns("forestDeep", "forest", [
        {
          at: 3,
          take: [BERRY, { item: "moss", count: 1 }],
          ownItems: [{ ...BERRY }],
        },
        { at: 5, take: [BERRY], ownItems: [BERRY] },
      ]),
    ],
  });
  for (const [name, key] of Object.entries(otherLists))
    assert.equal(key, keys[name], name);
});

test("a changed number of the program, of the starting character or of the own items changes the key of its line", async () => {
  const fingerprint = await takeFingerprint();
  const key = (name, args) => keysOf(fingerprint, { line: [name, args] }).line;
  const program = structuredClone(forestBest);
  program.tripPlan.take.push({ item: "stick", count: 1 });
  const base = key("runSeeds", runs("forest"));
  const skills = engine.buildSkills({ practice: { smallItemGathering: 11 } });
  for (const [name, start] of Object.entries({
    program: { program },
    skills: { skills },
    chest: { chest: { stick: 3 } },
    gear: { gear: { body: null } },
    "order of the chest": { chest: { stick: 2, moss: 1 } },
  }))
    assert.notEqual(key("runSeeds", runs("forest", start)), base, name);
  assert.notEqual(
    key("runSeeds", runs("forest", { chest: { stick: 2, moss: 1 } })),
    key("runSeeds", runs("forest", { chest: { moss: 1, stick: 2 } })),
  );

  const fed = fedRuns("forestDeep", "forest");
  const supplier = structuredClone(fed);
  supplier.candidate.feed.program = program;
  const own = [{ at: 0, take: [BERRY], ownItems: [{ ...BERRY, count: 3 }] }];
  const fedBase = key("fedAttempts", fed);
  assert.notEqual(key("fedAttempts", supplier), fedBase);
  assert.notEqual(
    key("fedAttempts", fedRuns("forestDeep", "forest", own)),
    fedBase,
  );
});

test("the starts the progression builds for every reference program have a key", async () => {
  const fingerprint = await takeFingerprint();
  const nothing = { chest: {}, chestPieces: [] };
  for (const programId of Object.keys(REFERENCE_PROGRAMS)) {
    const start = seedRunsOf(
      {
        mapId: "forest",
        programId,
        practiceIn: { smallItemGathering: 50 },
        gear: {},
      },
      nothing,
    );
    keysOf(fingerprint, { [programId]: ["runSeeds", { ...start, seeds: [] }] });
  }
});

// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint, a digest of what it was counted from, as the count it replaces: of the code of the game that a map run loads, the code of the instrument"
test("a changed byte in a loaded file of the game or in any file of the instrument changes every key, and one in a file no run loads changes none", async (t) => {
  const root = treeCopy(t);
  const before = keysOf(await takeFingerprint({ root }));
  const cases = {
    [LOADED]: ALL,
    [`${SIM}/data/balance.js`]: ALL,
    "balance/engine.mjs": ALL,
    "balance/campaign.mjs": ALL,
    [NOT_LOADED]: [],
    [PROGRAMS_FILE]: [],
    "balance/overlays/unread.json": [],
  };
  mkdirSync(path.join(root, "balance/overlays"), { recursive: true });
  writeFileSync(path.join(root, "balance/overlays/unread.json"), "{}");
  for (const [file, expected] of Object.entries(cases)) {
    const restore = append(root, file, "\n");
    assert.deepEqual(
      changed(before, keysOf(await takeFingerprint({ root }))),
      expected,
      file,
    );
    restore();
  }
  assert.deepEqual(
    changed(before, keysOf(await takeFingerprint({ root, node: "v0.0.0" }))),
    ALL,
  );
});

test("a changed number of a map changes exactly the keys of the lines that play it", async (t) => {
  const before = keysOf(await takeFingerprint());
  const cases = [
    [
      { forest: { ambientTemperature: 24 } },
      ["runs on forest", "stock from forest", "forestDeep fed by forest"],
    ],
    [
      { forestDeep: { ambientTemperature: 6 } },
      ["runs on forestDeep", "forestDeep fed by forest"],
    ],
    // A map further on in the data, which no line here plays.
    [{ forestRavine3: { ambientTemperature: 1 } }, []],
    // The map that opens forest opens it no more: the chains of every map after it change.
    [
      { forest: { opensAfter: "forestRavine3" } },
      ALL.filter((name) => name !== "runs on forestEdge"),
    ],
  ];
  for (const [maps, expected] of cases) {
    const restore = overlaid(t, { MAPS: maps });
    assert.deepEqual(
      changed(before, keysOf(await takeFingerprint())),
      expected,
      JSON.stringify(maps),
    );
    restore();
  }
});

// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint, a digest of what it was counted from, as the count it replaces: of the code of the game that a map run loads, the code of the instrument, the game's data, the program, the seeds and the starting character."
test("a changed number of another table and a resource no map had change every key, and a resource some map has already changes none", async (t) => {
  const before = keysOf(await takeFingerprint());
  const added = (id) => ({
    MAPS: {
      forestRavine3: {
        resources: [
          ...MAPS.forestRavine3.resources,
          { id, density: 0.1, stock: 1, renewMinutes: 10 },
        ],
      },
    },
  });
  for (const [overlay, expected] of [
    [{ BALANCE: { chestCapacity: 7 } }, ALL],
    [added("resourceOfNoMap"), ALL],
    [added("stick"), []],
  ]) {
    const restore = overlaid(t, overlay);
    assert.deepEqual(
      changed(before, keysOf(await takeFingerprint())),
      expected,
      JSON.stringify(overlay),
    );
    restore();
  }
});

test("the file of the maps stays out of the keys while its importers take MAPS alone, and counts as code at any other import", async (t) => {
  const root = treeCopy(t);
  // Whether the bytes of the maps' file, changed without a change of any value, change the keys.
  const countsAsCode = async () => {
    const before = keysOf(await takeFingerprint({ root }));
    const restore = append(root, MAPS_FILE, "// another comment\n");
    const lines = changed(before, keysOf(await takeFingerprint({ root })));
    restore();
    assert.ok([0, ALL.length].includes(lines.length), lines.join());
    return lines.length > 0;
  };
  assert.equal(await countsAsCode(), false);
  const from = 'from "./data/maps.js";\n';
  const cases = {
    [`import { MAPS as renamed } ${from}export const use = () => renamed;\n`]: false,
    [`import { MAPS, ROWS } ${from}export const use = () => [MAPS, ROWS];\n`]: true,
    [`import { MAPS, ROWS } ${from}export const use = () => MAPS;\n`]: true,
    [`import { ROWS as MAPS } ${from}export const use = () => MAPS;\n`]: true,
    [`import * as maps ${from}export const use = () => maps;\n`]: true,
    [`import * as maps ${from}export const use = () => maps.MAPS;\n`]: true,
    [`import { MAPS as a, MAPS as b } ${from}import * as c ${from}export const use = () => [a, b, c];\n`]: true,
    [`export * ${from}`]: true,
    [`export * as maps ${from}`]: true,
    [`export { MAPS } ${from}`]: true,
    [`import { MAPS as a, MAPS as b } ${from}export { b };\nexport const use = () => a;\n`]: true,
    'import "./data/maps.js";\n': true,
    'export const use = () => import("./data/maps.js");\n': true,
  };
  for (const [source, expected] of Object.entries(cases)) {
    const restore = append(root, LOADED, source);
    assert.equal(await countsAsCode(), expected, source);
    restore();
  }
});

test("while the file of the maps counts as code, a changed number of any map changes every key", async (t) => {
  const root = treeCopy(t);
  append(
    root,
    LOADED,
    'import { ROWS } from "./data/maps.js";\nexport const rows = () => ROWS;\n',
  );
  const before = keysOf(await takeFingerprint({ root }));
  overlaid(t, { MAPS: { forestRavine3: { ambientTemperature: 1 } } });
  assert.deepEqual(
    changed(before, keysOf(await takeFingerprint({ root }))),
    ALL,
  );
});

/** A file of the copy that no other file loads, where a test puts rows of maps for the maps' file to load. */
const ROWS_FILE = `${SIM}/data/map-rows-probe.js`;
const importRows = (from) => `import { PROBE_ROWS } from "${from}";\n`;

// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint, a digest of what it was counted from, as the count it replaces: of the code of the game that a map run loads, the code of the instrument, the game's data"
test("a changed number in a data file that only the file of the maps loads changes exactly the keys of the lines that play its map", async (t) => {
  const lines = { ...LINES, "runs on the probe": ["runSeeds", runs("probe")] };
  // Each copy counts by its own instrument, so its tables in memory are those of its own files.
  const keysAt = async (ambientTemperature, everywhere = "") => {
    const root = treeCopy(t);
    symlinkSync(
      path.join(REPOSITORY, "node_modules"),
      path.join(root, "node_modules"),
      "junction",
    );
    const row = { ...MAPS.forestEdge, name: "Probe", ambientTemperature };
    writeFileSync(
      path.join(root, ROWS_FILE),
      `export const PROBE_ROWS = ${JSON.stringify({ probe: row })};\n`,
    );
    append(
      root,
      MAPS_FILE,
      `${importRows("./map-rows-probe.js")}Object.assign(MAPS, PROBE_ROWS);\n`,
    );
    append(root, LOADED, everywhere);
    const copy = pathToFileURL(path.join(root, "balance/fingerprint.mjs"));
    const { takeFingerprint: takeOwn } = await import(copy.href);
    return keysOf(await takeOwn(), lines);
  };
  assert.deepEqual(changed(await keysAt(7), await keysAt(8)), [
    "runs on the probe",
  ]);
  const second = `${importRows("./data/map-rows-probe.js")}export const rows = () => PROBE_ROWS;\n`;
  assert.deepEqual(
    changed(await keysAt(7, second), await keysAt(8, second)),
    Object.keys(lines),
  );
});

test("a file only the file of the maps loads counts as code once it holds more than plain data, another loaded file imports it or the file of the maps counts as code", async (t) => {
  const root = treeCopy(t);
  const plain = "export const PROBE_ROWS = {};\n";
  const fromMaps = [MAPS_FILE, importRows("./map-rows-probe.js")];
  const cases = {
    "plain data": [
      `// A comment with a "quote".
export const PROBE_ROWS = {
  /* another { comment */ probe: {
    name: "a // b { \\" ${"`"} ż", 'other-key': 'it\\'s', 3: null,
    numbers: [-5, 0.015, 1_000, 2e-3,], open: true, shut: false, none: [], empty: {},
  },
};
export const MORE = [[{ id: "wolf" }], "x"];\n`,
      false,
    ],
    "a second loaded file": [
      plain,
      true,
      [LOADED, importRows("./data/map-rows-probe.js")],
    ],
    "a file of the instrument": [
      plain,
      true,
      ["balance/engine.mjs", importRows(`../${ROWS_FILE}`)],
    ],
    "an import at run time": [
      plain,
      true,
      [MAPS_FILE, 'import("./map-rows-probe.js");\n'],
    ],
    "the file of the maps as code": [
      plain,
      true,
      [LOADED, 'export { ROWS } from "./data/maps.js";\n'],
    ],
    "an imported value": [
      'import { BALANCE } from "./balance.js";\nexport const PROBE_ROWS = { a: BALANCE };\n',
      true,
    ],
    "a bare import": [`import "./balance.js";\n${plain}`, true],
    "a re-export": [`export * from "./balance.js";\n${plain}`, true],
    ...Object.fromEntries(
      [
        "1 + 1",
        "1 - 1",
        '"a" + "b"',
        "[1][0]",
        "{ a: 1 }.a",
        "{ a: 1 - 1 }",
        "{ a: () => 1 }",
        "{ a() {} }",
        "{ get a() { return 1; } }",
        "{ ...{ a: 1 } }",
        "{ ['a']: 1 }",
        "{ a: Infinity }",
        "{ Infinity }",
        "[...[1]]",
        "[,]",
        "Math.max(1, 2)",
        "`a`",
        "/a/",
        "!1",
        "1, OTHER = 2",
        '"a" // a comment ends here \u2028 + "b"',
      ].map((value) => [
        value,
        [`export const PROBE_ROWS = ${value};\n`, true],
      ]),
    ),
    "a variable": ["export let PROBE_ROWS = {};\n", true],
    "a statement": [`${plain}globalThis.probe = 1;\n`, true],
  };
  for (const [name, [source, expected, also]] of Object.entries(cases)) {
    writeFileSync(path.join(root, ROWS_FILE), source);
    const restores = [fromMaps, ...(also ? [also] : [])].map(([file, text]) =>
      append(root, file, text),
    );
    const before = keysOf(await takeFingerprint({ root }));
    append(root, ROWS_FILE, "// another comment\n");
    assert.deepEqual(
      changed(before, keysOf(await takeFingerprint({ root }))),
      expected ? ALL : [],
      name,
    );
    for (const restore of restores.reverse()) restore();
  }
});

test("a function in the data of a map leaves the lines that play it no key, and the file of the maps counts as code for the others", async (t) => {
  const root = treeCopy(t);
  MAPS.forestRavine3.probe = () => 1;
  t.after(() => delete MAPS.forestRavine3.probe);
  const fingerprint = await takeFingerprint({ root });
  assert.match(
    fingerprint.keyOf("runSeeds", runs("forestRavine3")).reason,
    /MAPS\.forestRavine3\.probe/,
  );
  const before = keysOf(fingerprint);
  append(root, MAPS_FILE, "// another comment\n");
  assert.deepEqual(
    changed(before, keysOf(await takeFingerprint({ root }))),
    ALL,
  );
  // Once a file also takes another name, its functions could read that map past the table.
  append(root, LOADED, 'export { ROWS } from "./data/maps.js";\n');
  const { reason } = (await takeFingerprint({ root })).keyOf(
    "runSeeds",
    runs("forest"),
  );
  assert.match(reason, /MAPS\.forestRavine3\.probe/);
});

test("the file of the reference programs in the list of loaded files leaves the lines their keys and counts whole as code", async (t) => {
  const root = treeCopy(t);
  append(
    root,
    "balance/character.mjs",
    'export { forestBest } from "../tests/sim/reference-programs.mjs";\n',
  );
  const before = keysOf(await takeFingerprint({ root }));
  append(root, PROGRAMS_FILE, "// another program\n");
  assert.deepEqual(
    changed(before, keysOf(await takeFingerprint({ root }))),
    ALL,
  );
});

test("a file of another kind, a package, a warning and an error of the listing each leave no line a key, with the reason", async (t) => {
  const root = treeCopy(t);
  writeFileSync(path.join(root, "dist/browser/view.js"), "export default 1;\n");
  writeFileSync(path.join(root, SIM, "data/table.json"), "{}");
  const cases = [
    ['import "../view.js";\n', /dist\/browser\/view\.js/],
    [
      'import table from "./data/table.json";\nexport { table };\n',
      /table\.json/,
    ],
    ['import "node:fs";\n', /node:fs/],
    ['import "esbuild";\n', /esbuild/],
    ["export const load = (name) => import(name);\n", /body\.js/],
    ['import "./no-such-file.js";\n', /no-such-file/],
    ["export const = 1;\n", /body\.js/],
  ];
  for (const [source, expected] of cases) {
    const restore = append(root, LOADED, source);
    const fingerprint = await takeFingerprint({ root });
    for (const [chunk, args] of Object.values(LINES)) {
      const { digest, reason } = fingerprint.keyOf(chunk, args);
      assert.equal(digest, undefined, source);
      assert.match(reason, expected);
    }
    assert.match(
      fingerprint.gameOf({ programIds: ["forestBest"] }).reason,
      expected,
    );
    // The code of the instrument is known all the same.
    assert.match(fingerprint.instrument.digest, /^[0-9a-f]{64}$/);
    restore();
  }
});

test("a value that is no plain data leaves the line that holds it no key, and in a table every line, with the place named", async (t) => {
  const fingerprint = await takeFingerprint();
  const circle = {};
  circle.self = circle;
  const accessor = Object.defineProperty({}, "count", {
    get: () => 1,
    enumerable: true,
  });
  const values = {
    function: () => 1,
    accessor,
    hidden: Object.defineProperty({}, "count", { value: 1 }),
    symbol: { [Symbol("key")]: 1 },
    class: new Map([["stick", 1]]),
    "class of a list": new (class List extends Array {})(),
    undefined,
    NaN,
    infinity: Infinity,
    "minus zero": -0,
    bigint: 1n,
    hole: Array(1),
    circle,
  };
  for (const [name, value] of Object.entries(values)) {
    const { digest, reason } = fingerprint.keyOf(
      "runSeeds",
      runs("forest", { chest: { probe: value } }),
    );
    assert.equal(digest, undefined, name);
    assert.match(reason, /the start\.chest\.probe/, name);
  }
  // The same object twice, none inside the other, is plain data.
  const twice = { a: START.chest, b: START.chest };
  keysOf(fingerprint, {
    twice: ["runSeeds", runs("forest", { chest: twice })],
  });

  ITEMS.stick.probe = () => 1;
  t.after(() => delete ITEMS.stick.probe);
  const { reason } = (await takeFingerprint()).keyOf(
    "stockAttempts",
    stockRuns("forest"),
  );
  assert.match(reason, /ITEMS\.stick\.probe/);
});

test("a line of an unknown chunk, of a map the data lack or of entries with other own items has no key", async () => {
  const fingerprint = await takeFingerprint();
  for (const [chunk, args, expected] of [
    ["balanceRuns", runs("forest"), /balanceRuns/],
    ["runSeeds", runs("noSuchMap"), /noSuchMap/],
    ["fedAttempts", fedRuns("forestDeep", "forest", []), /own items/],
    [
      "fedAttempts",
      fedRuns("forestDeep", "forest", [
        { take: [], ownItems: [BERRY] },
        { take: [], ownItems: [] },
      ]),
      /own items/,
    ],
  ])
    assert.match(fingerprint.keyOf(chunk, args).reason, expected);
});

test("the fingerprint of the instrument changes with its code and the version of Node.js alone, and a file that cannot be read leaves none", async (t) => {
  const root = treeCopy(t);
  const taken = async (options) => {
    const { instrument, gameOf } = await takeFingerprint({ root, ...options });
    return {
      instrument: instrument.digest,
      game: gameOf({ programIds: ["forestBest"] }).digest,
    };
  };
  const before = await taken();
  assert.match(before.instrument, /^[0-9a-f]{64}$/);
  assert.deepEqual(changed(before, await taken({ node: "v0.0.0" })), [
    "instrument",
  ]);
  const restoreCli = append(root, "balance/cli.mjs", "\n");
  assert.deepEqual(changed(before, await taken()), ["instrument"]);
  restoreCli();
  const restoreGame = append(root, LOADED, "\n");
  assert.deepEqual(changed(before, await taken()), ["game"]);
  restoreGame();

  // A link that leads nowhere, which Windows makes without a privilege as a junction.
  const nowhere = path.join(root, "gone");
  mkdirSync(nowhere);
  symlinkSync(nowhere, path.join(root, "balance/broken.mjs"), "junction");
  rmSync(nowhere, { recursive: true });
  const fingerprint = await takeFingerprint({ root });
  assert.match(fingerprint.instrument.reason, /balance\/broken\.mjs/);
  assert.match(
    fingerprint.keyOf("runSeeds", runs("forest")).reason,
    /balance\/broken\.mjs/,
  );
});

test("the fingerprint of the game changes with the choice, with a measured program, its map and its needs, with any map and with the order of the maps", async (t) => {
  const choice = {
    mapIds: ["forest"],
    programIds: ["forestBest"],
    seeds: [1, 2],
    gear: {},
    holderProgramIds: [],
  };
  const game = async (given = choice) =>
    (await takeFingerprint()).gameOf(given).digest;
  const before = await game();
  assert.match(before, /^[0-9a-f]{64}$/);
  assert.equal(
    await game({
      ...choice,
      tuningSeeds: undefined,
      thingProgramId: undefined,
    }),
    before,
  );
  for (const other of [
    { mapIds: ["forest", "forestDeep"] },
    { seeds: [1, 2, 3] },
    { tuningSeeds: [4] },
    { gear: { body: "stick" } },
    { thingProgramId: "forestBest" },
    { holderProgramIds: ["forestBest"] },
  ])
    assert.notEqual(
      await game({ ...choice, ...other }),
      before,
      JSON.stringify(other),
    );

  const restore = overlaid(t, {
    MAPS: { forestRavine3: { ambientTemperature: 1 } },
  });
  assert.notEqual(await game(), before);
  restore();

  const writtenFor = REFERENCE_PROGRAM_MAPS.forestBest;
  t.after(() => (REFERENCE_PROGRAM_MAPS.forestBest = writtenFor));
  REFERENCE_PROGRAM_MAPS.forestBest = "forestRavine3";
  assert.notEqual(await game(), before);
  REFERENCE_PROGRAM_MAPS.forestBest = writtenFor;

  const needs = REFERENCE_PROGRAM_NEEDS.forestBest;
  t.after(() => restoreNeeds());
  REFERENCE_PROGRAM_NEEDS.forestBest = { ...needs, gear: ["stick"] };
  assert.notEqual(await game(), before);
  restoreNeeds();

  const { take } = REFERENCE_PROGRAMS.forestBest.tripPlan;
  t.after(() => (take.length = kept));
  const kept = take.length;
  take.push({ item: "stick", count: 1 });
  assert.notEqual(await game(), before);
  take.length = kept;
  assert.equal(await game(), before);

  const lines = keysOf(await takeFingerprint());
  const rows = Object.entries(MAPS);
  t.after(() => reorder(rows));
  reorder([...rows.slice(1), rows[0]]);
  assert.notEqual(await game(), before);
  assert.deepEqual(changed(lines, keysOf(await takeFingerprint())), []);

  function restoreNeeds() {
    if (needs === undefined) delete REFERENCE_PROGRAM_NEEDS.forestBest;
    else REFERENCE_PROGRAM_NEEDS.forestBest = needs;
  }

  function reorder(entries) {
    for (const [id] of entries) delete MAPS[id];
    Object.assign(MAPS, Object.fromEntries(entries));
  }
});

test("the list of loaded files starts from the files that define the chunk functions", async () => {
  const modules = { "balance/engine.mjs": engine, "balance/stock.mjs": stock };
  for (const [name, file] of Object.entries(CHUNK_FILES))
    assert.equal(typeof modules[file][name], "function", name);
  const files = Object.keys(await loadedFiles());
  for (const file of [...Object.values(CHUNK_FILES), LOADED, MAPS_FILE])
    assert.ok(files.includes(file), file);
  for (const file of [NOT_LOADED, PROGRAMS_FILE])
    assert.ok(!files.includes(file), file);
});

/**
 * What the loaded files under `root` read of `MAPS` while they load: the list of the reads, taken by
 * running the files with the table behind a proxy that notes each one.
 */
async function readsWhileLoading(root) {
  const mapsFile = path.join(root, MAPS_FILE);
  const watched = `
    import { MAPS as table } from ${JSON.stringify(mapsFile)};
    export const reads = [];
    const note = (trap) => (...args) => {
      reads.push(trap + " " + String(args[1] ?? ""));
      return Reflect[trap](...args);
    };
    const traps = ["get", "has", "ownKeys", "getOwnPropertyDescriptor"];
    export const MAPS = new Proxy(table, Object.fromEntries(traps.map((trap) => [trap, note(trap)])));`;
  const { outputFiles } = await build({
    absWorkingDir: root,
    stdin: {
      resolveDir: root,
      contents: [
        ...Object.values(CHUNK_FILES).map((file) => `import "./${file}";`),
        `export { reads } from "./${MAPS_FILE}";`,
      ].join("\n"),
    },
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    treeShaking: false,
    logLevel: "silent",
    tsconfigRaw: {},
    plugins: [
      {
        name: "watched-maps",
        setup({ onLoad, onResolve }) {
          onResolve({ filter: /maps\.js$/ }, (asked) =>
            asked.namespace !== "watched" &&
            path.resolve(asked.resolveDir, asked.path) === mapsFile
              ? { path: "maps", namespace: "watched" }
              : undefined,
          );
          onLoad({ filter: /.*/, namespace: "watched" }, () => ({
            contents: watched,
            resolveDir: root,
          }));
        },
      },
    ],
  });
  const code = Buffer.from(outputFiles[0].contents).toString("base64");
  const { reads } = await import(`data:text/javascript;base64,${code}`);
  return [...reads];
}

/**
 * The lines of the loaded files under `root` that use `MAPS` other than to look one map up by its
 * identifier, `MAPS[mapId]` or `Object.hasOwn(MAPS, mapId)`, by file.
 */
async function wholeTableUses(root) {
  const uses = {};
  for (const file of Object.keys(await loadedFiles(root))) {
    if (file === MAPS_FILE) continue;
    const { code } = splitSource(readFileSync(path.join(root, file), "utf8"));
    // Another name for the table would hide its uses, so the import is left out only as it stands.
    const lines = code
      .replace(/import \{ MAPS \} from @S\d+@;/, "")
      .replaceAll(/\bMAPS\[|\bObject\.hasOwn\(MAPS,/g, "oneOf(")
      .split("\n")
      .filter((line) => /\bMAPS\b/.test(line));
    if (lines.length > 0) uses[file] = lines.map((line) => line.trim());
  }
  return uses;
}

/**
 * The uses of the whole table that were judged: the two of the game read the set of the resources that
 * lie on any map, which every key holds, the check of a program also for a journey, which goes over no
 * map and which the instrument does not measure; that of the stock is made by the caller of the chunks, whose
 * answer goes into a start; those of the craftwork read the order of the maps, and the gift of a stone
 * what they lay, which the caller settles and hands on as the things that stand on the map and as the
 * chest of a start.
 */
const JUDGED_USES = {
  [`${SIM}/action-targets.js`]: [
    "const onMaps = new Set(Object.values(MAPS).flatMap((map) => map.resources.map((each) => each.id)));",
  ],
  [`${SIM}/program-check.js`]: [
    "const maps = onMap ? [oneOf(onMap.mapId]] : Object.values(MAPS);",
  ],
  "balance/craftwork.mjs": [
    "export function withinReachOfWork(item, mapId, maps = MAPS) {",
    "export function existsOnMap(item, mapId, archetype, maps = MAPS) {",
    "export function staysUncooked(item, mapId, maps = MAPS) {",
    "export function givenTo(mapId, archetype, maps = MAPS) {",
  ],
  "balance/stock.mjs": ["!Object.keys(MAPS).some((each) => lays(each, item));"],
};

test("no loaded file computes a value from the maps while it loads, and none reads the whole table but where that was judged", async (t) => {
  const why =
    "no key and no watch sees such a read (D-981): a value kept from the maps while a file loads, or the list or the number of the maps read on the way of a run, lets a saved result be taken after a map has changed";
  assert.deepEqual(await readsWhileLoading(REPOSITORY), [], why);
  assert.deepEqual(await wholeTableUses(REPOSITORY), JUDGED_USES, why);

  // Both readings find what they look for, put into a loaded file of a copy.
  const root = treeCopy(t);
  const imported = 'import { MAPS } from "./data/maps.js";\n';
  for (const source of [
    "const COUNT = Object.keys(MAPS).length;\n",
    "const firstOf = () => MAPS.forest.name;\nexport const FIRST = firstOf();\n",
  ]) {
    const restore = append(root, LOADED, imported + source);
    assert.notDeepEqual(await readsWhileLoading(root), [], source);
    restore();
  }
  const use = "export const count = () => Object.keys(MAPS).length;";
  append(root, LOADED, `${imported}${use}\n`);
  assert.deepEqual(await readsWhileLoading(root), []);
  assert.deepEqual((await wholeTableUses(root))[LOADED], [use]);
});
