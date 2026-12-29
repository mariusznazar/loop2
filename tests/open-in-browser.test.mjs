import assert from "node:assert/strict";
import { test } from "node:test";
import { openInBrowser } from "../scripts/open-in-browser.mjs";

const URL_OF_PAGE = "http://127.0.0.1:4321/";

/** The lines the opening of the page by `opener` writes to the error output, once it has ended. */
async function linesOf(t, opener) {
  const written = t.mock.method(console, "error", () => {});
  await openInBrowser(URL_OF_PAGE, opener);
  return written.mock.calls.map((call) => call.arguments.join(" "));
}

const endingWith = (code) => [
  process.execPath,
  ["-e", `process.exit(${code})`],
];

// Fault: the browser does not open, and the developer waits for a page nobody told them to open.
test(
  "a browser that did not open is told on the error output with the reason and the address",
  {
    timeout: 30_000,
  },
  async (t) => {
    for (const [opener, reason] of [
      [["loop2-no-such-opener", []], /loop2-no-such-opener ENOENT/],
      [endingWith(3), /ended with exit code 3/],
      // A launch the system refuses at once throws, which no event tells of.
      [["loop2\0opener", []], /null bytes/],
    ]) {
      const lines = await linesOf(t, opener);
      t.mock.reset();
      assert.equal(lines.length, 1, String(reason));
      assert.match(lines[0], /^The browser did not open: /);
      assert.match(lines[0], reason);
      assert.ok(lines[0].endsWith(URL_OF_PAGE), lines[0]);
    }
  },
);

test(
  "a browser that opened is told of by nothing",
  {
    timeout: 30_000,
  },
  async (t) => {
    assert.deepEqual(await linesOf(t, endingWith(0)), []);
  },
);
