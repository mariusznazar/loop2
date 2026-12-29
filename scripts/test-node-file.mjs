// Runs the Node.js tests of one file and ends with 1 where the file fails or runs
// no test case: `node scripts/test-node-file.mjs <path of a file>`.
import { existsSync, realpathSync, statSync } from "node:fs";
import { run } from "node:test";
import { spec } from "node:test/reporters";
import { pathToFileURL } from "node:url";

const USAGE = "usage: node scripts/test-node-file.mjs <path of a file>";

export class UsageError extends Error {}

export function readArguments(argv) {
  if (argv.length !== 1)
    throw new UsageError(`expected one path of a file, got ${argv.length}`);
  if (!statSync(argv[0], { throwIfNoEntry: false })?.isFile())
    throw new UsageError(`not a file: ${argv[0]}`);
  return { file: argv[0] };
}

function runFile(file) {
  const tests = run({ files: [file] });
  let executed = 0;
  process.exitCode = 1;
  tests.on("test:summary", ({ file, success, counts }) => {
    // The final summary counts an empty file as a passing test. Only the child
    // summary counts node:test cases, excluding the file itself and suites.
    if (file) {
      executed += counts.tests - counts.skipped - counts.todo;
    } else {
      process.exitCode = success && executed > 0 ? 0 : 1;
      if (executed <= 0)
        console.error("No test executed in the selected file.");
    }
  });
  tests.compose(spec).pipe(process.stdout);
}

// Node.js loads a script by its real path, so a path that leads through a link is
// resolved before the two are compared; a plain comparison would do nothing and end with 0.
if (
  existsSync(process.argv[1] ?? "") &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
) {
  let given;
  try {
    given = readArguments(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    console.error(USAGE);
    process.exit(2);
  }
  runFile(given.file);
}
