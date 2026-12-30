import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { runSeeds } from "../../balance/engine.mjs";
import { takeFingerprint } from "../../balance/fingerprint.mjs";
import { openLines, savedRecords } from "../../balance/lines.mjs";
import { watched } from "../../balance/map-watch.mjs";
import { fedAttempts, stockAttempts } from "../../balance/stock.mjs";
import { countChunk } from "../../balance/threads.mjs";
import { forestBest, forestClearcutMaker } from "../sim/reference-programs.mjs";
// The stock cases go into Las — głębiej, whose rare attacks let the runs bring the lists out.
import "../sim/rare-attack-fixture.mjs";

// The lines of the balance instrument and their records on disk (D-981): what is counted, what is
// taken and what is saved. The chunks and the keys are the instrument's own; the counting is only
// listened to, but where a test needs a chunk that fails, is marked or gives what no record can hold.

const { keyOf } = await takeFingerprint();

/** A directory of records that the test's end removes. */
function directoryOf(t) {
  const directory = mkdtempSync(path.join(tmpdir(), "loop2-lines-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
}

/**
 * The lines of one measurement, their records in `directory` where one is given, with the seeds and
 * take lists they asked to be counted and the names of the records they handed over.
 */
function measurement(directory, options = {}) {
  const asked = [];
  const written = [];
  const lines = openLines({
    keyOf,
    count: async (name, args, { played }) => {
      asked.push(...(args.seeds ?? args.takes ?? args.entries));
      return countChunk({ name, args, played });
    },
    read: directory && savedRecords(directory),
    write: (file, text) => {
      written.push(file);
      if (directory) writeFileSync(path.join(directory, file), text);
    },
    ...options,
  });
  return { lines, asked, written };
}

const RUNS = {
  mapId: "forest",
  program: forestBest,
  chest: { stick: 2 },
  seeds: [],
};
/** The runs of the seeds, cut to what a line keeps, from the engine itself. */
const cutRuns = (seeds) =>
  runSeeds({ ...RUNS, seeds }).map(({ outcome, minute, cause, practice }) => ({
    outcome,
    minute,
    cause,
    practice,
  }));

const NONE = { taken: 0, counted: 0, unsaved: 0 };

// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint, a digest of what it was counted from, as the count it replaces: of the code of the game that a map run loads, the code of the instrument, the game's data, the program, the seeds and the starting character."
test("a line gives from its record what it gave by counting, says what it holds, and asks only for what it lacks", async (t) => {
  const directory = directoryOf(t);
  const first = measurement(directory);
  const line = first.lines.of("runSeeds", RUNS);
  assert.deepEqual(line.held([1, 2]), [undefined, undefined]);
  assert.deepEqual(first.asked, [], "saying what is held counts nothing");
  assert.deepEqual(await line.results([3, 1, 2, 1]), cutRuns([3, 1, 2, 1]));
  assert.deepEqual(first.asked, [3, 1, 2]);
  await line.save();
  assert.deepEqual(first.lines.numbers(), {
    runs: { taken: 0, counted: 3, unsaved: 0 },
    attempts: NONE,
  });

  const second = measurement(directory);
  const again = second.lines.of("runSeeds", RUNS);
  assert.deepEqual(again.held([1, 4]), [...cutRuns([1]), undefined]);
  assert.deepEqual(await again.results([1, 2]), cutRuns([1, 2]));
  assert.deepEqual(second.asked, []);
  await again.save();
  assert.deepEqual(second.written, [], "nothing was added to the record");
  assert.deepEqual(await again.results([2, 4]), cutRuns([2, 4]));
  assert.deepEqual(second.asked, [4]);
  // Nobody asked for seed 3 of the record, so it is not among those taken.
  assert.deepEqual(second.lines.numbers().runs, {
    taken: 2,
    counted: 1,
    unsaved: 0,
  });
  await again.save();

  const third = measurement(directory);
  await third.lines.of("runSeeds", RUNS).results([4, 3, 2, 1]);
  assert.deepEqual(third.asked, [], "the record holds the old and the added");
});

test("a line is handed over when saved, and again only where something was added", async (t) => {
  const { lines, written } = measurement(directoryOf(t));
  const line = lines.of("runSeeds", RUNS);
  await line.save();
  assert.equal(written.length, 0);
  await line.results([1]);
  await line.save();
  await line.save();
  await line.results([1]);
  await line.save();
  assert.equal(written.length, 1);
  await line.results([2]);
  await line.save();
  assert.equal(written.length, 2);
  assert.equal(written[0], written[1]);
});

test("a write that fails reaches the one who saves", async () => {
  const { lines } = measurement(undefined, {
    write: () => {
      throw new Error("the disk is full");
    },
  });
  const line = lines.of("runSeeds", RUNS);
  await line.results([1]);
  await assert.rejects(async () => line.save(), /the disk is full/);
});

test("two starts with one key are one line, and a seed asked for twice at once is counted once", async () => {
  const { lines, asked } = measurement();
  const same = structuredClone({ ...RUNS, seeds: [9] });
  const [one, two] = await Promise.all([
    lines.of("runSeeds", RUNS).results([1, 2, 3]),
    lines.of("runSeeds", same).results([2, 3, 4]),
  ]);
  assert.deepEqual(asked, [1, 2, 3, 4]);
  assert.deepEqual(one, cutRuns([1, 2, 3]));
  assert.deepEqual(two, cutRuns([2, 3, 4]));
  await lines.of("runSeeds", { ...RUNS, chest: { stick: 1 } }).results([1]);
  assert.deepEqual(asked, [1, 2, 3, 4, 1], "another start is another line");
});

test("a count that fails fails for each who waits for it, and is made anew when asked for again", async () => {
  let fails = true;
  const { lines } = measurement(undefined, {
    count: async (name, args, { played }) => {
      await Promise.resolve();
      if (fails) throw new Error("the thread ended");
      return countChunk({ name, args, played });
    },
  });
  const line = lines.of("runSeeds", RUNS);
  const both = await Promise.allSettled([
    line.results([1, 2]),
    line.results([2]),
  ]);
  for (const { status, reason } of both) {
    assert.equal(status, "rejected");
    assert.match(reason.message, /the thread ended/);
  }
  assert.deepEqual(line.held([1, 2]), [undefined, undefined]);
  fails = false;
  assert.deepEqual(await line.results([1, 2]), cutRuns([1, 2]));
});

// decision: D-981 "What the fingerprint does not cover is counted anew."
test("a line with no key is counted anew for each who opens it, and is never saved", async () => {
  const { lines, asked, written } = measurement(undefined, {
    keyOf: () => ({ reason: "the code cannot be listed" }),
  });
  for (const seeds of [
    [1, 2],
    [2, 3],
  ]) {
    const line = lines.of("runSeeds", RUNS);
    assert.deepEqual(await line.results(seeds), cutRuns(seeds));
    await line.save();
  }
  assert.deepEqual(asked, [1, 2, 2, 3]);
  assert.deepEqual(written, []);
  assert.deepEqual(lines.numbers().runs, { taken: 0, counted: 4, unsaved: 4 });
});

// decision: D-981 "What the fingerprint does not cover is counted anew."
test("a result marked by the watch is right, used in this measurement and never saved, beside others that are", async (t) => {
  const directory = directoryOf(t);
  const { lines } = measurement(directory, {
    count: async (name, args, { played }) =>
      watched(played, () => {
        if (args.seeds.includes(2)) void MAPS.forestRavine3.ambientTemperature;
        return runSeeds(args);
      }),
  });
  const line = lines.of("runSeeds", RUNS);
  await line.results([1]);
  assert.deepEqual(await line.results([2, 3]), cutRuns([2, 3]));
  assert.deepEqual(line.held([2]), cutRuns([2]));
  await line.save();
  assert.deepEqual(lines.numbers().runs, { taken: 0, counted: 3, unsaved: 2 });

  const later = measurement(directory).lines.of("runSeeds", RUNS);
  assert.deepEqual(later.held([1, 2, 3]), [
    ...cutRuns([1]),
    undefined,
    undefined,
  ]);
});

test("a result that a record cannot give back as it is stays unsaved", async () => {
  const { lines, written } = measurement(undefined, {
    count: async () => ({
      result: [{ outcome: "cap", minute: Infinity, cause: null, practice: {} }],
      marked: false,
    }),
  });
  const line = lines.of("runSeeds", RUNS);
  assert.equal((await line.results([1]))[0].minute, Infinity);
  await line.save();
  assert.deepEqual(written, []);
  assert.equal(lines.numbers().runs.unsaved, 1);
});

const STICK = { item: "stick", count: 2 };
const STICKS = { item: "stick", count: 12 };
const HIDE = { item: "wolfHide", count: 3 };
const STOCK = {
  practice: {},
  gear: {},
  maxRuns: 4,
  candidate: {
    mapId: "forestDeep",
    program: forestClearcutMaker,
    branches: [],
    gear: [],
    enchanted: {},
    standing: [],
    feed: {
      mapId: "forest",
      program: forestBest,
      branches: [],
      target: [STICK],
    },
  },
};

test("the attempts of a stock stand each under its take list, from an empty chest and fed, by counting and from records", async (t) => {
  const directory = directoryOf(t);
  const entries = [
    { at: 0, take: [STICKS, HIDE], ownItems: [HIDE] },
    { at: 1, take: [HIDE], ownItems: [HIDE] },
  ];
  const takes = [[STICK], [STICK, { ...HIDE, count: 6 }]];
  const cases = [
    ["stockAttempts", { ...STOCK, takes }, takes, stockAttempts],
    ["fedAttempts", { ...STOCK, entries }, entries, fedAttempts],
  ];
  const first = measurement(directory);
  for (const [name, args, items, count] of cases) {
    const line = first.lines.of(name, args);
    const expected = count(args);
    assert.notDeepEqual(expected[0], expected[1], "precondition: they differ");
    assert.deepEqual(await line.results([items[1]]), [expected[1]]);
    assert.deepEqual(await line.results(items), expected);
    await line.save();
  }
  assert.deepEqual(first.lines.numbers(), {
    runs: NONE,
    attempts: { taken: 0, counted: 4, unsaved: 0 },
  });
  const second = measurement(directory);
  for (const [name, args, items, count] of cases)
    assert.deepEqual(
      await second.lines
        .of(name, structuredClone(args))
        .results(structuredClone(items).toReversed()),
      count(args).toReversed(),
    );
  assert.deepEqual(second.asked, []);
  assert.deepEqual(second.lines.numbers().attempts, {
    taken: 4,
    counted: 0,
    unsaved: 0,
  });
});

test("a fed line refuses an entry of other own items, and a chunk no line is counted by is refused by name", async () => {
  const { lines } = measurement();
  const entries = [{ take: [STICK, HIDE], ownItems: [HIDE] }];
  const line = lines.of("fedAttempts", { ...STOCK, entries });
  await assert.rejects(
    async () => line.results([{ take: [STICK, HIDE], ownItems: [STICK] }]),
    /own items/,
  );
  assert.throws(() => lines.of("balanceRuns", {}), /balanceRuns/);
});

// The chunk takes the own items out of the closing fill by identity, so a list of equal copies is filled
// for them once more, on a map that lays none, where the runs of the candidate left it short.
test("a fed attempt whose own items are copies is no entry of the attempt whose own items are of its list", async () => {
  const { lines } = measurement();
  const itself = { take: [HIDE], ownItems: [HIDE] };
  const copied = { take: [HIDE], ownItems: [{ ...HIDE }] };
  const args = { ...STOCK, maxRuns: 1 };
  const alone = (entry) => fedAttempts({ ...args, entries: [entry] })[0];
  assert.notDeepEqual(alone(itself), alone(copied), "precondition");
  const line = lines.of("fedAttempts", { ...args, entries: [itself] });
  assert.deepEqual(await line.results([itself]), [alone(itself)]);
  assert.deepEqual(await line.results([copied]), [alone(copied)]);
});

test("a line asks for its chunks with the rank it is given and the maps its runs are made on", async () => {
  const requests = [];
  const { lines } = measurement(undefined, {
    count: async (name, args, request) => {
      requests.push(request);
      return countChunk({ name, args, played: request.played });
    },
  });
  await lines.of("runSeeds", RUNS).results([1], { rank: 2 });
  const entries = [{ take: [HIDE], ownItems: [HIDE] }];
  await lines
    .of("fedAttempts", { ...STOCK, entries })
    .results(entries, { rank: 0 });
  assert.deepEqual(requests, [
    { rank: 2, played: ["forest"] },
    { rank: 0, played: ["forestDeep", "forest"] },
  ]);
});

const digestOf = (text) => createHash("sha256").update(text).digest("hex");

test("a record that is damaged, cut, under another name, of another key or no file counts as absent and is written anew", async (t) => {
  const directory = directoryOf(t);
  const maker = measurement(directory);
  for (const start of [RUNS, { ...RUNS, chest: { stick: 1 } }]) {
    const line = maker.lines.of("runSeeds", start);
    await line.results([1]);
    await line.save();
  }
  const [file, otherFile] = maker.written.map((name) =>
    path.join(directory, name),
  );
  const good = readFileSync(file, "utf8");
  const damaged = good.replace(/"minute":\d+/, '"minute":7');
  assert.notEqual(damaged, good, "precondition: a number is changed");
  const [, body] = good.split("\n");
  const { digest: key } = keyOf("runSeeds", RUNS);
  const foreign = body.replace(key, digestOf("another start"));
  assert.notEqual(foreign, body, "precondition: the record holds its key");
  const heldNow = () =>
    measurement(directory).lines.of("runSeeds", RUNS).held([1]);
  assert.deepEqual(heldNow(), cutRuns([1]), "precondition: it is taken");

  const cases = {
    damaged,
    cut: good.slice(0, -5),
    "cut to its first line": good.split("\n")[0],
    empty: "",
    "not of the instrument": "{}",
    renamed: readFileSync(otherFile, "utf8"),
    foreign: `${digestOf(foreign)}\n${foreign}`,
    "not parsing": `${digestOf("{")}\n{`,
  };
  for (const [name, text] of Object.entries(cases)) {
    writeFileSync(file, text);
    assert.deepEqual(heldNow(), [undefined], name);
    const { lines, asked } = measurement(directory);
    const line = lines.of("runSeeds", RUNS);
    assert.deepEqual(await line.results([1]), cutRuns([1]), name);
    assert.deepEqual(asked, [1], name);
    await line.save();
    assert.equal(readFileSync(file, "utf8"), good, name);
  }
  rmSync(file);
  assert.deepEqual(heldNow(), [undefined], "missing");
  mkdirSync(file);
  assert.deepEqual(heldNow(), [undefined], "a directory");
});
