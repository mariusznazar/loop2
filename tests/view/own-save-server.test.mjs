// The game's own save read back from the real server and its database (D-209): the saver of the
// browser over the server's own routes, on a temporary database and a loopback port. The answer of
// a save is lost by the client of the case, never by the server, which took the save.
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { request } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { loadSavedGame } from "../../dist/browser/sim/saved-game.js";
import { createGameSaver } from "../../dist/browser/view/game-saver.js";
import { AccountPolicy } from "../../dist/server/account-policy.js";
import { createApp } from "../../dist/server/app.js";
import { openAccountRuntime } from "../../dist/server/configuration.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const ORIGIN = "https://game.example.test";
const PASSWORD = "own-save-password-1";

/** One exchange with the server at `port`, as the proxy before it hands a request on. */
function exchange(port, method, path, { cookie, body } = {}) {
  return new Promise((resolve, reject) => {
    const outgoing = request(
      {
        hostname: "127.0.0.1",
        port,
        path,
        method,
        agent: false,
        headers: {
          "X-Forwarded-Proto": "https",
          "CF-Connecting-IP": "192.0.2.7",
          Origin: ORIGIN,
          ...(body === undefined ? {} : { "Content-Type": "application/json" }),
          ...(cookie === undefined ? {} : { Cookie: cookie }),
        },
        signal: AbortSignal.timeout(5_000),
      },
      (incoming) => {
        let text = "";
        incoming.setEncoding("utf8");
        incoming.on("data", (chunk) => (text += chunk));
        incoming.on("error", reject);
        incoming.on("end", () =>
          resolve({
            status: incoming.statusCode,
            cookies: incoming.headers["set-cookie"] ?? [],
            json: JSON.parse(text),
          }),
        );
      },
    );
    outgoing.on("error", reject);
    outgoing.end(body === undefined ? undefined : JSON.stringify(body));
  });
}

/** Runs `body` with the saved-game route of one account registered on a server of its own. */
async function withAccount(body) {
  const directory = await mkdtemp(join(tmpdir(), "loop2-own-save-"));
  let runtime, listening;
  try {
    const secretFile = join(directory, "keys.json");
    const smtpPasswordFile = join(directory, "smtp-password");
    await writeFile(
      secretFile,
      JSON.stringify([randomBytes(32).toString("base64url")]),
    );
    await writeFile(smtpPasswordFile, "synthetic-smtp-password");
    runtime = await openAccountRuntime({
      LOOP2_DATABASE_PATH: join(directory, "accounts.sqlite"),
      LOOP2_SESSION_SECRET_FILE: secretFile,
      LOOP2_PUBLIC_ORIGIN: ORIGIN,
      LOOP2_PROXY_MODE: "cloudflare-tunnel",
      LOOP2_MAIL_FROM: "sender@mail.example.test",
      LOOP2_SMTP_HOST: "smtp.example.test",
      LOOP2_SMTP_PORT: "587",
      LOOP2_SMTP_USER: "sender@mail.example.test",
      LOOP2_SMTP_PASSWORD_FILE: smtpPasswordFile,
    });
    // No mail leaves the test (D-163).
    const mailer = { send: () => Promise.resolve("sent") };
    const app = createApp({ ...runtime, mailer }, new AccountPolicy({}));
    listening = app.listen(0, "127.0.0.1");
    await once(listening, "listening", { signal: AbortSignal.timeout(5_000) });
    const { port } = listening.address();
    const registered = await exchange(port, "POST", "/api/accounts", {
      body: {
        email: "ala@example.test",
        password: PASSWORD,
        passwordConfirmation: PASSWORD,
      },
    });
    assert.equal(registered.status, 201, "precondition: an account");
    const cookie = registered.cookies[0].split(";")[0];
    await body({
      get: async () =>
        (await exchange(port, "GET", "/api/saved-game", { cookie })).json.save,
      async put(submission) {
        const answer = await exchange(port, "PUT", "/api/saved-game", {
          cookie,
          body: submission,
        });
        if (answer.status === 200)
          return { kind: "saved", revision: answer.json.revision };
        assert.equal(answer.json.code, "save-conflict");
        return { kind: "conflict" };
      },
    });
  } finally {
    if (listening?.listening) {
      listening.closeAllConnections();
      await new Promise((resolve) => listening.close(resolve));
    }
    runtime?.close();
    await rm(directory, { recursive: true, force: true });
  }
}

/** Runs `body` on a document with just what the saver listens to. */
async function withPageStandIn(body) {
  const page = Object.getOwnPropertyDescriptor(globalThis, "document");
  globalThis.document = {
    visibilityState: "visible",
    addEventListener() {},
    removeEventListener() {},
  };
  try {
    await body();
  } finally {
    if (page === undefined) delete globalThis.document;
    else Object.defineProperty(globalThis, "document", page);
  }
}

// Catches a server or a database that rounds, renames or rewrites the save time, or gives the game
// back in another shape than the browser looks in.
test(
  "a whole game document read back from the server and its database is known as the game's own by its save time, and one with another save time is not",
  { timeout: 20_000 },
  async () => {
    // decision: D-209 "Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on, and the save found counts as accepted, also for the mark of D-204"
    await withAccount(({ get, put }) =>
      withPageStandIn(async () => {
        let sentMs = 1_760_000_000_123;
        const state = send(
          createCharacter(withEdgeSolved(newGame(sentMs)), "Ala").state,
          { mapId: "forest", characterId: 1 },
          0,
        ).state;
        let answersLost = true;
        let conflicts = 0;
        const fetched = [];
        const saver = createGameSaver({
          client: {
            async saveGame(submission) {
              const outcome = await put(submission);
              return answersLost ? { kind: "failed" } : outcome;
            },
            async loadSavedGame() {
              fetched.push(await get());
              return { ok: true, value: fetched.at(-1) };
            },
          },
          read: () => state,
          moment: () => (sentMs += 1),
          runPasses: () => false,
          state,
          revision: 0,
          onConflict: () => (conflicts += 1),
          onOutdated() {},
          onSignedOut() {},
        });
        try {
          assert.deepEqual(await saver.saveBeforeLogout(), { kind: "failed" });
          assert.equal((await get()).revision, 1, "taken all the same");
          answersLost = false;
          assert.deepEqual(await saver.saveBeforeLogout(), { kind: "saved" });
          assert.equal(fetched.length, 1);
          assert.equal(fetched[0].game.saveTimeMs, 1_760_000_000_124);
          assert.equal(loadSavedGame(fetched[0]).ok, true, "a whole game");
          assert.equal(saver.revision(), 2);

          // Another browser saves the same game, its save time that of no save sent here.
          answersLost = true;
          await saver.saveBeforeLogout();
          const { version, game } = fetched[0];
          const other = { ...game, saveTimeMs: 1_760_000_000_200 };
          const theirs = await put({ version, basedOn: 3, game: other });
          assert.equal(theirs.revision, 4, "precondition");
          answersLost = false;
          assert.deepEqual(await saver.saveBeforeLogout(), {
            kind: "conflict",
          });
          assert.equal(fetched.length, 2);
          assert.equal((await get()).revision, 4, "left as it is");
          assert.equal(conflicts, 0, "a logout reports it instead");
        } finally {
          saver.dispose();
        }
      }),
    );
  },
);
