// The browser account client against a real local HTTP server whose answers each test controls.
// The client's requests are relative, so the test gives the real fetch a base address the way a
// page's address gives it one in a browser: undici's global origin. Nothing replaces fetch.
import assert from "node:assert/strict";
import { after, before, beforeEach, test } from "node:test";
import { createServer } from "node:http";
import { gunzipSync } from "node:zlib";
import { createAccountClient } from "../dist/browser/account-api.js";

const globalOrigin = Symbol.for("undici.globalOrigin.1");
const deadlineMs = 5000;

let server;
let elsewhere;
let respond;
let seen;
let elsewhereSeen;

function listen(handler) {
  const listening = createServer((request, response) => {
    const chunks = [];
    request.on("data", (chunk) => chunks.push(chunk));
    request.on("end", () => {
      // A save goes packed with gzip; the cases read what it holds.
      const sent = Buffer.concat(chunks);
      const body =
        request.headers["content-encoding"] === "gzip"
          ? gunzipSync(sent)
          : sent;
      handler(request, response, body.toString("utf8"));
    });
  });
  const ready = new Promise((resolve, reject) => {
    const deadline = setTimeout(
      () => reject(new Error("HTTP readiness deadline exceeded")),
      deadlineMs,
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
  listening.listen(0, "127.0.0.1");
  return { listening, ready };
}

async function close(listening) {
  if (!listening?.listening) return;
  listening.closeAllConnections();
  await new Promise((resolve, reject) =>
    listening.close((error) => (error ? reject(error) : resolve())),
  );
}

before(async () => {
  const first = listen((request, response, body) => {
    seen.push({
      method: request.method,
      url: request.url,
      contentType: request.headers["content-type"],
      body,
    });
    respond(request, response);
  });
  const second = listen((request, response) => {
    elsewhereSeen.push(request.url);
    reply(response, 200, '{"id":"other","email":"other@x.pl"}');
  });
  server = first.listening;
  elsewhere = second.listening;
  try {
    await Promise.all([first.ready, second.ready]);
  } catch (error) {
    await Promise.allSettled([close(server), close(elsewhere)]);
    throw error;
  }
  globalThis[globalOrigin] = new URL(
    `http://127.0.0.1:${server.address().port}`,
  );
});

beforeEach(() => {
  seen = [];
  elsewhereSeen = [];
  respond = (_request, response) => reply(response, 500, "");
});

after(async () => {
  delete globalThis[globalOrigin];
  await Promise.allSettled([close(server), close(elsewhere)]);
});

function reply(response, status, body, headers = {}) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    ...headers,
  });
  response.end(body);
}

/** An absolute deadline: a client that never answers fails an assertion, not the runner. */
function within(promise, label) {
  let timer;
  const deadline = new Promise((_resolve, reject) => {
    timer = setTimeout(
      () =>
        reject(
          new assert.AssertionError({
            message: `${label}: no result within ${deadlineMs} ms`,
          }),
        ),
      deadlineMs,
    );
  });
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
}

function client() {
  return createAccountClient({ timeoutMs: 3000 });
}

const calls = {
  register: (c) => c.register("a@x.pl", "twelve chars!", "twelve chars!"),
  login: (c) => c.login("a@x.pl", "twelve chars!"),
  currentAccount: (c) => c.currentAccount(),
  logout: (c) => c.logout(),
  confirmEmail: (c) => c.confirmEmail("tok-1_a"),
  sendConfirmationMessage: (c) => c.sendConfirmationMessage(),
  requestPasswordReset: (c) => c.requestPasswordReset("a@x.pl"),
  setPassword: (c) =>
    c.setPassword("tok-1_a", "new twelve chars", "new twelve chars"),
  loadPreviousSavedGame: (c) => c.loadPreviousSavedGame(),
  resetSavedGame: (c) => c.resetSavedGame(),
};

const accountJson =
  '{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":false}';
const registeredJson =
  '{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":false,"confirmationMessage":"sent"}';

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("each call sends its documented method, relative path and JSON body", async () => {
  // decision: D-224 "The game page reads the token from the fragment of its address and sends it only with the form „Ustaw nowe hasło”, in a request meeting D-104."
  respond = (request, response) => {
    if (
      request.url === "/api/logout" ||
      request.url === "/api/email-confirmation" ||
      request.url === "/api/password-reset-message" ||
      request.url === "/api/password-reset"
    ) {
      return response.writeHead(204).end();
    }
    if (request.url === "/api/email-confirmation-message") {
      return reply(response, 200, '{"confirmationMessage":"limited"}');
    }
    return request.url === "/api/accounts"
      ? reply(response, 201, registeredJson)
      : reply(response, 200, accountJson);
  };
  const c = client();
  const results = [
    await within(c.register("Ala@x.pl", "pass one two", "pass one two"), "a"),
    await within(c.login("Ala@x.pl", "pass one two"), "b"),
    await within(c.currentAccount(), "c"),
    await within(c.logout(), "d"),
    await within(c.confirmEmail("tok-1_a"), "e"),
    await within(c.sendConfirmationMessage(), "f"),
    await within(c.requestPasswordReset("Ala@x.pl"), "g"),
    await within(c.setPassword("tok-2_b", "new pass one", "new pass two"), "h"),
  ];
  // Precondition: every answer was a success, so each request was fully sent.
  assert.deepEqual(
    results.map((result) => result.ok),
    [true, true, true, true, true, true, true, true],
  );
  assert.deepEqual(
    seen.map(({ method, url, contentType }) => ({
      method,
      url,
      json: contentType?.startsWith("application/json") ?? false,
    })),
    [
      { method: "POST", url: "/api/accounts", json: true },
      { method: "POST", url: "/api/session", json: true },
      { method: "GET", url: "/api/account", json: false },
      { method: "POST", url: "/api/logout", json: true },
      { method: "POST", url: "/api/email-confirmation", json: true },
      { method: "POST", url: "/api/email-confirmation-message", json: true },
      { method: "POST", url: "/api/password-reset-message", json: true },
      { method: "POST", url: "/api/password-reset", json: true },
    ],
  );
  assert.deepEqual(JSON.parse(seen[0].body), {
    email: "Ala@x.pl",
    password: "pass one two",
    passwordConfirmation: "pass one two",
  });
  assert.deepEqual(JSON.parse(seen[1].body), {
    email: "Ala@x.pl",
    password: "pass one two",
  });
  assert.equal(seen[2].body, "");
  assert.deepEqual(JSON.parse(seen[3].body), {});
  assert.deepEqual(JSON.parse(seen[4].body), { token: "tok-1_a" });
  assert.deepEqual(JSON.parse(seen[5].body), {});
  assert.deepEqual(JSON.parse(seen[6].body), { email: "Ala@x.pl" });
  assert.deepEqual(JSON.parse(seen[7].body), {
    token: "tok-2_b",
    password: "new pass one",
    passwordConfirmation: "new pass two",
  });
});

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("a redirect is not followed, so nothing is sent to its target", async () => {
  const target = `http://127.0.0.1:${elsewhere.address().port}/api/session`;
  respond = (_request, response) =>
    response.writeHead(307, { location: target }).end();
  const result = await within(
    client().login("a@x.pl", "twelve chars!"),
    "login",
  );
  assert.equal(result.ok, false);
  assert.deepEqual(elsewhereSeen, []);
});

// invariant: account-client-outcomes
test("the success status of each call with an account body gives that account and no other property", async () => {
  const body =
    '{"id":"u1","email":"a@x.pl","emailConfirmed":true,"previousSaveAllowed":true,"confirmationMessage":"sent","passwordHash":"leak","sessionId":"leak"}';
  for (const [name, status, value] of [
    [
      "register",
      201,
      {
        id: "u1",
        email: "a@x.pl",
        emailConfirmed: true,
        previousSaveAllowed: true,
        role: "player",
        confirmationMessage: "sent",
      },
    ],
    [
      "login",
      200,
      {
        id: "u1",
        email: "a@x.pl",
        emailConfirmed: true,
        previousSaveAllowed: true,
        role: "player",
      },
    ],
    [
      "currentAccount",
      200,
      {
        id: "u1",
        email: "a@x.pl",
        emailConfirmed: true,
        previousSaveAllowed: true,
        role: "player",
      },
    ],
  ]) {
    respond = (_request, response) => reply(response, status, body);
    const result = await within(calls[name](client()), name);
    assert.deepEqual(result, { ok: true, value });
  }
  respond = (_request, response) => response.writeHead(204).end();
  assert.deepEqual(await within(calls.logout(client()), "logout"), {
    ok: true,
    value: null,
  });
  assert.deepEqual(await within(calls.confirmEmail(client()), "confirm"), {
    ok: true,
    value: null,
  });
  for (const name of ["requestPasswordReset", "setPassword"]) {
    assert.deepEqual(await within(calls[name](client()), name), {
      ok: true,
      value: null,
    });
  }
});

test("a success status other than the call's own is no success, whatever the body", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  const message = '{"confirmationMessage":"sent"}';
  for (const [name, status, body] of [
    ["register", 200, registeredJson],
    ["register", 202, registeredJson],
    ["login", 201, accountJson],
    ["currentAccount", 201, accountJson],
    ["currentAccount", 204, ""],
    ["logout", 200, "{}"],
    ["logout", 201, ""],
    ["confirmEmail", 200, "{}"],
    ["confirmEmail", 201, ""],
    ["confirmEmail", 202, ""],
    ["requestPasswordReset", 200, "{}"],
    ["requestPasswordReset", 201, ""],
    ["requestPasswordReset", 202, ""],
    ["setPassword", 200, "{}"],
    ["setPassword", 201, ""],
    ["setPassword", 202, ""],
    ["sendConfirmationMessage", 201, message],
    ["sendConfirmationMessage", 202, message],
    ["sendConfirmationMessage", 204, ""],
    ["loadPreviousSavedGame", 201, '{"previous":null}'],
    ["loadPreviousSavedGame", 204, ""],
    ["resetSavedGame", 200, "{}"],
    ["resetSavedGame", 201, ""],
    ["resetSavedGame", 202, ""],
  ]) {
    respond = (_request, response) => reply(response, status, body);
    const result = await within(calls[name](client()), name);
    assert.equal(result.ok, false, `${name} ${status}`);
    assert.equal(result.failure.kind, "unexpected", `${name} ${status}`);
    assert.equal(result.failure.status, status, `${name} ${status}`);
  }
});

test("a success status with a body that is not an account with string id and email is no success", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  const bodies = [
    "",
    "not json",
    "null",
    "[]",
    '"text"',
    "42",
    "{}",
    '{"id":"u1"}',
    '{"email":"a@x.pl"}',
    '{"id":7,"email":"a@x.pl"}',
    '{"id":"u1","email":null}',
    '{"id":"","email":"a@x.pl"}',
    '{"id":"u1","email":""}',
    '{"code":"unauthenticated","error":"A refusal body at a success status"}',
  ];
  const noConfirmedFlag = [
    '{"id":"u1","email":"a@x.pl"}',
    '{"id":"u1","email":"a@x.pl","emailConfirmed":null}',
    '{"id":"u1","email":"a@x.pl","emailConfirmed":"false"}',
    '{"id":"u1","email":"a@x.pl","emailConfirmed":0}',
  ];
  // The confirmed flag is valid here, so only the privilege's flag can fail these.
  const noPreviousFlag = [
    '{"id":"u1","email":"a@x.pl","emailConfirmed":false}',
    '{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":null}',
    '{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":"true"}',
    '{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":1}',
  ];
  for (const [name, status] of [
    ["register", 201],
    ["login", 200],
    ["currentAccount", 200],
  ]) {
    for (const body of bodies) {
      respond = (_request, response) => reply(response, status, body);
      const result = await within(calls[name](client()), name);
      assert.equal(result.ok, false, `${name} with body ${body}`);
      assert.equal(result.failure.kind, "unexpected", `${name} ${body}`);
    }
    for (const body of [...noConfirmedFlag, ...noPreviousFlag]) {
      // The register body also carries a valid message, so only the flag can fail it.
      const withMessage = body.replace(/}$/, ',"confirmationMessage":"sent"}');
      respond = (_request, response) => reply(response, status, withMessage);
      const result = await within(calls[name](client()), name);
      assert.equal(result.ok, false, `${name} with body ${withMessage}`);
      assert.equal(result.failure.kind, "unexpected", `${name} ${withMessage}`);
    }
  }
});

// invariant: account-client-outcomes
test("register gives the confirmation message outcome it is told and nothing else", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  for (const outcome of ["sent", "limited", "failed"]) {
    respond = (_request, response) =>
      reply(
        response,
        201,
        `{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":false,"confirmationMessage":"${outcome}"}`,
      );
    assert.deepEqual(await within(calls.register(client()), outcome), {
      ok: true,
      value: {
        id: "u1",
        email: "a@x.pl",
        emailConfirmed: false,
        previousSaveAllowed: false,
        role: "player",
        confirmationMessage: outcome,
      },
    });
  }
  for (const value of [
    '"SENT"',
    '"blocked"',
    '""',
    "null",
    "1",
    "true",
    "[]",
  ]) {
    respond = (_request, response) =>
      reply(
        response,
        201,
        `{"id":"u1","email":"a@x.pl","emailConfirmed":false,"previousSaveAllowed":false,"confirmationMessage":${value}}`,
      );
    const result = await within(calls.register(client()), value);
    assert.equal(result.ok, false, value);
    assert.equal(result.failure.kind, "unexpected", value);
  }
  respond = (_request, response) => reply(response, 201, accountJson);
  const missing = await within(calls.register(client()), "missing");
  assert.equal(missing.ok, false);
  assert.equal(missing.failure.kind, "unexpected");
});

test("sendConfirmationMessage gives the outcome of a 200 answer and no other body is a success", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  for (const outcome of ["sent", "limited", "failed"]) {
    respond = (_request, response) =>
      reply(response, 200, `{"confirmationMessage":"${outcome}"}`);
    assert.deepEqual(
      await within(calls.sendConfirmationMessage(client()), outcome),
      { ok: true, value: outcome },
    );
  }
  for (const body of [
    "",
    "not json",
    "null",
    "[]",
    "{}",
    '{"confirmationMessage":"blocked"}',
    '{"confirmationMessage":null}',
    '{"confirmationMessage":["sent"]}',
    '{"outcome":"sent"}',
  ]) {
    respond = (_request, response) => reply(response, 200, body);
    const result = await within(calls.sendConfirmationMessage(client()), body);
    assert.equal(result.ok, false, body);
    assert.equal(result.failure.kind, "unexpected", body);
  }
});

test("an error status is a refusal carrying the server's code and message, even beside an account body", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // The texts are sample refusals of the server (src/server/account-routes.ts); the client must
  // hand on whatever code and message it is sent, so the wording is not what is tested.
  for (const [name, status, code, message] of [
    [
      "login",
      401,
      "invalid-credentials",
      "Nieprawidłowy adres e-mail lub hasło.",
    ],
    ["register", 409, "account-exists", "Konto z tym adresem już istnieje."],
    [
      "register",
      429,
      "too-many-attempts",
      "Za dużo prób. Spróbuj ponownie za kilka minut.",
    ],
    [
      "currentAccount",
      401,
      "unauthenticated",
      "Sesja wygasła albo nie istnieje.",
    ],
    ["login", 503, "session-unavailable", "Nie udało się zalogować."],
    // D-139: a blocked account's correct password.
    ["login", 403, "account-blocked", "To konto jest zablokowane."],
    ["logout", 500, "logout-failed", "Nie udało się wylogować."],
    [
      "confirmEmail",
      400,
      "invalid-link",
      "Odnośnik jest nieważny albo wygasł.",
    ],
    [
      "requestPasswordReset",
      400,
      "invalid-email",
      "Podaj adres e-mail w postaci nazwa@domena.",
    ],
    [
      "requestPasswordReset",
      429,
      "too-many-attempts",
      "Za dużo prób. Spróbuj ponownie za kilka minut.",
    ],
    [
      "setPassword",
      400,
      "invalid-password",
      "Hasło musi mieć od 12 do 128 znaków.",
    ],
    [
      "setPassword",
      400,
      "password-mismatch",
      "Powtórzone hasło różni się od hasła.",
    ],
    ["setPassword", 400, "invalid-link", "Odnośnik jest nieważny albo wygasł."],
    [
      "setPassword",
      429,
      "too-many-attempts",
      "Za dużo prób. Spróbuj ponownie za kilka minut.",
    ],
    [
      "sendConfirmationMessage",
      409,
      "email-already-confirmed",
      "Adres e-mail jest już potwierdzony.",
    ],
    [
      "sendConfirmationMessage",
      401,
      "unauthenticated",
      "Sesja wygasła albo nie istnieje.",
    ],
    [
      "loadPreviousSavedGame",
      403,
      "previous-save-forbidden",
      "Konto nie ma uprawnienia do poprzedniego zapisu.",
    ],
    [
      "resetSavedGame",
      403,
      "previous-save-forbidden",
      "Konto nie ma uprawnienia do poprzedniego zapisu.",
    ],
    [
      "loadPreviousSavedGame",
      401,
      "unauthenticated",
      "Sesja wygasła albo nie istnieje.",
    ],
    [
      "resetSavedGame",
      401,
      "unauthenticated",
      "Sesja wygasła albo nie istnieje.",
    ],
  ]) {
    respond = (_request, response) =>
      reply(
        response,
        status,
        JSON.stringify({ id: "u1", email: "a@x.pl", code, error: message }),
      );
    const result = await within(calls[name](client()), name);
    assert.deepEqual(result, {
      ok: false,
      failure: { kind: "refused", status, code, message },
    });
  }
});

test("an error status without a known code is a refusal by status and shows none of the server's words", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  for (const [status, body] of [
    [400, '{"error":"Bad Request words"}'],
    [403, '{"error":"Forbidden words"}'],
    [415, '{"error":"Unsupported words"}'],
    [500, "<html>Server words</html>"],
    [503, '{"error":"Accounts unavailable words"}'],
    [401, '{"code":"made-up","error":"Unknown code words"}'],
    [409, '{"code":"account-exists"}'],
    [502, ""],
  ]) {
    respond = (_request, response) => reply(response, status, body);
    const result = await within(calls.login(client()), `status ${status}`);
    assert.equal(result.ok, false, `status ${status}`);
    assert.equal(result.failure.kind, "refused", `status ${status}`);
    assert.equal(result.failure.status, status);
    assert.equal(result.failure.code, null, `status ${status}`);
    assert.equal(typeof result.failure.message, "string");
    assert.notEqual(result.failure.message, "");
    assert.doesNotMatch(result.failure.message, /words/);
  }
});

test("a server that never answers, or stalls inside the body, ends in a timeout failure", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  const quick = createAccountClient({ timeoutMs: 150 });
  respond = () => {};
  const silent = await within(quick.login("a@x.pl", "twelve chars!"), "silent");
  assert.equal(silent.ok, false);
  assert.deepEqual(
    [silent.failure.kind, silent.failure.reason],
    ["unreachable", "timeout"],
  );

  respond = (_request, response) => {
    response.writeHead(200, {
      "content-type": "application/json",
      "content-length": "100",
    });
    response.write('{"id":"u1",');
  };
  const stalled = await within(quick.currentAccount(), "stalled");
  assert.equal(stalled.ok, false);
  assert.deepEqual(
    [stalled.failure.kind, stalled.failure.reason],
    ["unreachable", "timeout"],
  );
});

test("a connection that fails before or inside the answer is a network failure, not a success", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (request) => request.socket.destroy();
  const refused = await within(
    client().login("a@x.pl", "twelve chars!"),
    "reset",
  );
  assert.equal(refused.ok, false);
  assert.deepEqual(
    [refused.failure.kind, refused.failure.reason],
    ["unreachable", "network"],
  );

  respond = (request, response) => {
    response.writeHead(200, {
      "content-type": "application/json",
      "content-length": "100",
    });
    response.write('{"id":"u1",', () => request.socket.destroy());
  };
  const cut = await within(client().currentAccount(), "cut");
  assert.equal(cut.ok, false);
  assert.deepEqual(
    [cut.failure.kind, cut.failure.reason],
    ["unreachable", "network"],
  );
});

// Saved game state routes (D-204, D-209, D-210).
const gameJson = '{"program":[1,2],"note":"zażółć"}';
const saveJson = `{"save":{"version":3,"revision":7,"game":${gameJson}}}`;
const submission = { version: 3, basedOn: 6, game: { program: [1, 2] } };
const saveLimit = 524_288;

/** A save whose body is exactly `bytes` long in UTF-8, built from two-byte letters so that its
 * length in characters is lower than its length in bytes. */
function submissionOfBytes(bytes) {
  const empty = { version: 1, basedOn: 0, game: { t: "" } };
  const room = bytes - Buffer.byteLength(JSON.stringify(empty));
  const t = "x".repeat(room % 2) + "ł".repeat(Math.floor(room / 2));
  return { version: 1, basedOn: 0, game: { t } };
}

// invariant: saved-state-http-exchange
// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("loadSavedGame sends a bodiless GET on the relative saved-game path and the save call a JSON PUT of exactly version, basedOn and game", async () => {
  // decision: D-204 "It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none, and replaces it with `PUT /api/saved-game`, whose body holds the version of the shape, the revision the browser last saw and the game"
  // decision: D-07 "The browser computes the whole game — the map runs, the earning loops and the catch-up — and sends the saved game state to the server"
  respond = (request, response) =>
    request.method === "GET"
      ? reply(response, 200, saveJson)
      : reply(response, 200, '{"revision":7}');
  const c = client();
  const loaded = await within(c.loadSavedGame(), "load");
  const saved = await within(c.saveGame(submission), "save");
  // Precondition: both answers were successes, so both requests were fully sent.
  assert.equal(loaded.ok, true);
  assert.deepEqual(saved, { kind: "saved", revision: 7 });
  assert.deepEqual(
    seen.map(({ method, url }) => ({ method, url })),
    [
      { method: "GET", url: "/api/saved-game" },
      { method: "PUT", url: "/api/saved-game" },
    ],
  );
  assert.equal(seen[0].body, "");
  assert.match(seen[1].contentType, /^application\/json/);
  assert.deepEqual(JSON.parse(seen[1].body), {
    version: 3,
    basedOn: 6,
    game: { program: [1, 2] },
  });
  assert.deepEqual(Object.keys(JSON.parse(seen[1].body)).sort(), [
    "basedOn",
    "game",
    "version",
  ]);
});

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("a redirect of the saved-game routes is not followed, so nothing is sent to its target", async () => {
  const target = `http://127.0.0.1:${elsewhere.address().port}/api/saved-game`;
  respond = (_request, response) =>
    response.writeHead(307, { location: target }).end();
  const loaded = await within(client().loadSavedGame(), "load");
  const saved = await within(client().saveGame(submission), "save");
  assert.equal(loaded.ok, false);
  assert.equal(saved.kind, "failed");
  assert.deepEqual(elsewhereSeen, []);
});

// invariant: saved-state-http-exchange
test("loadSavedGame gives the save exactly as received, or null for an account with none", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-204 "It loads its account's saved game state with `GET /api/saved-game`, whose success answers either that saved game state with the version of its shape and its revision or that the account has none"
  respond = (_request, response) => reply(response, 200, saveJson);
  assert.deepEqual(await within(client().loadSavedGame(), "save"), {
    ok: true,
    value: {
      version: 3,
      revision: 7,
      game: { program: [1, 2], note: "zażółć" },
    },
  });
  respond = (_request, response) => reply(response, 200, '{"save":null}');
  assert.deepEqual(await within(client().loadSavedGame(), "null"), {
    ok: true,
    value: null,
  });
});

test("loadSavedGame is no success for another status or for a body that is not exactly save, null or version, revision and game", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  const game = '{"a":1}';
  const bodies = [
    "",
    "not json",
    "null",
    "[]",
    "{}",
    '{"save":1}',
    '{"save":[]}',
    '{"save":"x"}',
    '{"save":{}}',
    '{"save":null,"extra":1}',
    `{"save":{"version":1,"revision":1,"game":${game}},"extra":1}`,
    `{"save":{"version":1,"revision":1,"game":${game},"extra":1}}`,
    `{"save":{"revision":1,"game":${game}}}`,
    `{"save":{"version":1,"game":${game}}}`,
    '{"save":{"version":1,"revision":1}}',
    `{"save":{"version":0,"revision":1,"game":${game}}}`,
    `{"save":{"version":1,"revision":0,"game":${game}}}`,
    `{"save":{"version":-1,"revision":1,"game":${game}}}`,
    `{"save":{"version":1.5,"revision":1,"game":${game}}}`,
    `{"save":{"version":"1","revision":1,"game":${game}}}`,
    `{"save":{"version":1,"revision":"1","game":${game}}}`,
    `{"save":{"version":1,"revision":9007199254740993,"game":${game}}}`,
    '{"save":{"version":1,"revision":1,"game":null}}',
    '{"save":{"version":1,"revision":1,"game":[]}}',
    '{"save":{"version":1,"revision":1,"game":"x"}}',
    '{"code":"unauthenticated","error":"A refusal body at a success status"}',
  ];
  for (const body of bodies) {
    respond = (_request, response) => reply(response, 200, body);
    const result = await within(client().loadSavedGame(), body);
    assert.equal(result.ok, false, body);
    assert.equal(result.failure.kind, "unexpected", body);
  }
  for (const status of [201, 202, 204]) {
    respond = (_request, response) => reply(response, status, saveJson);
    const result = await within(client().loadSavedGame(), `${status}`);
    assert.equal(result.ok, false, `${status}`);
    assert.equal(result.failure.kind, "unexpected", `${status}`);
    assert.equal(result.failure.status, status);
  }
});

test("loadSavedGame turns an error status into a refusal, a dead connection and a silent server into unreachable", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) =>
    reply(
      response,
      401,
      '{"code":"unauthenticated","error":"Sesja wygasła albo nie istnieje."}',
    );
  assert.deepEqual(await within(client().loadSavedGame(), "401"), {
    ok: false,
    failure: {
      kind: "refused",
      status: 401,
      code: "unauthenticated",
      message: "Sesja wygasła albo nie istnieje.",
    },
  });
  respond = (_request, response) => reply(response, 500, "<html>words</html>");
  const server500 = await within(client().loadSavedGame(), "500");
  assert.equal(server500.ok, false);
  assert.deepEqual(
    [server500.failure.kind, server500.failure.status, server500.failure.code],
    ["refused", 500, null],
  );
  respond = (request) => request.socket.destroy();
  const dead = await within(client().loadSavedGame(), "reset");
  assert.deepEqual(
    [dead.failure.kind, dead.failure.reason],
    ["unreachable", "network"],
  );
  respond = () => {};
  const silent = await within(
    createAccountClient({ timeoutMs: 150 }).loadSavedGame(),
    "silent",
  );
  assert.deepEqual(
    [silent.failure.kind, silent.failure.reason],
    ["unreachable", "timeout"],
  );
});

// invariant: saved-state-http-exchange
test("saveGame answers saved with the new revision for a 200 with exactly a revision", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) => reply(response, 200, '{"revision":1}');
  assert.deepEqual(await within(client().saveGame(submission), "first"), {
    kind: "saved",
    revision: 1,
  });
  respond = (_request, response) => reply(response, 200, '{"revision":41}');
  assert.deepEqual(await within(client().saveGame(submission), "later"), {
    kind: "saved",
    revision: 41,
  });
});

test("saveGame maps each documented refusal to its own outcome", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  for (const [status, code, kind] of [
    [409, "save-conflict", "conflict"],
    [409, "save-outdated", "outdated"],
    [413, "save-too-large", "too-large"],
    [401, "unauthenticated", "signed-out"],
  ]) {
    respond = (_request, response) =>
      reply(response, status, JSON.stringify({ code, error: "Słowa serwera" }));
    assert.deepEqual(
      await within(client().saveGame(submission), code),
      { kind },
      code,
    );
  }
});

test("saveGame reports every other answer as a failure, also a refusal status under another code", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  for (const [status, body] of [
    [400, '{"code":"invalid-request","error":"x"}'],
    [403, '{"error":"Forbidden words"}'],
    [409, '{"code":"account-exists","error":"x"}'],
    [409, "{}"],
    [409, ""],
    [413, "{}"],
    [413, '{"code":"save-conflict","error":"x"}'],
    [500, "<html>words</html>"],
    [503, '{"error":"words"}'],
    [429, ""],
  ]) {
    respond = (_request, response) => reply(response, status, body);
    const result = await within(client().saveGame(submission), `${status}`);
    assert.equal(result.kind, "failed", `${status} ${body}`);
    assert.equal(result.failure.kind, "refused", `${status} ${body}`);
    assert.equal(result.failure.status, status);
    assert.doesNotMatch(result.failure.message, /words/);
  }
  for (const [status, body] of [
    [200, ""],
    [200, "not json"],
    [200, "{}"],
    [200, "null"],
    [200, '{"revision":0}'],
    [200, '{"revision":-1}'],
    [200, '{"revision":1.5}'],
    [200, '{"revision":"1"}'],
    [200, '{"revision":1,"extra":true}'],
    [201, '{"revision":1}'],
    [202, '{"revision":1}'],
    [204, ""],
  ]) {
    respond = (_request, response) => reply(response, status, body);
    const result = await within(client().saveGame(submission), `${status}`);
    assert.equal(result.kind, "failed", `${status} ${body}`);
    assert.equal(result.failure.kind, "unexpected", `${status} ${body}`);
  }
});

test("saveGame reports a dead connection as a network failure and silence or a stalled body as a timeout", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (request) => request.socket.destroy();
  const dead = await within(client().saveGame(submission), "reset");
  assert.equal(dead.kind, "failed");
  assert.deepEqual(
    [dead.failure.kind, dead.failure.reason],
    ["unreachable", "network"],
  );
  const quick = createAccountClient({ timeoutMs: 150 });
  respond = () => {};
  const silent = await within(quick.saveGame(submission), "silent");
  assert.deepEqual(
    [silent.kind, silent.failure.kind, silent.failure.reason],
    ["failed", "unreachable", "timeout"],
  );
  respond = (_request, response) => {
    response.writeHead(200, {
      "content-type": "application/json",
      "content-length": "100",
    });
    response.write('{"revision":');
  };
  const stalled = await within(quick.saveGame(submission), "stalled");
  assert.deepEqual(
    [stalled.kind, stalled.failure.kind, stalled.failure.reason],
    ["failed", "unreachable", "timeout"],
  );
});

// invariant: saved-state-http-exchange
test("a save body of exactly 524 288 bytes is sent whole, packed", async () => {
  // decision: D-207 "A save whose body is larger than 512 KiB before the compression or larger than 64 KiB after it is not sent and counts as refused as too large (D-208)"
  respond = (_request, response) => reply(response, 200, '{"revision":2}');
  const exact = submissionOfBytes(saveLimit);
  const result = await within(client().saveGame(exact), "exact");
  // Precondition: the letters are two bytes, so the body has fewer characters than bytes.
  assert.ok(JSON.stringify(exact).length < saveLimit);
  assert.deepEqual(result, { kind: "saved", revision: 2 });
  assert.equal(seen.length, 1);
  assert.equal(Buffer.byteLength(seen[0].body), saveLimit);
  assert.deepEqual(JSON.parse(seen[0].body), exact);
});

// invariant: saved-state-http-exchange
test("a save body over 524 288 bytes is never sent and comes back too large", async () => {
  // decision: D-207 "A save whose body is larger than 512 KiB before the compression or larger than 64 KiB after it is not sent and counts as refused as too large (D-208)"
  respond = (_request, response) => reply(response, 200, '{"revision":2}');
  const over = submissionOfBytes(saveLimit + 1);
  // Precondition: the body is over the limit in bytes though not in characters.
  assert.equal(Buffer.byteLength(JSON.stringify(over)), saveLimit + 1);
  assert.ok(JSON.stringify(over).length <= saveLimit);
  assert.deepEqual(await within(client().saveGame(over), "over"), {
    kind: "too-large",
  });
  assert.deepEqual(seen, []);
});

// invariant: saved-state-http-exchange
test("saveGame sends the mark of the first save after a refused load beside the three fields, and nothing for an unmarked save", async () => {
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`, and the server takes a body of the three fields alone or of the three and `afterRefusedLoad`, refuses one whose `afterRefusedLoad` is no boolean as an invalid request, and reads a missing `afterRefusedLoad` as `false`."
  respond = (_request, response) => reply(response, 200, '{"revision":8}');
  const marked = { ...submission, afterRefusedLoad: true };
  assert.deepEqual(await within(client().saveGame(marked), "marked"), {
    kind: "saved",
    revision: 8,
  });
  assert.deepEqual(
    await within(
      client().saveGame({ ...submission, afterRefusedLoad: false }),
      "false",
    ),
    { kind: "saved", revision: 8 },
  );
  assert.deepEqual(await within(client().saveGame(submission), "plain"), {
    kind: "saved",
    revision: 8,
  });
  assert.deepEqual(
    seen.map(({ body }) => Object.keys(JSON.parse(body)).sort()),
    [
      ["afterRefusedLoad", "basedOn", "game", "version"],
      ["basedOn", "game", "version"],
      ["basedOn", "game", "version"],
    ],
  );
  assert.equal(JSON.parse(seen[0].body).afterRefusedLoad, true);
});

/** Runs `run` while `Object.prototype` holds `key` as an inherited property, and removes it after. */
async function withInheritedKey(key, value, run) {
  Object.defineProperty(Object.prototype, key, {
    value,
    configurable: true,
    writable: true,
    enumerable: false,
  });
  try {
    return await run();
  } finally {
    delete Object.prototype[key];
  }
}

test("an answer is no success when a key it must hold is only inherited, or when it holds an own __proto__ beside its keys, and a refusal whose code is only inherited shows no code and no words of the server", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) =>
    reply(response, 200, `{"save":{"revision":1,"game":{"a":1},"x":1}}`);
  const inheritedVersion = await withInheritedKey("version", 3, () =>
    within(client().loadSavedGame(), "version"),
  );
  assert.equal(inheritedVersion.ok, false);
  assert.equal(inheritedVersion.failure.kind, "unexpected");

  respond = (_request, response) =>
    reply(
      response,
      200,
      '{"email":"a@x.pl","emailConfirmed":true,"previousSaveAllowed":false}',
    );
  const inheritedId = await withInheritedKey("id", "u1", () =>
    within(client().login("a@x.pl", "twelve chars!"), "id"),
  );
  assert.equal(inheritedId.ok, false);
  assert.equal(inheritedId.failure.kind, "unexpected");

  respond = (_request, response) =>
    reply(
      response,
      200,
      '{"id":"u1","email":"a@x.pl","emailConfirmed":true,"previousSaveAllowed":false}',
    );
  const inheritedRole = await withInheritedKey("role", "owner", () =>
    within(client().login("a@x.pl", "twelve chars!"), "role"),
  );
  assert.deepEqual(inheritedRole, {
    ok: true,
    value: {
      id: "u1",
      email: "a@x.pl",
      emailConfirmed: true,
      previousSaveAllowed: false,
      role: "player",
    },
  });

  respond = (_request, response) =>
    reply(response, 200, '{"revision":1,"__proto__":1}');
  const ownProto = await within(client().saveGame(submission), "own-proto");
  assert.equal(ownProto.kind, "failed");
  assert.equal(ownProto.failure.kind, "unexpected");

  respond = (_request, response) =>
    reply(response, 401, '{"error":"Inherited code words"}');
  const inheritedCode = await withInheritedKey(
    "code",
    "invalid-credentials",
    () => within(calls.login(client()), "code"),
  );
  assert.equal(inheritedCode.ok, false);
  assert.equal(inheritedCode.failure.kind, "refused");
  assert.equal(inheritedCode.failure.code, null);
  assert.doesNotMatch(inheritedCode.failure.message, /words/);
});

// Previous save routes (D-400, D-544, D-402).

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("loadPreviousSavedGame sends a bodiless GET to the relative previous-save path, and resetSavedGame a JSON POST of the empty object to the reset path", async () => {
  // decision: D-402 "For „Wszystko” the page then sends `POST /api/saved-game-reset`"
  respond = (request, response) =>
    request.url === "/api/saved-game-reset"
      ? response.writeHead(204).end()
      : reply(response, 200, '{"previous":null}');
  const loaded = await within(client().loadPreviousSavedGame(), "load");
  const reset = await within(client().resetSavedGame(), "reset");
  // Precondition: both answers were successes, so both requests were fully sent.
  assert.deepEqual(loaded, { ok: true, value: null });
  assert.deepEqual(reset, { ok: true, value: null });
  assert.deepEqual(
    seen.map(({ method, url }) => ({ method, url })),
    [
      { method: "GET", url: "/api/previous-saved-game" },
      { method: "POST", url: "/api/saved-game-reset" },
    ],
  );
  assert.equal(seen[0].body, "");
  assert.ok(seen[1].contentType?.startsWith("application/json"));
  assert.deepEqual(JSON.parse(seen[1].body), {});
});

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("a redirect of the previous-save routes is not followed, so nothing is sent to its target", async () => {
  const target = `http://127.0.0.1:${elsewhere.address().port}/api/saved-game-reset`;
  respond = (_request, response) =>
    response.writeHead(307, { location: target }).end();
  const loaded = await within(client().loadPreviousSavedGame(), "load");
  const reset = await within(client().resetSavedGame(), "reset");
  // Precondition: both requests reached the local server, which then redirected them.
  assert.deepEqual(
    seen.map(({ url }) => url),
    ["/api/previous-saved-game", "/api/saved-game-reset"],
  );
  assert.equal(loaded.ok, false);
  assert.equal(reset.ok, false);
  assert.deepEqual(elsewhereSeen, []);
});

test("loadPreviousSavedGame gives the previous save as received, or null for an account with none", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) =>
    reply(
      response,
      200,
      '{"previous":{"version":2,"game":{"program":[1,2],"note":"zażółć"}}}',
    );
  assert.deepEqual(await within(client().loadPreviousSavedGame(), "document"), {
    ok: true,
    value: { version: 2, game: { program: [1, 2], note: "zażółć" } },
  });
  respond = (_request, response) => reply(response, 200, '{"previous":null}');
  assert.deepEqual(await within(client().loadPreviousSavedGame(), "null"), {
    ok: true,
    value: null,
  });
});

test("loadPreviousSavedGame is no success for another status or for a body that is not exactly previous, null or version and game", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  const game = '{"a":1}';
  const bodies = [
    "",
    "not json",
    "null",
    "[]",
    "{}",
    '{"previous":1}',
    '{"previous":[]}',
    '{"previous":"x"}',
    '{"previous":{}}',
    '{"previous":null,"extra":1}',
    `{"previous":{"version":1,"game":${game}},"extra":1}`,
    `{"previous":{"version":1,"game":${game},"extra":1}}`,
    `{"previous":{"version":1,"revision":1,"game":${game}}}`,
    `{"previous":{"game":${game}}}`,
    '{"previous":{"version":1}}',
    `{"previous":{"version":0,"game":${game}}}`,
    `{"previous":{"version":-1,"game":${game}}}`,
    `{"previous":{"version":1.5,"game":${game}}}`,
    `{"previous":{"version":"1","game":${game}}}`,
    `{"previous":{"version":9007199254740993,"game":${game}}}`,
    '{"previous":{"version":1,"game":null}}',
    '{"previous":{"version":1,"game":[]}}',
    '{"previous":{"version":1,"game":"x"}}',
    '{"code":"unauthenticated","error":"A refusal body at a success status"}',
  ];
  // Precondition: the exact shape with no document is a success, so the refusals below are the shape's.
  respond = (_request, response) => reply(response, 200, '{"previous":null}');
  assert.deepEqual(await within(client().loadPreviousSavedGame(), "null"), {
    ok: true,
    value: null,
  });
  for (const body of bodies) {
    respond = (_request, response) => reply(response, 200, body);
    const result = await within(client().loadPreviousSavedGame(), body);
    assert.equal(result.ok, false, body);
    assert.equal(result.failure.kind, "unexpected", body);
  }
});

test("loadPreviousSavedGame turns the refusals, a dead connection and a silent server into failures", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) =>
    reply(
      response,
      403,
      '{"code":"previous-save-forbidden","error":"Konto nie ma uprawnienia do poprzedniego zapisu."}',
    );
  assert.deepEqual(await within(client().loadPreviousSavedGame(), "403"), {
    ok: false,
    failure: {
      kind: "refused",
      status: 403,
      code: "previous-save-forbidden",
      message: "Konto nie ma uprawnienia do poprzedniego zapisu.",
    },
  });
  respond = (_request, response) =>
    reply(response, 409, '{"error":"Słowa serwera bez kodu"}');
  const noCode = await within(client().loadPreviousSavedGame(), "409");
  assert.deepEqual(
    [noCode.failure.kind, noCode.failure.status, noCode.failure.code],
    ["refused", 409, null],
  );
  assert.doesNotMatch(noCode.failure.message, /Słowa/);
  respond = (_request, response) => reply(response, 500, "<html>words</html>");
  const server500 = await within(client().loadPreviousSavedGame(), "500");
  assert.deepEqual(
    [server500.failure.kind, server500.failure.status, server500.failure.code],
    ["refused", 500, null],
  );
  respond = (request) => request.socket.destroy();
  const dead = await within(client().loadPreviousSavedGame(), "dead");
  assert.deepEqual(
    [dead.failure.kind, dead.failure.reason],
    ["unreachable", "network"],
  );
  respond = () => {};
  const silent = await within(
    createAccountClient({ timeoutMs: 150 }).loadPreviousSavedGame(),
    "silent",
  );
  assert.deepEqual(
    [silent.failure.kind, silent.failure.reason],
    ["unreachable", "timeout"],
  );
  respond = (_request, response) => {
    response.writeHead(200, {
      "content-type": "application/json",
      "content-length": "100",
    });
    response.write('{"previous":');
  };
  const stalled = await within(
    createAccountClient({ timeoutMs: 150 }).loadPreviousSavedGame(),
    "stalled",
  );
  assert.deepEqual(
    [stalled.failure.kind, stalled.failure.reason],
    ["unreachable", "timeout"],
  );
});

test("resetSavedGame is a success only for 204, with no body", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) => response.writeHead(204).end();
  assert.deepEqual(await within(client().resetSavedGame(), "204"), {
    ok: true,
    value: null,
  });
});

test("resetSavedGame turns the refusals, a dead connection and a silent server into failures", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  respond = (_request, response) =>
    reply(
      response,
      403,
      '{"code":"previous-save-forbidden","error":"Konto nie ma uprawnienia do poprzedniego zapisu."}',
    );
  assert.deepEqual(await within(client().resetSavedGame(), "403"), {
    ok: false,
    failure: {
      kind: "refused",
      status: 403,
      code: "previous-save-forbidden",
      message: "Konto nie ma uprawnienia do poprzedniego zapisu.",
    },
  });
  respond = (_request, response) =>
    reply(response, 409, '{"error":"Słowa serwera bez kodu"}');
  const noCode = await within(client().resetSavedGame(), "409");
  assert.deepEqual(
    [noCode.failure.kind, noCode.failure.status, noCode.failure.code],
    ["refused", 409, null],
  );
  assert.doesNotMatch(noCode.failure.message, /Słowa/);
  respond = (_request, response) => reply(response, 503, "<html>words</html>");
  const server503 = await within(client().resetSavedGame(), "503");
  assert.deepEqual(
    [server503.failure.kind, server503.failure.status, server503.failure.code],
    ["refused", 503, null],
  );
  respond = (request) => request.socket.destroy();
  const dead = await within(client().resetSavedGame(), "dead");
  assert.deepEqual(
    [dead.failure.kind, dead.failure.reason],
    ["unreachable", "network"],
  );
  respond = () => {};
  const silent = await within(
    createAccountClient({ timeoutMs: 150 }).resetSavedGame(),
    "silent",
  );
  assert.deepEqual(
    [silent.failure.kind, silent.failure.reason],
    ["unreachable", "timeout"],
  );
});

/**
 * Passes every call of the real global fetch on to it and records the options it was given, so a
 * case can see what the client asks of the connection (keepalive, redirects, credentials).
 */
async function withRecordedFetch(body) {
  const real = globalThis.fetch;
  const options = [];
  globalThis.fetch = (input, init) => {
    options.push(init);
    return real(input, init);
  };
  try {
    await body(options);
  } finally {
    globalThis.fetch = real;
  }
}

const reportedWords = {
  kind: "TypeError",
  code: "E_X",
  place: "view/last-resort.installLastResort",
};

// invariant: browser-failure-report
// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("reportBrowserFailure posts the three words as one JSON POST to the report path, with no keepalive, same-origin credentials and no redirect", async () => {
  // decision: D-356 "A GitHub Actions workflow whose schedule asks for a run every five minutes, and which GitHub starts at gaps of hours — from about 3.5 to about 8.5 hours between neighbouring runs in the reading of 2026-11-14, the cause not established — opens the game's public address and fails unless the address answers with status 200, so that GitHub notifies the operator of the failed run, a notice that with the server or the tunnel down may come only after hours, while the page in the browser, besides its line in the console, sends the kind, the code and the place of an error that no code handled to a route of the game's server"
  respond = (_request, response) => response.writeHead(204).end();
  await withRecordedFetch(async (options) => {
    const result = await within(
      client().reportBrowserFailure(
        reportedWords.kind,
        reportedWords.code,
        reportedWords.place,
      ),
      "report",
    );
    assert.deepEqual(result, { ok: true, value: null });
    assert.equal(seen.length, 1);
    assert.equal(seen[0].method, "POST");
    assert.equal(seen[0].url, "/api/browser-failure");
    assert.ok(seen[0].contentType?.startsWith("application/json"));
    assert.deepEqual(JSON.parse(seen[0].body), reportedWords);
    assert.equal(options.length, 1);
    assert.ok(!options[0].keepalive, "no keepalive");
    assert.equal(options[0].redirect, "error");
    assert.equal(options[0].credentials, "same-origin");
  });
});

// invariant: browser-failure-report
test("reportBrowserFailure gives a failure, never a throw, for a redirect, a dead connection, a refusal and an answer that is no 204", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  const target = `http://127.0.0.1:${elsewhere.address().port}/api/browser-failure`;
  respond = (_request, response) =>
    response.writeHead(307, { location: target }).end();
  const redirected = await within(
    client().reportBrowserFailure(
      reportedWords.kind,
      reportedWords.code,
      reportedWords.place,
    ),
    "redirect",
  );
  assert.equal(redirected.ok, false);
  assert.deepEqual(elsewhereSeen, [], "the redirect target got nothing");

  respond = (request) => request.socket.destroy();
  const dead = await within(
    client().reportBrowserFailure(
      reportedWords.kind,
      reportedWords.code,
      reportedWords.place,
    ),
    "dead",
  );
  assert.deepEqual(
    [dead.ok, dead.failure.kind, dead.failure.reason],
    [false, "unreachable", "network"],
  );

  respond = (_request, response) =>
    reply(
      response,
      429,
      '{"error":"Za dużo prób. Spróbuj ponownie za kilka minut.","code":"too-many-attempts"}',
    );
  const limited = await within(
    client().reportBrowserFailure(
      reportedWords.kind,
      reportedWords.code,
      reportedWords.place,
    ),
    "limited",
  );
  assert.deepEqual(limited, {
    ok: false,
    failure: {
      kind: "refused",
      status: 429,
      code: "too-many-attempts",
      message: "Za dużo prób. Spróbuj ponownie za kilka minut.",
    },
  });

  respond = (_request, response) => reply(response, 200, "{}");
  const answered = await within(
    client().reportBrowserFailure(
      reportedWords.kind,
      reportedWords.code,
      reportedWords.place,
    ),
    "answered",
  );
  assert.equal(answered.ok, false);
  assert.equal(answered.failure.kind, "unexpected");
});

// Decision D-207: each save of the game state is sent with `keepalive`, so a closing tab still
// delivers it. The wait is observed on the call the client hands the real fetch, which is passed
// on unchanged, so the request still reaches the local server above.
test("saveGame hands the real fetch a PUT with keepalive and the server gets that request", async () => {
  // decision: D-207 "The 30-second rhythm and the hidden page send the game state only where it changed since the save last sent, or where the save last sent failed, the save time of a document being no change of it; the browser has at most one save request in flight, each sent with `keepalive`"
  respond = (_request, response) => reply(response, 200, '{"revision":8}');
  const realFetch = globalThis.fetch;
  const handed = [];
  globalThis.fetch = (input, init) => {
    handed.push({ input, init });
    return realFetch(input, init);
  };
  let outcome;
  try {
    outcome = await within(client().saveGame(submission), "save");
  } finally {
    globalThis.fetch = realFetch;
  }
  // Precondition: the answer was a success, so the request was fully sent.
  assert.deepEqual(outcome, { kind: "saved", revision: 8 });
  assert.equal(handed.length, 1);
  assert.equal(handed[0].input, "/api/saved-game");
  assert.equal(handed[0].init.method, "PUT");
  assert.equal(handed[0].init.keepalive, true);
  assert.deepEqual(
    seen.map(({ method, url }) => ({ method, url })),
    [{ method: "PUT", url: "/api/saved-game" }],
  );
});

// Role of the account and the owner panel (D-410, D-411).

const ownerPanelAccounts = [
  { email: "a@x.pl", role: "owner", blocked: false, previousSaveAllowed: true },
  {
    email: "b@x.pl",
    role: "player",
    blocked: true,
    previousSaveAllowed: false,
  },
];

const panelOperations = [
  ["blockAccount", "/api/owner/block", ["blocked", "already-blocked"]],
  ["unblockAccount", "/api/owner/unblock", ["unblocked", "not-blocked"]],
  [
    "grantPreviousSave",
    "/api/owner/grant-previous-save",
    ["granted", "already-granted"],
  ],
  [
    "revokePreviousSave",
    "/api/owner/revoke-previous-save",
    ["revoked", "not-granted"],
  ],
];

// invariant: account-client-outcomes
test("the role of an account is owner only for the exact word owner, and any other answer of it is a player's", async () => {
  // decision: D-410 "The answers that carry the account — `GET /api/account`, the login and the registration — hold"
  const base = {
    id: "u1",
    email: "a@x.pl",
    emailConfirmed: true,
    previousSaveAllowed: false,
  };
  for (const [extra, role] of [
    [{ role: "owner" }, "owner"],
    [{ role: "player" }, "player"],
    [{}, "player"],
    [{ role: "Owner" }, "player"],
    [{ role: "owner " }, "player"],
    [{ role: "admin" }, "player"],
    [{ role: "" }, "player"],
    [{ role: null }, "player"],
    [{ role: 1 }, "player"],
    [{ role: ["owner"] }, "player"],
    [{ role: { owner: true } }, "player"],
  ]) {
    respond = (_request, response) =>
      reply(response, 200, JSON.stringify({ ...base, ...extra }));
    for (const name of ["login", "currentAccount"]) {
      assert.deepEqual(
        await within(calls[name](client()), `${name} ${JSON.stringify(extra)}`),
        { ok: true, value: { ...base, role } },
        `${name} ${JSON.stringify(extra)}`,
      );
    }
  }
  for (const [extra, role] of [
    [{ role: "owner" }, "owner"],
    [{ role: "Owner" }, "player"],
    [{}, "player"],
  ]) {
    respond = (_request, response) =>
      reply(
        response,
        201,
        JSON.stringify({ ...base, ...extra, confirmationMessage: "sent" }),
      );
    assert.deepEqual(
      await within(
        calls.register(client()),
        `register ${JSON.stringify(extra)}`,
      ),
      { ok: true, value: { ...base, role, confirmationMessage: "sent" } },
    );
  }
});

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("listAccounts sends a bodiless GET to the owner list path and gives each entry with its four fields, an empty list included", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-411 "The screen of the list of accounts, at `#/konta` for an account with the owner role (D-281), shows every account sorted by its email address, and for each account its address, its blocked state, its previous-save privilege and its role"
  respond = (_request, response) =>
    reply(response, 200, JSON.stringify({ accounts: ownerPanelAccounts }));
  assert.deepEqual(await within(client().listAccounts(), "list"), {
    ok: true,
    value: ownerPanelAccounts,
  });
  assert.deepEqual(
    seen.map(({ method, url, body }) => ({ method, url, body })),
    [{ method: "GET", url: "/api/owner/accounts", body: "" }],
  );
  respond = (_request, response) => reply(response, 200, '{"accounts":[]}');
  assert.deepEqual(await within(client().listAccounts(), "empty"), {
    ok: true,
    value: [],
  });
});

test("listAccounts is no success for an entry that is not exactly email, role, blocked and previousSaveAllowed", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-411 "The screen of the list of accounts, at `#/konta` for an account with the owner role (D-281), shows every account sorted by its email address, and for each account its address, its blocked state, its previous-save privilege and its role"
  const entry = {
    email: "a@x.pl",
    role: "player",
    blocked: false,
    previousSaveAllowed: false,
  };
  const variants = [
    { ...entry, id: "u1" },
    { ...entry, emailConfirmed: true },
    { ...entry, role: "admin" },
    { ...entry, role: "Owner" },
    { ...entry, role: "" },
    { ...entry, role: null },
    { ...entry, role: undefined },
    { ...entry, email: "" },
    { ...entry, email: null },
    { ...entry, email: 7 },
    { ...entry, blocked: "false" },
    { ...entry, blocked: 0 },
    { ...entry, blocked: null },
    { ...entry, previousSaveAllowed: 1 },
    { ...entry, previousSaveAllowed: null },
    { email: "a@x.pl", role: "player", blocked: false },
    { email: "a@x.pl", role: "player", previousSaveAllowed: false },
    { role: "player", blocked: false, previousSaveAllowed: false },
    {},
    [],
    null,
    "a@x.pl",
  ];
  for (const bad of variants) {
    respond = (_request, response) =>
      reply(response, 200, JSON.stringify({ accounts: [entry, bad] }));
    const result = await within(client().listAccounts(), JSON.stringify(bad));
    assert.equal(result.ok, false, JSON.stringify(bad));
    assert.equal(result.failure.kind, "unexpected", JSON.stringify(bad));
  }
  for (const body of [
    "",
    "not json",
    "null",
    "[]",
    "{}",
    '{"list":[]}',
    '{"accounts":null}',
    '{"accounts":{}}',
    '{"accounts":"x"}',
    '{"accounts":[],"extra":1}',
    '{"accounts":[],"email":"a@x.pl"}',
    '{"code":"unauthenticated","error":"A refusal body at a success status"}',
  ]) {
    respond = (_request, response) => reply(response, 200, body);
    const result = await within(client().listAccounts(), body);
    assert.equal(result.ok, false, body);
    assert.equal(result.failure.kind, "unexpected", body);
  }
  respond = (_request, response) =>
    reply(response, 201, JSON.stringify({ accounts: [entry] }));
  const created = await within(client().listAccounts(), "201");
  assert.equal(created.failure.kind, "unexpected");
  assert.equal(created.failure.status, 201);
});

test("listAccounts turns a refusal into a refusal with its known code, and a dead or silent server into a failure", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-411 "The screen of the list of accounts, at `#/konta` for an account with the owner role (D-281), shows every account sorted by its email address, and for each account its address, its blocked state, its previous-save privilege and its role"
  respond = (_request, response) =>
    reply(
      response,
      403,
      '{"code":"owner-forbidden","error":"To konto nie jest kontem właściciela."}',
    );
  assert.deepEqual(await within(client().listAccounts(), "403"), {
    ok: false,
    failure: {
      kind: "refused",
      status: 403,
      code: "owner-forbidden",
      message: "To konto nie jest kontem właściciela.",
    },
  });
  respond = (request) => request.socket.destroy();
  const dead = await within(client().listAccounts(), "dead");
  assert.deepEqual(
    [dead.failure.kind, dead.failure.reason],
    ["unreachable", "network"],
  );
  respond = () => {};
  const silent = await within(
    createAccountClient({ timeoutMs: 150 }).listAccounts(),
    "silent",
  );
  assert.deepEqual(
    [silent.failure.kind, silent.failure.reason],
    ["unreachable", "timeout"],
  );
});

// invariant: account-client-requests
// invariant: loop2-shared-public-origin
test("each operation posts the address alone as JSON to its owner route and gives the outcome word the server answers", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-411 "Each account has four buttons: „Zablokuj” and „Odblokuj”, which block and unblock it as D-137 gives, and „Nadaj uprawnienie do poprzedniego zapisu” and „Odbierz uprawnienie do poprzedniego zapisu”, which grant and revoke the privilege as D-400 gives; an account with the owner role has no „Zablokuj”."
  for (const [name, path, words] of panelOperations) {
    for (const word of words) {
      seen = [];
      respond = (_request, response) =>
        reply(response, 200, JSON.stringify({ outcome: word }));
      assert.deepEqual(
        await within(client()[name]("a@x.pl"), `${name} ${word}`),
        { ok: true, value: word },
        `${name} ${word}`,
      );
      assert.equal(seen.length, 1, name);
      assert.equal(seen[0].method, "POST", name);
      assert.equal(seen[0].url, path, name);
      assert.ok(seen[0].contentType?.startsWith("application/json"), name);
      assert.deepEqual(JSON.parse(seen[0].body), { email: "a@x.pl" }, name);
    }
  }
});

test("an operation is no success for an outcome word outside its eight, for a body of other fields, or for another status", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-411 "Each account has four buttons: „Zablokuj” and „Odblokuj”, which block and unblock it as D-137 gives, and „Nadaj uprawnienie do poprzedniego zapisu” and „Odbierz uprawnienie do poprzedniego zapisu”, which grant and revoke the privilege as D-400 gives; an account with the owner role has no „Zablokuj”."
  const bodies = [
    '{"outcome":"made-owner"}',
    '{"outcome":"unknown"}',
    '{"outcome":"Blocked"}',
    '{"outcome":"owner"}',
    '{"outcome":"blocked-already"}',
    '{"outcome":""}',
    '{"outcome":null}',
    '{"outcome":["blocked"]}',
    '{"outcome":"blocked","extra":true}',
    '{"outcome":"blocked","email":"a@x.pl"}',
    '{"outcome":"blocked"',
    '"blocked"',
    "{}",
    "[]",
    "null",
    "",
  ];
  for (const [name] of panelOperations) {
    for (const body of bodies) {
      respond = (_request, response) => reply(response, 200, body);
      const result = await within(client()[name]("a@x.pl"), `${name} ${body}`);
      assert.equal(result.ok, false, `${name} ${body}`);
      assert.equal(result.failure.kind, "unexpected", `${name} ${body}`);
    }
    for (const status of [201, 202, 204]) {
      respond = (_request, response) =>
        reply(response, status, '{"outcome":"blocked"}');
      const result = await within(
        client()[name]("a@x.pl"),
        `${name} ${status}`,
      );
      assert.equal(result.ok, false, `${name} ${status}`);
      assert.equal(result.failure.kind, "unexpected", `${name} ${status}`);
      assert.equal(result.failure.status, status, `${name} ${status}`);
    }
  }
});

test("each operation turns the owner refusals and the session refusal into refusals with their codes, and a dead or silent server into a failure", async () => {
  // decision: D-117 "A browser API client sends its requests to relative `/api/` paths and follows no redirect, reports a success only for its request's own success status with a well-formed body, reports every other answer, a failed connection and an answer not complete within its time limit as a typed failure"
  // decision: D-411 "Each account has four buttons: „Zablokuj” and „Odblokuj”, which block and unblock it as D-137 gives, and „Nadaj uprawnienie do poprzedniego zapisu” and „Odbierz uprawnienie do poprzedniego zapisu”, which grant and revoke the privilege as D-400 gives; an account with the owner role has no „Zablokuj”."
  for (const [name] of panelOperations) {
    for (const [status, code, message] of [
      [401, "unauthenticated", "Sesja wygasła albo nie istnieje."],
      [403, "owner-forbidden", "To konto nie jest kontem właściciela."],
      [404, "unknown-account", "Żadne konto nie ma tego adresu."],
      [409, "owner-not-blockable", "Konta właściciela nie można zablokować."],
      [400, "invalid-request", "Żądanie ma niepoprawną treść."],
    ]) {
      respond = (_request, response) =>
        reply(response, status, JSON.stringify({ code, error: message }));
      assert.deepEqual(
        await within(client()[name]("a@x.pl"), `${name} ${code}`),
        { ok: false, failure: { kind: "refused", status, code, message } },
        `${name} ${code}`,
      );
    }
    respond = (_request, response) =>
      reply(response, 409, '{"error":"Słowa serwera bez kodu"}');
    const noCode = await within(client()[name]("a@x.pl"), `${name} no code`);
    assert.deepEqual(
      [noCode.failure.kind, noCode.failure.status, noCode.failure.code],
      ["refused", 409, null],
      name,
    );
    respond = (request) => request.socket.destroy();
    const dead = await within(client()[name]("a@x.pl"), `${name} dead`);
    assert.deepEqual(
      [dead.ok, dead.failure.kind, dead.failure.reason],
      [false, "unreachable", "network"],
      name,
    );
    respond = () => {};
    const silent = await within(
      createAccountClient({ timeoutMs: 150 })[name]("a@x.pl"),
      `${name} silent`,
    );
    assert.deepEqual(
      [silent.ok, silent.failure.kind, silent.failure.reason],
      [false, "unreachable", "timeout"],
      name,
    );
  }
});
