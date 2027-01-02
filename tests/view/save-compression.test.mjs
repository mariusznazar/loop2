// The packing of a save (D-207): the browser account client against a local HTTP server that reads
// the bytes it sends, and the page's way out where a packed save is refused, with the client it
// wraps. The client's requests are relative, so the real fetch gets a base address the way a
// page's address gives it one in a browser.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { createServer } from "node:http";
import { after, before, beforeEach, test } from "node:test";
import { gunzipSync } from "node:zlib";
import { createAccountClient } from "../../dist/browser/account-api.js";
import { withPlainSaveFallback } from "../../dist/browser/view/plain-save-fallback.js";

const globalOrigin = Symbol.for("undici.globalOrigin.1");

let server;
/** Each request as it came: its encoding, its bytes on the wire and the document they hold. */
let seen;
/** The status the server answers a packed body with, or null where it takes packed bodies. */
let refusal;
let revision;

before(async () => {
  server = createServer((request, response) => {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(chunk));
    request.on("end", () => {
      const sent = Buffer.concat(chunks);
      const encoding = request.headers["content-encoding"] ?? null;
      const document = JSON.parse(
        (encoding === "gzip" ? gunzipSync(sent) : sent).toString("utf8"),
      );
      seen.push({ encoding, bytes: sent.length, document });
      // As a server does: it refuses a packed body it does not take, and one whose basis is not
      // the revision it holds.
      let status = 200;
      if (encoding === "gzip" && refusal !== null) status = refusal;
      else if (document.basedOn !== revision) status = 409;
      else revision += 1;
      response.writeHead(status, { "content-type": "application/json" });
      response.end(
        status === 200 ? JSON.stringify({ revision }) : '{"error":"x"}',
      );
    });
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  globalThis[globalOrigin] = new URL(
    `http://127.0.0.1:${server.address().port}`,
  );
});

beforeEach(() => {
  seen = [];
  refusal = null;
  revision = 0;
});

after(async () => {
  delete globalThis[globalOrigin];
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
});

const client = () => createAccountClient({ timeoutMs: 3000 });

const saveOf = (text, basedOn = 0) => ({
  version: 1,
  basedOn,
  game: { text },
});
const small = saveOf("a".repeat(1000));
// Over 64 KiB before the packing, far under it after.
const large = saveOf("a".repeat(100_000));

/** The page's client, with the statuses it was told of a refused packed save. */
function page() {
  const refused = [];
  return {
    refused,
    client: withPlainSaveFallback(client(), (status) => refused.push(status)),
  };
}

// invariant: saved-state-http-exchange
test("a save is packed with gzip and handed to fetch with keepalive in the step that asks for it", async () => {
  // decision: D-207 "Every save goes compressed with gzip, packed in the same step that sends it."
  // decision: D-204 "The body of `PUT /api/saved-game` goes as JSON compressed with gzip"
  const realFetch = globalThis.fetch;
  const handed = [];
  globalThis.fetch = (input, init) => {
    handed.push(init);
    return realFetch(input, init);
  };
  let pending;
  try {
    pending = page().client.saveGame(large);
    // No turn of the event loop has passed: a page that closes now has sent its save.
    assert.equal(handed.length, 1);
  } finally {
    globalThis.fetch = realFetch;
  }
  assert.equal(handed[0].keepalive, true);
  assert.equal(handed[0].headers["Content-Encoding"], "gzip");
  assert.deepEqual(await pending, { kind: "saved", revision: 1 });
  assert.equal(seen[0].encoding, "gzip");
  assert.ok(seen[0].bytes < 2000, "packed on the wire");
  assert.deepEqual(seen[0].document, large);
});

// invariant: saved-state-http-exchange
test("a save whose packed body is over 65 536 bytes is never sent and comes back too large", async () => {
  // decision: D-207 "A save whose body is larger than 512 KiB before the compression or larger than 64 KiB after it is not sent and counts as refused as too large (D-208)"
  const noise = (bytes) => randomBytes(bytes).toString("base64");
  assert.deepEqual(await client().saveGame(saveOf(noise(75_000))), {
    kind: "too-large",
  });
  assert.deepEqual(seen, []);
  // Control: a text as random that packs under the limit goes.
  assert.deepEqual(await client().saveGame(saveOf(noise(60_000))), {
    kind: "saved",
    revision: 1,
  });
  assert.ok(seen[0].bytes > 55_000 && seen[0].bytes <= 65_536);
});

// invariant: saved-state-http-exchange
for (const status of [400, 415]) {
  test(`a packed save refused with ${status} goes again at once as plain JSON, raises the revision once, and later saves go plain`, async () => {
    // decision: D-207 "When the server refuses a compressed save with 400 or 415 and the save has at most 64 KiB before the compression, the game sends the same save at once as plain JSON and sends each save of that size plain until the page is reloaded, while a larger one still goes compressed and its refusal is a failed save."
    refusal = status;
    const made = page();
    assert.deepEqual(await made.client.saveGame(small), {
      kind: "saved",
      revision: 1,
    });
    assert.deepEqual(
      seen.map(({ encoding, document }) => [encoding, document]),
      [
        ["gzip", small],
        [null, small],
      ],
    );
    assert.equal(revision, 1, "one save accepted");

    seen = [];
    assert.deepEqual(await made.client.saveGame(saveOf("b", 1)), {
      kind: "saved",
      revision: 2,
    });
    assert.deepEqual(
      seen.map(({ encoding }) => encoding),
      [null],
    );

    // A save too large for a plain body still goes packed, and its refusal is a failed save.
    seen = [];
    const outcome = await made.client.saveGame(saveOf(large.game.text, 2));
    assert.equal(outcome.kind, "failed");
    assert.deepEqual(
      seen.map(({ encoding }) => encoding),
      ["gzip"],
    );
    assert.deepEqual(made.refused, [status], "told once");
  });

  test(`a packed save over 64 KiB refused with ${status} is a failed save with no second send`, async () => {
    // decision: D-207 "When the server refuses a compressed save with 400 or 415 and the save has at most 64 KiB before the compression, the game sends the same save at once as plain JSON and sends each save of that size plain until the page is reloaded, while a larger one still goes compressed and its refusal is a failed save."
    refusal = status;
    const made = page();
    const outcome = await made.client.saveGame(large);
    assert.equal(outcome.kind, "failed");
    assert.deepEqual(
      seen.map(({ encoding }) => encoding),
      ["gzip"],
    );
    assert.equal(revision, 0);
    assert.deepEqual(made.refused, [status]);
    // A save that fits in a plain body still finds the way out after it.
    seen = [];
    assert.equal((await made.client.saveGame(small)).kind, "saved");
    assert.deepEqual(
      seen.map(({ encoding }) => encoding),
      ["gzip", null],
    );
    assert.deepEqual(made.refused, [status], "told once");
  });
}

test("a failed save of any other status is not sent again", async () => {
  // Fault: any failure of a save taken for a server that takes no gzip.
  refusal = 500;
  const made = page();
  assert.equal((await made.client.saveGame(small)).kind, "failed");
  assert.equal(seen.length, 1);
  assert.deepEqual(made.refused, []);
});
