import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { parseArgs, runCommand } from "../../balance/cli.mjs";

// The flags `--full` and `--saved` of the mode `progression`: the directory of saved results, which only
// the command line writes, the line on standard error of what was taken from it, and the refusals. The
// command runs as a process, so that standard error is read apart and a failed write ends it. The
// measurements are small, two maps, three programs and a few seeds, on the built game.

const CLI = fileURLToPath(new URL("../../balance/cli.mjs", import.meta.url));
const SMALL = [
  "--maps",
  "forest",
  "--programs",
  "forestBest,forestLoopWithStock,emptyProgram",
  "--seeds",
  "1-4",
];

/** The command `progression` with `flags`, run in `cwd` as a process of Node.js with `nodeFlags`. */
function progression(flags, cwd, nodeFlags = []) {
  const result = spawnSync(
    process.execPath,
    [...nodeFlags, CLI, "progression", ...flags],
    { cwd, encoding: "utf8", timeout: 120_000 },
  );
  assert.equal(result.error, undefined, "the command ended within its limit");
  return result;
}

/** What the line about the saved results says of the map runs and of the stock attempts. */
function numbersOf({ stderr }) {
  const line = stderr.match(
    /^balance: saved results: map runs (\d+) taken, (\d+) counted, (\d+) of those not saved; stock attempts (\d+) taken, (\d+) counted, (\d+) of those not saved$/m,
  );
  assert.ok(line, stderr);
  const [taken, counted, unsaved, ...attempts] = line.slice(1).map(Number);
  return {
    runs: { taken, counted, unsaved },
    attempts: {
      taken: attempts[0],
      counted: attempts[1],
      unsaved: attempts[2],
    },
  };
}

/** What a result says under its first table. */
const underFirstTable = (printed) => printed.trimEnd().split("\n\n").slice(1);

/** Runs `work` with an empty temporary directory, which is removed once it has ended. */
async function inDirectory(work) {
  const directory = mkdtempSync(path.join(tmpdir(), "balance-saved-"));
  try {
    return await work(directory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

const recordsIn = (directory) =>
  readdirSync(directory).filter((name) => name.endsWith(".record"));

// Catches a record not written or not read back, a key that depends on the number of threads, and a
// hint of the best program that is not kept or that stops the command when it is damaged.
// decision: D-981 "The balance instrument takes a saved result in place of counting only where the result has the same fingerprint"
// invariant: balance-instrument-threads
test("a second measurement over the saved results counts nothing and prints the same text, on one thread and then on three", () =>
  inDirectory((directory) => {
    const saved = path.join(directory, "new", "saved");
    const measure = (jobs) =>
      progression([...SMALL, "--saved", saved, "--jobs", jobs], directory);
    const first = measure("1");
    assert.equal(first.status, 0, first.stderr);
    const counted = numbersOf(first);
    assert.equal(counted.runs.taken, 0);
    assert.ok(counted.runs.counted > 0);
    assert.equal(counted.runs.unsaved + counted.attempts.unsaved, 0);
    assert.ok(recordsIn(saved).length > 0);
    assert.deepEqual(
      readdirSync(saved).filter((name) => !name.endsWith(".record")),
      ["last-best.json"],
      "no half-written file stays",
    );
    const hint = path.join(saved, "last-best.json");
    assert.deepEqual(
      Object.keys(JSON.parse(readFileSync(hint, "utf8"))).sort(),
      ["forest", "forestEdge"],
    );

    const second = measure("3");
    assert.equal(second.status, 0, second.stderr);
    assert.equal(second.stdout, first.stdout);
    const again = numbersOf(second);
    assert.equal(again.runs.counted + again.attempts.counted, 0);
    assert.ok(again.runs.taken > 0);

    writeFileSync(hint, "{ half");
    const third = measure("1");
    assert.equal(third.status, 0, third.stderr);
    assert.equal(third.stdout, first.stdout);
  }));

// The record that cannot be written is one only the longer measurement makes, of the map after those
// the shorter one measures, so the records of the maps before it are due before it.
test("a measurement stopped by a failed write ends with its error and leaves the records written before it", () =>
  inDirectory((directory) => {
    const at = (name) => path.join(directory, name);
    const measure = (maps, name) =>
      progression(
        [
          "--maps",
          maps,
          "--programs",
          "forestBest,emptyProgram",
          "--seeds",
          "1-3",
          "--jobs",
          "1",
          "--saved",
          at(name),
        ],
        directory,
      );
    assert.equal(measure("forest", "short").status, 0);
    const whole = measure("forestDeep", "long");
    assert.equal(whole.status, 0, whole.stderr);
    const earlier = recordsIn(at("short"));
    const later = recordsIn(at("long")).filter(
      (name) => !earlier.includes(name),
    );
    assert.ok(later.length > 0, "precondition");
    const blocker = path.join(at("stopped"), later[0]);
    mkdirSync(blocker, { recursive: true });

    const stopped = measure("forestDeep", "stopped");
    assert.notEqual(stopped.status, 0);
    assert.equal(stopped.stdout, "");
    assert.match(stopped.stderr, /rename/);

    rmSync(blocker, { recursive: true });
    const repeat = measure("forestDeep", "stopped");
    assert.equal(repeat.status, 0, repeat.stderr);
    assert.equal(repeat.stdout, whole.stdout);
    assert.ok(numbersOf(repeat).runs.taken > 0);
  }));

/** A module loaded before the command that refuses the first two renames onto each file, as Windows
 * does while another process has the file open. */
const HELD_TWICE = `data:text/javascript,${encodeURIComponent(`
  import fs from "node:fs";
  import { syncBuiltinESMExports } from "node:module";
  const rename = fs.renameSync;
  const refused = new Map();
  fs.renameSync = (from, to) => {
    const times = refused.get(to) ?? 0;
    if (times === 2) return rename(from, to);
    refused.set(to, times + 1);
    throw Object.assign(new Error("EPERM: rename"), { code: "EPERM" });
  };
  syncBuiltinESMExports();
`)}`;

// Catches a record lost, and the command ended, because a reader held it for a moment.
test("a rename onto a saved result that is refused for a moment is tried again", () =>
  inDirectory((directory) => {
    const saved = path.join(directory, "saved");
    const result = progression([...SMALL, "--saved", saved], directory, [
      "--import",
      HELD_TWICE,
    ]);
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(
      readdirSync(saved).filter((name) => !name.endsWith(".record")),
      ["last-best.json"],
    );
    assert.ok(recordsIn(saved).length > 0);
  }));

// decision: D-980 "A map counted either way takes no saved result and saves none."
test("--full with --saved, and a --saved that is a file or cannot be made a directory, are refused with a sentence before anything is counted", () =>
  inDirectory((directory) => {
    const file = path.join(directory, "a-file");
    writeFileSync(file, "");
    const saved = path.join(directory, "saved");
    const refused = [
      [["--full", "--saved", saved], /--full.*--saved/],
      [["--saved", file], /--saved: .*a-file/],
      [["--saved", path.join(file, "under")], /--saved: .*under/],
    ];
    for (const [flags, sentence] of refused) {
      const result = progression([...SMALL, ...flags], directory);
      assert.equal(result.status, 1, result.stderr);
      assert.equal(result.stdout, "");
      const [refusal, ...others] = result.stderr
        .trimEnd()
        .split("\n")
        .filter((line) => !line.startsWith("balance: counting on "));
      assert.match(refusal, sentence);
      assert.deepEqual(others, [], "no fingerprint line: nothing was begun");
    }
    assert.ok(!existsSync(saved));
  }));

// decision: D-980 "The mode `progression` of the balance instrument makes a quick measurement unless its command asks for a full one, and the best program of each map, its share of solved map runs and what the measurement says of each condition a map has to meet (D-438, D-448, D-488) are the same in both."
// decision: D-980 "The full measurement plays every reference program it measures on every map it measures to the last seed, takes no saved result and saves none."
// decision: D-429 "The instrument prints each result, or writes it to the file that a flag of its command names, and writes no file into the repository of its own accord"
// decision: D-980 "A map counted either way takes no saved result and saves none."
test("--full with --maps and a run without --saved leave no file, and the quick one prints under its first table what the full one does", () =>
  inDirectory((directory) => {
    const quick = progression(SMALL, directory);
    const full = progression([...SMALL, "--full"], directory);
    assert.equal(quick.status, 0, quick.stderr);
    assert.equal(full.status, 0, full.stderr);
    assert.deepEqual(readdirSync(directory), []);
    assert.doesNotMatch(quick.stderr + full.stderr, /saved results/);

    // The full result ends with its two fingerprints, which the quick one writes on standard error.
    const lines = full.stdout.trimEnd().split("\n").slice(-2);
    assert.match(lines[0], /^Fingerprint of the game: [0-9a-f]{64}$/);
    assert.match(lines[1], /^Fingerprint of the instrument: [0-9a-f]{64}$/);
    assert.ok(quick.stderr.includes(`${lines.join("\n")}\n`), quick.stderr);
    assert.deepEqual(
      underFirstTable(quick.stdout),
      underFirstTable(full.stdout).slice(0, -1),
    );
    const rows = ({ stdout }) => stdout.split("\n\n")[0].split("\n").length;
    assert.equal(rows(full), 2 + 3, "a row for every program");
    assert.equal(rows(quick), 2 + 1, "the best program's row alone");
  }));

test("a full measurement whose game fingerprint cannot be made prints its tables and says so in that line, with the instrument's beside it", async () => {
  // A number JSON cannot give back, on a map that is not measured.
  MAPS.forestDeep.probe = -0;
  try {
    const { printed } = await runCommand(
      "progression",
      parseArgs(["progression", ...SMALL, "--full"]).options,
    );
    assert.ok(printed.startsWith("| Map | Program |"), printed);
    const [game, instrument] = printed.trimEnd().split("\n").slice(-2);
    assert.match(
      game,
      /^No fingerprint of the game: MAPS\.forestDeep\.probe .*"before" of a rebuild\.$/,
    );
    assert.match(instrument, /^Fingerprint of the instrument: [0-9a-f]{64}$/);
  } finally {
    delete MAPS.forestDeep.probe;
  }
});
