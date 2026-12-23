import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { networkInterfaces, tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { request } from "node:http";
import { connect } from "node:net";
import { serveDrawings } from "../scripts/drawings.mjs";

// The server of the drawings page (D-600) serves the page under /rysunki/ on 127.0.0.1 alone. The
// directory it serves holds a page; the file outside it and the sibling directory must not be served.
const PAGE = "drawings page marker";
const SIBLING = "sibling marker";
const SECRET = "secret outside the page";
// The refusals a server may give: a bad path (400), a path outside the directory (403) and a path
// with no file (404). None of them shows the file.
const REFUSED = [400, 403, 404];

let temporary;
let server;

before(async () => {
  temporary = mkdtempSync(join(tmpdir(), "loop2-drawings-server-"));
  const directory = join(temporary, "drawings");
  mkdirSync(directory);
  mkdirSync(join(temporary, "drawings-sibling"));
  writeFileSync(join(directory, "index.html"), PAGE);
  writeFileSync(join(temporary, "drawings-sibling", "index.html"), SIBLING);
  writeFileSync(join(temporary, "secret.txt"), SECRET);
  server = await serveDrawings(directory);
});

after(async () => {
  if (server) {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
  rmSync(temporary, { recursive: true, force: true });
});

function listeningPort() {
  assert.ok(server?.listening, "precondition: the server listens");
  return server.address().port;
}

// The path is sent as it is written: the client does not resolve dot segments or decode escapes.
function get(path) {
  const port = listeningPort();
  return new Promise((resolve, reject) => {
    const outgoing = request(
      { hostname: "127.0.0.1", port, path, method: "GET", agent: false },
      (incoming) => {
        let body = "";
        incoming.setEncoding("utf8");
        incoming.on("data", (chunk) => {
          body += chunk;
        });
        incoming.on("end", () => {
          clearTimeout(deadline);
          resolve({ status: incoming.statusCode, body });
        });
        incoming.on("error", (error) => {
          clearTimeout(deadline);
          reject(error);
        });
      },
    );
    const deadline = setTimeout(
      () => outgoing.destroy(new Error("HTTP deadline exceeded")),
      5000,
    );
    outgoing.on("error", (error) => {
      clearTimeout(deadline);
      reject(error);
    });
    outgoing.end();
  });
}

// Resolves to "connected" or to the error code the connection ends with.
function attempt(host, port) {
  return new Promise((resolve) => {
    const socket = connect({ host, port });
    socket.setTimeout(3000, () => {
      socket.destroy();
      resolve("timeout");
    });
    socket.once("connect", () => {
      socket.end();
      resolve("connected");
    });
    socket.once("error", (error) => resolve(error.code));
  });
}

test("a page file is served under /rysunki/", async () => {
  // invariant: drawings-server-access
  const { status, body } = await get("/rysunki/index.html");
  assert.equal(status, 200);
  assert.equal(body, PAGE);
});

test("the root and the paths beside the subdirectory are refused", async () => {
  // invariant: drawings-server-access
  const paths = [
    "/",
    "/index.html",
    "/drawings/index.html",
    "/drawings-sibling/index.html",
    "/rysunki-sibling/index.html",
  ];
  for (const path of paths) {
    const { status, body } = await get(path);
    assert.ok(REFUSED.includes(status), `${path} answers ${status}`);
    assert.doesNotMatch(body, /drawings page marker|sibling marker/, path);
  }
});

test("raw and encoded ways out of the directory are refused", async () => {
  // invariant: drawings-server-access
  const paths = [
    "/rysunki/../secret.txt",
    "/rysunki/%2e%2e/secret.txt",
    "/rysunki/%2E%2E%2Fsecret.txt",
    "/rysunki/..%2fsecret.txt",
    "/rysunki/..%5csecret.txt",
    "/rysunki/%2e%2e/%2e%2e/secret.txt",
  ];
  for (const path of paths) {
    const { status, body } = await get(path);
    assert.ok(REFUSED.includes(status), `${path} answers ${status}`);
    assert.doesNotMatch(body, /secret outside the page/, path);
  }
});

test("a way out to the sibling directory with the same start is refused", async () => {
  // invariant: drawings-server-access
  const paths = [
    "/rysunki/../drawings-sibling/index.html",
    "/rysunki/%2e%2e/drawings-sibling/index.html",
    "/rysunki/..%2fdrawings-sibling%2findex.html",
  ];
  for (const path of paths) {
    const { status, body } = await get(path);
    assert.ok(REFUSED.includes(status), `${path} answers ${status}`);
    assert.doesNotMatch(body, /sibling marker/, path);
  }
});

// The addresses of the computer other than the loopback, for the test that they refuse the server.
function otherAddresses() {
  return Object.values(networkInterfaces())
    .flat()
    .filter((info) => info.family === "IPv4" && !info.internal)
    .map((info) => info.address);
}

test("the server listens on 127.0.0.1 alone", async () => {
  // invariant: drawings-server-access
  const port = listeningPort();
  assert.equal(server.address().address, "127.0.0.1");
  assert.equal(await attempt("127.0.0.1", port), "connected");
});

// Reported as skipped, not passed, on a computer that has no IPv4 address besides the loopback.
test(
  "the server refuses connections on the computer's other addresses",
  {
    skip:
      otherAddresses().length === 0 &&
      "the computer has no IPv4 address besides the loopback",
  },
  async () => {
    // invariant: drawings-server-access
    const port = listeningPort();
    for (const address of otherAddresses())
      assert.equal(await attempt(address, port), "ECONNREFUSED", address);
  },
);
