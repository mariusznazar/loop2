// The initial test run of the mutation tests (D-94) on a small project, driven by the real StrykerJS
// with the configuration of this repository, only what names the game's own files put in its place.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const STRYKER = join(ROOT, "node_modules/@stryker-mutator/core/bin/stryker.js");
const CONFIG = JSON.parse(
  readFileSync(join(ROOT, "stryker.config.json"), "utf8"),
);

const SUM = "export function sum(a, b) { return a + b; }\n";
/** What holds in a test file while the initial test run runs it, and not while a mutant is tried. */
const IN_INITIAL_RUN = 'process.env.STRYKER_DRY_RUN === "true"';

/**
 * Runs StrykerJS on a project of `source`, the module `code.mjs`, and of `tests`, the body of the test
 * of each test file by its name. A body leaves a note for this test as a file `note(name)`.
 */
function mutationRun(t, source, tests, settings = {}) {
  const project = mkdtempSync(join(tmpdir(), "loop2-mutation-"));
  t.after(() => rmSync(project, { recursive: true, force: true }));
  for (const name of ["tests", "notes"]) mkdirSync(join(project, name));
  writeFileSync(join(project, "package.json"), '{ "type": "module" }');
  writeFileSync(join(project, "code.mjs"), source);
  for (const [name, body] of Object.entries(tests))
    writeFileSync(
      join(project, "tests", `${name}.test.mjs`),
      `import assert from "node:assert/strict";
import { existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { test } from "node:test";
import * as code from "../code.mjs";
const note = (name) => ${JSON.stringify(join(project, "notes"))} + "/" + name;
test("test of ${name}", async () => {
${body}
});
`,
    );
  const { buildCommand, incrementalFile, ...config } = CONFIG;
  assert.ok(
    buildCommand && incrementalFile,
    "precondition: the configuration names what the small project has none of",
  );
  writeFileSync(
    join(project, "stryker.config.json"),
    JSON.stringify({
      ...config,
      plugins: config.plugins.map((plugin) =>
        plugin.startsWith(".") ? resolve(ROOT, plugin) : plugin,
      ),
      mutate: ["code.mjs"],
      jsonReporter: { fileName: "mutation.json" },
      tap: { ...config.tap, testFiles: ["tests/*.test.mjs"] },
      ...settings,
    }),
  );
  // Under the variable the runner of this file sets, the test files would report to it, not in TAP.
  const env = { ...process.env };
  delete env.NODE_TEST_CONTEXT;
  const run = spawnSync(process.execPath, [STRYKER, "run"], {
    cwd: project,
    env,
    encoding: "utf8",
    timeout: 180_000,
  });
  return {
    code: run.status,
    output: run.stdout + run.stderr,
    notes: () => readdirSync(join(project, "notes")),
    readNote: (name) => readFileSync(join(project, "notes", name), "utf8"),
    report: () =>
      JSON.parse(readFileSync(join(project, "mutation.json"), "utf8")),
  };
}

test("the initial test run takes as many test files at once as the configuration gives", (t) => {
  // decision: D-94 "The initial test run takes several test files at once"
  const together = CONFIG.concurrency;
  assert.ok(together > 1, "precondition: the configuration asks for several");
  // Each file waits until as many of them run as the configuration gives, and a little longer, so
  // that one too many shows.
  const meeting = (name) => `
  assert.equal(code.sum(2, 3), 5);
  if (!${IN_INITIAL_RUN}) return;
  const running = () => readdirSync(note("")).filter((one) => one.startsWith("running-")).length;
  writeFileSync(note("running-${name}"), "");
  const ended = () => existsSync(note("met")) || existsSync(note("alone"));
  for (let tries = 0; tries < 400 && !ended(); tries += 1) {
    if (running() >= ${together}) writeFileSync(note("met"), "");
    await wait(50);
  }
  if (!ended()) writeFileSync(note("alone"), "");
  await wait(300);
  if (running() > ${together}) writeFileSync(note("too-many"), "");
  rmSync(note("running-${name}"));`;
  const names = Array.from({ length: 2 * together }, (_, at) => `file-${at}`);
  const run = mutationRun(
    t,
    SUM,
    Object.fromEntries(names.map((name) => [name, meeting(name)])),
  );
  assert.equal(run.code, 0, run.output);
  assert.deepEqual(run.notes(), ["met"]);
});

test("a run gives each change the outcome and the tests, in their order, that the runner of the package gives", (t) => {
  // decision: D-94 "Each mutant is tried with its test files in the order the TAP runner of the tool lists them"
  // The first file and the last take longest, so whichever way the files are listed, they end in
  // another order than they start in.
  const slow = `if (${IN_INITIAL_RUN}) await wait(800);`;
  const files = {
    a: `${slow} code.sum(2, 3); assert.equal(code.larger(2, 3), 3);`,
    b: "assert.equal(code.sum(2, 3), 5);",
    c: `${slow} code.sum(2, 3); code.larger(2, 3);`,
  };
  const source = `${SUM}export function larger(a, b) { return a > b ? a : b; }
export function untouched(a, b) { return a - b; }
`;
  const [ours, ofPackage] = [CONFIG.testRunner, "tap"].map((testRunner) => {
    const run = mutationRun(t, source, files, { testRunner });
    assert.equal(run.code, 0, run.output);
    const { files: reported, testFiles } = run.report();
    // The report lists the changes as they ended, which differs from run to run.
    const mutants = reported["code.mjs"].mutants.sort((one, other) =>
      one.id.localeCompare(other.id),
    );
    return {
      mutants,
      tests: Object.values(testFiles).flatMap(({ tests }) => tests),
    };
  });
  assert.deepEqual(
    [...new Set(ofPackage.mutants.map(({ status }) => status))].sort(),
    ["Killed", "NoCoverage", "Survived"],
    "precondition: the project has a change of each outcome",
  );
  assert.deepEqual(ours, ofPackage);
});

test("a test file that fails in the initial test run ends it with its name, and no process of a test stays", (t) => {
  // The failing file fails only once another one runs beside it, and that one outlasts the run.
  const run = mutationRun(t, SUM, {
    failing: `
  for (let tries = 0; tries < 400 && !existsSync(note("beside")); tries += 1) await wait(50);
  assert.equal(code.sum(2, 3), 6);`,
    beside: `
  writeFileSync(note("beside"), String(process.pid));
  await wait(30_000);
  assert.equal(code.sum(2, 3), 5);`,
  });
  assert.equal(run.code, 1, run.output);
  assert.match(run.output, /There were failed tests in the initial test run/);
  assert.match(run.output, /tests\/failing\.test\.mjs/);
  assert.match(run.output, /test of failing/);
  const beside = Number(run.readNote("beside"));
  assert.throws(() => process.kill(beside, 0), { code: "ESRCH" });
});
