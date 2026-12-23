// What the tests of the commands of `scripts/` share: running a command, a directory of their own,
// copies of the repository's files in it, and the refusal of an argument.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const REPOSITORY = fileURLToPath(new URL("../", import.meta.url));

export function runScript(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    encoding: "utf8",
    timeout: 60000,
  });
  assert.equal(result.error, undefined, result.error?.message);
  return result;
}

export function assertUsage(result) {
  assert.equal(result.status, 2, result.stderr);
  assert.equal(result.stdout, "");
  assert.ok(
    result.stderr.split("\n").some((line) => line.startsWith("usage:")),
    result.stderr,
  );
}

// A directory of the test's own, removed after it. It is given by its real path: a script runs only
// when the path it was called by is its own module's.
export function scratchDirectory(t) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "loop2-script-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  return root;
}

// Copies the files and directories, named from the repository's root, to the same places under `root`.
export function copyFromRepository(root, paths) {
  for (const path of paths)
    cpSync(join(REPOSITORY, path), join(root, path), { recursive: true });
}
