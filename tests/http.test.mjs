import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { ServerResponse, request } from "node:http";
import { createHash, createHmac, randomBytes, randomUUID } from "node:crypto";
import fs from "node:fs";
import {
  mkdtemp,
  readFile,
  rm,
  rmdir,
  stat,
  utimes,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { brotliCompressSync, deflateSync, gzipSync } from "node:zlib";
import { DatabaseSync } from "node:sqlite";
import argon2 from "argon2";
import session from "express-session";
import {
  AccountPolicy,
  checkNewPassword,
  checkRegistration,
} from "../dist/server/account-policy.js";
import { createApp } from "../dist/server/app.js";
import { openAccountRuntime } from "../dist/server/configuration.js";
import { AccountDatabase } from "../dist/server/database.js";
import { hashPassword } from "../dist/server/passwords.js";
import { largeSave } from "./browser/large-save.mjs";

let server;
let port;
let temporaryDirectory;
const originalDirectory = process.cwd();
const expectedHtml = await readFile(
  new URL("../dist/public/index.html", import.meta.url),
  "utf8",
);
const expectedScript = await readFile(
  new URL("../dist/public/main.js", import.meta.url),
  "utf8",
);

function listen(app) {
  const listening = app.listen(0, "127.0.0.1");
  const ready = new Promise((resolve, reject) => {
    const deadline = setTimeout(
      () => reject(new Error("HTTP readiness deadline exceeded")),
      5000,
    );
    listening.once("listening", () => {
      clearTimeout(deadline);
      resolve();
    });
    listening.once("error", (error) => {
      clearTimeout(deadline);
      reject(error);
    });
  });
  return { server: listening, ready };
}

async function close(listening) {
  if (!listening?.listening) return;
  listening.closeAllConnections();
  await new Promise((resolve, reject) =>
    listening.close((error) => (error ? reject(error) : resolve())),
  );
}

function send(path, { method = "GET", headers = {}, body, to = port } = {}) {
  return new Promise((resolve, reject) => {
    // The path option preserves dot segments; do not replace with a URL or fetch.
    const outgoing = request(
      { hostname: "127.0.0.1", port: to, path, method, headers, agent: false },
      (incoming) => {
        let data = "";
        incoming.setEncoding("utf8");
        incoming.on("data", (chunk) => {
          data += chunk;
        });
        incoming.on("end", () => {
          clearTimeout(deadline);
          resolve({
            status: incoming.statusCode,
            headers: incoming.headers,
            body: data,
          });
        });
        incoming.on("error", (error) => {
          clearTimeout(deadline);
          reject(error);
        });
      },
    );
    // An absolute deadline, not an idle timeout, bounds the whole exchange.
    const deadline = setTimeout(
      () => outgoing.destroy(new Error("HTTP deadline exceeded")),
      5000,
    );
    outgoing.on("error", (error) => {
      clearTimeout(deadline);
      reject(error);
    });
    outgoing.end(body);
  });
}

before(async () => {
  temporaryDirectory = await mkdtemp(join(tmpdir(), "loop2-http-"));
  // Construct the app away from the repository to exercise its static root.
  process.chdir(temporaryDirectory);
  try {
    const started = listen(createApp());
    server = started.server;
    await started.ready;
    port = server.address().port;
  } finally {
    process.chdir(originalDirectory);
  }
});

after(async () => {
  try {
    await close(server);
  } finally {
    if (temporaryDirectory) await rmdir(temporaryDirectory);
  }
});

test("serves the built HTML and JavaScript from another working directory", async () => {
  // decision: D-86 "Every visitor may retrieve the built game's files from its public directory"
  const html = await send("/");
  assert.equal(html.status, 200);
  assert.match(html.headers["content-type"], /^text\/html/);
  assert.equal(html.body, expectedHtml);
  assert.match(html.body, /<script type="module" src="\/main\.js"><\/script>/);
  const script = await send("/main.js");
  assert.equal(script.status, 200);
  assert.match(
    script.headers["content-type"],
    /(?:text|application)\/javascript/,
  );
  assert.equal(script.body, expectedScript);
});

test("API keeps its JSON error across paths, methods, queries and HTML negotiation", async () => {
  for (const path of [
    "/api",
    "/api/",
    "/api/missing/nested",
    "/api/missing?view=html",
  ]) {
    for (const method of [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
      "HEAD",
    ]) {
      const response = await send(path, {
        method,
        headers: { Accept: "text/html" },
      });
      assert.equal(response.status, 404, `${method} ${path}`);
      assert.match(response.headers["content-type"], /^application\/json/);
      if (method === "HEAD") assert.equal(response.body, "");
      else assert.deepEqual(JSON.parse(response.body), { error: "Not found" });
    }
  }
});

test("ordinary missing routes and files do not become the home page or API", async () => {
  for (const path of ["/apix", "/missing.js", "/unknown/page"]) {
    const response = await send(path);
    assert.equal(response.status, 404, path);
    assert.doesNotMatch(response.headers["content-type"], /application\/json/);
    assert.notEqual(response.body, expectedHtml);
  }
});

test("a browser may keep a file of the game and asks whether it is current, but keeps neither the page nor any other answer", async (t) => {
  // decision: D-660 "The browser may keep every file of the game but its page, `index.html`, and asks the server at each use whether the file it keeps is current"
  // decision: D-660 "The page, also under `/`, every answer under `/api/` and every other answer with `no-store`, such as a 404 or a redirect, keep `Cache-Control: no-store`"
  // Faults: `no-store` on a file of the game; a file kept for a time without
  // asking; the page kept; a changed file answered 304; a shared cache let in.
  const f = await accountFixture(t);
  const script = new URL("../dist/public/main.js", import.meta.url);
  const { atime, mtime } = await stat(script);
  t.after(() => utimes(script, atime, mtime));
  // With the metadata of the proxy, as a player asks, and without it.
  for (const [label, ask] of [
    [
      "through the proxy",
      (path, extra) => f.send(path, { headers: { ...proxyHeaders, ...extra } }),
    ],
    ["without proxy metadata", (path, extra) => send(path, { headers: extra })],
  ]) {
    await utimes(script, atime, mtime);
    const first = await ask("/main.js");
    assert.equal(first.status, 200, label);
    assert.equal(first.headers["cache-control"], "private, no-cache", label);
    const validator = first.headers.etag;
    assert.ok(validator, `${label}: a validator`);
    const again = await ask("/main.js", { "If-None-Match": validator });
    assert.equal(again.status, 304, `${label}: unchanged`);
    assert.equal(again.body, "", `${label}: no body`);
    assert.equal(again.headers["cache-control"], "private, no-cache", label);
    // A file written anew, as a deployment writes it.
    const later = new Date(mtime.getTime() + 60_000);
    await utimes(script, atime, later);
    const changed = await ask("/main.js", { "If-None-Match": validator });
    assert.equal(changed.status, 200, `${label}: changed`);
    assert.equal(changed.body, expectedScript, label);
    for (const path of ["/", "/index.html"]) {
      const page = await ask(path);
      assert.equal(page.status, 200, `${label} ${path}`);
      assert.equal(
        page.headers["cache-control"],
        "no-store",
        `${label} ${path}`,
      );
    }
  }
  for (const path of ["/missing.js", "/api/missing"]) {
    const missing = await f.send(path, { headers: proxyHeaders });
    assert.equal(missing.status, 404, path);
    assert.equal(missing.headers["cache-control"], "no-store", path);
  }
});

test("raw and encoded traversal cannot expose files outside dist/public", async () => {
  // invariant: public-file-access
  for (const path of [
    "/package.json",
    "/tsconfig.server.json",
    "/src/server/app.ts",
    "/.git/config",
    "/../package.json",
    "/../../package.json",
    "/%2e%2e/%2e%2e/package.json",
    "/..%2f..%2fpackage.json",
    "/..%5c..%5cpackage.json",
    "/%252e%252e/%252e%252e/package.json",
    "/%E0%A4%A",
  ]) {
    const response = await send(path);
    assert.ok(
      [400, 403, 404].includes(response.status),
      `${path}: ${response.status}`,
    );
    assert.doesNotMatch(
      response.body,
      /"dependencies"|"compilerOptions"|export function createApp|\[core\]/,
    );
    assert.notEqual(response.body, expectedHtml);
  }
});

test("unconfigured accounts answer the canonical account routes as unavailable JSON", async () => {
  // decision: D-111 "Production requires valid `LOOP2_DATABASE_PATH`, `LOOP2_SESSION_SECRET_FILE`, `LOOP2_PUBLIC_ORIGIN`, `LOOP2_PROXY_MODE`, `LOOP2_MAIL_FROM`, `LOOP2_SMTP_HOST`, `LOOP2_SMTP_PORT`, `LOOP2_SMTP_USER` and `LOOP2_SMTP_PASSWORD_FILE`, and every partial or invalid explicit configuration refuses before listening; wholly unconfigured non-production may serve public files with JSON 503 from known account routes"
  // D-111: wholly unconfigured non-production serves JSON 503 from known account routes.
  for (const [method, path] of [
    ["POST", "/api/accounts"],
    ["POST", "/api/session"],
    ["GET", "/api/account"],
    ["POST", "/api/logout"],
    ["POST", "/api/email-confirmation"],
    ["POST", "/api/email-confirmation-message"],
    ["POST", "/api/password-reset-message"],
    ["POST", "/api/password-reset"],
    ["GET", "/api/saved-game"],
    ["PUT", "/api/saved-game"],
    ["GET", "/api/previous-saved-game"],
    ["POST", "/api/saved-game-reset"],
    ["POST", "/api/browser-failure"],
  ]) {
    const response = await send(path, { method });
    assert.equal(response.status, 503, `${method} ${path}`);
    assert.match(response.headers["content-type"], /^application\/json/);
    assert.equal(response.headers["cache-control"], "no-store");
  }
  for (const path of ["/api/register", "/api/login"]) {
    const response = await send(path, { method: "POST" });
    assert.equal(response.status, 404, `no alias for ${path}`);
  }
});

const origin = "https://game.example.test:8443";
const proxyHeaders = {
  "X-Forwarded-Proto": "https",
  "CF-Connecting-IP": "192.0.2.7",
};
const logoutHeaders = {
  ...proxyHeaders,
  Origin: origin,
  "Content-Type": "application/json",
};
// D-101: 30 days from the last request.
const sessionLifetime = 30 * 24 * 60 * 60 * 1000;

// D-163: routes are tested with a stand-in mailer. It records each message it
// is handed and answers as the case chooses: "sent", "failed", "reject" (a
// broken mailer whose promise rejects), "never" (no answer at all) or "hold"
// (an answer the case gives later through `held`).
function standInMailer() {
  const mailer = {
    outcome: "sent",
    messages: [],
    held: [],
    send(message) {
      mailer.messages.push(message);
      switch (mailer.outcome) {
        case "never":
          return new Promise(() => {});
        case "reject":
          return Promise.reject(new Error("synthetic mailer fault"));
        case "hold":
          return new Promise((resolve) => mailer.held.push(resolve));
        default:
          return Promise.resolve(mailer.outcome);
      }
    },
  };
  return mailer;
}

async function accountFixture(
  t,
  { keyCapacity, sendingDeadline, browserReportLimit } = {},
) {
  const directory = await mkdtemp(join(tmpdir(), "loop2-account-http-"));
  let runtime, inspection, listening;
  let release = () => {};
  t.after(async () => {
    release();
    try {
      await close(listening);
    } finally {
      inspection?.close();
      runtime?.close();
      await rm(directory, { recursive: true, force: true });
    }
  });
  const keys = [
    randomBytes(32).toString("base64url"),
    randomBytes(32).toString("base64url"),
  ];
  const secretFile = join(directory, "keys.json");
  const path = join(directory, "accounts.sqlite");
  await writeFile(secretFile, JSON.stringify(keys));
  const smtpPasswordFile = join(directory, "smtp-password");
  await writeFile(smtpPasswordFile, "synthetic-smtp-password");
  runtime = await openAccountRuntime({
    LOOP2_DATABASE_PATH: path,
    LOOP2_SESSION_SECRET_FILE: secretFile,
    LOOP2_PUBLIC_ORIGIN: origin,
    LOOP2_PROXY_MODE: "cloudflare-tunnel",
    LOOP2_MAIL_FROM: "sender@mail.example.test",
    LOOP2_SMTP_HOST: "smtp.example.test",
    LOOP2_SMTP_PORT: "587",
    LOOP2_SMTP_USER: "sender@mail.example.test",
    LOOP2_SMTP_PASSWORD_FILE: smtpPasswordFile,
  });
  inspection = new DatabaseSync(path);
  const first = runtime.database.createAccount(
    "first@example.test",
    runtime.dummyHash,
  );
  const second = runtime.database.createAccount(
    "second@example.test",
    runtime.dummyHash,
  );
  assert.ok(first && second, "precondition: two persisted accounts");
  // The limiter's clock stands still unless a case moves it.
  const clock = { time: Date.now() };
  const policy = new AccountPolicy({
    now: () => clock.time,
    keyCapacity,
    sendingDeadline,
    browserReportLimit,
  });
  const mailer = standInMailer();
  // A case may act just before a route records a link, as another connection
  // committing between the route's session check and its write would.
  const hooks = {
    beforeIssue: null,
    beforeSave: null,
    beforeFind: null,
    // Runs once a lookup of an account by email has returned, before the
    // login's password check is answered.
    afterFind: null,
    beforeReset: null,
    beforeSavedReset: null,
  };
  const database = new Proxy(runtime.database, {
    get(target, name) {
      const value = Reflect.get(target, name, target);
      if (typeof value !== "function") return value;
      const hook = {
        issueLink: "beforeIssue",
        writeSavedGame: "beforeSave",
        findAccountByEmail: "beforeFind",
        resetPassword: "beforeReset",
        resetSavedGame: "beforeSavedReset",
      }[name];
      if (!hook) return value.bind(target);
      return (...parameters) => {
        hooks[hook]?.();
        const result = value.apply(target, parameters);
        if (name === "findAccountByEmail") hooks.afterFind?.();
        return result;
      };
    },
  });
  const app = createApp({ ...runtime, database, mailer }, policy);
  // A test-only ordinary read that holds its response until released, so a
  // logout can complete between its session load and its renewal.
  let reached;
  const arrived = new Promise((resolve) => {
    reached = resolve;
  });
  const released = new Promise((resolve) => {
    release = resolve;
  });
  app.get("/test-delayed-read", async (_request, response) => {
    reached();
    await released;
    response.json({ ok: true });
  });
  const started = listen(app);
  listening = started.server;
  await started.ready;
  const to = listening.address().port;
  return {
    runtime,
    inspection,
    path,
    mailer,
    hooks,
    listening,
    keys,
    first,
    second,
    arrived,
    release,
    clock,
    policy,
    to,
    connections: () =>
      new Promise((resolve, reject) =>
        listening.getConnections((error, count) =>
          error ? reject(error) : resolve(count),
        ),
      ),
    send: (target, options = {}) => send(target, { ...options, to }),
  };
}

function signedCookie(id, key) {
  // Signed independently of the middleware with HMAC-SHA-256, as express-session expects.
  const signature = createHmac("sha256", key)
    .update(id)
    .digest("base64")
    .replace(/=+$/, "");
  return `__Host-loop2.sid=${encodeURIComponent(`s:${id}.${signature}`)}`;
}

function sessionData(account, expiresAt) {
  const cookie = new session.Cookie({
    path: "/",
    secure: true,
    httpOnly: true,
    sameSite: "strict",
    maxAge: sessionLifetime,
  });
  cookie.expires = new Date(expiresAt);
  cookie.originalMaxAge = sessionLifetime;
  return JSON.stringify({ accountId: account.id, cookie });
}

function seed(f, id, account, expiresAt = Date.now() + 86_400_000) {
  // One day remains of a 30-day session, so a renewal visibly moves its expiry.
  const data = sessionData(account, expiresAt);
  f.runtime.database.saveSession(id, {
    accountId: account.id,
    data,
    expiresAt,
  });
  return signedCookie(id, f.keys[0]);
}

function storedRow(f, id) {
  return f.inspection
    .prepare("SELECT account_id, data, expires_at FROM sessions WHERE id = ?")
    .get(id);
}

function logout(f, cookie, body = "{}") {
  const headers = { ...logoutHeaders };
  if (cookie) headers.Cookie = cookie;
  return f.send("/api/logout", { method: "POST", headers, body });
}

function readAccount(f, cookie, path = "/api/account", extra = {}) {
  const headers = { ...proxyHeaders, ...extra };
  if (cookie) headers.Cookie = cookie;
  return f.send(path, { headers });
}

function assertRefusal(response, status, label) {
  assert.equal(response.status, status, label);
  assert.match(response.headers["content-type"], /^application\/json/, label);
  assert.equal(response.headers["cache-control"], "no-store", label);
  const body = JSON.parse(response.body);
  assert.ok(
    typeof body.code === "string" && typeof body.error === "string",
    `${label}: a refusal carries a machine-readable code and one message`,
  );
  assert.ok(!("id" in body) && !("email" in body), `${label}: no account`);
}

test(
  "a stored session alone selects the account, whatever identifier the request supplies",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-session-authorization
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // decision: D-400 "The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save"
    // Faults: reading the account from a query, header or body identifier; a
    // store looked up by account ID; logout acting on a supplied account.
    const f = await accountFixture(t);
    const own = seed(f, "lookup-first", f.first);
    const other = seed(f, "lookup-second", f.second);
    const before = storedRow(f, "lookup-first");
    const foreign = `accountId=${f.second.id}&id=${f.second.id}`;
    const response = await readAccount(f, own, `/api/account?${foreign}`, {
      "X-Account-Id": f.second.id,
    });
    assert.equal(response.status, 200);
    assert.match(response.headers["content-type"], /^application\/json/);
    assert.equal(response.headers["cache-control"], "no-store");
    // Exactly the opaque ID and normalized email the account was created with.
    assert.deepEqual(JSON.parse(response.body), {
      id: f.first.id,
      email: "first@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assert.ok(
      storedRow(f, "lookup-first").data === before.data,
      "an ordinary account read touches the record without rewriting it",
    );
    assert.deepEqual(JSON.parse((await readAccount(f, other)).body), {
      id: f.second.id,
      email: "second@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assertRefusal(
      await readAccount(f, null, `/api/account?${foreign}`, {
        "X-Account-Id": f.second.id,
      }),
      401,
      "supplied identifier without a session",
    );
    assertRefusal(
      await readAccount(f, signedCookie(f.second.id, f.keys[0])),
      401,
      "an account identifier is not a session identifier",
    );
    const refused = await logout(
      f,
      own,
      JSON.stringify({ accountId: f.second.id }),
    );
    assert.ok(
      refused.status >= 400 && refused.status < 500,
      "logout naming an account is refused",
    );
    for (const [id, account] of [
      ["lookup-first", f.first],
      ["lookup-second", f.second],
    ])
      assert.ok(
        storedRow(f, id)?.account_id === account.id,
        "a supplied account changes no session",
      );
    const ended = await f.send(`/api/logout?${foreign}`, {
      method: "POST",
      headers: { ...logoutHeaders, Cookie: own, "X-Account-Id": f.second.id },
      body: "{}",
    });
    assert.equal(ended.status, 204, "logout ends this browser's session");
    assert.equal(storedRow(f, "lookup-first"), undefined);
    assert.ok(
      storedRow(f, "lookup-second")?.account_id === f.second.id,
      "an account named in the query or a header keeps its session",
    );
    assert.equal((await readAccount(f, other)).status, 200);
  },
);

test(
  "absent, tampered, unknown, expired and deleted sessions authorize neither lookup nor logout",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-session-authorization
    // decision: D-101 "Expired, removed or invalid sessions authorize nothing, and a delayed renewal cannot restore a destroyed session or shorten a later expiry"
    // Faults: a missing session guard; accepting an unsigned or foreign-key
    // cookie; reading a record past its expiry or after deletion.
    const f = await accountFixture(t);
    const live = seed(f, "refusal-live", f.first);
    const before = storedRow(f, "refusal-live");
    const variants = [
      ["absent", null],
      ["foreign key", signedCookie("refusal-live", randomBytes(32))],
      ["unsigned", "__Host-loop2.sid=refusal-live"],
      ["unknown", signedCookie("refusal-unknown", f.keys[0])],
    ];
    for (const [label, cookie] of variants) {
      const lookup = await readAccount(f, cookie);
      assertRefusal(lookup, 401, `${label} lookup`);
      // Diagnostics name the condition, never a cookie value.
      assert.ok(
        lookup.headers["set-cookie"] === undefined,
        `${label}: no cookie`,
      );
      assertRefusal(await logout(f, cookie), 401, `${label} logout`);
      assert.deepEqual(storedRow(f, "refusal-live"), before, label);
    }
    assert.equal((await readAccount(f, live)).status, 200, "precondition");
    seed(f, "refusal-expired", f.first);
    const expiredAt = Date.now() - 1;
    f.inspection
      .prepare("UPDATE sessions SET expires_at = ? WHERE id = ?")
      .run(expiredAt, "refusal-expired");
    const expired = signedCookie("refusal-expired", f.keys[0]);
    assertRefusal(await readAccount(f, expired), 401, "expired lookup");
    assertRefusal(await logout(f, expired), 401, "expired logout");
    assert.equal(
      storedRow(f, "refusal-expired").expires_at,
      expiredAt,
      "an expired record is not renewed",
    );
    f.runtime.database.destroySession("refusal-live");
    assertRefusal(await readAccount(f, live), 401, "deleted lookup");
    assertRefusal(await logout(f, live), 401, "deleted logout");
  },
);

test(
  "logout destroys only this browser's session and clears the same host cookie",
  { timeout: 20000 },
  async (t) => {
    // invariant: player-server-session
    // decision: D-97 "The shared „Wyloguj” button stands in the menu „Konto”, first saves the current game state on the server while it reads „Wylogowywanie…”, and then ends only this browser's server-side session"
    // decision: D-101 "Each browser holds its own random, opaque session identifier in a loop2 host-scoped, Secure and HttpOnly cookie, and a player may remain signed in through several browsers at once"
    // decision: D-104 "The session cookie uses SameSite=Strict"
    // D-97 and D-101: other browsers of the same account stay signed in.
    const f = await accountFixture(t);
    const one = seed(f, "logout-one", f.first);
    const two = seed(f, "logout-two", f.first);
    const other = seed(f, "logout-other", f.second);
    const kept = ["logout-two", "logout-other"].map((id) => storedRow(f, id));
    const requested = Date.now();
    const response = await logout(f, one);
    assert.equal(response.status, 204);
    assert.equal(response.body, "");
    assert.equal(response.headers["cache-control"], "no-store");
    const cleared = response.headers["set-cookie"];
    assert.equal(cleared?.length, 1, "exactly one cookie is cleared");
    const [pair, ...attributes] = cleared[0].split("; ");
    assert.ok(pair === "__Host-loop2.sid=", "the session cookie is emptied");
    for (const attribute of ["Path=/", "HttpOnly", "Secure", "SameSite=Strict"])
      assert.ok(attributes.includes(attribute), `clearing keeps ${attribute}`);
    assert.ok(
      !attributes.some((value) => /^Domain=/i.test(value)),
      "host cookie is cleared without Domain",
    );
    const expires = attributes.find((value) => value.startsWith("Expires="));
    assert.ok(
      expires && Date.parse(expires.slice(8)) < requested,
      "the cleared cookie has already expired",
    );
    assert.equal(storedRow(f, "logout-one"), undefined);
    assert.deepEqual(
      ["logout-two", "logout-other"].map((id) => storedRow(f, id)),
      kept,
    );
    assert.equal((await readAccount(f, one)).status, 401);
    assert.deepEqual(JSON.parse((await readAccount(f, two)).body), {
      id: f.first.id,
      email: "first@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assert.deepEqual(JSON.parse((await readAccount(f, other)).body), {
      id: f.second.id,
      email: "second@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assert.equal((await logout(f, one)).status, 401);
  },
);

test(
  "a failed session destruction is not reported as logout and leaves the browser signed in",
  { timeout: 20000 },
  async (t) => {
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // D-109: logout awaits destruction; a database refusal stands in for any failure.
    const f = await accountFixture(t);
    const cookie = seed(f, "logout-failing", f.first);
    f.inspection.exec(`
      CREATE TRIGGER refuse_logout BEFORE DELETE ON sessions
      WHEN old.id = 'logout-failing'
      BEGIN SELECT RAISE(ABORT, 'synthetic deletion refusal'); END;
    `);
    const failed = await logout(f, cookie);
    assert.ok(failed.status >= 500, "a failed destruction is a server failure");
    assert.match(failed.headers["content-type"], /^application\/json/);
    assert.equal(failed.headers["cache-control"], "no-store");
    assert.ok(
      failed.headers["set-cookie"] === undefined,
      "a failed logout neither clears nor renews the cookie",
    );
    assert.doesNotMatch(failed.body, /synthetic|trigger|sqlite|sessions/i);
    assert.ok(storedRow(f, "logout-failing"), "the record remains");
    assert.equal((await readAccount(f, cookie)).status, 200);
    f.inspection.exec("DROP TRIGGER refuse_logout");
    assert.equal((await logout(f, cookie)).status, 204);
    assert.equal((await readAccount(f, cookie)).status, 401);
  },
);

test(
  "a read that loaded its session before logout cannot revive it afterwards",
  { timeout: 20000 },
  async (t) => {
    // decision: D-101 "Expired, removed or invalid sessions authorize nothing, and a delayed renewal cannot restore a destroyed session or shorten a later expiry"
    // D-101: a delayed renewal cannot restore a destroyed session.
    const f = await accountFixture(t);
    const cookie = seed(f, "logout-delayed", f.first);
    const delayed = f.send("/test-delayed-read", {
      headers: { ...proxyHeaders, Cookie: cookie },
    });
    // Settle the delayed exchange even when an assertion below fails first.
    const settled = delayed.then(
      (response) => response,
      (error) => error,
    );
    await f.arrived;
    try {
      assert.equal((await logout(f, cookie)).status, 204);
    } finally {
      f.release();
    }
    assert.equal((await settled).status, 200);
    assert.equal(
      storedRow(f, "logout-delayed"),
      undefined,
      "the delayed read must not recreate the record",
    );
    assert.equal((await readAccount(f, cookie)).status, 401);
  },
);

// Credential transitions. The required messages come from D-100 and D-102; the
// limits and windows from D-102.
const password = "  Correct horse 🙂 battery  ";
const duplicateMessage = "Konto z tym adresem już istnieje.";
const loginMessage = "Nieprawidłowy adres e-mail lub hasło.";
const limitMessage = "Za dużo prób. Spróbuj ponownie za kilka minut.";
const accountLimitMessage =
  "Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.";
const minute = 60 * 1000;

function post(
  f,
  path,
  fields,
  { address = "198.51.100.10", cookie, forwarded = {} } = {},
) {
  const headers = {
    ...forwarded,
    "X-Forwarded-Proto": "https",
    "CF-Connecting-IP": address,
    Origin: origin,
    "Content-Type": "application/json",
  };
  if (cookie) headers.Cookie = cookie;
  const body = typeof fields === "string" ? fields : JSON.stringify(fields);
  return f.send(path, { method: "POST", headers, body });
}

function register(f, email, options = {}) {
  const secret = options.password ?? password;
  return post(
    f,
    "/api/accounts",
    {
      email,
      password: secret,
      passwordConfirmation: options.confirmation ?? secret,
    },
    options,
  );
}

function login(f, email, secret, options = {}) {
  return post(f, "/api/session", { email, password: secret }, options);
}

function issuedSession(response, label) {
  const cookies = response.headers["set-cookie"];
  assert.equal(cookies?.length, 1, `${label}: one session cookie is issued`);
  const [pair, ...attributes] = cookies[0].split("; ");
  assert.ok(pair.startsWith("__Host-loop2.sid="), `${label}: session cookie`);
  for (const attribute of ["Path=/", "HttpOnly", "Secure", "SameSite=Strict"])
    assert.ok(attributes.includes(attribute), `${label}: ${attribute}`);
  const value = decodeURIComponent(pair.slice("__Host-loop2.sid=".length));
  return { cookie: pair, id: value.slice(2, value.lastIndexOf(".")) };
}

function assertNoCookie(response, label) {
  assert.ok(
    response.headers["set-cookie"] === undefined,
    `${label}: no cookie`,
  );
}

function assertMessage(response, status, message, label) {
  assert.equal(response.status, status, label);
  assert.match(response.headers["content-type"], /^application\/json/, label);
  assert.equal(response.headers["cache-control"], "no-store", label);
  assert.equal(JSON.parse(response.body).error, message, label);
  assertNoCookie(response, label);
}

const assertLimited = (response, label) =>
  assertMessage(response, 429, limitMessage, label);
const assertAccountLimited = (response, label) =>
  assertMessage(response, 429, accountLimitMessage, label);
const assertLoginRefused = (response, label) =>
  assertMessage(response, 401, loginMessage, label);

function accountCount(f) {
  return f.inspection.prepare("SELECT count(*) AS n FROM accounts").get().n;
}

function sessionCount(f) {
  return f.inspection.prepare("SELECT count(*) AS n FROM sessions").get().n;
}

function storedAccount(f, email) {
  return f.inspection
    .prepare("SELECT id, password_hash AS hash FROM accounts WHERE email = ?")
    .get(email);
}

async function waitFor(condition, label) {
  const deadline = Date.now() + 5000;
  while (!(await condition())) {
    if (Date.now() > deadline) throw new Error(`${label}: deadline exceeded`);
    await new Promise((resolve) => setTimeout(resolve, 5));
  }
}

// Resolves when the next login has read its account and its password check
// is not yet answered: an action taken then is in the check's window, however
// fast the check is. Fails after the same five seconds as waitFor.
function nextAccountRead(f, label) {
  let timer;
  const read = new Promise((resolve) => {
    f.hooks.afterFind = () => {
      f.hooks.afterFind = null;
      resolve();
    };
  });
  const deadline = new Promise((_resolve, reject) => {
    timer = setTimeout(
      () => reject(new Error(`${label}: deadline exceeded`)),
      5000,
    );
  });
  return Promise.race([read, deadline]).finally(() => clearTimeout(timer));
}

// Both native password slots stay busy for the action, so any password work
// the action starts is refused as over capacity rather than performed.
async function withFullGate(action) {
  const pending = [true, true];
  const work = pending.map((_, index) =>
    hashPassword(`occupying password ${index}`).finally(() => {
      pending[index] = false;
    }),
  );
  try {
    await action();
    assert.ok(
      pending[0] && pending[1],
      "precondition: both password slots stayed occupied",
    );
  } finally {
    await Promise.allSettled(work);
  }
}

test(
  "registration stores an Argon2id hash of the exact password and signs this browser in at once",
  { timeout: 20000 },
  async (t) => {
    // invariant: player-argon2-password-hash
    // invariant: player-self-registration
    // invariant: player-password-login
    // decision: D-98 "A player password has from 12 through 128 Unicode code points of any kind, without a digit or uppercase-letter requirement, and its content is preserved without trimming or normalization"
    // decision: D-99 "The account server normalizes email with ECMAScript trim and lowercase"
    // decision: D-106 "Its cost parameters are set explicitly"
    // decision: D-109 "A visitor may create an account or attempt credential login subject to the transport, origin, input and admission guards"
    // decision: D-202 "Anyone can create a player account and start playing without approval"
    // decision: D-400 "The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save"
    // decision: D-113 "Hashing and verification share one bounded admission gate, preserve password content, and use one explicit Argon2id profile"
    // Faults: hashing a trimmed or otherwise changed password; a hash outside
    // the package's Argon2id profile; registration without a signed-in session.
    const f = await accountFixture(t);
    const other = seed(f, "registration-other", f.second);
    const created = await register(f, "  New.Player@Example.TEST ");
    assert.equal(created.status, 201);
    assert.match(created.headers["content-type"], /^application\/json/);
    assert.equal(created.headers["cache-control"], "no-store");
    const stored = storedAccount(f, "new.player@example.test");
    assert.ok(stored, "the account is stored under its normalized address");
    assert.deepEqual(JSON.parse(created.body), {
      id: stored.id,
      email: "new.player@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
      confirmationMessage: "sent",
    });
    assert.ok(
      /^\$argon2id\$v=19\$m=65536,p=1,t=3\$/.test(stored.hash),
      "the stored value is an encoded Argon2id hash of the configured profile",
    );
    assert.equal(await argon2.verify(stored.hash, password), true);
    assert.equal(await argon2.verify(stored.hash, password.trim()), false);
    const session = issuedSession(created, "registration");
    assert.ok(
      storedRow(f, session.id)?.account_id === stored.id,
      "the new browser session is stored for the new account",
    );
    assert.deepEqual(JSON.parse((await readAccount(f, session.cookie)).body), {
      id: stored.id,
      email: "new.player@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assert.deepEqual(JSON.parse((await readAccount(f, other)).body), {
      id: f.second.id,
      email: "second@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assertLoginRefused(
      await login(f, "new.player@example.test", password.trim()),
      "the trimmed password is another password",
    );
    const again = await login(f, "NEW.player@example.test  ", password);
    assert.equal(again.status, 200, "the exact password signs in");
    assert.deepEqual(JSON.parse(again.body), {
      id: stored.id,
      email: "new.player@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
  },
);

test(
  "a credential success replaces only this browser's session with a fresh identity",
  { timeout: 20000 },
  async (t) => {
    // decision: D-101 "Each browser holds its own random, opaque session identifier in a loop2 host-scoped, Secure and HttpOnly cookie, and a player may remain signed in through several browsers at once"
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // D-109: regenerate on credential success to prevent fixation; D-97/D-101:
    // other browsers keep their sessions.
    const f = await accountFixture(t);
    const created = await register(f, "fresh@example.test", {
      cookie: seed(f, "fixation-registration", f.second),
    });
    assert.equal(created.status, 201);
    const registered = issuedSession(created, "registration");
    assert.ok(
      registered.id !== "fixation-registration",
      "registration issues a new session identifier",
    );
    assert.equal(storedRow(f, "fixation-registration"), undefined);
    const kept = seed(f, "fixation-kept", f.second);
    const fixed = seed(f, "fixation-login", f.second);
    const signedIn = await login(f, "fresh@example.test", password, {
      cookie: fixed,
    });
    assert.equal(signedIn.status, 200);
    const replaced = issuedSession(signedIn, "login");
    assert.ok(
      replaced.id !== "fixation-login" && replaced.id !== registered.id,
      "login issues a new session identifier",
    );
    assert.equal(storedRow(f, "fixation-login"), undefined);
    const account = storedAccount(f, "fresh@example.test").id;
    assert.equal(storedRow(f, replaced.id)?.account_id, account);
    assert.equal(storedRow(f, registered.id)?.account_id, account);
    assert.equal((await readAccount(f, fixed)).status, 401);
    assert.deepEqual(JSON.parse((await readAccount(f, kept)).body), {
      id: f.second.id,
      email: "second@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
    assert.deepEqual(
      JSON.parse((await readAccount(f, registered.cookie)).body),
      {
        id: account,
        email: "fresh@example.test",
        emailConfirmed: false,
        previousSaveAllowed: false,
      },
      "the registering browser stays signed in",
    );
  },
);

test(
  "one normalized address holds one account and a duplicate gets the required message, also in a race",
  { timeout: 20000 },
  async (t) => {
    // decision: D-99 "The account server normalizes email with ECMAScript trim and lowercase, stores the normalized address uniquely"
    // decision: D-100 "Registration with an email address that already has an account shows „Konto z tym adresem już istnieje.”"
    // D-99, D-100. Faults: comparing raw spellings; a lost insert race
    // answered as a server error or as a second account.
    const f = await accountFixture(t);
    const raced = await Promise.all([
      register(f, "Race@Example.test", { address: "198.51.100.11" }),
      register(f, " race@example.TEST ", { address: "198.51.100.12" }),
    ]);
    assert.deepEqual(
      raced.map((response) => response.status).sort(),
      [201, 409],
    );
    const lost = raced.find((response) => response.status === 409);
    assertMessage(lost, 409, duplicateMessage, "the lost race");
    assert.equal(
      f.inspection
        .prepare("SELECT count(*) AS n FROM accounts WHERE email = ?")
        .get("race@example.test").n,
      1,
    );
    assertMessage(
      await register(f, "FIRST@example.test"),
      409,
      duplicateMessage,
      "an address that already has an account",
    );
    assert.equal(accountCount(f), 3);
    assert.equal(
      (await login(f, "  RACE@EXAMPLE.TEST ", password)).status,
      200,
      "login normalizes the address as registration did",
    );
  },
);

test(
  "passwords count 12 to 128 Unicode code points and keep their exact content",
  { timeout: 20000 },
  async (t) => {
    // decision: D-98 "A player password has from 12 through 128 Unicode code points of any kind, without a digit or uppercase-letter requirement, and its content is preserved without trimming or normalization"
    // decision: D-98 "Registration's repeated password and the repeated new password of a password reset equal the password exactly"
    // D-98. Faults: UTF-16 or byte length, trimming, normalizing, or a
    // confirmation compared after normalization.
    const f = await accountFixture(t);
    const accepted = [
      ["twelve-emoji", "🙂".repeat(12)],
      ["twelve-spaces", " ".repeat(12)],
      ["max-emoji", "🙂".repeat(128)],
      ["max-two-byte", "ą".repeat(128)],
    ];
    for (const [index, [label, secret]] of accepted.entries()) {
      const response = await register(f, `${label}@example.test`, {
        password: secret,
        address: `198.51.100.${30 + index}`,
      });
      assert.equal(response.status, 201, label);
    }
    for (const [label, secret] of [
      ["eleven-emoji", "🙂".repeat(11)],
      ["eleven-letters", "a".repeat(11)],
      ["too-many-letters", "a".repeat(129)],
      ["too-many-emoji", "🙂".repeat(129)],
    ]) {
      const response = await register(f, `${label}@example.test`, {
        password: secret,
      });
      assert.equal(response.status, 400, label);
      assert.equal(JSON.parse(response.body).code, "invalid-password", label);
      assertNoCookie(response, label);
      assert.equal(storedAccount(f, `${label}@example.test`), undefined);
    }
    for (const [label, confirmation] of [
      ["trailing-space", `${password} `],
      ["decomposed", password.replace("o", "ó")],
    ]) {
      const response = await register(f, `${label}@example.test`, {
        confirmation,
      });
      assert.equal(response.status, 400, label);
      assert.equal(JSON.parse(response.body).code, "password-mismatch", label);
      assert.equal(storedAccount(f, `${label}@example.test`), undefined);
    }
    assert.equal(
      (await login(f, "twelve-spaces@example.test", " ".repeat(12))).status,
      200,
    );
    assert.equal(
      (await login(f, "max-emoji@example.test", "🙂".repeat(128))).status,
      200,
    );
    assertLoginRefused(
      await login(f, "twelve-emoji@example.test", "🙂".repeat(11)),
      "a login password below the boundary",
    );
  },
);

test(
  "malformed fields and out-of-shape credentials are refused before password work or writes",
  { timeout: 20000 },
  async (t) => {
    // decision: D-99 "The account server normalizes email with ECMAScript trim and lowercase, stores the normalized address uniquely, and accepts its form when exactly one `@` has nonempty text on both sides"
    // decision: D-99 "It imposes no dot, DNS or ASCII restriction"
    // decision: D-100 "A credential login with an unknown address or a wrong password shows „Nieprawidłowy adres e-mail lub hasło.” without distinguishing the two"
    // decision: D-103 "One bounded admission gate without a waiting queue covers password hashing and verification, including dummy verification for an unknown account"
    // D-99, D-104: explicit field and type checks, no coercion; bad lengths
    // and shapes keep the generic login message without Argon2.
    const f = await accountFixture(t);
    const structural = [
      {},
      { email: "shape@example.test", password },
      {
        email: "shape@example.test",
        password,
        passwordConfirmation: password,
        extra: true,
      },
      {
        email: ["shape@example.test"],
        password,
        passwordConfirmation: password,
      },
      { email: 7, password, passwordConfirmation: password },
      {
        email: "shape@example.test",
        password: { password },
        passwordConfirmation: password,
      },
      {
        email: "shape@example.test",
        password: null,
        passwordConfirmation: null,
      },
    ];
    await withFullGate(async () => {
      for (const fields of structural) {
        const response = await post(f, "/api/accounts", fields);
        assert.equal(response.status, 400, JSON.stringify(Object.keys(fields)));
        assert.equal(JSON.parse(response.body).code, "invalid-request");
      }
    });
    await withFullGate(async () => {
      for (const fields of [
        {},
        { email: "first@example.test" },
        {
          email: "first@example.test",
          password,
          passwordConfirmation: password,
        },
        { email: 7, password },
        { email: "first@example.test", password: [password] },
      ]) {
        const response = await post(f, "/api/session", fields);
        assert.equal(response.status, 400, JSON.stringify(Object.keys(fields)));
        assert.equal(JSON.parse(response.body).code, "invalid-request");
      }
    });
    await withFullGate(async () => {
      for (const email of [
        "no-at-sign",
        "@example.test",
        "player@",
        "a@b@c",
        "   ",
      ]) {
        const response = await register(f, email);
        assert.equal(response.status, 400, email);
        assert.equal(JSON.parse(response.body).code, "invalid-email", email);
      }
      const short = await register(f, "short@example.test", {
        password: "a".repeat(11),
      });
      assert.equal(short.status, 400);
    });
    await withFullGate(async () => {
      for (const [email, secret] of [
        ["no-at-sign", password],
        ["first@example.test", "a".repeat(11)],
        ["first@example.test", "a".repeat(129)],
      ])
        assertLoginRefused(
          await login(f, email, secret),
          `out-of-shape login ${email}`,
        );
      // Positive control: well-formed credentials do reach the full gate.
      assertLimited(await register(f, "control@example.test"), "full gate");
      assertLimited(
        await login(f, "unknown@example.test", password),
        "unknown address goes through the same gate",
      );
    });
    assert.equal(accountCount(f), 2, "nothing was written");
    assert.equal(sessionCount(f), 0, "no session was created");
    assert.equal(
      (await register(f, "player@localhost")).status,
      201,
      "no dot or DNS restriction applies",
    );
  },
);

test(
  "a known address with a wrong password and an unknown address fail login identically",
  { timeout: 20000 },
  async (t) => {
    // decision: D-100 "A credential login with an unknown address or a wrong password shows „Nieprawidłowy adres e-mail lub hasło.” without distinguishing the two"
    // D-100. Fault: a distinct message, status or shape for an unknown address.
    const f = await accountFixture(t);
    assert.equal((await register(f, "known@example.test")).status, 201);
    const wrong = await login(f, "known@example.test", `${password}!`);
    const unknown = await login(f, "unknown@example.test", password);
    assertLoginRefused(wrong, "wrong password");
    assertLoginRefused(unknown, "unknown address");
    assert.deepEqual(JSON.parse(unknown.body), JSON.parse(wrong.body));
    assert.equal(
      unknown.headers["content-type"],
      wrong.headers["content-type"],
    );
  },
);

test(
  "a failed session save keeps the new account usable and issues no success cookie",
  { timeout: 20000 },
  async (t) => {
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // D-109: success only after the session is stored; the account is not
    // deleted when its first session fails.
    const f = await accountFixture(t);
    f.inspection.exec(`
      CREATE TRIGGER refuse_session BEFORE INSERT ON sessions
      BEGIN SELECT RAISE(ABORT, 'synthetic session refusal'); END;
    `);
    for (const [label, attempt] of [
      ["registration", () => register(f, "unsaved@example.test")],
      ["login", () => login(f, "unsaved@example.test", password)],
    ]) {
      const failed = await attempt();
      assert.ok(failed.status >= 500, `${label}: a failed save is a failure`);
      assert.match(failed.headers["content-type"], /^application\/json/);
      assert.equal(failed.headers["cache-control"], "no-store");
      assertNoCookie(failed, label);
      assert.doesNotMatch(failed.body, /synthetic|trigger|sqlite|sessions/i);
      assert.ok(!("id" in JSON.parse(failed.body)), `${label}: no account`);
    }
    assert.ok(storedAccount(f, "unsaved@example.test"), "the account remains");
    assert.equal(sessionCount(f), 0);
    f.inspection.exec("DROP TRIGGER refuse_session");
    const later = await login(f, "unsaved@example.test", password);
    assert.equal(later.status, 200, "a later login succeeds");
    const { cookie } = issuedSession(later, "later login");
    assert.equal((await readAccount(f, cookie)).status, 200);
  },
);

test(
  "five failed logins lock an address for 15 minutes from the fifth, also for its correct password",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-attempt-limits
    // decision: D-102 "Every refusal by a limit, or by the busy check of passwords, reads „Za dużo prób. Spróbuj ponownie za kilka minut.”, but for a registration that the account limit of its client address refuses, which reads „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”."
    // decision: D-102 "Invalid or duplicate registrations do not consume successful-account slots, and a capacity refusal is not a credential failure."
    // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock"
    // Faults: success not clearing earlier failures; a lock skipped for correct
    // credentials or timed from the first failure; a capacity refusal counted
    // as a failure; a lock or window still counted at its end instant.
    const f = await accountFixture(t);
    assert.equal(
      (await register(f, "lock@example.test", { address: "198.51.100.40" }))
        .status,
      201,
    );
    const wrong = () => login(f, "lock@example.test", `${password}!`);
    const right = () => login(f, "lock@example.test", password);
    await withFullGate(async () => {
      for (let attempt = 1; attempt <= 5; attempt += 1)
        assertLimited(await wrong(), `capacity refusal ${attempt}`);
    });
    for (let attempt = 1; attempt <= 4; attempt += 1)
      assertLoginRefused(await wrong(), `failure ${attempt}`);
    assert.equal((await right()).status, 200, "success clears the four");
    for (let attempt = 1; attempt <= 5; attempt += 1) {
      if (attempt > 1) f.clock.time += minute;
      assertLoginRefused(await wrong(), `failure ${attempt} after success`);
    }
    const lockedAt = f.clock.time;
    assertLimited(await right(), "locked, correct password");
    assertLimited(await wrong(), "locked, wrong password");
    assertLoginRefused(
      await login(f, "other@example.test", password),
      "another address from the same client is not locked",
    );
    f.clock.time = lockedAt + 15 * minute - 1;
    assertLimited(await right(), "one millisecond before the lock ends");
    f.clock.time = lockedAt + 15 * minute;
    assert.equal((await right()).status, 200, "the lock ends after 15 minutes");
    for (let attempt = 1; attempt <= 4; attempt += 1)
      assertLoginRefused(await wrong(), `rolling failure ${attempt}`);
    f.clock.time += 15 * minute;
    assertLoginRefused(await wrong(), "a fifth failure after the window");
    assert.equal(
      (await right()).status,
      200,
      "failures older than 15 minutes do not lock",
    );
  },
);

test(
  "one client address is admitted twenty failed logins per rolling 15 minutes and success does not clear them",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-attempt-limits
    // decision: D-102 "Every refusal by a limit, or by the busy check of passwords, reads „Za dużo prób. Spróbuj ponownie za kilka minut.”, but for a registration that the account limit of its client address refuses, which reads „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”."
    // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock"
    // Faults: a success clearing address failures; in-flight attempts not
    // counted; another client sharing the restriction.
    const f = await accountFixture(t);
    assert.equal(
      (await register(f, "address@example.test", { address: "198.51.100.50" }))
        .status,
      201,
    );
    const address = "198.51.100.51";
    for (let pair = 0; pair < 9; pair += 1) {
      const failures = await Promise.all(
        [0, 1].map((index) =>
          login(f, `unknown-${pair}-${index}@example.test`, password, {
            address,
          }),
        ),
      );
      for (const response of failures)
        assertLoginRefused(response, `pair ${pair}`);
    }
    assertLoginRefused(
      await login(f, "unknown-last@example.test", password, { address }),
      "the nineteenth failure",
    );
    const startedAt = f.clock.time;
    assert.equal(
      (await login(f, "address@example.test", password, { address })).status,
      200,
    );
    const parallel = await Promise.all(
      ["last-0", "last-1"].map((name) =>
        login(f, `${name}@example.test`, password, { address }),
      ),
    );
    assert.deepEqual(
      parallel.map((response) => response.status).sort(),
      [401, 429],
      "the twentieth attempt's reservation refuses the twenty-first",
    );
    assertLimited(
      await login(f, "address@example.test", password, { address }),
      "twenty failures refuse even correct credentials",
    );
    assertLoginRefused(
      await login(f, "elsewhere@example.test", password, {
        address: "198.51.100.52",
      }),
      "another client address is admitted",
    );
    f.clock.time = startedAt + 15 * minute - 1;
    assertLimited(
      await login(f, "address@example.test", password, { address }),
      "one millisecond before the window ends",
    );
    f.clock.time = startedAt + 15 * minute;
    assert.equal(
      (await login(f, "address@example.test", password, { address })).status,
      200,
    );
  },
);

test(
  "one client address creates five accounts per rolling hour, and refused registrations take no slot",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-attempt-limits
    // decision: D-102 "Every refusal by a limit, or by the busy check of passwords, reads „Za dużo prób. Spróbuj ponownie za kilka minut.”, but for a registration that the account limit of its client address refuses, which reads „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”."
    // decision: D-102 "Invalid or duplicate registrations do not consume successful-account slots, and a capacity refusal is not a credential failure."
    // decision: D-110 "In the private Cloudflare Tunnel topology of D-10, account requests require exactly one X-Forwarded-Proto value of https and one syntactically valid CF-Connecting-IP, normalized for equivalent IP representations and used directly for admission limits"
    // decision: D-110 "Duplicate, list or malformed values are refused, and X-Forwarded-For, X-Real-IP, Forwarded and forwarded host values never select account authority, limiter identity or expected origin"
    // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock"
    // Faults: duplicates or invalid requests consuming slots; parallel
    // registrations overshooting the limit; the window counted at its end.
    const f = await accountFixture(t);
    const address = "198.51.100.60";
    const startedAt = f.clock.time;
    for (let index = 0; index < 3; index += 1)
      assert.equal(
        (await register(f, `slot-${index}@example.test`, { address })).status,
        201,
      );
    assert.equal(
      (await register(f, "slot-0@example.test", { address })).status,
      409,
    );
    assert.equal((await register(f, "no-at-sign", { address })).status, 400);
    assert.equal(
      (await register(f, "slot-3@example.test", { address })).status,
      201,
    );
    const parallel = await Promise.all(
      ["slot-4", "slot-5"].map((name) =>
        register(f, `${name}@example.test`, { address }),
      ),
    );
    assert.deepEqual(
      parallel.map((response) => response.status).sort(),
      [201, 429],
      "the fifth registration's reservation refuses the sixth",
    );
    assertAccountLimited(
      await register(f, "slot-6@example.test", { address }),
      "sixth account within the hour",
    );
    // D-110: the limiter keys on the canonical connecting address, whatever
    // spelling it arrives in and whatever forwarding chain the caller adds.
    assertAccountLimited(
      await register(f, "slot-6@example.test", {
        address: "::ffff:198.51.100.60",
        forwarded: {
          "X-Forwarded-For": "203.0.113.9",
          "X-Real-IP": "203.0.113.10",
          Forwarded: "for=203.0.113.11",
        },
      }),
      "an equivalent spelling with a chosen forwarding chain",
    );
    assert.equal(accountCount(f), 2 + 5);
    assert.equal(
      (
        await register(f, "elsewhere@example.test", {
          address: "198.51.100.61",
        })
      ).status,
      201,
    );
    await withFullGate(async () => {
      assertLimited(
        await register(f, "busy@example.test", { address: "198.51.100.62" }),
        "a registration while password checking is busy",
      );
    });
    f.clock.time = startedAt + 60 * minute - 1;
    assertAccountLimited(
      await register(f, "slot-7@example.test", { address }),
      "one millisecond before the hour ends",
    );
    f.clock.time = startedAt + 60 * minute;
    assert.equal(
      (await register(f, "slot-8@example.test", { address })).status,
      201,
    );
  },
);

test(
  "a disconnected login keeps its reservation until its password work completes and still counts",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-attempt-limits
    // decision: D-102 "Every refusal by a limit, or by the busy check of passwords, reads „Za dużo prób. Spróbuj ponownie za kilka minut.”, but for a registration that the account limit of its client address refuses, which reads „Z tej sieci założono już kilka kont. Spróbuj ponownie za godzinę.”."
    // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock"
    // Faults: releasing the reservation when the client disconnects, and
    // dropping the outcome of work whose client has gone.
    const f = await accountFixture(t);
    assert.equal(
      (await register(f, "drop@example.test", { address: "198.51.100.70" }))
        .status,
      201,
    );
    for (let attempt = 1; attempt <= 4; attempt += 1)
      assertLoginRefused(
        await login(f, "drop@example.test", `${password}!`),
        `failure ${attempt}`,
      );
    await waitFor(async () => (await f.connections()) === 0, "idle server");
    const abandoned = request({
      hostname: "127.0.0.1",
      port: f.to,
      path: "/api/session",
      method: "POST",
      agent: false,
      headers: {
        "X-Forwarded-Proto": "https",
        "CF-Connecting-IP": "198.51.100.10",
        Origin: origin,
        "Content-Type": "application/json",
      },
    });
    abandoned.on("error", () => {});
    // The attempt's password work waits until the test lets it finish, so it
    // outlives the disconnect however fast the check is.
    const realVerify = argon2.verify;
    let letVerifyFinish;
    const mayFinish = new Promise((resolve) => {
      letVerifyFinish = resolve;
    });
    argon2.verify = (...parameters) =>
      mayFinish.then(() => realVerify.apply(argon2, parameters));
    t.after(() => {
      argon2.verify = realVerify;
      letVerifyFinish();
    });
    const read = nextAccountRead(f, "fifth attempt read its account");
    abandoned.end(
      JSON.stringify({ email: "drop@example.test", password: `${password}!` }),
    );
    try {
      await read;
    } finally {
      abandoned.destroy();
    }
    await waitFor(async () => (await f.connections()) === 0, "disconnect seen");
    assert.equal(
      f.policy.inFlight,
      1,
      "the disconnected attempt stays unsettled while its password work runs",
    );
    assertLimited(
      await login(f, "drop@example.test", password),
      "the disconnected attempt still holds its reservation",
    );
    letVerifyFinish();
    await waitFor(() => f.policy.inFlight === 0, "abandoned work completed");
    assertLimited(
      await login(f, "drop@example.test", password),
      "the abandoned failure counted as the fifth and locked the address",
    );
    f.clock.time += 15 * minute;
    assert.equal((await login(f, "drop@example.test", password)).status, 200);
  },
);

test(
  "full limiter tables refuse newcomers without evicting a live restriction",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-attempt-tracking
    // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock"
    // Faults: evicting the oldest key, or admitting an untracked newcomer.
    const f = await accountFixture(t, { keyCapacity: 2 });
    const address = "198.51.100.80";
    assert.equal(
      (await register(f, "kept@example.test", { address })).status,
      201,
    );
    for (let attempt = 1; attempt <= 5; attempt += 1)
      assertLoginRefused(
        await login(f, "kept@example.test", `${password}!`, { address }),
        `failure ${attempt}`,
      );
    assertLoginRefused(
      await login(f, "second-key@example.test", password, {
        address: "198.51.100.81",
      }),
      "the second tracked email and address",
    );
    assertLimited(
      await login(f, "newcomer@example.test", password, { address }),
      "a third email key is refused while two are live",
    );
    assertLimited(
      await login(f, "kept@example.test", password, { address }),
      "the live lock was not evicted",
    );
    assertLimited(
      await login(f, "second-key@example.test", password, {
        address: "198.51.100.82",
      }),
      "a third address key is refused while two are live",
    );
    f.clock.time += 60 * minute;
    assertLoginRefused(
      await login(f, "newcomer@example.test", password, {
        address: "198.51.100.82",
      }),
      "expired entries release their capacity",
    );
    assert.equal(
      (await login(f, "kept@example.test", password, { address })).status,
      200,
    );
  },
);

// Clearing an address's attempts after a password reset (D-102). These cases
// drive the policy with an explicit clock.
function clockedPolicy(options = {}) {
  const clock = { time: 1_000_000 };
  return {
    clock,
    policy: new AccountPolicy({ now: () => clock.time, ...options }),
  };
}

function failLogin(policy, email, address) {
  const ticket = policy.admitLogin(email, address);
  assert.ok(ticket, `${email} from ${address} is admitted`);
  ticket.fail();
}

test("the password rules of a new password are those of registration, with the same problems", () => {
  // decision: D-98 "Registration's repeated password and the repeated new password of a password reset equal the password exactly, a new password keeps to these rules with registration's sentences"
  // decision: D-99 "The account server normalizes email with ECMAScript trim and lowercase, stores the normalized address uniquely, and accepts its form when exactly one `@` has nonempty text on both sides"
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database"
  const long = "p".repeat(12);
  assert.deepEqual(
    checkNewPassword({ password: long, passwordConfirmation: long }),
    {
      ok: true,
      password: long,
    },
  );
  assert.deepEqual(
    checkNewPassword({
      password: "p".repeat(11),
      passwordConfirmation: "p".repeat(11),
    }),
    { ok: false, problem: "invalid-password" },
  );
  assert.deepEqual(
    checkNewPassword({ password: long, passwordConfirmation: `${long}x` }),
    { ok: false, problem: "password-mismatch" },
  );
  assert.deepEqual(
    checkRegistration({
      email: " A@B ",
      password: long,
      passwordConfirmation: `${long}x`,
    }),
    { ok: false, problem: "password-mismatch" },
  );
  assert.deepEqual(
    checkRegistration({
      email: "nobody",
      password: "short",
      passwordConfirmation: "short",
    }),
    { ok: false, problem: "invalid-email" },
  );
  assert.deepEqual(
    checkRegistration({
      email: " A@B ",
      password: long,
      passwordConfirmation: long,
    }),
    { ok: true, email: "a@b", password: long },
  );
});

test("a locked address admits a login after its attempts are cleared, and failures before the lock are forgotten", () => {
  // invariant: account-attempt-limits
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database"
  // Faults: a clear that leaves the lock or the failures; a lock lifted for
  // every address.
  const { clock, policy } = clockedPolicy();
  for (let attempt = 0; attempt < 5; attempt += 1)
    failLogin(policy, "locked@example.test", `198.51.100.${attempt}`);
  failLogin(policy, "other@example.test", "198.51.100.9");
  clock.time += minute;
  assert.equal(policy.admitLogin("locked@example.test", "198.51.100.77"), null);
  policy.clearEmailAttempts("locked@example.test");
  const ticket = policy.admitLogin("locked@example.test", "198.51.100.77");
  assert.ok(ticket, "the cleared address is admitted inside the old lock");
  ticket.release();
  for (let attempt = 0; attempt < 4; attempt += 1)
    failLogin(policy, "locked@example.test", "198.51.100.78");
  const last = policy.admitLogin("locked@example.test", "198.51.100.78");
  assert.ok(last, "four failures after the clear do not lock");
  last.fail();
  assert.equal(
    policy.admitLogin("locked@example.test", "198.51.100.79"),
    null,
    "five new failures lock again",
  );
  failLogin(policy, "other@example.test", "198.51.100.9");
  assert.equal(policy.inFlight, 0);
});

test("clearing an address's attempts leaves its client address's failures counting", () => {
  // invariant: account-attempt-limits
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database"
  // Faults: a clear that empties the client-address entries too.
  const { policy } = clockedPolicy();
  const address = "198.51.100.20";
  for (let attempt = 0; attempt < 5; attempt += 1)
    failLogin(policy, "locked@example.test", address);
  for (let other = 0; other < 3; other += 1)
    for (let attempt = 0; attempt < 4; attempt += 1)
      failLogin(policy, `other-${other}@example.test`, address);
  // 5 + 4 + 4 + 4 = 17 so far; three more reach twenty.
  for (let attempt = 0; attempt < 3; attempt += 1)
    failLogin(policy, `more-${attempt}@example.test`, address);
  assert.equal(policy.admitLogin("fresh@example.test", address), null);
  policy.clearEmailAttempts("locked@example.test");
  assert.equal(
    policy.admitLogin("locked@example.test", address),
    null,
    "the client address is still at its limit",
  );
  const elsewhere = policy.admitLogin("locked@example.test", "198.51.100.21");
  assert.ok(elsewhere, "the cleared address is admitted from another client");
  elsewhere.release();
});

test("a login in progress at a clear keeps its reservation and settles once on the same entry", () => {
  // invariant: account-attempt-limits
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database, and each admitted attempt is settled once"
  // Faults: a clear that drops the entry, resets the reservation or lets a
  // settlement count twice.
  const { policy } = clockedPolicy();
  const email = "busy@example.test";
  const address = "198.51.100.30";
  for (let attempt = 0; attempt < 3; attempt += 1)
    failLogin(policy, email, `198.51.100.${35 + attempt}`);
  const running = policy.admitLogin(email, address);
  assert.ok(running);
  assert.equal(policy.inFlight, 1);
  policy.clearEmailAttempts(email);
  assert.equal(policy.inFlight, 1, "the clear does not settle the login");
  for (let attempt = 0; attempt < 4; attempt += 1)
    failLogin(policy, email, `198.51.100.${40 + attempt}`);
  assert.equal(
    policy.admitLogin(email, "198.51.100.50"),
    null,
    "four failures and the reservation of the login in progress are five",
  );
  running.fail();
  running.fail();
  running.succeed();
  assert.equal(policy.inFlight, 0, "settled once");
  assert.equal(
    policy.admitLogin(email, "198.51.100.51"),
    null,
    "its failure counts after the clear: five failures lock the address",
  );
});

// Admits and fails logins of one address from one client until it refuses.
function failsUntilRefused(policy, email, address) {
  let admitted = 0;
  for (;;) {
    const ticket = policy.admitLogin(email, address);
    if (!ticket) return admitted;
    ticket.fail();
    admitted += 1;
  }
}

test("a login in progress at a clear that is released leaves the failures made after the clear counting", () => {
  // invariant: account-attempt-limits
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database, and each admitted attempt is settled once"
  // Faults: a clear that installs a new entry and copies the reservation, so
  // that the old ticket's release lands on an entry nobody reads.
  const { policy } = clockedPolicy();
  const email = "released@example.test";
  const running = policy.admitLogin(email, "198.51.100.60");
  assert.ok(running);
  policy.clearEmailAttempts(email);
  failLogin(policy, email, "198.51.100.61");
  running.release();
  running.release();
  assert.equal(policy.inFlight, 0, "settled once");
  assert.equal(
    failsUntilRefused(policy, email, "198.51.100.62"),
    4,
    "one failure after the clear, then four more admissions up to the limit of five",
  );
});

test("a login in progress at a clear leaves no reservation behind once it has failed", () => {
  // invariant: account-attempt-limits
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database"
  // Faults: a clear that installs a new entry and copies the reservation, so
  // that the reservation is never settled and counts for ever.
  const { clock, policy } = clockedPolicy();
  const email = "failed@example.test";
  const running = policy.admitLogin(email, "198.51.100.70");
  assert.ok(running);
  policy.clearEmailAttempts(email);
  running.fail();
  clock.time += 16 * minute;
  const held = [];
  for (let ticket = policy.admitLogin(email, "198.51.100.71"); ticket;) {
    held.push(ticket);
    ticket = policy.admitLogin(email, "198.51.100.71");
  }
  assert.equal(held.length, 5, "no reservation outlives the settled login");
  for (const ticket of held) ticket.release();
  assert.equal(policy.inFlight, 0);
});

test("clearing an unknown address changes nothing and a clear frees a locked place without touching others", () => {
  // invariant: account-attempt-tracking
  // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock, independently of HTTP, password hashing and the database"
  // Faults: a clear that fills a place for an address with no entry, or that
  // disturbs another live entry of a full table.
  const { policy } = clockedPolicy({ keyCapacity: 2 });
  for (let attempt = 0; attempt < 5; attempt += 1) {
    failLogin(policy, "one@example.test", "198.51.100.60");
    failLogin(policy, "two@example.test", "198.51.100.70");
  }
  policy.clearEmailAttempts("nobody@example.test");
  assert.equal(
    policy.admitLogin("three@example.test", "198.51.100.60"),
    null,
    "a full table of live entries still refuses a newcomer",
  );
  assert.equal(policy.admitLogin("two@example.test", "198.51.100.60"), null);
  policy.clearEmailAttempts("one@example.test");
  const ticket = policy.admitLogin("three@example.test", "198.51.100.60");
  assert.ok(ticket, "the cleared address no longer holds its place");
  ticket.release();
  assert.equal(
    policy.admitLogin("two@example.test", "198.51.100.70"),
    null,
    "another address keeps its lock",
  );
});

// Blocking by the operator (D-137). The message is the one D-139 gives.
const blockedMessage = "To konto jest zablokowane.";

test(
  "no session of a blocked account authorizes lookup or logout, in any browser, also after unblocking",
  { timeout: 20000 },
  async (t) => {
    // invariant: blocked-account-access
    // invariant: player-server-session
    // invariant: unblock-restores-no-session
    // Faults: blocking that leaves the account's sessions stored; authorization
    // that ignores the account's state; unblocking that revives removed sessions.
    const f = await accountFixture(t);
    const email = "blocked-browsers@example.test";
    const created = await register(f, email, { address: "198.51.100.90" });
    assert.equal(created.status, 201, "precondition: registered");
    const first = issuedSession(created, "first browser");
    const second = issuedSession(
      await login(f, email, password, { address: "198.51.100.91" }),
      "second browser",
    );
    const other = seed(f, "blocked-other", f.second);
    for (const cookie of [first.cookie, second.cookie])
      assert.equal((await readAccount(f, cookie)).status, 200, "precondition");

    assert.equal(f.runtime.database.blockAccount(email).outcome, "blocked");
    for (const [label, session] of [
      ["first browser", first],
      ["second browser", second],
    ]) {
      assert.equal(storedRow(f, session.id), undefined, `${label}: removed`);
      assertRefusal(
        await readAccount(f, session.cookie),
        401,
        `${label} lookup`,
      );
      assertRefusal(await logout(f, session.cookie), 401, `${label} logout`);
    }
    assert.deepEqual(JSON.parse((await readAccount(f, other)).body), {
      id: f.second.id,
      email: "second@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });

    // A session row of the blocked account stored past the write guard, as by
    // a read that loaded its session just before the block committed.
    const account = storedAccount(f, email);
    f.inspection
      .prepare("INSERT INTO sessions VALUES (?, ?, ?, ?)")
      .run(
        "blocked-late",
        account.id,
        sessionData(account, Date.now() + 86_400_000),
        Date.now() + 86_400_000,
      );
    const late = signedCookie("blocked-late", f.keys[0]);
    assertRefusal(await readAccount(f, late), 401, "a row past the guard");
    assertRefusal(
      await logout(f, late),
      401,
      "logout with a row past the guard",
    );
    f.inspection
      .prepare("DELETE FROM sessions WHERE id = 'blocked-late'")
      .run();

    assert.equal(f.runtime.database.unblockAccount(email).outcome, "unblocked");
    for (const [label, session] of [
      ["first browser", first],
      ["second browser", second],
    ]) {
      assertRefusal(
        await readAccount(f, session.cookie),
        401,
        `${label} after unblocking`,
      );
      assert.equal(
        storedRow(f, session.id),
        undefined,
        `${label}: not revived`,
      );
    }
    const again = await login(f, email, password, { address: "198.51.100.92" });
    assert.equal(again.status, 200, "the unblocked account signs in anew");
    assert.equal(
      (await readAccount(f, issuedSession(again, "new login").cookie)).status,
      200,
    );
  },
);

test(
  "a blocked account's correct password gets its own refusal and no session, a wrong one the common message, and only the wrong one counts",
  { timeout: 30000 },
  async (t) => {
    // invariant: blocked-account-access
    // decision: D-100 "A credential login with an unknown address or a wrong password shows „Nieprawidłowy adres e-mail lub hasło.” without distinguishing the two"
    // decision: D-139 "A login of a blocked account with the correct password is refused with „To konto jest zablokowane.”, status 403 and the code `account-blocked`, and no session, while a wrong password of a blocked account gets the login message of D-100"
    // decision: D-139 "That refusal is neither a failed nor a successful login for the attempt limits of D-102: it adds no failure and clears none, and an address locked by failures refuses it as it refuses every login"
    // decision: D-116 "Account policy normalizes and checks credentials and reserves, settles and bounds attempt admission against a supplied clock"
    // Faults: a blocked login signed in, or answered with the common message;
    // the block revealed before the password is checked; a blocked login
    // counted as a failure (it would lock the address) or as a success (it
    // would clear the address's failures).
    const f = await accountFixture(t);
    const email = "blocked-login@example.test";
    assert.equal(
      (await register(f, email, { address: "198.51.100.93" })).status,
      201,
    );
    assert.equal(f.runtime.database.blockAccount(email).outcome, "blocked");
    const right = () => login(f, email, password);
    const wrong = () => login(f, email, `${password}!`);

    const refused = await right();
    assertMessage(refused, 403, blockedMessage, "correct password");
    assert.equal(JSON.parse(refused.body).code, "account-blocked");
    assert.ok(!("id" in JSON.parse(refused.body)), "no account");
    assert.equal(sessionCount(f), 0, "no session is stored");
    assertLoginRefused(await wrong(), "a wrong password of a blocked account");

    // D-102: five failures lock the address. Four wrong passwords, then five
    // blocked logins: none of them locks, and none clears the four.
    for (let attempt = 2; attempt <= 4; attempt += 1)
      assertLoginRefused(await wrong(), `failure ${attempt}`);
    for (let attempt = 1; attempt <= 5; attempt += 1)
      assertMessage(await right(), 403, blockedMessage, `blocked ${attempt}`);
    assertLoginRefused(await wrong(), "the fifth failure");
    assertLimited(await right(), "the locked address refuses before the block");
    assert.equal(sessionCount(f), 0);

    f.clock.time += 15 * minute;
    assert.equal(f.runtime.database.unblockAccount(email).outcome, "unblocked");
    const signedIn = await right();
    assert.equal(signedIn.status, 200, "unblocked, the password signs in");
    issuedSession(signedIn, "after unblocking");
  },
);

test(
  "a block committed while the password is checked refuses that login as blocked and clears no failure",
  { timeout: 30000 },
  async (t) => {
    // decision: D-139 "A login of a blocked account with the correct password is refused with „To konto jest zablokowane.”, status 403 and the code `account-blocked`, and no session"
    // decision: D-139 "That refusal is neither a failed nor a successful login for the attempt limits of D-102: it adds no failure and clears none"
    // Faults: the login deciding on the account it read before the password
    // check, so that it answers 503 and its success clears the four failures.
    const f = await accountFixture(t);
    const email = "blocked-during@example.test";
    assert.equal(
      (await register(f, email, { address: "198.51.100.94" })).status,
      201,
    );
    for (let attempt = 1; attempt <= 4; attempt += 1)
      assertLoginRefused(
        await login(f, email, `${password}!`),
        `failure ${attempt}`,
      );
    const read = nextAccountRead(f, "login read its account");
    const pending = login(f, email, password);
    await read;
    assert.equal(f.runtime.database.blockAccount(email).outcome, "blocked");
    assertMessage(await pending, 403, blockedMessage, "blocked meanwhile");
    assert.equal(sessionCount(f), 0, "no session is stored");
    assertLoginRefused(await login(f, email, `${password}!`), "fifth failure");
    assertLimited(await login(f, email, password), "the four still counted");
  },
);

// A reset committed directly on the database, as a reset request does in one
// transaction: the link is recorded, then the password hash replaced and every
// session of the account deleted.
function resetDirectly(f, email, passwordHash) {
  const tokenDigest = createHash("sha256")
    .update(randomBytes(16))
    .digest("base64url");
  const issued = f.runtime.database.issueLink(
    {
      accountId: storedAccount(f, email).id,
      purpose: "password-reset",
      tokenDigest,
      lifetimeMs: 60 * minute,
    },
    { windowMs: 60 * minute, total: 30, perAccount: 3 },
  );
  assert.equal(issued, "issued", "precondition: a reset link is recorded");
  assert.equal(
    f.runtime.database.resetPassword(tokenDigest, passwordHash).outcome,
    "reset",
  );
}

test(
  "a password replaced while the old password is checked refuses that login, stores no session and clears no failure",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-ends-sessions
    // decision: D-100 "A credential login with an unknown address or a wrong password shows „Nieprawidłowy adres e-mail lub hasło.” without distinguishing the two, and so does, whatever the account's block, a login with the password that was right when it was checked and that a password reset replaced meanwhile, which is neither a failed nor a successful login for the attempt limits of D-102"
    // Faults: a login deciding on the account it read before the password
    // check, so that it answers 503 or stores a session of the old password;
    // a refusal counted as a failure or as a success.
    const f = await accountFixture(t);
    const email = "replaced-during@example.test";
    assert.equal(
      (await register(f, email, { address: "198.51.100.95" })).status,
      201,
    );
    const replacement = await hashPassword("a password set by the reset");
    for (let attempt = 1; attempt <= 4; attempt += 1)
      assertLoginRefused(
        await login(f, email, `${password}!`),
        `failure ${attempt}`,
      );
    assert.equal(sessionCount(f), 1, "precondition: the registration's own");
    const read = nextAccountRead(f, "login read its account");
    const pending = login(f, email, password);
    await read;
    resetDirectly(f, email, replacement);
    assertLoginRefused(await pending, "replaced meanwhile");
    assert.equal(sessionCount(f), 0, "no session is stored");
    assertLoginRefused(await login(f, email, `${password}!`), "fifth failure");
    assertLimited(await login(f, email, password), "the four still counted");
  },
);

test(
  "a password replaced while a registration waits on its message leaves no session, and the cookie it got is refused",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-ends-sessions
    // Fault: a second store, made when the response ends, that writes without
    // the guard; the login case commits before either store and cannot see it.
    const f = await accountFixture(t);
    const email = "replaced-waiting@example.test";
    f.mailer.outcome = "hold";
    const settled = register(f, email, { address: "198.51.100.96" }).then(
      (response) => response,
      (error) => error,
    );
    const replacement = await hashPassword("a password set by the reset");
    try {
      await waitFor(() => f.mailer.held.length === 1, "message handed on");
      assert.equal(sessionCount(f), 1, "precondition: the first store");
      resetDirectly(f, email, replacement);
      assert.equal(sessionCount(f), 0, "the reset deleted it");
    } finally {
      for (const answer of f.mailer.held) answer("sent");
    }
    const response = await settled;
    assert.equal(response.status, 201, "the registration still answers");
    assert.equal(sessionCount(f), 0, "the second store put nothing back");
    const { cookie } = issuedSession(response, "registration");
    assertRefusal(await readAccount(f, cookie), 401, "its cookie");
  },
);

// The session write that ends a registration's response, refused while the
// registration waits on its message. A block is meant to stop the account's
// sessions (D-137), so its refusal leaves no failure line; a refusal for any
// other cause is a failure and keeps its line (D-353).
/** Starts a registration whose message is held and returns once the message
 * is handed on, so the account's first session is stored and its link
 * recorded; `settled` is the registration's answer, still to come. */
async function startWaitingRegistration(f, email, address) {
  f.mailer.held.length = 0;
  f.mailer.outcome = "hold";
  const settled = register(f, email, { address }).then(
    (response) => response,
    (error) => error,
  );
  await waitFor(() => f.mailer.held.length === 1, "message handed on");
  assert.equal(sessionCount(f), 1, "precondition: the first store");
  return { settled };
}

/** Answers the held message and returns the registration's response and the
 * lines of failure the server has written once the response has ended. */
async function endWaitingRegistration(f, { settled }, logged) {
  for (const answer of f.mailer.held.splice(0)) answer("sent");
  const response = await settled;
  // The library reports a failed write in the turn after its response; a later
  // request is answered after that turn.
  await f.send("/api/account", { headers: proxyHeaders });
  return { response, lines: failureLines(logged) };
}

test(
  "a block committed while a registration waits on its message leaves no line of failure, and the answer stays 201",
  { timeout: 30000 },
  async (t) => {
    // invariant: blocked-account-access
    // decision: D-353 "A browser that breaks off sending the body of a request is an expected refusal, like a body that is too large or broken, and the session write that the library makes as a response ends, refused because the account was blocked while the request was in progress, as while a registration waits on its message, is the intended effect of the block; neither leaves a failure line"
    // Fault: the refusal of the session write that the block intends logged
    // as a failure of the session, a false alarm for whoever reads the log
    // for failures (D-353).
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const email = "blocked-waiting@example.test";
    const waiting = await startWaitingRegistration(f, email, "198.51.100.97");
    try {
      assert.equal(f.runtime.database.blockAccount(email).outcome, "blocked");
      assert.equal(sessionCount(f), 0, "the block deleted it");
    } finally {
      for (const answer of f.mailer.held.splice(0)) answer("sent");
    }
    const { response, lines } = await endWaitingRegistration(
      f,
      waiting,
      logged,
    );
    assert.equal(response.status, 201, "the registration still answers");
    assert.equal(sessionCount(f), 0, "nothing is stored for the blocked");
    assert.deepEqual(lines, [], "no failure line for the block's refusal");
    const { cookie } = issuedSession(response, "registration");
    assertRefusal(await readAccount(f, cookie), 401, "its cookie");
  },
);

test(
  "a session write at the end of a registration refused for another cause than a block leaves its line of failure",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-ends-sessions
    // decision: D-353 "A session write that fails for any other reason stays a failure"
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    // Fault: the block's exemption made too wide, so that a password replaced
    // meanwhile or a failing database hides a failure of the session (D-353).
    const f = await accountFixture(t);
    const logged = captureLog(t);

    // The password replaced while the message is on its way.
    const reset = "replaced-waiting-line@example.test";
    const replaced = await startWaitingRegistration(f, reset, "198.51.100.98");
    resetDirectly(f, reset, await hashPassword("a password set by the reset"));
    const afterReset = await endWaitingRegistration(f, replaced, logged);
    assert.equal(afterReset.response.status, 201, "still answers");
    assert.equal(sessionCount(f), 0, "the reset's refusal stores nothing");
    assert.deepEqual(afterReset.lines, [
      {
        failure: "session",
        kind: "Error",
        code: "none",
        place: "app.sessions",
        accountId: storedAccount(f, reset).id,
      },
    ]);

    // The database refusing the write, as a trigger does.
    logged.length = 0;
    const failing = "database-fault-waiting@example.test";
    const faulted = await startWaitingRegistration(f, failing, "198.51.100.99");
    f.inspection.exec(`
      CREATE TRIGGER refuse_end_write BEFORE UPDATE ON sessions
      BEGIN SELECT RAISE(ABORT, 'synthetic ${failing}'); END;
    `);
    const afterFault = await endWaitingRegistration(f, faulted, logged);
    assert.equal(afterFault.response.status, 201, "still answers");
    assert.deepEqual(afterFault.lines, [
      {
        failure: "session",
        kind: "Error",
        code: "ERR_SQLITE_ERROR",
        errcode: 1811,
        place: "app.sessions",
        accountId: storedAccount(f, failing).id,
      },
    ]);
    assertPlainLines(logged, [`synthetic ${failing}`, failing]);
  },
);

// Email confirmation. The routes, bodies, the one refusal of a link and the
// link's form come from D-156; its 24 hours from D-155; the limits from D-105.
const invalidLink = {
  code: "invalid-link",
  error: "Odnośnik jest nieważny albo wygasł.",
};
const day = 24 * 60 * minute;

function confirm(f, fields, options = {}) {
  return post(f, "/api/email-confirmation", fields, options);
}

// A client address no other request of the run has used, so that the limit of
// message requests of one address (D-223) stays out of a case about another rule.
let messageAddresses = 0;
function freshAddress() {
  messageAddresses += 1;
  return `10.20.${Math.floor(messageAddresses / 250)}.${(messageAddresses % 250) + 1}`;
}

function resend(f, cookie, fields = {}, options = {}) {
  return post(f, "/api/email-confirmation-message", fields, {
    address: freshAddress(),
    ...options,
    cookie,
  });
}

// The configured public origin, `/#confirm-email=` and 43 base64url
// characters, alone on a line of the message.
function tokenOf(message) {
  assert.ok(message, "a message was handed on");
  const link =
    /^https:\/\/game\.example\.test:8443\/#confirm-email=([A-Za-z0-9_-]{43})$/m.exec(
      message.text,
    );
  assert.ok(link, "the message holds the link on a line of its own");
  return link[1];
}

const lastToken = (f) => tokenOf(f.mailer.messages.at(-1));

function linkCount(f, accountId) {
  return accountId === undefined
    ? f.inspection.prepare("SELECT count(*) AS n FROM emailed_links").get().n
    : f.inspection
        .prepare("SELECT count(*) AS n FROM emailed_links WHERE account_id = ?")
        .get(accountId).n;
}

function confirmedAt(f, email) {
  return f.inspection
    .prepare("SELECT email_confirmed_at AS at FROM accounts WHERE email = ?")
    .get(email).at;
}

function outcomeOf(response, status, label) {
  assert.equal(response.status, status, label);
  assert.match(response.headers["content-type"], /^application\/json/, label);
  assert.equal(response.headers["cache-control"], "no-store", label);
  return JSON.parse(response.body).confirmationMessage;
}

function assertInvalidLink(response, label) {
  assert.equal(response.status, 400, label);
  assert.match(response.headers["content-type"], /^application\/json/, label);
  assert.equal(response.headers["cache-control"], "no-store", label);
  assert.deepEqual(JSON.parse(response.body), invalidLink, label);
}

function assertInvalidRequest(response, label) {
  assert.equal(response.status, 400, label);
  assert.equal(JSON.parse(response.body).code, "invalid-request", label);
}

// Another connection to the same file, as the operator's block command opens.
function asOwner(f, action) {
  const owner = new AccountDatabase(f.path);
  try {
    return action(owner);
  } finally {
    owner.close();
  }
}

// Messages recorded directly, as earlier sendings within the hour would be.
function recordMessages(f, accountId, count) {
  const insert = f.inspection.prepare(`
    INSERT INTO emailed_links
      (token_digest, account_id, purpose, created_at, expires_at, spent)
    VALUES (?, ?, 'email-confirmation', ?, ?, 1)
  `);
  const now = Date.now();
  for (let index = 0; index < count; index += 1)
    insert.run(
      randomBytes(32).toString("base64url"),
      accountId,
      now,
      now + day,
    );
}

test(
  "registration answers 201 with its message's outcome in every case and the player stays signed in",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-message-limits
    // invariant: email-verification-nonblocking
    // decision: D-105 "Above either limit no message is sent and the player is told to try later, by the sentence of D-157 for a confirmation message"
    // decision: D-155 "A link of an email confirmation message works for 24 hours"
    // decision: D-155 "Recording a new link for an account, which comes before its message is handed to the mail service"
    // decision: D-156 "The link of a confirmation message is the configured public origin followed by `/#confirm-email=<token>`, its token 32 random bytes written in base64url"
    // decision: D-202 "Anyone can create a player account and start playing without approval"
    // Faults: waiting on a silent mailer without bound; a failed, broken or
    // limited sending reported as sent or failing the registration; a message
    // handed on whose link was never recorded.
    const f = await accountFixture(t, { sendingDeadline: 300 });
    const cases = [
      ["sent", "sent", "sent@example.test"],
      ["failed", "failed", "failed@example.test"],
      ["reject", "failed", "broken@example.test"],
      ["never", "failed", "silent@example.test"],
    ];
    for (const [index, [behaviour, expected, email]] of cases.entries()) {
      f.mailer.outcome = behaviour;
      const handed = f.mailer.messages.length;
      const created = await register(f, email, {
        address: `198.51.100.${100 + index}`,
      });
      assert.equal(outcomeOf(created, 201, behaviour), expected, behaviour);
      const stored = storedAccount(f, email);
      assert.deepEqual(
        JSON.parse(created.body),
        {
          id: stored.id,
          email,
          emailConfirmed: false,
          previousSaveAllowed: false,
          confirmationMessage: expected,
        },
        behaviour,
      );
      const session = issuedSession(created, behaviour);
      assert.equal(
        storedRow(f, session.id)?.account_id,
        stored.id,
        `${behaviour}: signed in`,
      );
      assert.equal(
        f.mailer.messages.length,
        handed + 1,
        `${behaviour}: handed on`,
      );
      assert.equal(
        f.mailer.messages.at(-1).to,
        email,
        `${behaviour}: own address`,
      );
      tokenOf(f.mailer.messages.at(-1));
      const links = f.inspection
        .prepare(
          "SELECT purpose, created_at, expires_at FROM emailed_links WHERE account_id = ?",
        )
        .all(stored.id);
      assert.equal(links.length, 1, `${behaviour}: its link is recorded`);
      assert.equal(links[0].purpose, "email-confirmation");
      assert.equal(links[0].expires_at - links[0].created_at, day, "24 hours");
    }

    f.mailer.outcome = "sent";
    const handed = f.mailer.messages.length;
    f.inspection.exec(`
      CREATE TRIGGER refuse_link BEFORE INSERT ON emailed_links
      BEGIN SELECT RAISE(ABORT, 'synthetic link refusal'); END;
    `);
    const unrecorded = await register(f, "unrecorded@example.test", {
      address: "198.51.100.110",
    });
    assert.equal(outcomeOf(unrecorded, 201, "issue throws"), "failed");
    issuedSession(unrecorded, "issue throws");
    assert.doesNotMatch(unrecorded.body, /synthetic|trigger|sqlite/i);
    assert.equal(f.mailer.messages.length, handed, "no link, no message");
    f.inspection.exec("DROP TRIGGER refuse_link");

    // D-105: 30 messages within the hour in total.
    recordMessages(f, f.second.id, 30 - linkCount(f));
    const limited = await register(f, "limited@example.test", {
      address: "198.51.100.111",
    });
    assert.equal(outcomeOf(limited, 201, "limited"), "limited");
    issuedSession(limited, "limited");
    assert.equal(f.mailer.messages.length, handed, "nothing handed on");
    assert.equal(linkCount(f, storedAccount(f, "limited@example.test").id), 0);
  },
);

test(
  "a refused registration or one whose session is not stored hands no message on and records no link",
  { timeout: 20000 },
  async (t) => {
    // Faults: sending before the registration is accepted or before its
    // session is stored.
    const f = await accountFixture(t);
    assert.equal((await register(f, "no-at-sign")).status, 400);
    assert.equal((await register(f, "FIRST@example.test")).status, 409);
    await withFullGate(async () =>
      assertLimited(await register(f, "gate@example.test"), "full gate"),
    );
    f.inspection.exec(`
      CREATE TRIGGER refuse_session BEFORE INSERT ON sessions
      BEGIN SELECT RAISE(ABORT, 'synthetic session refusal'); END;
    `);
    const unsaved = await register(f, "unsaved@example.test");
    assert.ok(unsaved.status >= 500, "an unstored session is a failure");
    assert.ok(!("confirmationMessage" in JSON.parse(unsaved.body)));
    f.inspection.exec("DROP TRIGGER refuse_session");
    assert.equal(f.mailer.messages.length, 0, "nothing handed on");
    assert.equal(linkCount(f), 0, "no link recorded");
    const control = await register(f, "control@example.test");
    assert.equal(outcomeOf(control, 201, "control"), "sent");
    assert.equal(f.mailer.messages.length, 1);
  },
);

test(
  "only a valid session of an unblocked account asks for a message, and it goes only to that account's own address",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-session-authorization
    // invariant: blocked-account-access
    // decision: D-101 "Expired, removed or invalid sessions authorize nothing"
    // decision: D-157 "Only a signed-in player asks for another confirmation message, and it goes only to the address of that player's own account."
    // Faults: a resend without the session guard; an address or account taken
    // from the request; a blocked account's session still sending; a
    // confirmed account sent another message.
    const f = await accountFixture(t);
    const own = seed(f, "resend-first", f.first);
    for (const [label, cookie] of [
      ["absent", null],
      ["unknown", signedCookie("resend-unknown", f.keys[0])],
      ["foreign key", signedCookie("resend-first", randomBytes(32))],
    ]) {
      const refused = await resend(f, cookie);
      assertRefusal(refused, 401, label);
      assert.equal(JSON.parse(refused.body).code, "unauthenticated", label);
    }
    for (const fields of [
      { email: "second@example.test" },
      { accountId: f.second.id },
      { to: "elsewhere@example.test" },
    ])
      assertInvalidRequest(
        await resend(f, own, fields),
        JSON.stringify(fields),
      );
    assert.equal(f.mailer.messages.length, 0, "nothing handed on");
    assert.equal(linkCount(f), 0, "no link recorded");

    const query = `accountId=${f.second.id}&email=second%40example.test`;
    const sent = await f.send(`/api/email-confirmation-message?${query}`, {
      method: "POST",
      headers: { ...logoutHeaders, Cookie: own, "X-Account-Id": f.second.id },
      body: "{}",
    });
    assert.equal(outcomeOf(sent, 200, "own session"), "sent");
    assert.deepEqual(JSON.parse(sent.body), { confirmationMessage: "sent" });
    assert.deepEqual(
      f.mailer.messages.map((message) => message.to),
      ["first@example.test"],
    );
    assert.equal(linkCount(f, f.first.id), 1);
    assert.equal(linkCount(f, f.second.id), 0);

    const blocked = seed(f, "resend-blocked", f.second);
    assert.equal(
      f.runtime.database.blockAccount("second@example.test").outcome,
      "blocked",
    );
    assertRefusal(
      await resend(f, blocked),
      401,
      "a session deleted by the block",
    );
    // A row of the blocked account past the write guard, as a session read
    // just before the block committed.
    f.inspection
      .prepare("INSERT INTO sessions VALUES (?, ?, ?, ?)")
      .run(
        "resend-late",
        f.second.id,
        sessionData(f.second, Date.now() + day),
        Date.now() + day,
      );
    const late = signedCookie("resend-late", f.keys[0]);
    assertRefusal(await resend(f, late), 401, "a row past the guard");
    f.inspection.prepare("DELETE FROM sessions WHERE id = 'resend-late'").run();
    assert.equal(
      f.runtime.database.unblockAccount("second@example.test").outcome,
      "unblocked",
    );
    assertRefusal(await resend(f, blocked), 401, "after unblocking");
    assert.equal(f.mailer.messages.length, 1, "nothing handed on");
    assert.equal(linkCount(f, f.second.id), 0);

    assert.equal(
      (await confirm(f, { token: lastToken(f) })).status,
      204,
      "precondition: the first account is confirmed",
    );
    const confirmed = await resend(f, own);
    assert.equal(confirmed.status, 409);
    assert.equal(confirmed.headers["cache-control"], "no-store");
    const refusal = JSON.parse(confirmed.body);
    assert.equal(refusal.code, "email-already-confirmed");
    assert.equal(typeof refusal.error, "string");
    assert.equal(f.mailer.messages.length, 1, "nothing handed on");
    assert.equal(linkCount(f, f.first.id), 1, "no link recorded");
  },
);

test(
  "above three messages an hour for an account or thirty in total a resend answers limited and hands nothing on, until the hour has passed",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-message-limits
    // decision: D-105 "Above either limit no message is sent and the player is told to try later, by the sentence of D-157 for a confirmation message"
    // Faults: a limit checked after the message is handed on; limits counted
    // per route or only for sent messages; a limit that never ends.
    const f = await accountFixture(t);
    const own = seed(f, "limit-first", f.first);
    f.mailer.outcome = "failed";
    assert.equal(outcomeOf(await resend(f, own), 200, "first"), "failed");
    f.mailer.outcome = "sent";
    for (const label of ["second", "third"])
      assert.equal(outcomeOf(await resend(f, own), 200, label), "sent");
    assert.equal(outcomeOf(await resend(f, own), 200, "fourth"), "limited");
    assert.equal(f.mailer.messages.length, 3, "the fourth is not handed on");
    assert.equal(linkCount(f, f.first.id), 3, "the fourth is not recorded");

    const other = seed(f, "limit-second", f.second);
    const third = f.runtime.database.createAccount(
      "third@example.test",
      f.runtime.dummyHash,
    );
    const thirdCookie = seed(f, "limit-third", third);
    recordMessages(f, f.first.id, 26);
    assert.equal(outcomeOf(await resend(f, other), 200, "thirtieth"), "sent");
    assert.equal(
      outcomeOf(await resend(f, thirdCookie), 200, "thirty-first"),
      "limited",
    );
    assert.equal(f.mailer.messages.length, 4);

    f.inspection
      .prepare("UPDATE emailed_links SET created_at = ?")
      .run(Date.now() - 60 * minute - 1);
    assert.equal(
      outcomeOf(await resend(f, thirdCookie), 200, "after the hour"),
      "sent",
    );
    assert.equal(
      outcomeOf(await resend(f, own), 200, "the account's own, after the hour"),
      "sent",
    );
    assert.equal(f.mailer.messages.length, 6);
  },
);

// One spelling of the same 32 bytes that is not the canonical one: the last of
// 43 characters carries two unused bits.
function otherSpelling(token) {
  const alphabet =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const last = alphabet.indexOf(token.at(-1));
  return token.slice(0, -1) + alphabet[last | 1];
}

test(
  "a link confirms its own account once, with or without a session, and every malformed, unknown or used token gets the one refusal and changes nothing",
  { timeout: 20000 },
  async (t) => {
    // invariant: email-confirmation-link
    // decision: D-109 "A visitor may create an account or attempt credential login subject to the transport, origin, input and admission guards, and may ask for a password-reset link subject to the transport, origin and input guards; an emailed confirmation link alone, under the transport, origin and input guards, authorizes confirming the address of its own account"
    // decision: D-156 "The server gives one and the same refusal to every token that is malformed, unknown, used, expired, of another kind or of a blocked account"
    // Faults: a link confirming twice; refusals that tell a malformed, unknown
    // and used token apart; a token taken in another spelling; confirming the
    // session's account instead of the link's.
    const f = await accountFixture(t);
    const email = "confirm@example.test";
    const { cookie } = issuedSession(await register(f, email), "registration");
    const token = lastToken(f);
    assert.equal(
      Buffer.from(otherSpelling(token), "base64url").compare(
        Buffer.from(token, "base64url"),
      ),
      0,
      "precondition: the other spelling decodes to the same bytes",
    );
    for (const [label, value] of [
      ["empty", ""],
      ["one character short", token.slice(0, 42)],
      ["one character long", `${token}A`],
      ["padded", `${token}=`],
      ["surrounded by spaces", ` ${token} `],
      ["outside the alphabet", "+".repeat(43)],
      ["another spelling of the same bytes", otherSpelling(token)],
      ["the whole link", `${origin}/#confirm-email=${token}`],
      ["unknown", randomBytes(32).toString("base64url")],
    ])
      assertInvalidLink(await confirm(f, { token: value }), label);
    for (const fields of [
      {},
      { token: 7 },
      { token: null },
      { token: [token] },
      { token, extra: true },
      { token, email },
    ])
      assertInvalidRequest(await confirm(f, fields), JSON.stringify(fields));
    assert.equal(confirmedAt(f, email), null, "nothing confirmed yet");

    const other = seed(f, "confirm-other", f.second);
    const confirmed = await confirm(f, { token }, { cookie: other });
    assert.equal(confirmed.status, 204);
    assert.equal(confirmed.body, "");
    assert.equal(confirmed.headers["cache-control"], "no-store");
    assert.equal(
      JSON.parse((await readAccount(f, cookie)).body).emailConfirmed,
      true,
    );
    assert.equal(
      JSON.parse((await readAccount(f, other)).body).emailConfirmed,
      false,
      "the link's account is confirmed, not the session's",
    );
    const at = confirmedAt(f, email);
    assert.ok(Number.isSafeInteger(at), "the confirmation is stored");
    assertInvalidLink(await confirm(f, { token }), "used");
    assert.equal(confirmedAt(f, email), at, "a refused link changes nothing");
    const signedIn = await login(f, email, password);
    assert.equal(JSON.parse(signedIn.body).emailConfirmed, true);
  },
);

test(
  "a later message's link stops earlier ones, also when its sending failed, and an expired or other-kind link confirms nothing",
  { timeout: 20000 },
  async (t) => {
    // invariant: email-confirmation-link
    // decision: D-155 "Recording a new link for an account, which comes before its message is handed to the mail service, stops in the same transaction every earlier link of the same kind for that account, so a message whose sending then fails leaves no earlier link working"
    // decision: D-156 "The server gives one and the same refusal to every token that is malformed, unknown, used, expired, of another kind or of a blocked account"
    // Faults: earlier links stopped only after a successful sending; a link
    // checked without its expiry or its kind.
    const f = await accountFixture(t);
    const email = "supersede@example.test";
    const { cookie } = issuedSession(await register(f, email), "registration");
    const first = lastToken(f);
    assert.equal(outcomeOf(await resend(f, cookie), 200, "second"), "sent");
    const second = lastToken(f);
    f.mailer.outcome = "failed";
    assert.equal(outcomeOf(await resend(f, cookie), 200, "third"), "failed");
    const third = lastToken(f);
    assertInvalidLink(await confirm(f, { token: first }), "first");
    assertInvalidLink(await confirm(f, { token: second }), "second");

    const account = storedAccount(f, email).id;
    const live = f.inspection
      .prepare(
        "SELECT token_digest AS digest, expires_at AS expiresAt FROM emailed_links WHERE account_id = ? AND spent = 0",
      )
      .all(account);
    assert.equal(live.length, 1, "precondition: one link works");
    const change = (sql, value) =>
      f.inspection.prepare(sql).run(value, live[0].digest);
    change(
      "UPDATE emailed_links SET purpose = ? WHERE token_digest = ?",
      "password-reset",
    );
    assertInvalidLink(await confirm(f, { token: third }), "another kind");
    change(
      "UPDATE emailed_links SET purpose = ? WHERE token_digest = ?",
      "email-confirmation",
    );
    change(
      "UPDATE emailed_links SET expires_at = ? WHERE token_digest = ?",
      Date.now() - 1,
    );
    assertInvalidLink(await confirm(f, { token: third }), "expired");
    change(
      "UPDATE emailed_links SET expires_at = ? WHERE token_digest = ?",
      live[0].expiresAt,
    );
    assert.equal(confirmedAt(f, email), null, "nothing confirmed yet");
    assert.equal((await confirm(f, { token: third })).status, 204);
    assert.ok(confirmedAt(f, email) !== null);
  },
);

test(
  "a block committed through another connection while the message is on its way stops its link for good, and a block just before recording sends nothing",
  { timeout: 20000 },
  async (t) => {
    // invariant: unblock-restores-no-link
    // invariant: email-confirmation-link
    // decision: D-156 "The server gives one and the same refusal to every token that is malformed, unknown, used, expired, of another kind or of a blocked account"
    // decision: D-160 "An emailed link of a blocked account, of an email confirmation or of a password-reset message, changes nothing and leaves the account as it is, and a player who opens such a confirmation link, or sends the form of such a password-reset link, sees „Odnośnik jest nieważny albo wygasł.”"
    // Faults: a link recorded without reading the block in its transaction; a
    // block that leaves a link on its way working; an unblock that revives it;
    // a message handed on for an account already blocked.
    const f = await accountFixture(t);
    const email = "on-its-way@example.test";
    f.mailer.outcome = "hold";
    const settled = register(f, email).then(
      (response) => response,
      (error) => error,
    );
    try {
      await waitFor(() => f.mailer.held.length === 1, "message handed on");
      assert.equal(
        asOwner(f, (owner) => owner.blockAccount(email).outcome),
        "blocked",
      );
    } finally {
      for (const answer of f.mailer.held) answer("sent");
    }
    assert.equal(outcomeOf(await settled, 201, "registration"), "sent");
    const token = lastToken(f);
    assertInvalidLink(await confirm(f, { token }), "blocked");
    assert.equal(
      asOwner(f, (owner) => owner.unblockAccount(email).outcome),
      "unblocked",
    );
    assertInvalidLink(await confirm(f, { token }), "after unblocking");
    assert.equal(confirmedAt(f, email), null);

    f.mailer.outcome = "sent";
    const handed = f.mailer.messages.length;
    let target = "blocked-before@example.test";
    const blocks = [];
    f.hooks.beforeIssue = () =>
      blocks.push(asOwner(f, (owner) => owner.blockAccount(target).outcome));
    const refused = await register(f, target, { address: "198.51.100.120" });
    assert.equal(outcomeOf(refused, 201, "registration"), "failed");
    assert.equal(linkCount(f, storedAccount(f, target).id), 0);
    target = "first@example.test";
    const resent = await resend(f, seed(f, "blocked-before", f.first));
    assertRefusal(resent, 401, "resend");
    assert.equal(JSON.parse(resent.body).code, "unauthenticated");
    f.hooks.beforeIssue = null;
    assert.deepEqual(
      blocks,
      ["blocked", "blocked"],
      "precondition: both blocked",
    );
    assert.equal(linkCount(f, f.first.id), 0);
    assert.equal(f.mailer.messages.length, handed, "nothing handed on");
  },
);

test(
  "no response and no line of the server's log holds a link's token",
  { timeout: 20000 },
  async (t) => {
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // Faults: a token echoed in an answer; the link, the message or an error
    // holding the token written to the log.
    const f = await accountFixture(t, { sendingDeadline: 200 });
    const logged = [];
    const methods = ["log", "info", "warn", "error", "debug"];
    const originals = methods.map((name) => console[name]);
    t.after(() =>
      methods.forEach((name, index) => {
        console[name] = originals[index];
      }),
    );
    for (const name of methods)
      console[name] = (...values) => logged.push(values.map(String).join(" "));
    const responses = [];
    const keep = async (pending) => {
      const response = await pending;
      responses.push(response);
      return response;
    };
    const { cookie } = issuedSession(
      await keep(register(f, "secret@example.test")),
      "registration",
    );
    for (const outcome of ["never", "reject", "failed"]) {
      f.mailer.outcome = outcome;
      await keep(resend(f, cookie));
    }
    f.mailer.outcome = "sent";
    f.inspection.exec(`
      CREATE TRIGGER refuse_link BEFORE INSERT ON emailed_links
      BEGIN SELECT RAISE(ABORT, 'synthetic link refusal'); END;
    `);
    await keep(register(f, "unrecorded@example.test"));
    f.inspection.exec("DROP TRIGGER refuse_link");
    const tokens = f.mailer.messages.map(tokenOf);
    for (const token of [...tokens, tokens[0]])
      await keep(confirm(f, { token }));
    assert.ok(logged.length > 0, "precondition: the failures were logged");
    for (const token of tokens) {
      for (const response of responses)
        assert.ok(
          !response.body.includes(token) &&
            !JSON.stringify(response.headers).includes(token),
          "no answer holds a token",
        );
      assert.ok(
        !logged.some((line) => line.includes(token)),
        "no log line holds a token",
      );
    }
    assert.ok(!logged.some((line) => line.includes("confirm-email")));
  },
);

// The request for a password-reset link (D-222).
const resetMessagePath = "/api/password-reset-message";
const hour = 60 * minute;
const invalidEmail = {
  code: "invalid-email",
  error: "Podaj adres e-mail w postaci nazwa@domena.",
};

function askReset(f, email, options = {}) {
  return post(
    f,
    resetMessagePath,
    { email },
    {
      address: freshAddress(),
      ...options,
    },
  );
}

// The configured public origin, `/#reset-password=` and 43 base64url
// characters, alone on a line of the message.
function resetTokenOf(message) {
  assert.ok(message, "a message was handed on");
  const link =
    /^https:\/\/game\.example\.test:8443\/#reset-password=([A-Za-z0-9_-]{43})$/m.exec(
      message.text,
    );
  assert.ok(link, "the message holds the reset link on a line of its own");
  return link[1];
}

// An account whose address is confirmed, made directly in the database.
function confirmedAccount(f, email) {
  const account = f.runtime.database.createAccount(email, f.runtime.dummyHash);
  assert.ok(account, `precondition: an account for ${email}`);
  f.inspection
    .prepare("UPDATE accounts SET email_confirmed_at = ? WHERE email = ?")
    .run(Date.now(), email);
  return account;
}

function resetLinks(f, accountId) {
  return f.inspection
    .prepare(
      "SELECT token_digest AS digest, created_at AS createdAt, expires_at AS expiresAt, spent FROM emailed_links WHERE account_id = ? AND purpose = 'password-reset' ORDER BY created_at, rowid",
    )
    .all(accountId);
}

// Work that follows an answer ends after it, and immediates run in order: a
// request for a confirmed control address, once its message is handed on,
// shows that the work of every earlier request has ended (D-222).
let controlCount = 0;
async function afterEarlierWork(f) {
  controlCount += 1;
  const email = `control-${controlCount}@example.test`;
  confirmedAccount(f, email);
  const outcome = f.mailer.outcome;
  f.mailer.outcome = "sent";
  try {
    assert.equal((await askReset(f, email)).status, 204, "control request");
    await waitFor(
      () => f.mailer.messages.some((message) => message.to === email),
      "control message",
    );
  } finally {
    f.mailer.outcome = outcome;
  }
  return email;
}

function shapeOf(response) {
  const headers = { ...response.headers };
  delete headers.date;
  return { status: response.status, body: response.body, headers };
}

// A line of the log as its fields; a line that is no JSON object counts as a
// failure with that text, so a default print of an error fails a case.
function fieldsOf(line) {
  try {
    return JSON.parse(line);
  } catch {
    return { failure: line };
  }
}

// The lines that record a failure; the others are business events (D-252).
const failureLines = (logged) =>
  logged.map(fieldsOf).filter((fields) => "failure" in fields);

// Every line the server's log gets while the test runs.
function captureLog(t) {
  const logged = [];
  const methods = ["log", "info", "warn", "error", "debug"];
  const originals = methods.map((name) => console[name]);
  t.after(() =>
    methods.forEach((name, index) => {
      console[name] = originals[index];
    }),
  );
  for (const name of methods)
    console[name] = (...values) => logged.push(values.map(String).join(" "));
  return logged;
}

test(
  "a request for a reset link is answered before the mail service is asked, whatever it does",
  { timeout: 20000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // decision: D-222 "Every request for a password-reset link whose address is well formed under D-99 gets one and the same answer, which leaves before any work on an account and without waiting for the mail server"
    // Faults: the answer waiting for the mailer's answer; the answer
    // carrying a body.
    const f = await accountFixture(t);
    confirmedAccount(f, "waiting@example.test");
    f.mailer.outcome = "hold";
    const started = Date.now();
    try {
      const response = await askReset(f, "waiting@example.test");
      assert.equal(response.status, 204);
      assert.equal(response.body, "");
      assert.equal(response.headers["cache-control"], "no-store");
      // The answer came while the mailer, once asked, held its own back.
      await waitFor(() => f.mailer.held.length === 1, "message handed on");
      assert.ok(Date.now() - started < 2000, "answered long before 10 seconds");
    } finally {
      for (const answer of f.mailer.held) answer("sent");
    }
    assert.deepEqual(
      f.mailer.messages.map((message) => message.to),
      ["waiting@example.test"],
    );
  },
);

test(
  "the answer to a request for a reset link ends before the account is looked up and before the link is recorded",
  { timeout: 20000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // decision: D-222 "Every request for a password-reset link whose address is well formed under D-99 gets one and the same answer, which leaves before any work on an account and without waiting for the mail server, so neither its content nor its time tells what became of the request"
    // decision: D-222 "Only after the answer does the server record and send a link"
    // Faults: the lookup of the account or the recording of its link run
    // before the response has ended, or in the same turn right after it
    // (D-222, which gives this order as its verification).
    const f = await accountFixture(t);
    const order = [];
    f.listening.on("request", (_request, response) =>
      response.on("finish", () => order.push("answer")),
    );
    f.hooks.beforeFind = () => order.push("lookup");
    f.hooks.beforeIssue = () => order.push("record");
    for (let index = 0; index < 3; index += 1) {
      const email = `order-${index}@example.test`;
      confirmedAccount(f, email);
      order.length = 0;
      assert.equal((await askReset(f, email)).status, 204);
      await waitFor(() => f.mailer.messages.length === index + 1, "message");
      assert.deepEqual(order, ["answer", "lookup", "record"], `run ${index}`);
    }
  },
);

test(
  "a well-formed address gets the same answer whether its account is confirmed, unknown, unconfirmed, blocked, above a limit or fails to record, and the last five hand nothing on",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // decision: D-222 "Every request for a password-reset link whose address is well formed under D-99 gets one and the same answer, which leaves before any work on an account and without waiting for the mail server, so neither its content nor its time tells what became of the request"
    // decision: D-222 "Only after the answer does the server record and send a link, and only for an account with a confirmed address that is not blocked and within the limits of D-105 and of D-223, and a failure of that work shows only in the server's log"
    // decision: D-105 "Above either limit no message is sent and the player is told to try later, by the sentence of D-157 for a confirmation message and, for a password-reset message, by the ending of the one answer of D-222"
    // Faults: a different status or body for one account state; a message to
    // an unconfirmed, unknown or blocked account or above a limit.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    confirmedAccount(f, "reachable@example.test");
    const blocked = confirmedAccount(f, "blocked@example.test");
    assert.equal(
      f.runtime.database.blockAccount("blocked@example.test").outcome,
      "blocked",
    );
    const full = confirmedAccount(f, "full@example.test");
    recordMessages(f, full.id, 3);
    const failing = confirmedAccount(f, "failing@example.test");

    const reference = await askReset(f, "reachable@example.test");
    assert.equal(reference.status, 204);
    assert.equal(reference.body, "");
    await waitFor(() => f.mailer.messages.length === 1, "reference message");
    assert.equal(f.mailer.messages[0].to, "reachable@example.test");

    for (const [label, email] of [
      ["unknown", "nobody@example.test"],
      ["unconfirmed", "second@example.test"],
      ["blocked", "blocked@example.test"],
      ["above a limit", "full@example.test"],
    ]) {
      const handed = f.mailer.messages.length;
      const links = linkCount(f);
      const response = await askReset(f, email);
      assert.deepEqual(shapeOf(response), shapeOf(reference), label);
      const control = await afterEarlierWork(f);
      assert.deepEqual(
        f.mailer.messages.slice(handed).map((message) => message.to),
        [control],
        `${label}: nothing handed on but the control's`,
      );
      assert.equal(linkCount(f), links + 1, `${label}: only the control's`);
    }
    assert.equal(resetLinks(f, blocked.id).length, 0);
    assert.equal(resetLinks(f, full.id).length, 0);
    assert.equal(failureLines(logged).length, 0, "no case is a failure to log");

    const handed = f.mailer.messages.length;
    f.inspection.exec(`
      CREATE TRIGGER refuse_link BEFORE INSERT ON emailed_links
      BEGIN SELECT RAISE(ABORT, 'synthetic link refusal'); END;
    `);
    const response = await askReset(f, "failing@example.test");
    assert.deepEqual(shapeOf(response), shapeOf(reference), "recording fails");
    await waitFor(
      () => failureLines(logged).length === 1,
      "the failure is logged",
    );
    f.inspection.exec("DROP TRIGGER refuse_link");
    const control = await afterEarlierWork(f);
    assert.deepEqual(
      f.mailer.messages.slice(handed).map((message) => message.to),
      [control],
      "recording fails: nothing handed on but the control's",
    );
    assert.equal(resetLinks(f, failing.id).length, 0);
    assert.doesNotMatch(logged.join("\n"), /failing@|synthetic/);
  },
);

test(
  "a failed lookup after the answer leaves the process alive and one fixed line in the log without the address",
  { timeout: 20000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // decision: D-222 "Only after the answer does the server record and send a link, and only for an account with a confirmed address that is not blocked and within the limits of D-105 and of D-223, and a failure of that work shows only in the server's log"
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // Faults: the work after the answer rejecting and ending the process; the
    // address or the error's text written to the log; the answer changing.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    confirmedAccount(f, "lookup@example.test");
    f.hooks.beforeFind = () => {
      throw new Error("synthetic lookup fault for lookup@example.test");
    };
    const response = await askReset(f, "lookup@example.test");
    assert.equal(response.status, 204);
    assert.equal(response.body, "");
    await waitFor(
      () => failureLines(logged).length >= 1,
      "the failure is logged",
    );
    f.hooks.beforeFind = null;
    const control = await afterEarlierWork(f);
    assert.deepEqual(
      f.mailer.messages.map((message) => message.to),
      [control],
      "the failed lookup handed nothing on",
    );
    const failures = failureLines(logged);
    assert.equal(failures.length, 1, "one line");
    assert.doesNotMatch(
      JSON.stringify(failures[0]),
      /lookup@|synthetic|example\.test/,
    );
    assert.equal(
      (await askReset(f, "lookup@example.test")).status,
      204,
      "the server still answers",
    );
    await waitFor(
      () =>
        f.mailer.messages.some(
          (message) => message.to === "lookup@example.test",
        ),
      "the next request is served",
    );
  },
);

test(
  "an address not written as name@domain is refused with invalid-email and a body of other fields with invalid-request, and nothing is handed on",
  { timeout: 20000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // invariant: account-mutation-request-guards
    // decision: D-99 "The account server normalizes email with ECMAScript trim and lowercase, stores the normalized address uniquely, and accepts its form when exactly one `@` has nonempty text on both sides"
    // decision: D-222 "An address not so written gets „Podaj adres e-mail w postaci nazwa@domena.” under the field and nothing is sent: the form holds that condition, and so does the server, which refuses such an address with that sentence"
    // Faults: work started for a badly written address; a body naming
    // anything else than the address accepted; a coerced field.
    const f = await accountFixture(t);
    confirmedAccount(f, "named@example.test");
    for (const email of [
      "",
      "   ",
      "no-at-sign",
      "@domain",
      "name@",
      "a@b@c",
    ]) {
      const response = await askReset(f, email);
      assert.equal(response.status, 400, JSON.stringify(email));
      assert.match(response.headers["content-type"], /^application\/json/);
      assert.equal(response.headers["cache-control"], "no-store");
      assert.deepEqual(JSON.parse(response.body), invalidEmail);
    }
    for (const fields of [
      {},
      { email: 7 },
      { email: null },
      { email: ["named@example.test"] },
      { email: "named@example.test", accountId: f.first.id },
      { email: "named@example.test", to: "elsewhere@example.test" },
      { address: "named@example.test" },
    ])
      assertInvalidRequest(
        await post(f, resetMessagePath, fields),
        JSON.stringify(fields),
      );
    const control = await afterEarlierWork(f);
    assert.deepEqual(
      f.mailer.messages.map((message) => message.to),
      [control],
      "nothing handed on but the control's",
    );
    assert.equal(linkCount(f), 1, "only the control's link");
  },
);

test(
  "a request needs no session, names only the account whose confirmed address gets the link, and nothing else in the request changes where it goes",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-session-authorization
    // invariant: password-reset-verified-email
    // decision: D-99 "The account server normalizes email with ECMAScript trim and lowercase"
    // decision: D-109 "A visitor may create an account or attempt credential login subject to the transport, origin, input and admission guards, and may ask for a password-reset link subject to the transport, origin and input guards"
    // Faults: a session required or used to pick the account; a field, query
    // or header taking the message to another address; an address not
    // normalized as at registration.
    const f = await accountFixture(t);
    const target = confirmedAccount(f, "target@example.test");
    const other = confirmedAccount(f, "other@example.test");
    const own = seed(f, "reset-other", other);

    assert.equal((await askReset(f, "target@example.test")).status, 204);
    await waitFor(() => f.mailer.messages.length === 1, "without a session");
    const query = `accountId=${other.id}&email=other%40example.test`;
    const sent = await f.send(`${resetMessagePath}?${query}`, {
      method: "POST",
      headers: {
        ...logoutHeaders,
        Cookie: own,
        "X-Account-Id": other.id,
        "X-Forwarded-For": "198.51.100.77",
      },
      body: JSON.stringify({ email: "  TARGET@Example.Test " }),
    });
    assert.equal(sent.status, 204, "with another account's session");
    await waitFor(() => f.mailer.messages.length === 2, "with a session");
    assert.deepEqual(
      f.mailer.messages.map((message) => message.to),
      ["target@example.test", "target@example.test"],
    );
    assert.equal(resetLinks(f, other.id).length, 0, "the session's account");
    assert.equal(resetLinks(f, target.id).length, 2);
    assert.equal(
      storedRow(f, "reset-other")?.account_id,
      other.id,
      "the session is untouched",
    );
    assert.equal(sessionCount(f), 1, "no session made");
  },
);

test(
  "a recorded reset link lives one hour, a later request stops the earlier link, and each message is of the password-reset kind",
  { timeout: 20000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // decision: D-155 "A link of an email confirmation message works for 24 hours and a link of a password-reset message for one hour from the moment it is recorded"
    // decision: D-155 "Recording a new link for an account, which comes before its message is handed to the mail service, stops in the same transaction every earlier link of the same kind for that account, so a message whose sending then fails leaves no earlier link working"
    // decision: D-227 "The password-reset message comes from `loop2@mariusznazar.com` with the display name „loop2”, as plain text without HTML, with the subject „Ustaw nowe hasło w loop2”"
    // decision: D-224 "The link of a password-reset message is the configured public origin followed by `/#reset-password=<token>`, its token 32 random bytes written in base64url, of which the account database keeps only the SHA-256 digest."
    // Faults: a lifetime other than one hour; an earlier link left working
    // beside the newest; the route handing on another message than the
    // password-reset message (its subject, D-227).
    const f = await accountFixture(t);
    const account = confirmedAccount(f, "lifetime@example.test");
    f.mailer.outcome = "failed";
    assert.equal((await askReset(f, "lifetime@example.test")).status, 204);
    await waitFor(() => f.mailer.messages.length === 1, "first message");
    f.mailer.outcome = "sent";
    assert.equal((await askReset(f, "lifetime@example.test")).status, 204);
    await waitFor(() => f.mailer.messages.length === 2, "second message");
    const [first, second] = f.mailer.messages.map(resetTokenOf);
    assert.notEqual(first, second);
    const digest = (token) =>
      createHash("sha256").update(token).digest("base64url");
    const links = resetLinks(f, account.id);
    assert.equal(links.length, 2);
    assert.deepEqual(
      links.map((link) => [link.digest, link.spent]),
      [
        [digest(first), 1],
        [digest(second), 0],
      ],
      "only the later link works, though the earlier message failed",
    );
    for (const link of links)
      assert.equal(link.expiresAt - link.createdAt, hour, "one hour");
    for (const message of f.mailer.messages)
      assert.equal(message.subject, "Ustaw nowe hasło w loop2");
    assert.doesNotMatch(f.mailer.messages[1].text, /confirm-email/);
    assert.equal(linkCount(f, account.id), 2);
  },
);

test(
  "a reset message counts against the limits shared with the confirmation message: three an hour for an account, thirty in all",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-message-limits
    // decision: D-222 "Only after the answer does the server record and send a link, and only for an account with a confirmed address that is not blocked and within the limits of D-105"
    // Faults: reset messages outside the count; a limit checked after the
    // message is handed on; a limit for reset messages of its own.
    const f = await accountFixture(t);
    const owner = confirmedAccount(f, "counted@example.test");
    f.mailer.outcome = "failed";
    for (let index = 0; index < 3; index += 1)
      assert.equal((await askReset(f, "counted@example.test")).status, 204);
    await waitFor(() => f.mailer.messages.length === 3, "three messages");
    let control = await afterEarlierWork(f);
    assert.equal(f.mailer.messages.length, 4, "the fourth is not handed on");
    assert.equal(resetLinks(f, owner.id).length, 3, "the fourth not recorded");
    assert.equal(f.mailer.messages.at(-1).to, control);

    // Two confirmation messages recorded, one reset message: the three of an hour.
    const mixed = confirmedAccount(f, "mixed@example.test");
    recordMessages(f, mixed.id, 2);
    assert.equal((await askReset(f, "mixed@example.test")).status, 204);
    await waitFor(
      () => f.mailer.messages.some((message) => message.to === mixed.email),
      "the third of the hour",
    );
    const handed = f.mailer.messages.length;
    assert.equal((await askReset(f, "mixed@example.test")).status, 204);
    control = await afterEarlierWork(f);
    assert.deepEqual(
      f.mailer.messages.slice(handed).map((message) => message.to),
      [control],
      "the fourth of the hour is not handed on",
    );

    // Thirty in all: reset messages count beside the recorded ones.
    const crowd = confirmedAccount(f, "crowd@example.test");
    f.mailer.outcome = "sent";
    recordMessages(f, crowd.id, 30 - linkCount(f) - 1);
    assert.equal(linkCount(f), 29, "precondition: one below the total");
    const last = confirmedAccount(f, "last@example.test");
    assert.equal((await askReset(f, "last@example.test")).status, 204);
    await waitFor(
      () => f.mailer.messages.some((message) => message.to === last.email),
      "the thirtieth",
    );
    const before = f.mailer.messages.length;
    confirmedAccount(f, "thirty-first@example.test");
    assert.equal((await askReset(f, "thirty-first@example.test")).status, 204);
    await new Promise((resolve) => setImmediate(resolve));
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(f.mailer.messages.length, before, "the thirty-first");
    assert.equal(linkCount(f), 30);

    // An hour on, the count starts again.
    f.inspection
      .prepare("UPDATE emailed_links SET created_at = ?")
      .run(Date.now() - hour - 1);
    assert.equal((await askReset(f, "thirty-first@example.test")).status, 204);
    await waitFor(
      () =>
        f.mailer.messages.some(
          (message) => message.to === "thirty-first@example.test",
        ),
      "after the hour",
    );
  },
);

test(
  "one client address has five requests for a link in an hour, and the sixth gets the same answer with no work on the account",
  { timeout: 30000 },
  async (t) => {
    // decision: D-223 "The server takes from one client address at most five requests for an account message in a rolling hour"
    // decision: D-223 "Above the limit a request for a password-reset link gets the one answer of D-222, given before any work on an account, and the server records and sends nothing"
    // Faults: no limit; an answer of its own above the limit; the account
    // looked up, a link recorded or a message handed on above it; a refused
    // request taking a place; an address without an account not counted; a
    // line in the log for the refusal.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const address = "192.0.2.51";
    const emails = [1, 2, 3, 4].map((n) => `limit-${n}@example.test`);
    for (const email of emails) confirmedAccount(f, email);
    const sixth = confirmedAccount(f, "limit-6@example.test");
    let reference;
    for (const email of [...emails, "nobody@example.test"]) {
      reference = shapeOf(await askReset(f, email, { address }));
      assert.equal(reference.status, 204);
    }
    await waitFor(() => f.mailer.messages.length === 4, "four messages");
    let lookups = 0;
    f.hooks.beforeFind = () => (lookups += 1);
    // Half an hour after the five, so that a refused request counted by
    // mistake would still stand when the five have left the window.
    f.clock.time += 30 * minute;
    const refused = await askReset(f, sixth.email, { address });
    assert.deepEqual(
      shapeOf(refused),
      reference,
      "the answer of every request",
    );
    await new Promise((resolve) => setImmediate(resolve));
    await new Promise((resolve) => setImmediate(resolve));
    assert.equal(lookups, 0, "no account looked up");
    f.hooks.beforeFind = null;
    assert.equal(resetLinks(f, sixth.id).length, 0, "no link recorded");
    assert.equal(f.mailer.messages.length, 4, "no message handed on");
    assert.deepEqual(failureLines(logged), [], "no line for the refusal");
    // Another address still has its own five.
    assert.equal(
      (await askReset(f, sixth.email, { address: "192.0.2.52" })).status,
      204,
    );
    await waitFor(() => f.mailer.messages.length === 5, "another address");
    // An hour after the first five the address has all five again: the
    // request refused half an hour ago holds no place.
    f.clock.time += 30 * minute;
    for (let index = 0; index < 5; index += 1)
      assert.equal(f.policy.admitMessageRequest(address), true, "five again");
    assert.equal(f.policy.admitMessageRequest(address), false, "and no sixth");
  },
);

test(
  "„Wyślij ponownie” shares the limit of its client address with requests for a link, and the message of a registration does not count",
  { timeout: 30000 },
  async (t) => {
    // decision: D-223 "The server takes from one client address at most five requests for an account message in a rolling hour"
    // decision: D-223 "Above the limit a request for a password-reset link gets the one answer of D-222, given before any work on an account, and the server records and sends nothing, while „Wyślij ponownie” gets the outcome of a limit of D-105"
    // decision: D-157 "The sentence of a limit of D-105 also stands after a „Wyślij ponownie” that the limit of D-223 refuses."
    // Faults: a count of its own for either route; the registration's message
    // counted; a resend of a confirmed address counted; a message handed on
    // above the limit; a line in the log for the refusal.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const address = "192.0.2.61";
    const created = await register(f, "shared@example.test", { address });
    const cookie = issuedSession(created, "registration").cookie;
    // Refused because the address is confirmed, which takes no place among
    // the five below.
    const confirm = f.inspection.prepare(
      "UPDATE accounts SET email_confirmed_at = ? WHERE email = ?",
    );
    confirm.run(Date.now(), "shared@example.test");
    assert.equal(
      (await resend(f, cookie, {}, { address })).status,
      409,
      "confirmed",
    );
    confirm.run(null, "shared@example.test");
    for (let index = 0; index < 3; index += 1)
      await askReset(f, "nobody@example.test", { address });
    for (let index = 0; index < 2; index += 1)
      assert.equal(
        outcomeOf(await resend(f, cookie, {}, { address }), 200, "within"),
        "sent",
      );
    const handed = f.mailer.messages.length;
    const links = linkCount(f);
    const lines = logged.length;
    const above = await resend(f, cookie, {}, { address });
    assert.deepEqual(JSON.parse(above.body), {
      confirmationMessage: "limited",
    });
    assert.equal(above.status, 200);
    assert.equal(f.mailer.messages.length, handed, "nothing handed on");
    assert.equal(linkCount(f), links, "nothing recorded");
    assert.deepEqual(logged.slice(lines), [], "no line for the refusal");
    assert.equal(f.policy.admitMessageRequest(address), false);
  },
);

test("the limit of message requests counts in a table of client addresses that refuses a new one when full", () => {
  // decision: D-223 "The client address is the one the account limit of D-102 counts, the count lives in the process's memory within the bounds of D-103, in the table of client addresses that logins and registrations share, and a request that this table, full, cannot track is treated as above the limit"
  // Faults: a full table that admits an untracked address or evicts one.
  const { clock, policy } = clockedPolicy({ keyCapacity: 1 });
  assert.equal(policy.admitMessageRequest("192.0.2.1"), true);
  assert.equal(policy.admitMessageRequest("192.0.2.2"), false);
  for (let index = 0; index < 4; index += 1)
    assert.equal(policy.admitMessageRequest("192.0.2.1"), true);
  assert.equal(policy.admitMessageRequest("192.0.2.1"), false);
  clock.time += 60 * minute;
  assert.equal(policy.admitMessageRequest("192.0.2.2"), true);
});

test(
  "no answer and no line of the server's log holds a reset link's token or the address asked for",
  { timeout: 20000 },
  async (t) => {
    // invariant: password-reset-verified-email
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // decision: D-222 "Only after the answer does the server record and send a link, and only for an account with a confirmed address that is not blocked and within the limits of D-105 and of D-223, and a failure of that work shows only in the server's log"
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // Faults: a token or link echoed in an answer; the link, the message, the
    // address or an error holding them written to the log.
    const f = await accountFixture(t, { sendingDeadline: 200 });
    const logged = captureLog(t);
    confirmedAccount(f, "private@example.test");
    const responses = [];
    // Three messages an hour is the most one account gets (D-105).
    for (const outcome of ["never", "reject", "failed"]) {
      f.mailer.outcome = outcome;
      responses.push(await askReset(f, "private@example.test"));
      await waitFor(
        () => f.mailer.messages.length === responses.length,
        outcome,
      );
      if (outcome === "never")
        await waitFor(
          () => failureLines(logged).length >= 1,
          "the deadline passes",
        );
    }
    await waitFor(
      () => failureLines(logged).length >= 2,
      "the failures are logged",
    );
    for (const token of f.mailer.messages.map(resetTokenOf)) {
      for (const response of responses)
        assert.ok(
          !response.body.includes(token) &&
            !JSON.stringify(response.headers).includes(token),
          "no answer holds a token",
        );
      assert.ok(!logged.some((line) => line.includes(token)));
    }
    assert.ok(!logged.some((line) => /reset-password|private@/.test(line)));
  },
);

// Setting a password by a reset link (D-226).
const resetPath = "/api/password-reset";
const oldPassword = "the password before the reset";
const newPassword = "  A new password 🙂 set by a link  ";
const shortPassword = "too short";
const invalidPasswordMessage = "Hasło musi mieć od 12 do 128 znaków.";
const mismatchMessage = "Powtórzone hasło różni się od hasła.";

const digestOf = (token) =>
  createHash("sha256").update(token).digest("base64url");

// An account with a known password, made directly in the database.
async function resettable(f, email) {
  const account = f.runtime.database.createAccount(
    email,
    await hashPassword(oldPassword),
  );
  assert.ok(account, `precondition: an account for ${email}`);
  return account;
}

// A link recorded directly for the account, with its token. Recording a link
// stops the account's earlier links of the same kind.
function recordLink(f, account, purpose = "password-reset") {
  const token = randomBytes(32).toString("base64url");
  const issued = f.runtime.database.issueLink(
    {
      accountId: account.id,
      purpose,
      tokenDigest: digestOf(token),
      lifetimeMs: hour,
    },
    { windowMs: hour, total: 1000, perAccount: 1000 },
  );
  assert.equal(issued, "issued", "precondition: a link is recorded");
  return token;
}

function setPassword(f, token, secret = newPassword, options = {}) {
  return post(
    f,
    resetPath,
    {
      token,
      password: secret,
      passwordConfirmation: options.confirmation ?? secret,
    },
    options,
  );
}

const hashOf = (f, email) => storedAccount(f, email).hash;

function assertPasswordRefusal(response, code, label) {
  assert.equal(response.status, 400, label);
  assert.match(response.headers["content-type"], /^application\/json/, label);
  assert.equal(response.headers["cache-control"], "no-store", label);
  assert.deepEqual(
    JSON.parse(response.body),
    {
      code,
      error:
        code === "invalid-password" ? invalidPasswordMessage : mismatchMessage,
    },
    label,
  );
  assertNoCookie(response, label);
}

// The state of every link: a refusal spends none.
function linkStates(f) {
  return f.inspection
    .prepare(
      "SELECT token_digest AS digest, spent, expires_at AS expiresAt FROM emailed_links ORDER BY token_digest",
    )
    .all();
}

// The hashing of a password fails as an Argon2 fault would, apart from the
// capacity gate.
async function withFailingHash(action) {
  const original = argon2.hash;
  argon2.hash = () => Promise.reject(new Error("synthetic hashing fault"));
  try {
    return await action();
  } finally {
    argon2.hash = original;
  }
}

test(
  "a working link sets the exact password once, the new password signs in and the old one does not, and the reset signs nobody in",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-link
    // invariant: player-argon2-password-hash
    // decision: D-98 "A player password has from 12 through 128 Unicode code points of any kind, without a digit or uppercase-letter requirement, and its content is preserved without trimming or normalization"
    // decision: D-106 "Its cost parameters are set explicitly"
    // decision: D-138 "The account server keeps the session record in SQLite, checks it on authenticated requests and can invalidate it on logout, on account blocking or at a password reset, which deletes every session of the account in the same operation as the change of password and signs nobody in"
    // decision: D-152 "A player resets a forgotten password by a single-use link sent to the previously confirmed email address, without operator assistance"
    // decision: D-113 "Hashing and verification share one bounded admission gate, preserve password content, and use one explicit Argon2id profile"
    // Faults: the password trimmed before it is hashed; an answer of 200 with
    // a body where 204 with none is given.
    const f = await accountFixture(t);
    const email = "reset-sets@example.test";
    const account = await resettable(f, email);
    const token = recordLink(f, account);
    const response = await setPassword(f, token);
    assert.equal(response.status, 204);
    assert.equal(response.body, "");
    assert.equal(response.headers["cache-control"], "no-store");
    assertNoCookie(response, "the reset");
    assert.equal(sessionCount(f), 0, "the reset signs nobody in");
    const stored = hashOf(f, email);
    assert.ok(
      /^\$argon2id\$v=19\$m=65536,p=1,t=3\$/.test(stored),
      "the stored value is an encoded Argon2id hash of the configured profile",
    );
    assert.equal(await argon2.verify(stored, newPassword), true);
    assert.equal(await argon2.verify(stored, newPassword.trim()), false);
    assert.equal(await argon2.verify(stored, oldPassword), false);
    assertInvalidLink(await setPassword(f, token, `${newPassword}!`), "reused");
    assert.equal(hashOf(f, email), stored, "the second use changed nothing");
    assertLoginRefused(await login(f, email, oldPassword), "the old password");
    const signedIn = await login(f, email, newPassword);
    assert.equal(signedIn.status, 200, "the exact new password signs in");
    assert.equal(JSON.parse(signedIn.body).id, account.id);
  },
);

test(
  "the password rules come before the link and the link before any password work, and a good link survives every refusal",
  { timeout: 60000 },
  async (t) => {
    // invariant: password-reset-link
    // decision: D-98 "Registration's repeated password and the repeated new password of a password reset equal the password exactly, a new password keeps to these rules with registration's sentences"
    // decision: D-226 "`POST /api/password-reset` checks the fields of its request, then the rules of D-98, then the form of the token and whether its link works, all before any password work, so a link that does not work never reaches the password gate of D-103 and a bad password never tells whether a token works; it then hashes through that gate"
    // decision: D-226 "Every token that is malformed, unknown, spent, expired, stopped, of another kind or of a blocked account gets one and the same refusal `invalid-link`, before the hashing or after it, a full password gate answers 429 `too-many-attempts`"
    // Faults: the link checked before the password rules; the link not read
    // before the hashing, so that a bad link meets a full gate as 429; a full
    // gate answered 500; a trimmed password hashed.
    const f = await accountFixture(t);
    const email = "matrix@example.test";
    const account = await resettable(f, email);
    const token = recordLink(f, account);
    const unknown = randomBytes(32).toString("base64url");
    const before = hashOf(f, email);
    const links = linkStates(f);

    // A bad password gets its own refusal whatever the link is, and the same
    // answer for a good link and a bad one, so it tells nothing of the token.
    for (const [label, secret, confirmation, code] of [
      ["short", shortPassword, undefined, "invalid-password"],
      ["too long", "x".repeat(129), undefined, "invalid-password"],
      [
        "different confirmation",
        newPassword,
        `${newPassword}!`,
        "password-mismatch",
      ],
    ]) {
      const answers = [];
      for (const [kind, candidate] of [
        ["good", token],
        ["unknown", unknown],
        ["malformed", "not-a-token"],
      ]) {
        const response = await setPassword(f, candidate, secret, {
          confirmation,
        });
        assertPasswordRefusal(response, code, `${kind} link, ${label}`);
        answers.push(shapeOf(response));
      }
      assert.deepEqual(answers[1], answers[0], `${label}: unknown as good`);
      assert.deepEqual(answers[2], answers[0], `${label}: malformed as good`);
    }
    assert.equal(hashOf(f, email), before, "no refusal changed the password");
    assert.deepEqual(linkStates(f), links, "no refusal spent the link");

    // A bad link gets the refusal of the link with a full password gate as
    // with a free one: it reaches no password work. A bad password under a
    // full gate is refused for its rules, and a good link with a good
    // password is then refused for the gate and stays working.
    for (const candidate of [unknown, "not-a-token"]) {
      await withFullGate(async () => {
        assertInvalidLink(await setPassword(f, candidate), candidate);
      });
    }
    await withFullGate(async () => {
      assertPasswordRefusal(
        await setPassword(f, unknown, shortPassword),
        "invalid-password",
        "bad link, bad password, full gate",
      );
      assertLimited(await setPassword(f, token), "good link, full gate");
    });
    assert.equal(hashOf(f, email), before, "the full gate changed nothing");
    assert.deepEqual(linkStates(f), links, "the full gate spent nothing");
    assert.equal(f.runtime.database.resetLinkWorks(digestOf(token)), true);

    assert.equal((await setPassword(f, token)).status, 204, "the link worked");
    assert.equal(
      await argon2.verify(hashOf(f, email), newPassword),
      true,
      "and set the password",
    );
  },
);

test(
  "every token that does not work gets the one refusal after no password work, and changes nothing",
  { timeout: 60000 },
  async (t) => {
    // invariant: password-reset-link
    // invariant: unblock-restores-no-link
    // decision: D-226 "`POST /api/password-reset` checks the fields of its request, then the rules of D-98, then the form of the token and whether its link works, all before any password work, so a link that does not work never reaches the password gate of D-103"
    // decision: D-226 "Every token that is malformed, unknown, spent, expired, stopped, of another kind or of a blocked account gets one and the same refusal `invalid-link`"
    // decision: D-160 "An emailed link of a blocked account, of an email confirmation or of a password-reset message, changes nothing and leaves the account as it is, and a player who opens such a confirmation link, or sends the form of such a password-reset link, sees „Odnośnik jest nieważny albo wygasł.”"
    // Faults: the link not read before the hashing, so that a used or
    // stopped link meets a full gate as 429; an answer of 200.
    const f = await accountFixture(t);
    const candidates = [];
    const named = (label, email, token) =>
      candidates.push([label, email, token]);

    const used = await resettable(f, "used@example.test");
    const usedToken = recordLink(f, used);
    assert.equal((await setPassword(f, usedToken)).status, 204);
    named("used", used.email, usedToken);

    const superseded = await resettable(f, "superseded@example.test");
    const first = recordLink(f, superseded);
    const second = recordLink(f, superseded);
    named("superseded", superseded.email, first);

    const expired = await resettable(f, "expired@example.test");
    const lapsed = recordLink(f, expired);
    f.inspection
      .prepare("UPDATE emailed_links SET expires_at = ? WHERE token_digest = ?")
      .run(Date.now() - 1, digestOf(lapsed));
    named("expired", expired.email, lapsed);

    const confirming = await resettable(f, "other-kind@example.test");
    named(
      "of the other kind",
      confirming.email,
      recordLink(f, confirming, "email-confirmation"),
    );

    const blocked = await resettable(f, "blocked-link@example.test");
    const blockedToken = recordLink(f, blocked);
    assert.equal(
      asOwner(f, (owner) => owner.blockAccount(blocked.email).outcome),
      "blocked",
    );
    named("of a blocked account", blocked.email, blockedToken);

    const stopped = await resettable(f, "stopped-link@example.test");
    const stoppedToken = recordLink(f, stopped);
    assert.equal(
      asOwner(f, (owner) => owner.blockAccount(stopped.email).outcome),
      "blocked",
    );
    assert.equal(
      asOwner(f, (owner) => owner.unblockAccount(stopped.email).outcome),
      "unblocked",
    );
    named("stopped by a block, after the unblock", stopped.email, stoppedToken);

    const spelled = await resettable(f, "spelled@example.test");
    const real = recordLink(f, spelled);
    named("in another spelling", spelled.email, otherSpelling(real));

    const anyone = await resettable(f, "anyone@example.test");
    const anyoneToken = recordLink(f, anyone);
    for (const [label, token] of [
      ["empty", ""],
      ["42 characters", anyoneToken.slice(1)],
      ["44 characters", `${anyoneToken}A`],
      ["with padding", `${anyoneToken.slice(0, 42)}=`],
      ["with a space", ` ${anyoneToken.slice(1)}`],
      ["with a standard base64 character", `${anyoneToken.slice(0, 42)}+`],
      ["unknown", randomBytes(32).toString("base64url")],
    ])
      named(label, anyone.email, token);

    const hashes = candidates.map(([, email]) => hashOf(f, email));
    const links = linkStates(f);
    const answers = [];
    for (const [label, , token] of candidates) {
      await withFullGate(async () => {
        const response = await setPassword(f, token);
        assertInvalidLink(response, label);
        answers.push(shapeOf(response));
      });
    }
    for (const answer of answers)
      assert.deepEqual(answer, answers[0], "one and the same refusal");
    assert.deepEqual(
      candidates.map(([, email]) => hashOf(f, email)),
      hashes,
      "no refusal changed a password",
    );
    assert.deepEqual(linkStates(f), links, "no refusal changed a link");
    assert.equal(confirmedAt(f, confirming.email), null);
    assert.equal(sessionCount(f), 0);
    // The refusals did not use up the working links beside them.
    assert.equal((await setPassword(f, second)).status, 204, "the later link");
    assert.equal((await setPassword(f, real)).status, 204, "the real spelling");
    assert.equal(
      (await setPassword(f, anyoneToken)).status,
      204,
      "the well-formed link",
    );
  },
);

test(
  "a block, a later link or an expiry committed during the hashing change nothing and the old link gets the one refusal",
  { timeout: 60000 },
  async (t) => {
    // invariant: password-reset-link
    // invariant: unblock-restores-no-link
    // decision: D-226 "`POST /api/password-reset` checks the fields of its request, then the rules of D-98, then the form of the token and whether its link works, all before any password work, so a link that does not work never reaches the password gate of D-103 and a bad password never tells whether a token works; it then hashes through that gate, with no attempt admission of D-102, and checks the link again in the transaction of D-435 that sets the password"
    // decision: D-226 "Every token that is malformed, unknown, spent, expired, stopped, of another kind or of a blocked account gets one and the same refusal `invalid-link`, before the hashing or after it"
    // Faults: the outcome of the transaction ignored, so that a link stopped
    // meanwhile answers 204; an answer of 200.
    const f = await accountFixture(t);

    const blocked = await resettable(f, "blocked-meanwhile@example.test");
    const blockedToken = recordLink(f, blocked);
    f.hooks.beforeReset = () =>
      asOwner(f, (owner) => owner.blockAccount(blocked.email).outcome);
    const beforeBlocked = hashOf(f, blocked.email);
    assertInvalidLink(await setPassword(f, blockedToken), "blocked meanwhile");
    assert.equal(hashOf(f, blocked.email), beforeBlocked);
    assert.equal(
      asOwner(f, (owner) => owner.unblockAccount(blocked.email).outcome),
      "unblocked",
    );
    f.hooks.beforeReset = null;
    assertInvalidLink(await setPassword(f, blockedToken), "after the unblock");
    assert.equal(hashOf(f, blocked.email), beforeBlocked);

    const later = await resettable(f, "later-meanwhile@example.test");
    const earlierToken = recordLink(f, later);
    let laterToken;
    f.hooks.beforeReset = () => {
      laterToken = recordLink(f, later);
    };
    const beforeLater = hashOf(f, later.email);
    assertInvalidLink(
      await setPassword(f, earlierToken),
      "superseded meanwhile",
    );
    assert.equal(hashOf(f, later.email), beforeLater);
    f.hooks.beforeReset = null;
    assert.equal(
      (await setPassword(f, laterToken)).status,
      204,
      "the later link",
    );

    const lapsing = await resettable(f, "expiring-meanwhile@example.test");
    const lapsingToken = recordLink(f, lapsing);
    f.hooks.beforeReset = () =>
      f.inspection
        .prepare(
          "UPDATE emailed_links SET expires_at = ? WHERE token_digest = ?",
        )
        .run(Date.now() - 1, digestOf(lapsingToken));
    const beforeLapsing = hashOf(f, lapsing.email);
    assertInvalidLink(await setPassword(f, lapsingToken), "expired meanwhile");
    assert.equal(hashOf(f, lapsing.email), beforeLapsing);
    f.hooks.beforeReset = null;
  },
);

test(
  "a reset ends every session of its account, even the one sent along, and leaves the sessions of another account",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-ends-sessions
    // invariant: player-server-session
    // invariant: account-session-authorization
    // decision: D-226 "The route neither uses nor changes the session a request brings with it, which ends with the account's others or stays working"
    // Faults: the route saving the session it was sent along with, which
    // brings back the row the reset deleted; the route destroying a session
    // it was sent along with, which ends a session of another account.
    const f = await accountFixture(t);
    const account = await resettable(f, "sessions@example.test");
    const one = seed(f, "reset-one", account);
    const two = seed(f, "reset-two", account);
    const other = seed(f, "reset-other", f.second);
    assert.equal(sessionCount(f), 3, "precondition: three sessions");

    const response = await setPassword(f, recordLink(f, account), newPassword, {
      cookie: one,
    });
    assert.equal(response.status, 204);
    // The session sent along was loaded before the reset and renewed as the
    // request ended; the renewal brought nothing back.
    assert.equal(storedRow(f, "reset-one"), undefined, "the one sent along");
    assert.equal(storedRow(f, "reset-two"), undefined, "the other browser's");
    for (const [label, cookie] of [
      ["sent along", one],
      ["of another browser", two],
    ]) {
      const refused = await readAccount(f, cookie);
      assertRefusal(refused, 401, label);
      assert.equal(JSON.parse(refused.body).code, "unauthenticated", label);
      assertRefusal(
        await readAccount(f, cookie, "/api/saved-game"),
        401,
        `${label}: saved game`,
      );
    }
    assert.equal(sessionCount(f), 1, "only the second account's remains");

    // A session of another account sent along is neither used nor changed.
    const third = await resettable(f, "sessions-third@example.test");
    const kept = storedRow(f, "reset-other");
    const sent = await setPassword(f, recordLink(f, third), newPassword, {
      cookie: other,
    });
    assert.equal(sent.status, 204);
    const after = storedRow(f, "reset-other");
    assert.ok(after, "the session of another account remains");
    assert.equal(after.account_id, f.second.id);
    assert.equal(after.data, kept.data, "its data was not written");
    assert.deepEqual(JSON.parse((await readAccount(f, other)).body), {
      id: f.second.id,
      email: "second@example.test",
      emailConfirmed: false,
      previousSaveAllowed: false,
    });
  },
);

test(
  "a locked address logs in with the new password straight after a reset, the client address keeps its failures, and a refused set-password clears nothing",
  { timeout: 90000 },
  async (t) => {
    // invariant: account-attempt-limits
    // decision: D-226 "`POST /api/password-reset` checks the fields of its request, then the rules of D-98, then the form of the token and whether its link works, all before any password work, so a link that does not work never reaches the password gate of D-103 and a bad password never tells whether a token works; it then hashes through that gate, with no attempt admission of D-102"
    // decision: D-226 "Every token that is malformed, unknown, spent, expired, stopped, of another kind or of a blocked account gets one and the same refusal `invalid-link`, before the hashing or after it, a full password gate answers 429 `too-many-attempts`"
    // Faults: no clearing; the clearing of another address than the one the
    // reset returned; an address cleared on a refusal in the transaction; a
    // full gate answered 500; a trimmed password hashed; the outcome of the
    // transaction ignored.
    const f = await accountFixture(t);
    const email = "locked-reset@example.test";
    const address = "198.51.100.150";
    const account = await resettable(f, email);
    for (let attempt = 1; attempt <= 5; attempt += 1)
      assertLoginRefused(
        await login(f, email, `${oldPassword}!`, { address }),
        `failure ${attempt}`,
      );
    const stillLocked = async (label) =>
      assertLimited(await login(f, email, oldPassword, { address }), label);
    await stillLocked("precondition: locked");

    const token = recordLink(f, account);
    assertPasswordRefusal(
      await setPassword(f, token, shortPassword),
      "invalid-password",
      "short password",
    );
    await stillLocked("after a refused password");
    assertInvalidLink(await setPassword(f, "not-a-token"), "malformed token");
    await stillLocked("after a refused token");
    await withFullGate(async () => {
      assertLimited(await setPassword(f, token), "full gate");
    });
    await stillLocked("after a full gate");
    let later;
    f.hooks.beforeReset = () => {
      later = recordLink(f, account);
    };
    assertInvalidLink(await setPassword(f, token), "superseded meanwhile");
    f.hooks.beforeReset = null;
    await stillLocked("after a refusal in the transaction");

    assert.equal((await setPassword(f, later)).status, 204);
    const signedIn = await login(f, email, newPassword, { address });
    assert.equal(signedIn.status, 200, "straight after the reset");

    // The client address kept its five failures: fifteen more make twenty.
    for (let index = 0; index < 15; index += 1)
      assertLoginRefused(
        await login(f, `nobody-${index}@example.test`, password, { address }),
        `failure of the address ${index}`,
      );
    assertLimited(
      await login(f, email, newPassword, { address }),
      "the address's twenty failures still count",
    );
  },
);

test(
  "the route clears the address's failed logins once, with the address the reset returned, after the commit and in the same turn, and a refusal clears none",
  { timeout: 30000 },
  async (t) => {
    // invariant: account-attempt-limits
    // decision: D-226 "`POST /api/password-reset` checks the fields of its request, then the rules of D-98, then the form of the token and whether its link works"
    // Faults: no clearing; the clearing of another address than the one the
    // reset returned; the clearing after a turn of the event loop; the outcome
    // of the transaction ignored; the link checked before the password rules.
    const f = await accountFixture(t);
    const email = "ordered@example.test";
    const account = await resettable(f, email);
    const before = hashOf(f, email);
    const events = [];
    let nextTurn = false;
    const clear = f.policy.clearEmailAttempts.bind(f.policy);
    f.policy.clearEmailAttempts = (address) => {
      events.push(["clear", address, hashOf(f, email) !== before, nextTurn]);
      clear(address);
    };
    f.hooks.beforeReset = () => {
      nextTurn = false;
      setImmediate(() => {
        nextTurn = true;
      });
    };
    const token = recordLink(f, account);
    assert.equal((await setPassword(f, token)).status, 204);
    assert.deepEqual(
      events,
      [["clear", email, true, false]],
      "once, for the returned address, after the commit, before the next turn",
    );
    assertInvalidLink(await setPassword(f, token), "reused");
    assertPasswordRefusal(
      await setPassword(f, token, shortPassword),
      "invalid-password",
      "short",
    );
    assert.equal(events.length, 1, "no refusal cleared anything");
  },
);

test(
  "a hash that fails answers 500 with no detail and spends nothing, and the failure clears no lock",
  { timeout: 30000 },
  async (t) => {
    // invariant: password-reset-link
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // decision: D-226 "Every token that is malformed, unknown, spent, expired, stopped, of another kind or of a blocked account gets one and the same refusal `invalid-link`, before the hashing or after it, a full password gate answers 429 `too-many-attempts`, and any other failure writes nothing, so the last two leave the link working"
    // decision: D-155 "A link of an email confirmation message works for 24 hours and a link of a password-reset message for one hour from the moment it is recorded, each works once, and a password-reset link is spent only together with the new password"
    // Faults: a failure of the hashing answered 429 where 500 is given; an
    // answer of 200.
    const f = await accountFixture(t);
    const email = "failing-hash@example.test";
    const address = "198.51.100.151";
    const account = await resettable(f, email);
    for (let attempt = 1; attempt <= 5; attempt += 1)
      assertLoginRefused(
        await login(f, email, `${oldPassword}!`, { address }),
        `failure ${attempt}`,
      );
    const token = recordLink(f, account);
    const before = hashOf(f, email);
    const links = linkStates(f);
    const response = await withFailingHash(() => setPassword(f, token));
    assert.equal(response.status, 500);
    assert.match(response.headers["content-type"], /^application\/json/);
    assert.equal(response.headers["cache-control"], "no-store");
    assert.ok(!response.body.includes("synthetic"), "no detail");
    assertNoCookie(response, "the failure");
    assert.equal(hashOf(f, email), before, "nothing was written");
    assert.deepEqual(linkStates(f), links, "nothing was spent");
    assertLimited(
      await login(f, email, oldPassword, { address }),
      "still locked",
    );
    assert.equal((await setPassword(f, token)).status, 204, "the link works");
  },
);

test(
  "no answer and no line of the server's log holds a set-password request's token or password",
  { timeout: 30000 },
  async (t) => {
    // decision: D-109 "Credential success regenerates and persists the session before success is returned, logout awaits destruction, and account responses are not cacheable and expose no password hash, session identifier, link token, secret, database error or stack"
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // Fault: a token written to the log by a failure of the hashing.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const account = await resettable(f, "private-reset@example.test");
    const good = recordLink(f, account);
    const unknown = randomBytes(32).toString("base64url");
    const secret = "a secret nobody may read in a log";
    const responses = [];
    const keep = async (pending) => responses.push(await pending);
    await keep(setPassword(f, unknown, secret));
    await keep(setPassword(f, good, shortPassword));
    await keep(withFailingHash(() => setPassword(f, good, secret)));
    await withFullGate(async () => keep(setPassword(f, good, secret)));
    await keep(setPassword(f, good, secret));
    await keep(setPassword(f, good, secret));
    assert.deepEqual(
      responses.map((response) => response.status),
      [400, 400, 500, 429, 204, 400],
      "precondition: the refusals and the success all happened",
    );
    for (const text of [good, unknown, secret, shortPassword]) {
      for (const response of responses)
        assert.ok(
          !response.body.includes(text) &&
            !JSON.stringify(response.headers).includes(text),
          "no answer holds a token or a password",
        );
      assert.ok(
        !logged.some((line) => line.includes(text)),
        "no log line holds a token or a password",
      );
    }
  },
);

// The saved game state routes (D-204, D-209, D-210).
// The server reads nothing inside `game`, so the games below are plain objects.
const savedGamePath = "/api/saved-game";

function putSave(f, cookie, body, extra = {}, path = savedGamePath) {
  const headers = { ...logoutHeaders, ...extra };
  if (cookie) headers.Cookie = cookie;
  return f.send(path, {
    method: "PUT",
    headers,
    body:
      typeof body === "string" || Buffer.isBuffer(body)
        ? body
        : JSON.stringify(body),
  });
}

function getSave(f, cookie, extra = {}, path = savedGamePath) {
  return readAccount(f, cookie, path, extra);
}

function storedSave(f, accountId) {
  return f.inspection
    .prepare(
      "SELECT version, revision, game FROM saved_games WHERE account_id = ?",
    )
    .get(accountId);
}

function assertSaveRefusal(response, status, code, label) {
  assertRefusal(response, status, label);
  assert.equal(JSON.parse(response.body).code, code, label);
}

test(
  "each account's session reads and replaces only its own saved game state",
  { timeout: 20000 },
  async (t) => {
    // invariant: player-save-isolation
    // invariant: email-verification-nonblocking
    // decision: D-204 "It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none, and replaces it with `PUT /api/saved-game`, whose body holds the version of the shape, the revision the browser last saw and the game"
    // decision: D-209 "The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1"
    // decision: D-07 "The server holds the players' accounts and each player's saved game state, and computes nothing of the game"
    // Faults: the row chosen by an account named in the body, the query or a
    // header; one shared row; a save answered to the wrong account.
    const f = await accountFixture(t);
    const one = seed(f, "save-one", f.first);
    const two = seed(f, "save-two", f.second);
    assert.deepEqual(JSON.parse((await getSave(f, one)).body), { save: null });
    assert.deepEqual(JSON.parse((await getSave(f, two)).body), { save: null });

    const gameOne = { owner: "first", steps: [1, 2, 3] };
    const gameTwo = { owner: "second", steps: [] };
    const savedOne = await putSave(f, one, {
      version: 1,
      basedOn: 0,
      game: gameOne,
    });
    assert.equal(savedOne.status, 200);
    assert.deepEqual(JSON.parse(savedOne.body), { revision: 1 });
    assert.equal(
      storedSave(f, f.second.id),
      undefined,
      "the other is untouched",
    );
    const savedTwo = await putSave(f, two, {
      version: 1,
      basedOn: 0,
      game: gameTwo,
    });
    assert.deepEqual(JSON.parse(savedTwo.body), { revision: 1 });
    assert.deepEqual(JSON.parse((await getSave(f, one)).body), {
      save: { version: 1, revision: 1, game: gameOne },
    });
    assert.deepEqual(JSON.parse((await getSave(f, two)).body), {
      save: { version: 1, revision: 1, game: gameTwo },
    });

    // An account named in the body is refused; named in the query or a header
    // it selects nothing, so the replacement lands on the session's account.
    for (const named of [
      { accountId: f.second.id },
      { id: f.second.id },
      { email: "second@example.test" },
    ]) {
      const refused = await putSave(f, one, {
        version: 1,
        basedOn: 1,
        game: { owner: "intruder" },
        ...named,
      });
      assertSaveRefusal(refused, 400, "invalid-request", JSON.stringify(named));
    }
    assert.equal(storedSave(f, f.first.id).game, JSON.stringify(gameOne));
    assert.equal(storedSave(f, f.second.id).game, JSON.stringify(gameTwo));
    const replaced = await putSave(
      f,
      one,
      { version: 1, basedOn: 1, game: { owner: "first", steps: [4] } },
      { "X-Account-Id": f.second.id },
      `${savedGamePath}?accountId=${f.second.id}&id=${f.second.id}`,
    );
    assert.deepEqual(JSON.parse(replaced.body), { revision: 2 });
    assert.equal(storedSave(f, f.second.id).revision, 1);
    assert.equal(storedSave(f, f.second.id).game, JSON.stringify(gameTwo));
    const read = await getSave(
      f,
      one,
      { "X-Account-Id": f.second.id },
      `${savedGamePath}?accountId=${f.second.id}`,
    );
    assert.deepEqual(JSON.parse(read.body), {
      save: { version: 1, revision: 2, game: { owner: "first", steps: [4] } },
    });
    assert.deepEqual(
      JSON.parse((await getSave(f, two)).body).save.game,
      gameTwo,
    );
  },
);

test(
  "no session, a forged or removed session and a session of a blocked account get JSON 401 on both save routes and change no saved game state",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-session-authorization
    // invariant: blocked-account-access
    // decision: D-101 "Expired, removed or invalid sessions authorize nothing"
    // Faults: a save route without the session guard; a block read only from
    // the session; a refused save that still writes.
    const f = await accountFixture(t);
    const own = seed(f, "save-401-live", f.first);
    const game = { kept: "as stored" };
    assert.deepEqual(
      JSON.parse(
        (await putSave(f, own, { version: 1, basedOn: 0, game })).body,
      ),
      { revision: 1 },
      "precondition: the account holds a saved game state",
    );
    const before = storedSave(f, f.first.id);
    const attempt = { version: 2, basedOn: 1, game: { replaced: true } };
    const refusedBy = async (label, cookie) => {
      assertSaveRefusal(
        await getSave(f, cookie),
        401,
        "unauthenticated",
        `${label} read`,
      );
      assertSaveRefusal(
        await putSave(f, cookie, attempt),
        401,
        "unauthenticated",
        `${label} save`,
      );
      assert.deepEqual(
        storedSave(f, f.first.id),
        before,
        `${label}: unchanged`,
      );
    };
    for (const [label, cookie] of [
      ["absent", null],
      ["foreign key", signedCookie("save-401-live", randomBytes(32))],
      ["unsigned", "__Host-loop2.sid=save-401-live"],
      ["unknown", signedCookie("save-401-unknown", f.keys[0])],
    ])
      await refusedBy(label, cookie);

    // An identifier of the account in place of a session authorizes nothing.
    await refusedBy("account identifier", signedCookie(f.first.id, f.keys[0]));

    const removed = seed(f, "save-401-removed", f.first);
    assert.equal((await getSave(f, removed)).status, 200, "precondition");
    f.runtime.database.destroySession("save-401-removed");
    await refusedBy("removed", removed);

    // The block deletes the account's sessions and keeps its saved game state.
    const blocked = seed(f, "save-401-blocked", f.first);
    assert.equal(
      f.runtime.database.blockAccount("first@example.test").outcome,
      "blocked",
    );
    await refusedBy("blocked", blocked);
    f.inspection
      .prepare("INSERT INTO sessions VALUES (?, ?, ?, ?)")
      .run(
        "save-401-late",
        f.first.id,
        sessionData(f.first, Date.now() + day),
        Date.now() + day,
      );
    await refusedBy(
      "a row past the block",
      signedCookie("save-401-late", f.keys[0]),
    );
    assert.equal(
      f.runtime.database.unblockAccount("first@example.test").outcome,
      "unblocked",
    );
    await refusedBy("blocked, after unblocking", blocked);

    // Control: the account's new session reads and replaces its state.
    const fresh = seed(f, "save-401-fresh", f.first);
    assert.deepEqual(JSON.parse((await getSave(f, fresh)).body), {
      save: { version: 1, revision: 1, game },
    });
    assert.deepEqual(JSON.parse((await putSave(f, fresh, attempt)).body), {
      revision: 2,
    });
  },
);

test(
  "a block committed between the session check and the write stores nothing and answers 401",
  { timeout: 20000 },
  async (t) => {
    // invariant: blocked-account-access
    // decision: D-435 "Writing a saved game state reads its account's blocked state"
    // Fault: a write that does not read the block in its own transaction.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-race", f.first);
    f.hooks.beforeSave = () => {
      f.runtime.database.blockAccount("first@example.test");
      f.hooks.beforeSave = null;
    };
    const raced = await putSave(f, cookie, {
      version: 1,
      basedOn: 0,
      game: { never: "stored" },
    });
    assertSaveRefusal(raced, 401, "unauthenticated", "raced save");
    assert.equal(storedSave(f, f.first.id), undefined);
  },
);

test(
  "the save routes answer null with no save, count revisions from 1, refuse an outdated version before a stale basis and return the game unchanged",
  { timeout: 20000 },
  async (t) => {
    // decision: D-204 "It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none, and replaces it with `PUT /api/saved-game`, whose body holds the version of the shape, the revision the browser last saw and the game"
    // decision: D-209 "The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1, and accepts a save only when it names as its basis the revision of the saved game state the server holds, or 0 where the account has none, refusing every other"
    // decision: D-210 "The server refuses a save of the game state whose version of the shape is lower than the version of the saved game state it holds, comparing that number before the basis of D-209"
    // decision: D-07 "The server holds the players' accounts and each player's saved game state, and computes nothing of the game"
    // D-209 (revision basis), D-210 (version).
    // Faults: the revision check before the version check; a revision that does
    // not advance by one; a game that comes back changed.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-contract", f.first);
    const read = async () => JSON.parse((await getSave(f, cookie)).body);
    const save = async (version, basedOn, game) =>
      putSave(f, cookie, { version, basedOn, game });
    const first = await getSave(f, cookie);
    assert.equal(first.status, 200);
    assert.match(first.headers["content-type"], /^application\/json/);
    assert.equal(first.headers["cache-control"], "no-store");
    assert.deepEqual(JSON.parse(first.body), { save: null });

    // A game whose text has every kind of value, 1e21 among them.
    const game = {
      name: "zażółć gęślą jaźń 🙂",
      list: [1, 2.5, -3, 1e21, true, null, { nested: [] }],
      empty: {},
    };
    const saved = await save(1, 0, game);
    assert.equal(saved.status, 200);
    assert.match(saved.headers["content-type"], /^application\/json/);
    assert.equal(saved.headers["cache-control"], "no-store");
    assert.deepEqual(JSON.parse(saved.body), { revision: 1 });
    assert.deepEqual(await read(), { save: { version: 1, revision: 1, game } });

    // A save of the same version on the basis it saw is revision 2.
    assert.deepEqual(JSON.parse((await save(1, 1, { turn: 2 })).body), {
      revision: 2,
    });
    // A basis other than the stored revision, lower or higher, conflicts.
    for (const basedOn of [0, 1, 3, 99]) {
      assertSaveRefusal(
        await save(1, basedOn, { turn: "lost" }),
        409,
        "save-conflict",
        `basis ${basedOn}`,
      );
    }
    assert.deepEqual(await read(), {
      save: { version: 1, revision: 2, game: { turn: 2 } },
    });

    // A higher version is accepted; the stored version then outranks a stale
    // basis, so an old tab reads "outdated", not "conflict".
    assert.deepEqual(JSON.parse((await save(3, 2, { turn: 3 })).body), {
      revision: 3,
    });
    for (const basedOn of [3, 2, 0]) {
      assertSaveRefusal(
        await save(2, basedOn, { turn: "old tab" }),
        409,
        "save-outdated",
        `version 2 on basis ${basedOn}`,
      );
    }
    assertSaveRefusal(
      await save(3, 2, { turn: "stale" }),
      409,
      "save-conflict",
      "same version, stale basis",
    );
    assert.deepEqual(await read(), {
      save: { version: 3, revision: 3, game: { turn: 3 } },
    });
  },
);

test(
  "each malformed save body is a 400 that stores nothing, and a body that is not an object never reaches the fields",
  { timeout: 20000 },
  async (t) => {
    // decision: D-104 "Input is an object of expected fields with explicit type checks rather than coercion"
    // decision: D-209 "The server gives each save of the game state it accepts a revision one higher than the one before"
    // D-104 (expected fields with explicit type checks, no coercion); trust
    // boundary of the save route.
    // Faults: coercing a string to a number; accepting an extra field, a
    // missing basis, a fraction, an unsafe integer or a game that is not an
    // object.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-malformed", f.first);
    const kept = { version: 2, basedOn: 0, game: { kept: true } };
    assert.equal((await putSave(f, cookie, kept)).status, 200, "precondition");
    const before = storedSave(f, f.first.id);
    const valid = { version: 2, basedOn: 1, game: { turn: 2 } };
    const bodies = [
      ["no version", { basedOn: 1, game: {} }],
      ["no basedOn", { version: 2, game: {} }],
      ["no game", { version: 2, basedOn: 1 }],
      ["extra field", { ...valid, extra: 1 }],
      ["account field", { ...valid, accountId: f.second.id }],
      ["version zero", { ...valid, version: 0 }],
      ["negative version", { ...valid, version: -1 }],
      ["fractional version", { ...valid, version: 1.5 }],
      ["string version", { ...valid, version: "2" }],
      ["null version", { ...valid, version: null }],
      ["boolean version", { ...valid, version: true }],
      ["version beyond the safe range", { ...valid, version: 2 ** 53 }],
      ["huge version", { ...valid, version: 1e300 }],
      ["negative basedOn", { ...valid, basedOn: -1 }],
      ["fractional basedOn", { ...valid, basedOn: 0.5 }],
      ["string basedOn", { ...valid, basedOn: "1" }],
      ["array basedOn", { ...valid, basedOn: [1] }],
      ["basedOn beyond the safe range", { ...valid, basedOn: 2 ** 53 }],
      ["huge basedOn", { ...valid, basedOn: 1e300 }],
      ["null game", { ...valid, game: null }],
      ["array game", { ...valid, game: [] }],
      ["string game", { ...valid, game: '{"turn":2}' }],
      ["number game", { ...valid, game: 7 }],
    ];
    for (const [label, body] of bodies)
      assertSaveRefusal(
        await putSave(f, cookie, body),
        400,
        "invalid-request",
        label,
      );
    for (const [label, text] of [
      ["empty", ""],
      ["broken", "{"],
      ["array", "[]"],
      ["null", "null"],
      ["scalar", "7"],
    ]) {
      const response = await putSave(f, cookie, text);
      assert.equal(response.status, 400, label);
      assert.match(response.headers["content-type"], /^application\/json/);
    }
    assert.deepEqual(storedSave(f, f.first.id), before, "nothing changed");
    // Control: the valid body is accepted.
    assert.deepEqual(JSON.parse((await putSave(f, cookie, valid)).body), {
      revision: 2,
    });

    // A game nested too deep to serialize is refused, not a server failure.
    const depth = 30_000;
    const deep = `{"version":2,"basedOn":2,"game":{"a":${"[".repeat(depth)}${"]".repeat(depth)}}}`;
    assert.ok(
      Buffer.byteLength(deep) < 64 * 1024,
      "precondition: under the body limit",
    );
    const refused = await putSave(f, cookie, deep);
    assertSaveRefusal(refused, 400, "invalid-request", "deep nesting");
    assert.equal(storedSave(f, f.first.id).revision, 2, "nothing changed");
  },
);

test(
  "a game whose text is at most 65 536 bytes, counted after re-serializing, is stored as it is, and a larger one packed",
  { timeout: 20000 },
  async (t) => {
    // decision: D-104 "The session cookie uses SameSite=Strict, and every state-changing route requires exactly the configured serialized HTTPS Origin and an application/json body with at most 512 KiB, counted after unpacking, for the save route `PUT /api/saved-game`, as plain JSON or compressed with gzip, and at most 16 KiB for every other route, the reset route `POST /api/saved-game-reset` included, optional charset allowed, every other compression rejected and a compressed body rejected at every other route, while the server stores at most 64 KiB of each player's saved game state"
    // decision: D-209 "The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1"
    // decision: D-1700 "The server keeps a game whose text has more than 64 KiB packed in the same column, as a JSON string with a marker"
    // D-104 bounds the stored text, D-1700 packs a game over it.
    // Faults: measuring the request's text, or characters, not the stored
    // bytes; a limit off by one.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-large", f.first);
    // `1e21` takes 4 bytes in the request and 5 in the stored text; "ą" takes
    // 2 bytes in both and 1 character. The stored text is
    // {"s":"<ą x 30000><x x pad>","n":[1e+21 x count]}: 6 + 60 000 + pad bytes,
    // then 7 for `","n":[`, 6 per number less the last comma, and 2 for `]}`.
    // count 920, pad 2: 6 + 60 000 + 2 + 7 + 5 519 + 2 = 65 536 bytes exactly.
    const gameOf = (pad, count) => ({
      s: "ą".repeat(30_000) + "x".repeat(pad),
      n: Array.from({ length: count }, () => 1e21),
    });
    const bodyOf = (pad, count, basedOn = 0) =>
      `{"version":1,"basedOn":${basedOn},"game":{"s":"${"ą".repeat(30_000)}${"x".repeat(pad)}","n":[${Array(count).fill("1e21").join(",")}]}}`;
    const exactly = { pad: 2, count: 920, bytes: 65_536 };
    const over = { pad: 3, count: 920, bytes: 65_537 };
    // count 1097, pad 0: 6 + 60 000 + 7 + 6 581 + 2 = 66 596 stored bytes,
    // 36 602 characters, and a request of 65 532 bytes.
    const lengthened = { pad: 0, count: 1_097, bytes: 66_596 };
    for (const { pad, count, bytes } of [exactly, over, lengthened]) {
      assert.equal(
        Buffer.byteLength(JSON.stringify(gameOf(pad, count))),
        bytes,
        "precondition: stored bytes",
      );
      assert.ok(
        Buffer.byteLength(bodyOf(pad, count)) <= 64 * 1024,
        "precondition: the request is within the body limit",
      );
    }
    assert.ok(
      JSON.stringify(gameOf(0, 1_097)).length <= 65_536,
      "precondition: counted in characters it would fit",
    );
    const accepted = await putSave(
      f,
      cookie,
      bodyOf(exactly.pad, exactly.count),
    );
    assert.deepEqual(JSON.parse(accepted.body), { revision: 1 });
    assert.equal(
      storedSave(f, f.first.id).game,
      JSON.stringify(gameOf(exactly.pad, exactly.count)),
      "a text of exactly 65 536 bytes is stored as it is",
    );
    let basedOn = 1;
    for (const { pad, count } of [over, lengthened]) {
      const response = await putSave(f, cookie, bodyOf(pad, count, basedOn));
      basedOn += 1;
      assert.deepEqual(JSON.parse(response.body), { revision: basedOn });
      const { game } = storedSave(f, f.first.id);
      assert.match(game, /^"gzip:[A-Za-z0-9+/]+={0,2}"$/, `${pad} ${count}`);
      const read = JSON.parse((await getSave(f, cookie)).body);
      assert.deepEqual(read.save.game, gameOf(pad, count));
    }
  },
);

const zipped = (body) =>
  gzipSync(typeof body === "string" ? body : JSON.stringify(body));
const gzipHeaders = { "Content-Encoding": "gzip" };

// A text no compression brings below `bytes` times three quarters.
const noise = (bytes) =>
  randomBytes(Math.ceil((bytes * 3) / 4))
    .toString("base64")
    .slice(0, bytes);

// invariant: account-mutation-request-guards
test(
  "the save route takes a body packed with gzip, and no other compression, and no other route takes a packed one",
  { timeout: 20000 },
  async (t) => {
    // decision: D-104 "The session cookie uses SameSite=Strict, and every state-changing route requires exactly the configured serialized HTTPS Origin and an application/json body with at most 512 KiB, counted after unpacking, for the save route `PUT /api/saved-game`, as plain JSON or compressed with gzip, and at most 16 KiB for every other route, the reset route `POST /api/saved-game-reset` included, optional charset allowed, every other compression rejected and a compressed body rejected at every other route"
    // decision: D-204 "The body of `PUT /api/saved-game` goes as JSON compressed with gzip, and the server takes an uncompressed one as well, which tabs of older versions send."
    const f = await accountFixture(t);
    const cookie = seed(f, "save-gzip", f.first);
    const body = { version: 1, basedOn: 0, game: { name: "Łąka" } };
    const packed = await putSave(f, cookie, zipped(body), gzipHeaders);
    assert.deepEqual(JSON.parse(packed.body), { revision: 1 });
    assert.deepEqual(JSON.parse((await getSave(f, cookie)).body).save.game, {
      name: "Łąka",
    });
    const plain = await putSave(f, cookie, { ...body, basedOn: 1 });
    assert.deepEqual(JSON.parse(plain.body), { revision: 2 });
    const named = await putSave(f, cookie, zipped({ ...body, basedOn: 2 }), {
      "Content-Encoding": "GZIP",
    });
    assert.deepEqual(JSON.parse(named.body), { revision: 3 });

    const before = storedSave(f, f.first.id);
    const next = { ...body, basedOn: 3 };
    for (const [encoding, bytes] of [
      ["br", brotliCompressSync(JSON.stringify(next))],
      ["deflate", deflateSync(JSON.stringify(next))],
      ["gzip, gzip", gzipSync(zipped(next))],
      ["identity, gzip", zipped(next)],
      [["gzip", "gzip"], zipped(next)],
    ]) {
      const response = await putSave(f, cookie, bytes, {
        "Content-Encoding": encoding,
      });
      assert.equal(response.status, 415, String(encoding));
    }
    assert.deepEqual(storedSave(f, f.first.id), before, "nothing stored");
    for (const path of [savedGameResetPath, "/api/logout"]) {
      const response = await f.send(path, {
        method: "POST",
        headers: { ...logoutHeaders, ...gzipHeaders, Cookie: cookie },
        body: zipped("{}"),
      });
      assert.equal(response.status, 415, path);
    }
  },
);

test(
  "a broken or cut gzip is a 400 that stores nothing and writes no line, and a body or a game over its limit is a 413 that says the save is too large",
  { timeout: 30000 },
  async (t) => {
    // decision: D-104 "The session cookie uses SameSite=Strict, and every state-changing route requires exactly the configured serialized HTTPS Origin and an application/json body with at most 512 KiB, counted after unpacking, for the save route `PUT /api/saved-game`"
    // Faults: a broken body of a player written as a failure of the server;
    // the limit counted on the packed bytes; an oversize answered with no
    // code, which the game sends again and again.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-limits", f.first);
    const kept = { version: 1, basedOn: 0, game: { kept: true } };
    assert.equal((await putSave(f, cookie, kept)).status, 200, "precondition");
    const before = storedSave(f, f.first.id);
    const logged = captureLog(t);
    const whole = zipped({ version: 1, basedOn: 1, game: { s: noise(500) } });
    const corrupt = Buffer.from(whole);
    corrupt.fill(0xff, 10, 30);
    for (const [label, bytes] of [
      ["not gzip at all", Buffer.from(JSON.stringify(kept))],
      ["corrupt", corrupt],
      ["cut short", whole.subarray(0, whole.length - 20)],
    ])
      assertSaveRefusal(
        await putSave(f, cookie, bytes, gzipHeaders),
        400,
        "invalid-request",
        label,
      );
    assert.deepEqual(logged, [], "no line in the server's log");

    const sized = (bytes) => {
      const empty = JSON.stringify({ version: 1, basedOn: 1, game: { s: "" } });
      return empty.replace('""', `"${"x".repeat(bytes - empty.length)}"`);
    };
    const limit = 524_288;
    assert.equal(Buffer.byteLength(sized(limit + 1)), limit + 1);
    // Twenty million spaces pack to a few kilobytes.
    const bomb = zipped(`${" ".repeat(20_000_000)}${JSON.stringify(kept)}`);
    assert.ok(bomb.length < 65_536, "precondition: small on the wire");
    for (const [label, bytes, headers] of [
      ["plain over the limit", sized(limit + 1), {}],
      ["unpacked over the limit", zipped(sized(limit + 1)), gzipHeaders],
      ["a small body unpacking to far more", bomb, gzipHeaders],
      [
        "a game packed over 65 536 bytes",
        zipped({ version: 1, basedOn: 1, game: { s: noise(100_000) } }),
        gzipHeaders,
      ],
    ])
      assertSaveRefusal(
        await putSave(f, cookie, bytes, headers),
        413,
        "save-too-large",
        label,
      );
    assert.deepEqual(storedSave(f, f.first.id), before, "nothing stored");
    assert.deepEqual(logged, [], "no line in the server's log");
    const exact = await putSave(f, cookie, zipped(sized(limit)), gzipHeaders);
    assert.deepEqual(JSON.parse(exact.body), { revision: 2 });
  },
);

// invariant: account-session-authorization
test(
  "a save with no valid session is a 401 before its body is read, so nothing of the body is held or unpacked",
  { timeout: 20000 },
  async (t) => {
    // Fault: the body read and unpacked before the session is looked at, so a
    // sender with no account makes the server hold it for as long as it likes.
    const f = await accountFixture(t);
    const blocked = seed(f, "save-blocked-first", f.second);
    f.runtime.database.blockAccount(f.second.email);
    for (const cookie of [undefined, "__Host-loop2.sid=forged", blocked]) {
      // The headers and the start of a packed body, which never ends.
      const status = await new Promise((resolve, reject) => {
        const headers = { ...logoutHeaders, ...gzipHeaders };
        if (cookie) headers.Cookie = cookie;
        const sent = request(
          {
            hostname: "127.0.0.1",
            port: f.to,
            path: savedGamePath,
            method: "PUT",
            headers: { ...headers, "Content-Length": "65536" },
            agent: false,
          },
          (incoming) => {
            clearTimeout(deadline);
            resolve(incoming.statusCode);
            sent.destroy();
          },
        );
        const deadline = setTimeout(() => {
          sent.destroy();
          reject(new Error("no answer while the body is unfinished"));
        }, 5000);
        sent.on("error", reject);
        sent.write(zipped(" ".repeat(1000)));
      });
      assert.equal(status, 401, String(cookie));
    }
    assert.equal(storedSave(f, f.first.id), undefined);
  },
);

// invariant: saved-state-http-exchange
test(
  "a save of six earning loops, a seventh character and the largest journey goes through the save and the load route whole, kept as a string in a database of schema version 6",
  { timeout: 60000 },
  async (t) => {
    // decision: D-1700 "The server keeps a game whose text has more than 64 KiB packed in the same column, as a JSON string with a marker, while its tables and the version of its schema stay, so that older code starts on the database."
    // decision: D-204 "The body of `PUT /api/saved-game` goes as JSON compressed with gzip"
    const f = await accountFixture(t);
    const cookie = seed(f, "save-six-loops", f.first);
    grantPrevious(f, f.first.email);
    const { version, game } = largeSave();
    assert.ok(
      Buffer.byteLength(JSON.stringify(game)) > 2 * 65_536,
      "precondition: far over what the column held as text",
    );
    assert.equal(
      new Set(Object.values(game.loops).map(({ run }) => run.seed)).size,
      6,
      "precondition: six loops of different seeds",
    );
    const saved = await putSave(
      f,
      cookie,
      zipped({ version, basedOn: 0, game }),
      gzipHeaders,
    );
    assert.deepEqual(JSON.parse(saved.body), { revision: 1 });
    const read = JSON.parse((await getSave(f, cookie)).body);
    assert.deepEqual(read.save, {
      version,
      revision: 1,
      game: JSON.parse(JSON.stringify(game)),
    });

    const stored = storedSave(f, f.first.id).game;
    assert.equal(typeof JSON.parse(stored), "string");
    assert.equal(
      f.inspection.prepare("PRAGMA user_version").get().user_version,
      6,
    );

    // The previous save of a new game over it is the kept text, given back whole.
    const next = { version, basedOn: 1, game: {}, afterRefusedLoad: true };
    assert.equal((await putSave(f, cookie, next)).status, 200);
    assert.equal(storedPrevious(f, f.first.id).game, stored);
    const previous = JSON.parse((await getPrevious(f, cookie)).body);
    assert.deepEqual(previous.previous.game, JSON.parse(JSON.stringify(game)));
  },
);

const previousSavedGamePath = "/api/previous-saved-game";
const savedGameResetPath = "/api/saved-game-reset";

function grantPrevious(f, email) {
  assert.equal(
    f.runtime.database.setPreviousSavePrivilege(email, true).outcome,
    "granted",
    "precondition: the previous-save privilege",
  );
}

function getPrevious(f, cookie, extra = {}, path = previousSavedGamePath) {
  return readAccount(f, cookie, path, extra);
}

function resetSave(
  f,
  cookie,
  body = "{}",
  extra = {},
  path = savedGameResetPath,
) {
  const headers = { ...logoutHeaders, ...extra };
  if (cookie) headers.Cookie = cookie;
  return f.send(path, { method: "POST", headers, body });
}

function storedPrevious(f, accountId) {
  return f.inspection
    .prepare(
      "SELECT version, revision, game FROM previous_saves WHERE account_id = ?",
    )
    .get(accountId);
}

// Everything the new routes may change of an account: its current and previous save.
function savesOf(f, accountId) {
  return {
    current: storedSave(f, accountId),
    previous: storedPrevious(f, accountId),
  };
}

test(
  "no session, a forged or removed session and a blocked account get JSON 401 on both previous-save routes and change no save",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-session-authorization
    // invariant: blocked-account-access
    // invariant: previous-save-slot
    // decision: D-101 "Expired, removed or invalid sessions authorize nothing"
    // Faults: a route without the session guard; a reset that moves the save of
    // an account the session does not name; a block read only from the session.
    const f = await accountFixture(t);
    const own = seed(f, "previous-401-live", f.first);
    grantPrevious(f, "first@example.test");
    assert.equal(
      (await putSave(f, own, { version: 1, basedOn: 0, game: { turn: 1 } }))
        .status,
      200,
    );
    assert.equal(
      (await putSave(f, own, { version: 2, basedOn: 1, game: { turn: 2 } }))
        .status,
      200,
    );
    const before = savesOf(f, f.first.id);
    assert.ok(before.previous, "precondition: a previous save");
    const refusedBy = async (label, cookie) => {
      assertSaveRefusal(
        await getPrevious(f, cookie),
        401,
        "unauthenticated",
        `${label} read`,
      );
      assertSaveRefusal(
        await resetSave(f, cookie),
        401,
        "unauthenticated",
        `${label} reset`,
      );
      assert.deepEqual(savesOf(f, f.first.id), before, `${label}: unchanged`);
    };
    for (const [label, cookie] of [
      ["absent", null],
      ["foreign key", signedCookie("previous-401-live", randomBytes(32))],
      ["unsigned", "__Host-loop2.sid=previous-401-live"],
      ["unknown", signedCookie("previous-401-unknown", f.keys[0])],
    ])
      await refusedBy(label, cookie);
    await refusedBy("account identifier", signedCookie(f.first.id, f.keys[0]));

    const removed = seed(f, "previous-401-removed", f.first);
    assert.equal((await getPrevious(f, removed)).status, 200, "precondition");
    f.runtime.database.destroySession("previous-401-removed");
    await refusedBy("removed", removed);

    const blocked = seed(f, "previous-401-blocked", f.first);
    assert.equal(
      f.runtime.database.blockAccount("first@example.test").outcome,
      "blocked",
    );
    await refusedBy("blocked", blocked);
    assert.equal(
      f.runtime.database.unblockAccount("first@example.test").outcome,
      "unblocked",
    );
    await refusedBy("blocked, after unblocking", blocked);
  },
);

test(
  "a block committed between the session check and the reset moves nothing and answers 401",
  { timeout: 20000 },
  async (t) => {
    // invariant: blocked-account-access
    // invariant: previous-save-slot
    // decision: D-402 "For „Wszystko” the page then sends `POST /api/saved-game-reset`, and the server, in one transaction that reads the account's blocked state, its privilege and its saved game state, moves the saved game state to the previous save (D-399)"
    // decision: D-435 "The reset of the game reads the account's blocked state"
    // Fault: a reset that reads the block outside its own transaction.
    const f = await accountFixture(t);
    const cookie = seed(f, "previous-race", f.first);
    grantPrevious(f, "first@example.test");
    assert.equal(
      (await putSave(f, cookie, { version: 1, basedOn: 0, game: { turn: 1 } }))
        .status,
      200,
    );
    const before = savesOf(f, f.first.id);
    f.hooks.beforeSavedReset = () => {
      f.runtime.database.blockAccount("first@example.test");
      f.hooks.beforeSavedReset = null;
    };
    assertSaveRefusal(
      await resetSave(f, cookie),
      401,
      "unauthenticated",
      "raced reset",
    );
    assert.deepEqual(savesOf(f, f.first.id), before, "nothing moved");
  },
);

test(
  "an account without the previous-save privilege gets 403 on both routes whatever its slot holds, and its saves stay",
  { timeout: 20000 },
  async (t) => {
    // invariant: previous-save-slot
    // decision: D-109 "A visitor may create an account or attempt credential login subject to the transport, origin, input and admission guards, and may ask for a password-reset link subject to the transport, origin and input guards; an emailed confirmation link alone, under the transport, origin and input guards, authorizes confirming the address of its own account; a password-reset link alone, under the same guards and with or without a session, authorizes setting a new password of its own account and nothing else; and a valid server-side session alone authorizes reading its own account, reading and replacing its own account's saved game state, reading its own account's previous save and starting its own account's game from zero, each of those two for an account that holds the previous-save privilege (D-400)"
    // decision: D-400 "One flag covers restoring the previous save (D-544) and „Zacznij od nowa” (D-402), and the server reads it in the request: `GET /api/previous-saved-game` and `POST /api/saved-game-reset` answer JSON 403 with the code `previous-save-forbidden` to a signed-in account without it, whatever its previous save holds"
    // Faults: a route answering the slot's existence to an account without the
    // privilege; a reset that moves the save without the privilege.
    const f = await accountFixture(t);
    const withSlot = seed(f, "previous-403-slot", f.first);
    const bare = seed(f, "previous-403-bare", f.second);
    assert.equal(
      (
        await putSave(f, withSlot, {
          version: 1,
          basedOn: 0,
          game: { turn: 1 },
        })
      ).status,
      200,
    );
    assert.equal(
      (
        await putSave(f, withSlot, {
          version: 2,
          basedOn: 1,
          game: { turn: 2 },
        })
      ).status,
      200,
    );
    assert.equal(
      (
        await putSave(f, bare, {
          version: 1,
          basedOn: 0,
          game: { turn: "bare" },
        })
      ).status,
      200,
    );
    assert.ok(storedPrevious(f, f.first.id), "precondition: a slot holds one");
    assert.equal(storedPrevious(f, f.second.id), undefined, "precondition");
    const before = {
      first: savesOf(f, f.first.id),
      second: savesOf(f, f.second.id),
    };
    for (const [label, cookie] of [
      ["with a slot", withSlot],
      ["with no slot", bare],
    ]) {
      assertSaveRefusal(
        await getPrevious(f, cookie),
        403,
        "previous-save-forbidden",
        `${label} read`,
      );
      assertSaveRefusal(
        await resetSave(f, cookie),
        403,
        "previous-save-forbidden",
        `${label} reset`,
      );
    }
    assert.deepEqual(
      { first: savesOf(f, f.first.id), second: savesOf(f, f.second.id) },
      before,
      "nothing moved",
    );
  },
);

test(
  "a privileged account reads null, then the document of its slot; a save of a higher version fills it, and the privilege off stops the reads and keeps the slot",
  { timeout: 20000 },
  async (t) => {
    // invariant: previous-save-slot
    // decision: D-399 "The server keeps for every account, with the previous-save privilege (D-400) or without it, at most one previous save: the saved game state that an accepted save of a higher version (D-210), an accepted save marked as one that replaces the stored game by another game (D-204) or a reset of the whole game (D-402) replaced, a later move replacing the previous save an earlier one left"
    // decision: D-399 "The previous save is a saved game state of the same form as the current one, with the version, the revision and the game as the server stored them"
    // decision: D-400 "One flag covers restoring the previous save (D-544) and „Zacznij od nowa” (D-402), and the server reads it in the request: `GET /api/previous-saved-game` and `POST /api/saved-game-reset` answer JSON 403 with the code `previous-save-forbidden` to a signed-in account without it"
    // decision: D-400 "The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed`"
    // decision: D-209 "The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1"
    // decision: D-206 "The game discards a saved game state of any other version, or one whose version or whose game cannot be read, loading none of it as a game, and starts the player anew; the server keeps the document that a save of a higher version replaces as the previous save (D-399)"
    // Faults: a save of the same version filling the slot; a save of a higher
    // version storing the incoming document as the previous one; the slot
    // dropped when the privilege goes; the account answer lacking the flag.
    const f = await accountFixture(t);
    const cookie = seed(f, "previous-read", f.first);
    const account = async () => JSON.parse((await readAccount(f, cookie)).body);
    assert.equal(
      JSON.parse((await readAccount(f, cookie)).body).previousSaveAllowed,
      false,
      "the account answer without the privilege",
    );
    grantPrevious(f, "first@example.test");
    assert.equal(
      JSON.parse((await readAccount(f, cookie)).body).previousSaveAllowed,
      true,
      "the account answer with the privilege",
    );
    const none = await getPrevious(f, cookie);
    assert.equal(none.status, 200);
    assert.match(none.headers["content-type"], /^application\/json/);
    assert.equal(none.headers["cache-control"], "no-store");
    assert.deepEqual(JSON.parse(none.body), { previous: null });

    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 1,
            basedOn: 0,
            game: { steps: [1] },
          })
        ).body,
      ),
      { revision: 1 },
    );
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 1,
            basedOn: 1,
            game: { steps: [2] },
          })
        ).body,
      ),
      { revision: 2 },
    );
    assert.deepEqual(
      JSON.parse((await getPrevious(f, cookie)).body),
      { previous: null },
      "a save of the same version fills no slot",
    );
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 2,
            basedOn: 2,
            game: { steps: [3] },
          })
        ).body,
      ),
      { revision: 3 },
    );
    assert.deepEqual(JSON.parse((await getPrevious(f, cookie)).body), {
      previous: { version: 1, game: { steps: [2] } },
    });
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 3,
            basedOn: 3,
            game: { steps: [4] },
          })
        ).body,
      ),
      { revision: 4 },
    );
    assert.deepEqual(JSON.parse((await getPrevious(f, cookie)).body), {
      previous: { version: 2, game: { steps: [3] } },
    });

    const slot = storedPrevious(f, f.first.id);
    assert.equal(
      f.runtime.database.setPreviousSavePrivilege("first@example.test", false)
        .outcome,
      "revoked",
    );
    assertSaveRefusal(
      await getPrevious(f, cookie),
      403,
      "previous-save-forbidden",
      "read after the revoke",
    );
    assertSaveRefusal(
      await resetSave(f, cookie),
      403,
      "previous-save-forbidden",
      "reset after the revoke",
    );
    assert.deepEqual(storedPrevious(f, f.first.id), slot, "the slot stays");
    assert.equal((await account()).previousSaveAllowed, false);
    grantPrevious(f, "first@example.test");
    assert.deepEqual(JSON.parse((await getPrevious(f, cookie)).body), {
      previous: { version: 2, game: { steps: [3] } },
    });
  },
);

test(
  "a save marked as the first after a refused load moves the stored save of the same version into the previous slot, while an unmarked save and one marked false move nothing",
  { timeout: 20000 },
  async (t) => {
    // invariant: previous-save-slot
    // decision: D-399 "An accepted save so marked — the first after a refused load, a carried game included (D-206, D-213), after a restore (D-544) or after a reset of a part of the game (D-402) — moves the stored saved game state into the previous save whatever the version of either, in the transaction that writes the save, the server knowing the save by its mark alone and reading nothing of the game."
    // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`, and the server takes a body of the three fields alone or of the three and `afterRefusedLoad`, refuses one whose `afterRefusedLoad` is no boolean as an invalid request, and reads a missing `afterRefusedLoad` as `false`."
    // Faults: a marked save of the same version moving nothing; an unmarked save
    // or one marked false moving the stored save; a marked save the server
    // refuses still moving it.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-mark-move", f.first);
    grantPrevious(f, "first@example.test");
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 1,
            basedOn: 0,
            game: { steps: [1] },
          })
        ).body,
      ),
      { revision: 1 },
    );
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 1,
            basedOn: 1,
            game: { steps: [2] },
          })
        ).body,
      ),
      { revision: 2 },
    );
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 1,
            basedOn: 2,
            game: { steps: [3] },
            afterRefusedLoad: false,
          })
        ).body,
      ),
      { revision: 3 },
    );
    assert.deepEqual(
      JSON.parse((await getPrevious(f, cookie)).body),
      { previous: null },
      "an unmarked save and one marked false fill no slot",
    );

    assertSaveRefusal(
      await putSave(f, cookie, {
        version: 1,
        basedOn: 0,
        game: { steps: [9] },
        afterRefusedLoad: true,
      }),
      409,
      "save-conflict",
      "a marked save on a stale basis",
    );
    assert.deepEqual(
      JSON.parse((await getPrevious(f, cookie)).body),
      { previous: null },
      "a refused marked save moves nothing",
    );

    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 1,
            basedOn: 3,
            game: { steps: [4] },
            afterRefusedLoad: true,
          })
        ).body,
      ),
      { revision: 4 },
    );
    assert.deepEqual(JSON.parse((await getPrevious(f, cookie)).body), {
      previous: { version: 1, game: { steps: [3] } },
    });
    assert.deepEqual(JSON.parse((await getSave(f, cookie)).body), {
      save: { version: 1, revision: 4, game: { steps: [4] } },
    });
  },
);

test(
  "a save whose mark is no boolean is a 400 invalid-request that stores and moves nothing, and the three fields alone are accepted",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-mutation-request-guards
    // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`, and the server takes a body of the three fields alone or of the three and `afterRefusedLoad`, refuses one whose `afterRefusedLoad` is no boolean as an invalid request, and reads a missing `afterRefusedLoad` as `false`."
    // decision: D-104 "Input is an object of expected fields with explicit type checks rather than coercion"
    // Faults: a mark read as true from any value that is not the boolean; a
    // refused mark that still writes the save or moves the previous one.
    const f = await accountFixture(t);
    const cookie = seed(f, "save-mark-refused", f.first);
    grantPrevious(f, "first@example.test");
    assert.equal(
      (
        await putSave(f, cookie, {
          version: 1,
          basedOn: 0,
          game: { steps: [1] },
        })
      ).status,
      200,
      "precondition",
    );
    const before = savesOf(f, f.first.id);
    const valid = { version: 1, basedOn: 1, game: { steps: [2] } };
    for (const [label, mark] of [
      ["the string true", "true"],
      ["the string false", "false"],
      ["the number one", 1],
      ["null", null],
      ["an object", {}],
      ["an array", [true]],
    ])
      assertSaveRefusal(
        await putSave(f, cookie, { ...valid, afterRefusedLoad: mark }),
        400,
        "invalid-request",
        label,
      );
    assert.deepEqual(savesOf(f, f.first.id), before, "nothing stored or moved");
    assert.deepEqual(
      JSON.parse((await putSave(f, cookie, valid)).body),
      { revision: 2 },
      "control: the three fields alone are accepted",
    );
  },
);

test(
  "the reset moves the save to the previous slot and answers 204, a second reset changes nothing, and a card on another revision then gets the conflict",
  { timeout: 20000 },
  async (t) => {
    // invariant: previous-save-slot
    // decision: D-402 "For „Wszystko” the page then sends `POST /api/saved-game-reset`, and the server, in one transaction that reads the account's blocked state, its privilege and its saved game state, moves the saved game state to the previous save (D-399) and leaves the account with none, answering 204 also where there was nothing to move"
    // decision: D-402 "On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once, with one sentence above it that the game starts anew and the previous game waits as the previous save; D-209 is unchanged, so a save of the old game that reaches the server later, based on a revision other than 0, is refused"
    // decision: D-209 "The server gives each save of the game state it accepts a revision one higher than the one before, starting at 1, and accepts a save only when it names as its basis the revision of the saved game state the server holds, or 0 where the account has none, refusing every other"
    // D-209: a basis other than 0 after the reset is refused as a conflict.
    // Faults: the current save kept beside the previous one; the second reset
    // replacing the slot; a reset answered 204 with a body; an event for a
    // reset that moved nothing.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const cookie = seed(f, "previous-reset", f.first);
    grantPrevious(f, "first@example.test");
    const game = { owner: "first", programs: ["Las"] };
    assert.equal(
      (await putSave(f, cookie, { version: 2, basedOn: 0, game })).status,
      200,
    );
    const moved = await resetSave(f, cookie);
    assert.equal(moved.status, 204);
    assert.equal(moved.body, "");
    assert.equal(storedSave(f, f.first.id), undefined, "no current save");
    assert.deepEqual(JSON.parse((await getPrevious(f, cookie)).body), {
      previous: { version: 2, game },
    });
    const slot = storedPrevious(f, f.first.id);

    const again = await resetSave(f, cookie);
    assert.equal(again.status, 204);
    assert.equal(again.body, "");
    assert.deepEqual(storedPrevious(f, f.first.id), slot, "the slot stays");

    assertSaveRefusal(
      await putSave(f, cookie, {
        version: 2,
        basedOn: 2,
        game: { turn: "old card" },
      }),
      409,
      "save-conflict",
      "a card on another revision",
    );
    assert.equal(
      storedSave(f, f.first.id),
      undefined,
      "the conflict stores nothing",
    );
    assert.deepEqual(
      JSON.parse(
        (
          await putSave(f, cookie, {
            version: 2,
            basedOn: 0,
            game: { turn: "new" },
          })
        ).body,
      ),
      { revision: 1 },
      "a save on basis 0 starts the new game",
    );
    assert.deepEqual(JSON.parse((await getPrevious(f, cookie)).body), {
      previous: { version: 2, game },
    });
    assert.deepEqual(
      logged.map(fieldsOf).filter((line) => line.event === "saved-game-reset"),
      [{ event: "saved-game-reset", accountId: f.first.id }],
      "one line, for the move only",
    );
  },
);

test(
  "a reset with any field is a 400 that moves nothing, and no request names an account",
  { timeout: 20000 },
  async (t) => {
    // invariant: player-save-isolation
    // invariant: previous-save-slot
    // decision: D-104 "Input is an object of expected fields with explicit type checks rather than coercion"
    // Faults: a body field read as the account; the query or a header choosing
    // another account's save.
    const f = await accountFixture(t);
    const cookie = seed(f, "previous-named", f.first);
    const otherCookie = seed(f, "previous-named-other", f.second);
    grantPrevious(f, "first@example.test");
    grantPrevious(f, "second@example.test");
    assert.equal(
      (
        await putSave(f, cookie, {
          version: 1,
          basedOn: 0,
          game: { owner: "first" },
        })
      ).status,
      200,
    );
    assert.equal(
      (
        await putSave(f, otherCookie, {
          version: 1,
          basedOn: 0,
          game: { owner: "second" },
        })
      ).status,
      200,
    );
    assert.equal(
      (
        await putSave(f, cookie, {
          version: 2,
          basedOn: 1,
          game: { owner: "first" },
        })
      ).status,
      200,
    );
    const before = {
      first: savesOf(f, f.first.id),
      second: savesOf(f, f.second.id),
    };
    for (const body of [
      { accountId: f.second.id },
      { id: f.second.id },
      { email: "second@example.test" },
      { padding: "x" },
    ]) {
      assertSaveRefusal(
        await resetSave(f, cookie, JSON.stringify(body)),
        400,
        "invalid-request",
        JSON.stringify(body),
      );
    }
    assert.deepEqual(
      { first: savesOf(f, f.first.id), second: savesOf(f, f.second.id) },
      before,
      "refused resets move nothing",
    );

    // The field check stands before the session: a body with a field is the
    // same 400 for a caller with no session and one with a forged cookie.
    for (const [label, sessionless] of [
      ["absent", null],
      ["forged", signedCookie("previous-named", randomBytes(32))],
    ])
      assertSaveRefusal(
        await resetSave(f, sessionless, '{"accountId":"x"}'),
        400,
        "invalid-request",
        `a field with a ${label} session`,
      );
    assert.deepEqual(
      { first: savesOf(f, f.first.id), second: savesOf(f, f.second.id) },
      before,
      "refused resets without a session move nothing",
    );

    const named = await resetSave(
      f,
      cookie,
      "{}",
      { "X-Account-Id": f.second.id },
      `${savedGameResetPath}?accountId=${f.second.id}&id=${f.second.id}`,
    );
    assert.equal(named.status, 204);
    assert.equal(
      storedSave(f, f.first.id),
      undefined,
      "the session's save moved",
    );
    assert.deepEqual(
      savesOf(f, f.second.id),
      before.second,
      "the other is untouched",
    );
    const read = await getPrevious(
      f,
      otherCookie,
      { "X-Account-Id": f.first.id },
      `${previousSavedGamePath}?accountId=${f.first.id}`,
    );
    assert.deepEqual(JSON.parse(read.body), { previous: null });
  },
);

// The field names of a line (D-252): what a fault of the code or a crafted
// request would add to a line stands outside them.
const lineFields = new Set([
  "event",
  "failure",
  "kind",
  "code",
  "errcode",
  "place",
  "accountId",
  "linkPurpose",
]);

function assertPlainLines(logged, forbidden) {
  assert.ok(logged.length > 0, "precondition: something was logged");
  for (const line of logged) {
    assert.doesNotMatch(line, /[\r\n]/, "one line");
    for (const key of Object.keys(JSON.parse(line)))
      assert.ok(lineFields.has(key), `the field ${key} in ${line}`);
    for (const value of forbidden)
      assert.ok(!line.includes(value), `${value} in ${line}`);
  }
}

test(
  "each business event of the server leaves one line with the account's number, and no line holds an address, a secret or a request's content",
  { timeout: 30000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    // decision: D-252 "The product logs changes of a player's account and of access to it and operations that change what runs on the server or its backup, and no progress of a game"
    // decision: D-152 "They can start playing before confirming the email address; a confirmation message establishes that address for account recovery"
    // decision: D-152 "A player resets a forgotten password by a single-use link sent to the previously confirmed email address, without operator assistance"
    // D-252, the events of the guidelines' list. Faults: an event with no line
    // or two; a sign-in after a registration with none; a line under another
    // account; an address, token, password or client address in a line.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const email = "events@example.test";
    const clientAddress = "198.51.100.77";
    const created = await register(f, email, { address: clientAddress });
    assert.equal(created.status, 201);
    const accountId = JSON.parse(created.body).id;
    const confirmation = lastToken(f);
    const confirmed = await post(f, "/api/email-confirmation", {
      token: confirmation,
    });
    assert.equal(confirmed.status, 204);
    const signedIn = await login(f, email, password, {
      address: clientAddress,
    });
    assert.equal(signedIn.status, 200);
    const { cookie } = issuedSession(signedIn, "login");
    assert.equal(
      f.runtime.database.setPreviousSavePrivilege(email, true).outcome,
      "granted",
    );
    assert.equal(
      (await putSave(f, cookie, { version: 1, basedOn: 0, game: { turn: 1 } }))
        .status,
      200,
    );
    assert.equal((await resetSave(f, cookie)).status, 204);
    assert.equal((await logout(f, cookie)).status, 204);
    assert.equal((await askReset(f, email)).status, 204);
    await waitFor(() => f.mailer.messages.length === 2, "the reset message");
    await waitFor(
      () => logged.some((line) => line.includes("message-sent")),
      "the message is sent",
    );
    const reset = resetTokenOf(f.mailer.messages.at(-1));
    assert.equal((await setPassword(f, reset)).status, 204);

    const confirmationLine = { accountId, linkPurpose: "email-confirmation" };
    const resetLine = { accountId, linkPurpose: "password-reset" };
    assert.deepEqual(logged.map(fieldsOf), [
      { event: "account-created", accountId },
      { event: "signed-in", accountId },
      { event: "link-issued", ...confirmationLine },
      { event: "message-sent", ...confirmationLine },
      { event: "email-confirmed", accountId },
      { event: "signed-in", accountId },
      { event: "saved-game-reset", accountId },
      { event: "signed-out", accountId },
      { event: "link-issued", ...resetLine },
      { event: "message-sent", ...resetLine },
      { event: "password-set", accountId },
    ]);
    assertPlainLines(logged, [
      email,
      clientAddress,
      password,
      newPassword,
      confirmation,
      reset,
      cookie,
    ]);
  },
);

test(
  "an expected refusal and a message that was not sent leave no line of success, and a refusal no line at all",
  { timeout: 30000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "The product logs changes of a player's account and of access to it"
    // The guidelines' rule on recording a failure: a refusal is an answer, not
    // a failure. Faults: a refused login or link written as an event or as a
    // failure; a message written as sent when its sending failed.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    assert.equal(
      (await login(f, "first@example.test", "the wrong password")).status,
      401,
    );
    assert.equal(
      (
        await post(f, "/api/email-confirmation", {
          token: randomBytes(32).toString("base64url"),
        })
      ).status,
      400,
    );
    assert.deepEqual(logged, []);

    f.mailer.outcome = "failed";
    const account = confirmedAccount(f, "unsent@example.test");
    assert.equal((await askReset(f, account.email)).status, 204);
    await waitFor(() => f.mailer.messages.length === 1, "the message");
    await waitFor(() => logged.length >= 1, "the link's line");
    await afterEarlierWork(f);
    assert.deepEqual(
      logged
        .map(fieldsOf)
        .filter((line) => line.accountId === account.id)
        .map((line) => line.event),
      ["link-issued"],
    );
  },
);

test(
  "a browser that breaks off sending a request body is refused and leaves no failure line",
  { timeout: 20000 },
  async (t) => {
    // decision: D-353 "A browser that breaks off sending the body of a request is an expected refusal"
    // D-353: a break-off is an expected refusal, like a body too large or
    // broken. Fault: the break-off answered as a server failure, with its
    // line written by the error handler.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const arrived = new Promise((resolve) =>
      f.listening.once("request", resolve),
    );
    const outgoing = request({
      hostname: "127.0.0.1",
      port: f.to,
      path: "/api/session",
      method: "POST",
      agent: false,
      headers: { ...logoutHeaders, "Content-Length": 64 },
    });
    // The client's own error on the broken connection is the case, not a fault.
    outgoing.on("error", () => {});
    outgoing.write('{"email":"first@example.test"');
    await arrived;
    outgoing.destroy();
    await waitFor(
      async () => (await f.connections()) === 0,
      "connection closed",
    );
    assert.deepEqual(
      failureLines(logged),
      [],
      "no failure line for a break-off",
    );
    // The server still answers after the break-off.
    const after = await f.send("/api/account", { headers: proxyHeaders });
    assert.equal(after.status, 401);
  },
);

test(
  "every failure the server handles leaves a line of its kind, code and place, with the account's number, and no text of the error or the request",
  { timeout: 30000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    // D-252. The trust boundary too: the request of the first case
    // is crafted to end a line and start another, which JSON keeps in its
    // field. Faults: a failure with no line, as each of these had; a line
    // without its cause; the error's message, which SQLite takes from the
    // trigger, in the line.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const quoted = "synthetic first@example.test";
    const refusing = (name, on) => `
      CREATE TRIGGER ${name} BEFORE ${on}
      BEGIN SELECT RAISE(ABORT, '${quoted}'); END;
    `;
    const failureAfter = async (act) => {
      logged.length = 0;
      await act();
      await waitFor(() => failureLines(logged).length >= 1, "a failure line");
      assertPlainLines(logged, [quoted, "crafted", "first@"]);
      return failureLines(logged);
    };
    const cookie = seed(f, "failures", f.first);
    const databaseFault = {
      kind: "Error",
      code: "ERR_SQLITE_ERROR",
      errcode: 1811,
    };

    f.inspection.exec(refusing("refuse_save", "INSERT ON saved_games"));
    const [request] = await failureAfter(async () => {
      const response = await putSave(
        f,
        cookie,
        { version: 1, basedOn: 0, game: {} },
        { "X-Crafted": 'crafted"}{"event":"signed-in"}' },
        `${savedGamePath}?crafted=%22%7D%0A%7B%22event%22`,
      );
      assert.equal(response.status, 500);
      assert.deepEqual(JSON.parse(response.body), {
        error: "Account service failed",
      });
    });
    assert.deepEqual(request, {
      failure: "request",
      ...databaseFault,
      place: "app.errors",
      accountId: f.first.id,
    });
    f.inspection.exec("DROP TRIGGER refuse_save");

    f.inspection.exec(refusing("refuse_logout", "DELETE ON sessions"));
    const [ended] = await failureAfter(async () =>
      assert.equal((await logout(f, cookie)).status, 500),
    );
    assert.deepEqual(ended, {
      failure: "logout",
      ...databaseFault,
      place: "account-routes.logout",
      accountId: f.first.id,
    });
    f.inspection.exec("DROP TRIGGER refuse_logout");

    f.inspection.exec(refusing("refuse_session", "INSERT ON sessions"));
    const password_ = "the password of the account";
    const hashed = await hashPassword(password_);
    const account = f.runtime.database.createAccount(
      "stored@example.test",
      hashed,
    );
    const [stored] = await failureAfter(async () =>
      assert.equal(
        (await login(f, "stored@example.test", password_)).status,
        503,
      ),
    );
    assert.deepEqual(stored, {
      failure: "session",
      ...databaseFault,
      place: "account-routes.establishSession",
      accountId: account.id,
    });
    f.inspection.exec("DROP TRIGGER refuse_session");

    const link = { accountId: f.second.id, linkPurpose: "email-confirmation" };
    const resend = async () => {
      const response = await post(
        f,
        "/api/email-confirmation-message",
        {},
        { cookie: seed(f, randomUUID(), f.second) },
      );
      assert.equal(outcomeOf(response, 200, "resend"), "failed");
    };
    f.mailer.outcome = "reject";
    assert.deepEqual((await failureAfter(resend))[0], {
      failure: "mail",
      kind: "Error",
      code: "none",
      place: "account-routes.boundedSending",
      ...link,
    });
    f.mailer.outcome = "sent";

    const send = f.mailer.send;
    f.mailer.send = () => {
      throw new TypeError(quoted);
    };
    t.after(() => {
      f.mailer.send = send;
    });
    assert.deepEqual((await failureAfter(resend))[0], {
      failure: "mail",
      kind: "TypeError",
      code: "none",
      place: "account-routes.sendLinkMessage",
      ...link,
    });
    f.mailer.send = send;

    f.inspection.exec(refusing("refuse_link", "INSERT ON emailed_links"));
    assert.deepEqual((await failureAfter(resend))[0], {
      failure: "link-record",
      ...databaseFault,
      place: "account-routes.sendLinkMessage",
      ...link,
    });
    f.inspection.exec("DROP TRIGGER refuse_link");
  },
);

test(
  "a route's deadline on a mailer that never answers writes the deadline as its reason",
  { timeout: 20000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    // D-252: a failure with no error of the library names its reason.
    const f = await accountFixture(t, { sendingDeadline: 100 });
    const logged = captureLog(t);
    f.mailer.outcome = "never";
    const response = await post(
      f,
      "/api/email-confirmation-message",
      {},
      { cookie: seed(f, "deadline", f.second) },
    );
    assert.equal(outcomeOf(response, 200, "resend"), "failed");
    assert.deepEqual(failureLines(logged), [
      {
        failure: "mail",
        kind: "ReasonedFailure",
        code: "DEADLINE",
        place: "account-routes.boundedSending",
        accountId: f.second.id,
        linkPurpose: "email-confirmation",
      },
    ]);
  },
);

// The session library reports a store that failed as the response ends, through
// the `next` it was given, where the request may be past every layer. The fault
// each case guards: the error running off the end of the router into Express's
// own handler, which prints its stack and message (NODE_ENV=production in the
// image), or a failure of the session with no line. Each renewal is refused by
// a real trigger, whose text SQLite puts in the error's message.
const refusedRenewal = "synthetic first@example.test";
const failedRenewal = (f) => ({
  failure: "session",
  kind: "Error",
  code: "ERR_SQLITE_ERROR",
  errcode: 1811,
  place: "app.sessions",
  accountId: f.first.id,
});

/** The session of the first account, whose renewal the database now refuses. */
function refusingRenewal(f) {
  const cookie = seed(f, "renewal", f.first);
  f.inspection.exec(`
    CREATE TRIGGER refuse_renewal BEFORE UPDATE ON sessions
    BEGIN SELECT RAISE(ABORT, '${refusedRenewal}'); END;
  `);
  return cookie;
}

/** The log once the request's late failures have had their turn. */
async function settledLog(logged) {
  await waitFor(() => logged.length >= 1, "the failure is logged");
  await new Promise((resolve) => setTimeout(resolve, 50));
  return logged.map(fieldsOf);
}

test(
  "a failed renewal after a route answered writes one line of the session, and no stack",
  { timeout: 20000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const response = await readAccount(f, refusingRenewal(f));
    assert.equal(response.status, 200);
    assert.deepEqual(await settledLog(logged), [failedRenewal(f)]);
  },
);

test(
  "a failed renewal of a request for a missing file, past every layer, writes one line of the session, and no stack",
  { timeout: 20000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const response = await readAccount(
      f,
      refusingRenewal(f),
      "/no-such-file-here",
    );
    assert.equal(response.status, 404);
    assert.deepEqual(await settledLog(logged), [failedRenewal(f)]);
  },
);

test(
  "a route that fails and a renewal that fails write one line each, with their own place, and no stack",
  { timeout: 20000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const cookie = refusingRenewal(f);
    f.inspection.exec(`
      CREATE TRIGGER refuse_save BEFORE INSERT ON saved_games
      BEGIN SELECT RAISE(ABORT, '${refusedRenewal}'); END;
    `);
    const response = await putSave(f, cookie, {
      version: 1,
      basedOn: 0,
      game: {},
    });
    assert.equal(response.status, 500);
    assert.deepEqual(await settledLog(logged), [
      { ...failedRenewal(f), failure: "request", place: "app.errors" },
      failedRenewal(f),
    ]);
  },
);

// The report of a failure in the browser (D-356): a public route of the
// server that writes one line and nothing else of the request.
const reportPath = "/api/browser-failure";
const reportFields = {
  kind: "TypeError",
  code: "none",
  place: "view/last-resort.installLastResort",
};
const reportLine =
  '{"failure":"browser","kind":"TypeError","code":"none","place":"view/last-resort.installLastResort"}';
const limitedLine =
  '{"failure":"browser","kind":"ReasonedFailure","code":"LIMITED","place":"account-routes.browserFailure"}';

function report(f, fields = reportFields, options = {}) {
  return post(f, reportPath, fields, options);
}

// A report issues no cookie of its own; a live session is renewed as on any
// request, with its own cookie and no other.
function assertAccepted(response, label, renewed = null) {
  assert.equal(response.status, 204, label);
  assert.equal(response.body, "", `${label}: no body`);
  assert.equal(response.headers["cache-control"], "no-store", label);
  const cookies = response.headers["set-cookie"] ?? [];
  assert.ok(
    cookies.every((value) => value.split(";")[0] === renewed),
    `${label}: no new cookie`,
  );
}

test(
  "a report of the allowed form from a page with no session is answered 204 and writes the one line of its three words",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server, which limits the reports it accepts, writes each as a failure line"
    // Faults: a session required; a field or header of the request on the
    // line; a line of another shape or key order; an answer with a body.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    assertAccepted(await report(f), "no session");
    assert.deepEqual(logged, [reportLine]);
    // Nothing but the three words reaches the line: the query, the headers
    // and the address of the request stay out of it.
    logged.length = 0;
    const withExtras = await post(
      f,
      `${reportPath}?email=marker%40example.test`,
      reportFields,
      {
        address: "203.0.113.99",
        forwarded: {
          "User-Agent": "marker-agent/1.0",
          Referer: "https://game.example.test:8443/#reset-password=marker",
          "X-Marker": "marker-header",
        },
      },
    );
    assertAccepted(withExtras, "with a query and headers");
    assert.deepEqual(logged, [reportLine]);
    assert.ok(!logged[0].includes("marker"), "no text of the request");
    assert.ok(!logged[0].includes("203.0.113.99"), "no address");
  },
);

test(
  "the words a browser writes and the places that exist are accepted as they are",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server, which limits the reports it accepts, writes each as a failure line"
    // Fault: a pattern stricter than the browser's words, which would drop a
    // real report without a trace.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const longest = `K${"x".repeat(63)}`;
    const cases = [
      ["Error", "none", "view/last-resort.installLastResort"],
      ["none", "none", "view/app.startFrom"],
      ["none", "ERR_INVALID_ARG_TYPE", "view/account-card.createAccountCard"],
      ["TypeError", "ECONNRESET", "a"],
      [longest, longest, `p${"x".repeat(95)}`],
      ["RangeError", "A1_b2", "view/a-b/c.d_e"],
    ];
    for (const [kind, code, place] of cases) {
      assertAccepted(await report(f, { kind, code, place }), place);
    }
    assert.deepEqual(
      logged,
      cases.map(([kind, code, place]) =>
        JSON.stringify({ failure: "browser", kind, code, place }),
      ),
    );
  },
);

// A session of the first account whose record has run out, as the store
// leaves it between its removals.
function expiredSession(f, id) {
  const cookie = seed(f, id, f.first);
  f.inspection
    .prepare("UPDATE sessions SET expires_at = ? WHERE id = ?")
    .run(Date.now() - 1, id);
  return cookie;
}

test(
  "the account on the line is the one the stored session names, and a forged, foreign, expired or absent cookie and a body naming an account give none",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // Faults: accountId read from the body, a header, the query or an
    // unsigned cookie; a session required; an expired session still naming
    // its account.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const named = (account) =>
      `{"failure":"browser","kind":"TypeError","code":"none","place":"view/last-resort.installLastResort","accountId":"${account.id}"}`;
    const own = seed(f, "report-first", f.first);
    assertAccepted(
      await report(f, reportFields, { cookie: own }),
      "a session",
      own,
    );
    assert.deepEqual(logged, [named(f.first)]);
    logged.length = 0;
    // The second account's session names the second account, whatever else
    // the request carries.
    const other = seed(f, "report-second", f.second);
    assertAccepted(
      await post(f, `${reportPath}?accountId=${f.first.id}`, reportFields, {
        cookie: other,
        forwarded: { "X-Account-Id": f.first.id },
      }),
      "another account's session",
      other,
    );
    assert.deepEqual(logged, [named(f.second)]);
    logged.length = 0;
    // A body that names an account is refused and writes nothing.
    for (const fields of [
      { ...reportFields, accountId: f.first.id },
      { ...reportFields, account: f.first.id },
      { ...reportFields, id: f.second.id },
    ])
      assertInvalidRequest(
        await report(f, fields, { cookie: other }),
        JSON.stringify(fields),
      );
    assert.deepEqual(logged, [], "refused bodies write nothing");
    // A cookie that is not a stored session of this server names no account.
    const strangers = {
      "a cookie signed with another key": signedCookie(
        "report-first",
        randomBytes(32).toString("base64url"),
      ),
      "an unsigned session identifier": "__Host-loop2.sid=report-first",
      "a signed identifier nothing stores": signedCookie(
        "report-nothing",
        f.keys[0],
      ),
      "an expired session": expiredSession(f, "report-old"),
    };
    for (const [label, cookie] of Object.entries(strangers)) {
      assertAccepted(await report(f, reportFields, { cookie }), label);
      assert.deepEqual(logged.splice(0), [reportLine], label);
    }
  },
);

test(
  "a body that is not exactly the three string fields is refused with invalid-request and writes nothing",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // Faults: a missing, extra or non-string field accepted or coerced; text
    // of the request kept beyond the three words.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const word = "TypeError";
    const bodies = [
      {},
      { kind: word, code: word },
      { kind: word, place: "view/app" },
      { code: word, place: "view/app" },
      { ...reportFields, accountId: f.first.id },
      { ...reportFields, email: "marker@example.test" },
      { ...reportFields, message: "marker message" },
      { ...reportFields, stack: "marker stack" },
      { ...reportFields, extra: reportFields.kind },
      { kind: 7, code: word, place: "view/app" },
      { kind: word, code: null, place: "view/app" },
      { kind: word, code: word, place: true },
      { kind: [word], code: word, place: "view/app" },
      { kind: word, code: { text: word }, place: "view/app" },
      { kind: word, code: word, place: ["view/app"] },
    ];
    for (const fields of bodies)
      assertInvalidRequest(await report(f, fields), JSON.stringify(fields));
    for (const text of ["[]", "[1,2,3]", "null", "7", '"text"', "{", ""]) {
      const response = await report(f, text);
      assert.equal(response.status, 400, JSON.stringify(text));
      assert.match(response.headers["content-type"], /^application\/json/);
    }
    assert.deepEqual(logged, [], "nothing written");
    // The same route takes the correct body after all that.
    assertAccepted(await report(f), "control");
    assert.deepEqual(logged, [reportLine]);
  },
);

test(
  "a kind, code or place of another form is refused with invalid-request and writes nothing, at the edges of each length",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // Faults: a space, a quote, a brace, an at sign, a line break, a control
    // or non-ASCII character reaching the log; the characters of a place
    // allowed in a kind or a code; a length not bounded.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const stray = [
      "",
      " ",
      "a b",
      " ab",
      "ab ",
      'a"b',
      "a'b",
      "a{b}",
      "a}",
      "a@b.test",
      "a\nb",
      "a\r\nb",
      "ab\n",
      "a\tb",
      "a\u0000b",
      "a\u001bb",
      "a\u007fb",
      "Zażółć",
      "ż",
      "a b",
      "a\u{1F642}b",
      "1abc",
      "_abc",
      "a:b",
      "a=b",
      "a\\b",
    ];
    const nonWords = ["a.b", "a/b", "a-b", ".a", "-a", "/a"];
    const place = "view/app.startFrom";
    const word = "TypeError";
    const refused = [];
    for (const value of [...stray, ...nonWords, word.repeat(8).slice(0, 65)]) {
      refused.push({ kind: value, code: word, place });
      refused.push({ kind: word, code: value, place });
    }
    for (const value of [
      ...stray,
      "a b/c",
      ".a",
      "/a",
      "-a",
      "a.",
      "a/",
      "a-",
      "a..b",
      "a//b",
      "a/.b",
      "a.1b",
      "a/-b",
      "p".repeat(97),
    ])
      refused.push({ kind: word, code: word, place: value });
    for (const fields of refused)
      assertInvalidRequest(await report(f, fields), JSON.stringify(fields));
    assert.deepEqual(logged, [], "nothing written");
    // The longest each field may be passes; one character more does not.
    const edges = {
      kind: "k".repeat(64),
      code: "c".repeat(64),
      place: "p".repeat(96),
    };
    assertAccepted(await report(f, edges), "the longest words");
    assert.equal(logged.length, 1);
    for (const name of ["kind", "code", "place"]) {
      const longer = { ...edges, [name]: edges[name] + "x" };
      assertInvalidRequest(await report(f, longer), `${name} one too long`);
    }
    assert.equal(logged.length, 1, "nothing more written");
  },
);

test(
  "the guards and the gate stand before the body of a report: a foreign origin, a body of another media or size and missing proxy metadata are refused and write nothing",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-mutation-request-guards
    // decision: D-110 "In the private Cloudflare Tunnel topology of D-10, account requests require exactly one X-Forwarded-Proto value of https and one syntactically valid CF-Connecting-IP"
    // Faults: the route missing from the guarded set or from the gate; the
    // line written before the guards ran.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const valid = {
      ...proxyHeaders,
      Origin: origin,
      "Content-Type": "application/json",
    };
    const body = JSON.stringify(reportFields);
    const variants = [
      ["no origin", { Origin: undefined }, 403],
      ["null origin", { Origin: "null" }, 403],
      ["foreign origin", { Origin: "https://evil.example" }, 403],
      ["duplicate origin", { Origin: [origin, origin] }, 403],
      ["text media", { "Content-Type": "text/plain" }, 415],
      [
        "form media",
        { "Content-Type": "application/x-www-form-urlencoded" },
        415,
      ],
      ["compressed", { "Content-Encoding": "gzip" }, 415],
      ["no proxy protocol", { "X-Forwarded-Proto": undefined }, 403],
      ["no client address", { "CF-Connecting-IP": undefined }, 403],
      ["plain protocol", { "X-Forwarded-Proto": "http" }, 403],
    ];
    for (const [label, changes, expected] of variants) {
      const headers = { ...valid, ...changes };
      for (const name of Object.keys(headers))
        if (headers[name] === undefined) delete headers[name];
      const response = await f.send(reportPath, {
        method: "POST",
        headers,
        body,
      });
      assert.equal(response.status, expected, label);
      assert.match(response.headers["content-type"], /^application\/json/);
    }
    const over = await f.send(reportPath, {
      method: "POST",
      headers: valid,
      body: JSON.stringify({ ...reportFields, padding: "x".repeat(16 * 1024) }),
    });
    assert.equal(over.status, 413, "over 16 KiB");
    assert.deepEqual(logged, [], "nothing written");
    assertAccepted(await report(f), "control");
    assert.deepEqual(logged, [reportLine]);
  },
);

test(
  "any other method of the report path gets the JSON 404 of the unmatched API, and writes nothing",
  { timeout: 20000 },
  async (t) => {
    // Fault: a route answering other methods, or the game's HTML page.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    for (const method of ["GET", "PUT", "DELETE", "PATCH"]) {
      const response = await f.send(reportPath, {
        method,
        headers: {
          ...proxyHeaders,
          Origin: origin,
          "Content-Type": "application/json",
        },
        body: method === "GET" ? undefined : JSON.stringify(reportFields),
      });
      assert.equal(response.status, 404, method);
      assert.match(response.headers["content-type"], /^application\/json/);
      assert.deepEqual(JSON.parse(response.body), { error: "Not found" });
    }
    const query = await f.send(
      `${reportPath}?${new URLSearchParams(reportFields)}`,
      {
        headers: proxyHeaders,
      },
    );
    assert.equal(query.status, 404, "fields in a query");
    assert.deepEqual(logged, [], "nothing written");
  },
);

test("a policy is refused a browser report limit that is no whole number from one up, which would leave the flood unlimited or the route shut", () => {
  // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server, which limits the reports it accepts"
  // Faults: a constructor that takes NaN or a text (the comparison with the
  // count never holds, so no report is ever refused), a fraction, a number
  // beyond the safe integers, or a zero or less (every report refused).
  for (const bad of [
    0,
    -1,
    1.5,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    2 ** 53,
    "30",
  ])
    assert.throws(
      () => new AccountPolicy({ browserReportLimit: bad }),
      /browser report limit/,
      `${String(bad)} is refused`,
    );
  for (const good of [1, 30])
    assert.doesNotThrow(
      () => new AccountPolicy({ browserReportLimit: good }),
      `${good} is taken`,
    );
});

test(
  "over its limit the route answers 429 and writes nothing, one LIMITED line at the first refusal of an hour, and refused bodies use none of the limit",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server, which limits the reports it accepts, writes each as a failure line that the watcher counts and reports, and at the first refusal of an hour writes one failure line of its own, `LIMITED`, as the notice that reports were dropped"
    // Faults: bodies refused by their pattern counted; a line for every
    // refused request; no line at the first refusal; the limit per address;
    // a window that never ends or ends all at once.
    const f = await accountFixture(t, { browserReportLimit: 2 });
    const logged = captureLog(t);
    for (const bad of [{}, { ...reportFields, kind: "a b" }])
      assertInvalidRequest(await report(f, bad), "refused body");
    assert.equal((await report(f, "{")).status, 400, "broken body");
    assertAccepted(
      await report(f, reportFields, { address: "192.0.2.1" }),
      "first",
    );
    assertAccepted(
      await report(f, reportFields, { address: "192.0.2.2" }),
      "second",
    );
    assert.deepEqual(logged, [reportLine, reportLine]);
    // Whoever asks, the third is refused; the first refusal leaves a line.
    assertLimited(
      await report(f, reportFields, { address: "192.0.2.3" }),
      "third",
    );
    assert.deepEqual(logged.slice(2), [limitedLine]);
    for (const address of ["192.0.2.3", "192.0.2.1", "198.51.100.77"])
      assertLimited(await report(f, reportFields, { address }), address);
    assertInvalidRequest(await report(f, {}), "still refused for its body");
    assert.equal(logged.length, 3, "the later refusals write nothing");
    // Still inside the hour: still refused and still silent.
    f.clock.time += 59 * minute;
    assertLimited(await report(f), "59 minutes on");
    assert.equal(logged.length, 3);
    // An hour from the two accepted reports both have left the count; the
    // next flood begins a new window, with a line of its own.
    f.clock.time += minute;
    assertAccepted(await report(f), "an hour on, first");
    assertAccepted(await report(f), "an hour on, second");
    assertLimited(await report(f), "an hour on, third");
    assertLimited(await report(f), "an hour on, fourth");
    assert.deepEqual(logged.slice(3), [reportLine, reportLine, limitedLine]);
    assert.ok(
      logged.map((line) => line.length).every((length) => length < 200),
      "the lines of the flood are short",
    );
  },
);

test(
  "the hour is rolling: a report counts until an hour has passed since its own moment",
  { timeout: 20000 },
  async (t) => {
    // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server, which limits the reports it accepts, writes each as a failure line that the watcher counts and reports, and at the first refusal of an hour writes one failure line of its own, `LIMITED`, as the notice that reports were dropped"
    // Fault: a window that restarts as a whole, which would admit a burst
    // twice in one hour.
    const f = await accountFixture(t, { browserReportLimit: 2 });
    const logged = captureLog(t);
    assertAccepted(await report(f), "at the start");
    f.clock.time += 30 * minute;
    assertAccepted(await report(f), "half an hour on");
    f.clock.time += minute;
    assertLimited(await report(f), "31 minutes on");
    // 60 minutes from the start only the first has left the count.
    f.clock.time += 29 * minute;
    assertAccepted(await report(f), "the first has left");
    assertLimited(await report(f), "the second has not");
    f.clock.time += 30 * minute;
    assertAccepted(await report(f), "the second has left");
    // Four reports were accepted, and the refusals made one LIMITED line.
    assert.equal(logged.filter((line) => line === reportLine).length, 4);
    assert.equal(logged.filter((line) => line === limitedLine).length, 1);
    assert.equal(logged.length, 5);
  },
);

test(
  "from many addresses the server accepts 30 reports in an hour and refuses the 31st",
  { timeout: 20000 },
  async (t) => {
    // invariant: browser-failure-report
    // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server, which limits the reports it accepts, writes each as a failure line that the watcher counts and reports, and at the first refusal of an hour writes one failure line of its own, `LIMITED`, as the notice that reports were dropped"
    // Fault: a limit per address, which a flood from many addresses passes,
    // or none; the budget of the file and the watcher belongs to anyone.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    for (let index = 1; index <= 30; index += 1)
      assertAccepted(
        await report(f, reportFields, { address: `198.51.100.${index}` }),
        `report ${index}`,
      );
    assertLimited(
      await report(f, reportFields, { address: "198.51.100.31" }),
      "the 31st",
    );
    assert.equal(logged.length, 31);
    assert.equal(logged[30], limitedLine);
  },
);

// A GET that resolves once the server closes its connection, whatever the
// answer held: `complete` tells whether the answer ended, `bytes` what arrived.
// `onBytes` is called when the first bytes of the answer arrive.
function getUntilClosed(f, path, headers, onBytes) {
  return new Promise((resolve, reject) => {
    const outgoing = request(
      {
        hostname: "127.0.0.1",
        port: f.to,
        path,
        method: "GET",
        headers,
        agent: false,
      },
      (incoming) => {
        let bytes = 0;
        incoming.on("data", (chunk) => {
          bytes += chunk.length;
          onBytes();
        });
        // A cut answer is reported by `complete`, not by an error event.
        incoming.on("error", () => {});
        incoming.on("close", () => {
          clearTimeout(deadline);
          resolve({
            status: incoming.statusCode,
            complete: incoming.complete,
            bytes,
          });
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

test(
  "a file whose read breaks off while it is sent is cut, writes one line of the request, and is not handed to Express's own handler",
  { timeout: 20000 },
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    // Guard: the `response.headersSent` branch of the error handler in
    // src/server/app.ts. The read fault is forced on the stream the static
    // server opens: it breaks off only once the client has the first kilobyte,
    // so the answer has begun. Faults: the branch removed, so Express's handler
    // gets the error and prints its stack; the error handed on with
    // `next(error)`; the connection left open, so the answer hangs.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    const createReadStream = fs.createReadStream;
    t.after(() => {
      fs.createReadStream = createReadStream;
    });
    let arrived;
    const firstBytes = new Promise((resolve) => {
      arrived = resolve;
    });
    fs.createReadStream = () => {
      let sent = false;
      return new Readable({
        async read() {
          if (!sent) {
            sent = true;
            this.push(Buffer.alloc(1024));
            return;
          }
          await firstBytes;
          this.destroy(new Error("synthetic read fault"));
        },
      });
    };
    const answer = await getUntilClosed(f, "/main.js", proxyHeaders, arrived);
    assert.equal(answer.status, 200, "the answer began");
    assert.equal(answer.complete, false, "the answer is cut, not ended");
    assert.deepEqual(await settledLog(logged), [
      { failure: "request", kind: "Error", code: "none", place: "app.errors" },
    ]);
  },
);

test(
  "a failed renewal after an answer that has ended writes one line of the session and calls no destroy on the response",
  { timeout: 20000 },
  async (t) => {
    // Guard: `if (!response.writableEnded)` before `response.destroy()` in the
    // session callback of src/server/app.ts. The calls of `destroy` on the real
    // response are observed, not changed: each is recorded with `writableEnded`
    // at the moment of the call and then passed on. This observes a call, not
    // a cut answer, because on this host the socket is already detached when
    // the callback runs, so a cut is not visible. The guard's effect is visible
    // only inside the product, which is the departure from the guideline.
    // Fault: the guard removed, so `destroy` runs on the response whose answer
    // has ended.
    const f = await accountFixture(t);
    const logged = captureLog(t);
    // `destroy` is inherited from OutgoingMessage: the restore must not leave
    // an own property of the same function on ServerResponse.prototype.
    const destroy = ServerResponse.prototype.destroy;
    const ownDestroy = Object.hasOwn(ServerResponse.prototype, "destroy");
    const calls = [];
    ServerResponse.prototype.destroy = function (...parameters) {
      calls.push({ writableEnded: this.writableEnded });
      return destroy.apply(this, parameters);
    };
    t.after(() => {
      if (ownDestroy) ServerResponse.prototype.destroy = destroy;
      else delete ServerResponse.prototype.destroy;
    });
    const response = await readAccount(f, refusingRenewal(f));
    assert.equal(response.status, 200, "the answer ended whole");
    assert.deepEqual(await settledLog(logged), [failedRenewal(f)]);
    assert.deepEqual(calls, [], "no destroy of an answer that has ended");
  },
);
