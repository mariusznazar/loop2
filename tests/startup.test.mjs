import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { createServer } from "node:net";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  openAccountRuntime,
  readAccountConfiguration,
} from "../dist/server/configuration.js";
import { verifyPassword } from "../dist/server/passwords.js";

const entryPoint = fileURLToPath(
  new URL("../dist/server/main.js", import.meta.url),
);

// A bound on the wait for one start of the server process, not a speed claim: a start that takes half
// a second alone has taken longer than 5 s in the full run, which runs many test files at once, and a
// loaded computer may take longer still.
const START_BOUND_MS = 20000;

/**
 * The bound of a case that starts the server process `starts` times: each start within its own bound,
 * and one more bound for the rest of the case.
 */
const boundFor = (starts) => ({ timeout: (starts + 1) * START_BOUND_MS });

async function freePort() {
  const probe = createServer();
  await new Promise((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new Error("Port probe timeout")),
      5000,
    );
    probe.once("error", (error) => {
      clearTimeout(timer);
      reject(error);
    });
    probe.listen(0, "127.0.0.1", () => {
      clearTimeout(timer);
      resolve();
    });
  });
  const { port } = probe.address();
  await new Promise((resolve) => probe.close(resolve));
  return port;
}

const accountSettings = [
  "LOOP2_DATABASE_PATH",
  "LOOP2_SESSION_SECRET_FILE",
  "LOOP2_PUBLIC_ORIGIN",
  "LOOP2_PROXY_MODE",
  "LOOP2_MAIL_FROM",
  "LOOP2_SMTP_HOST",
  "LOOP2_SMTP_PORT",
  "LOOP2_SMTP_USER",
  "LOOP2_SMTP_PASSWORD_FILE",
];
const smtpPassword = "synthetic-smtp-password-ünï";
function cleanEnvironment() {
  const environment = { ...process.env, NODE_ENV: "test" };
  for (const name of accountSettings) delete environment[name];
  return environment;
}

async function configurationFixture(t) {
  const directory = await mkdtemp(join(tmpdir(), "loop2-startup-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const keyFile = join(directory, "keys.json");
  const keys = [
    randomBytes(32).toString("base64url"),
    randomBytes(32).toString("base64url"),
  ];
  await writeFile(keyFile, JSON.stringify(keys));
  const smtpFile = join(directory, "smtp-password");
  await writeFile(smtpFile, smtpPassword);
  return {
    directory,
    keyFile,
    smtpFile,
    keys,
    environment: {
      ...cleanEnvironment(),
      NODE_ENV: "production",
      LOOP2_DATABASE_PATH: join(directory, "accounts.sqlite"),
      LOOP2_SESSION_SECRET_FILE: keyFile,
      LOOP2_PUBLIC_ORIGIN: "https://game.example.test:8443",
      LOOP2_PROXY_MODE: "cloudflare-tunnel",
      LOOP2_MAIL_FROM: "sender@mail.example.test",
      LOOP2_SMTP_HOST: "smtp.example.test",
      LOOP2_SMTP_PORT: "587",
      LOOP2_SMTP_USER: "sender@mail.example.test",
      LOOP2_SMTP_PASSWORD_FILE: smtpFile,
    },
  };
}

async function refusedStart(environment) {
  const result = spawnSync(process.execPath, [entryPoint], {
    encoding: "utf8",
    timeout: START_BOUND_MS,
    env: {
      ...environment,
      LOOP2_LISTEN_HOST: "127.0.0.1",
      LOOP2_LISTEN_PORT: String(await freePort()),
    },
  });
  // A weakened refusal can hang after printing readiness: assert the visible fault first.
  assert.doesNotMatch(result.stdout, /Loop: http:/);
  assert.equal(result.error, undefined, result.error?.message);
  assert.notEqual(result.status, 0);
  return result;
}

test(
  "exits with an error instead of reporting ready when its listening port is occupied",
  boundFor(1),
  async () => {
    const blocker = createServer();
    await new Promise((resolve, reject) => {
      blocker.once("error", reject);
      blocker.listen(0, "127.0.0.1", resolve);
    });
    const { port } = blocker.address();

    try {
      const result = spawnSync(process.execPath, [entryPoint], {
        encoding: "utf8",
        timeout: START_BOUND_MS,
        env: {
          ...cleanEnvironment(),
          LOOP2_LISTEN_HOST: "127.0.0.1",
          LOOP2_LISTEN_PORT: String(port),
        },
      });

      assert.equal(result.error, undefined, result.error?.message);
      assert.notEqual(
        result.status,
        0,
        "server process must report a startup failure",
      );
      assert.match(
        result.stderr,
        new RegExp(String.raw`127\.0\.0\.1:${port}(?!\d)`),
      );
      assert.match(result.stderr, /EADDRINUSE/);
      assert.doesNotMatch(result.stdout, /Loop: http:/);
    } finally {
      await new Promise((resolve, reject) =>
        blocker.close((error) => (error ? reject(error) : resolve())),
      );
    }
  },
);

test(
  "listens on the address given by LOOP2_LISTEN_HOST and LOOP2_LISTEN_PORT",
  boundFor(1),
  async () => {
    const port = await freePort();
    const child = spawn(process.execPath, [entryPoint], {
      env: {
        ...cleanEnvironment(),
        LOOP2_LISTEN_HOST: "127.0.0.1",
        LOOP2_LISTEN_PORT: String(port),
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    try {
      const line = await new Promise((resolve, reject) => {
        const timer = setTimeout(
          () =>
            reject(
              new Error(`no readiness line within ${START_BOUND_MS / 1000}s`),
            ),
          START_BOUND_MS,
        );
        let out = "";
        child.stdout.on("data", (chunk) => {
          out += chunk;
          if (out.includes("\n")) {
            clearTimeout(timer);
            resolve(out.trim());
          }
        });
        child.once("exit", (code) => {
          clearTimeout(timer);
          reject(new Error(`server exited early with ${code}`));
        });
      });
      assert.equal(line, `Loop: http://127.0.0.1:${port}`);
    } finally {
      child.kill();
    }
  },
);

for (const value of ["0", "65536", "abc", "3000x", ""]) {
  test(
    `rejects LOOP2_LISTEN_PORT=${JSON.stringify(value)} without a readiness line`,
    boundFor(1),
    () => {
      // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
      // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
      const result = spawnSync(process.execPath, [entryPoint], {
        encoding: "utf8",
        timeout: START_BOUND_MS,
        env: { ...cleanEnvironment(), LOOP2_LISTEN_PORT: value },
      });

      assert.equal(result.error, undefined, result.error?.message);
      assert.notEqual(
        result.status,
        0,
        "invalid port must make the process exit non-zero",
      );
      assert.ok(
        result.stderr.includes(JSON.stringify(value)),
        `stderr must name the value: ${result.stderr}`,
      );
      assert.doesNotMatch(result.stdout, /Loop: http:/);
      // D-252: a start that fails is a failure the server handled, so
      // it goes the one way of writing, as one JSON object on one line.
      const lines = result.stderr.split(/\r?\n/).filter((line) => line !== "");
      assert.equal(lines.length, 1, result.stderr);
      const { failure, kind, code, place, listen } = JSON.parse(lines[0]);
      assert.match(failure, /LOOP2_LISTEN_PORT/);
      assert.deepEqual(
        { kind, code, place, listen },
        {
          kind: "ReasonedFailure",
          code: "INVALID_LISTEN_PORT",
          place: "main.start",
          listen: value,
        },
      );
    },
  );
}

test(
  "production missing settings and partial or invalid explicit configuration refuse readiness",
  boundFor(24),
  async (t) => {
    // invariant: account-startup-configuration
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents"
    // decision: D-111 "In production the only proxy mode allowed is `cloudflare-tunnel`."
    // Fault: production silently falls back to unconfigured static mode.
    const f = await configurationFixture(t);
    assert.match(
      (await refusedStart({ ...cleanEnvironment(), NODE_ENV: "production" }))
        .stderr,
      /LOOP2_DATABASE_PATH/,
    );
    for (const name of accountSettings) {
      const partial = { ...f.environment };
      delete partial[name];
      assert.match((await refusedStart(partial)).stderr, new RegExp(name));
    }
    assert.match(
      (
        await refusedStart({
          ...cleanEnvironment(),
          LOOP2_DATABASE_PATH: f.environment.LOOP2_DATABASE_PATH,
        })
      ).stderr,
      /LOOP2_SESSION_SECRET_FILE/,
    );
    for (const [setting, value] of [
      ["LOOP2_DATABASE_PATH", ":memory:"],
      ["LOOP2_DATABASE_PATH", ""],
      ["LOOP2_PROXY_MODE", "anything"],
      ["LOOP2_PROXY_MODE", "loopback-proxy"],
      ["LOOP2_PUBLIC_ORIGIN", "http://game.example.test"],
      ["LOOP2_PUBLIC_ORIGIN", "https://user:password@game.example.test"],
      ["LOOP2_PUBLIC_ORIGIN", "https://game.example.test/path"],
      ["LOOP2_PUBLIC_ORIGIN", "https://game.example.test/?query=1"],
      ["LOOP2_PUBLIC_ORIGIN", "https://game.example.test/#fragment"],
      ["LOOP2_PUBLIC_ORIGIN", "https://game.example.test/?"],
      ["LOOP2_PUBLIC_ORIGIN", "https://game.example.test/#"],
      ["LOOP2_PUBLIC_ORIGIN", "https://game.example.test/path/.."],
      ["LOOP2_SESSION_SECRET_FILE", join(f.directory, "missing")],
    ])
      assert.match(
        (await refusedStart({ ...f.environment, [setting]: value })).stderr,
        new RegExp(setting),
      );
  },
);

test(
  "secret files reject noncanonical keys, invalid UTF-8 and oversized or non-file input without echoing contents",
  { timeout: 20000 },
  async (t) => {
    // invariant: account-startup-configuration
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents"
    // D-111's ordered 32-byte base64url format; decoding alone would admit aliases.
    const f = await configurationFixture(t);
    const noncanonical = "A".repeat(42) + "B";
    const invalid = [
      "not-json-private-sentinel",
      "{}",
      "[]",
      JSON.stringify([null]),
      JSON.stringify(["short"]),
      JSON.stringify([f.keys[0], f.keys[0]]),
      JSON.stringify([f.keys[0] + "="]),
      JSON.stringify([noncanonical]),
      Buffer.from([0xff, 0xfe]),
      " ".repeat(16385),
    ];
    for (const content of invalid) {
      await writeFile(f.keyFile, content);
      await assert.rejects(readAccountConfiguration(f.environment), (error) => {
        assert.equal(
          error.message,
          "Invalid or unavailable account configuration: LOOP2_SESSION_SECRET_FILE",
        );
        return true;
      });
    }
    await assert.rejects(
      readAccountConfiguration({
        ...f.environment,
        LOOP2_SESSION_SECRET_FILE: f.directory,
      }),
      /LOOP2_SESSION_SECRET_FILE/,
    );
    await writeFile(f.keyFile, " \n" + JSON.stringify(f.keys) + "\n ");
    const actual = await readAccountConfiguration({
      ...f.environment,
      LOOP2_PUBLIC_ORIGIN: "https://GAME.example.test:8443/",
    });
    assert.deepEqual(actual.secrets, f.keys);
    assert.equal(actual.publicOrigin, "https://game.example.test:8443");
    assert.equal(await readAccountConfiguration({ NODE_ENV: "test" }), null);
  },
);

test(
  "each mail setting that is invalid refuses readiness naming the setting and nothing of its value",
  boundFor(4),
  async (t) => {
    // invariant: account-startup-configuration
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents"
    // Fault: an invalid mail setting is accepted or echoed, so a typo reaches
    // Outsider or a value lands in the log. D-111.
    const f = await configurationFixture(t);
    const cases = [
      ["LOOP2_MAIL_FROM", "no-at-sign.example.test"],
      ["LOOP2_MAIL_FROM", "two@at@example.test"],
      ["LOOP2_MAIL_FROM", "@example.test"],
      ["LOOP2_MAIL_FROM", "sender@"],
      ["LOOP2_MAIL_FROM", "send er@example.test"],
      ["LOOP2_MAIL_FROM", "sender@example.test,other@example.test"],
      ["LOOP2_MAIL_FROM", "<sender@example.test>"],
      ["LOOP2_MAIL_FROM", "sénder@example.test"],
      ["LOOP2_SMTP_HOST", "smtp_host.example.test"],
      ["LOOP2_SMTP_HOST", "smtp.example.test:587"],
      ["LOOP2_SMTP_HOST", "smtp..example.test"],
      ["LOOP2_SMTP_HOST", `${"a".repeat(250)}.example.test`],
      ["LOOP2_SMTP_PORT", "0"],
      ["LOOP2_SMTP_PORT", "65536"],
      ["LOOP2_SMTP_PORT", "58x7"],
      ["LOOP2_SMTP_PORT", "-587"],
      ["LOOP2_SMTP_PORT", "5.87"],
      ["LOOP2_SMTP_USER", "login with space"],
      ["LOOP2_SMTP_USER", "login\tcontrol"],
      ["LOOP2_SMTP_USER", "u".repeat(255)],
      ["LOOP2_MAIL_FROM", "   "],
      ["LOOP2_SMTP_PASSWORD_FILE", join(f.directory, "no-such-password-file")],
    ];
    for (const [setting, value] of cases) {
      const environment = { ...f.environment, [setting]: value };
      await assert.rejects(
        readAccountConfiguration(environment),
        (error) => {
          assert.equal(
            error.message,
            `Invalid or unavailable account configuration: ${setting}`,
          );
          return true;
        },
        `${setting}=${JSON.stringify(value)}`,
      );
    }
    // The whole process: the setting is named, its value is not.
    for (const [setting, value] of [
      ["LOOP2_MAIL_FROM", "sentinel-sender-value"],
      ["LOOP2_SMTP_HOST", "sentinel_host_value"],
      ["LOOP2_SMTP_PORT", "sentinel-port-value"],
      ["LOOP2_SMTP_USER", "sentinel user value"],
    ]) {
      const stderr = (
        await refusedStart({ ...f.environment, [setting]: value })
      ).stderr;
      assert.match(stderr, new RegExp(setting));
      assert.ok(
        !stderr.includes(value),
        `stderr echoes the value of ${setting}`,
      );
    }
  },
);

test(
  "the SMTP password file must be a small non-empty UTF-8 regular file without control characters and is refused without echoing its contents",
  boundFor(1),
  async (t) => {
    // invariant: account-startup-configuration
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents"
    // Fault: a password file with a trailing newline, a directory or a huge or
    // binary file is accepted, hiding a rotation mistake until the first failed login.
    const f = await configurationFixture(t);
    const secret = "sentinel-smtp-secret";
    const invalid = [
      "",
      `${secret}\n`,
      `${secret}\r\n`,
      `${secret}\u0000`,
      `${secret}\u0085`,
      `${secret}\t`,
      Buffer.from([0x73, 0xff, 0xfe, 0x73]),
      Buffer.from(`${secret}Ã`, "latin1"),
      Buffer.from([0xef, 0xbb, 0xbf]),
      Buffer.from([0xef, 0xbb, 0xbf, 0x0a]),
      Buffer.from([0xef, 0xbb, 0xbf, 0xef, 0xbb, 0xbf]),
      Buffer.from([0xef, 0xbb, 0xbf, 0xef, 0xbb, 0xbf, 0xef, 0xbb, 0xbf]),
      secret.padEnd(1025, "x"),
    ];
    for (const content of invalid) {
      await writeFile(f.smtpFile, content);
      await assert.rejects(readAccountConfiguration(f.environment), (error) => {
        assert.equal(
          error.message,
          "Invalid or unavailable account configuration: LOOP2_SMTP_PASSWORD_FILE",
        );
        return true;
      });
    }
    await assert.rejects(
      readAccountConfiguration({
        ...f.environment,
        LOOP2_SMTP_PASSWORD_FILE: f.directory,
      }),
      /LOOP2_SMTP_PASSWORD_FILE/,
    );
    // The process names the path's setting and none of the file's content.
    await writeFile(f.smtpFile, `${secret}\n`);
    const stderr = (await refusedStart(f.environment)).stderr;
    assert.match(stderr, /LOOP2_SMTP_PASSWORD_FILE/);
    assert.ok(!stderr.includes(secret), "stderr echoes the password file");
    // The limit is 1 KiB inclusive: the longest accepted file is read whole.
    const longest = "p".repeat(1024);
    await writeFile(f.smtpFile, longest);
    const configuration = await readAccountConfiguration(f.environment);
    assert.equal(configuration.mail.password, longest);
    // A byte-order mark followed by text is accepted, the mark dropped by the decoder.
    await writeFile(
      f.smtpFile,
      Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), Buffer.from(secret)]),
    );
    const marked = await readAccountConfiguration(f.environment);
    assert.equal(marked.mail.password, secret);
    // Two marks and text: the decoder drops only the leading mark, so the second stays.
    await writeFile(
      f.smtpFile,
      Buffer.concat([
        Buffer.from([0xef, 0xbb, 0xbf, 0xef, 0xbb, 0xbf]),
        Buffer.from(secret),
      ]),
    );
    const markedTwice = await readAccountConfiguration(f.environment);
    assert.equal(markedTwice.mail.password, `\uFEFF${secret}`);
  },
);

test(
  "a full valid set of settings starts, carries the mail settings and password, and a mailer, without contacting the mail server",
  { timeout: 20000 },
  async (t) => {
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents, and startup does not contact the mail service"
    const f = await configurationFixture(t);
    const connections = [];
    const listener = createServer((socket) => {
      connections.push(socket);
      socket.destroy();
    });
    await new Promise((resolve, reject) => {
      listener.once("error", reject);
      listener.listen(0, "127.0.0.1", resolve);
    });
    t.after(() => new Promise((resolve) => listener.close(resolve)));
    const environment = {
      ...f.environment,
      LOOP2_SMTP_HOST: "127.0.0.1",
      LOOP2_SMTP_PORT: String(listener.address().port),
    };
    const configuration = await readAccountConfiguration(environment);
    assert.deepEqual(configuration.mail, {
      from: "sender@mail.example.test",
      host: "127.0.0.1",
      port: listener.address().port,
      user: "sender@mail.example.test",
      password: smtpPassword,
    });
    const runtime = await openAccountRuntime(environment);
    try {
      assert.equal(typeof runtime.mailer.send, "function");
      await new Promise((resolve) => setTimeout(resolve, 200));
      assert.equal(connections.length, 0, "startup contacted the mail server");
    } finally {
      runtime.close();
    }
  },
);

test(
  "configured runtime has a real database and dummy hash and releases its connection",
  { timeout: 20000 },
  async (t) => {
    // decision: D-111 "After configuration and required resources validate, a start with neither listen variable set retains `127.0.0.1:3000` and the existing occupied-address error, and startup failure or shutdown disposes opened resources"
    const f = await configurationFixture(t);
    const runtime = await openAccountRuntime(f.environment);
    try {
      assert.match(runtime.dummyHash, /^\$argon2id\$/);
      assert.equal(
        await verifyPassword(runtime.dummyHash, "unrelated synthetic password"),
        false,
      );
      assert.ok(
        runtime.database.createAccount("ready@example.test", runtime.dummyHash),
      );
    } finally {
      runtime.close();
      runtime.close();
    }
    assert.throws(() =>
      runtime.database.findAccountByEmail("ready@example.test"),
    );
    const reopened = new DatabaseSync(f.environment.LOOP2_DATABASE_PATH);
    try {
      assert.equal(
        reopened.prepare("SELECT count(*) AS n FROM accounts").get().n,
        1,
      );
    } finally {
      reopened.close();
    }
  },
);

test(
  "configured startup refuses unknown schema and unavailable database before readiness",
  boundFor(2),
  async (t) => {
    // invariant: account-database-schema
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents"
    const f = await configurationFixture(t);
    const future = new DatabaseSync(f.environment.LOOP2_DATABASE_PATH);
    future.exec("PRAGMA user_version = 99");
    future.close();
    assert.match(
      (await refusedStart(f.environment)).stderr,
      /LOOP2_DATABASE_PATH/,
    );
    const check = new DatabaseSync(f.environment.LOOP2_DATABASE_PATH);
    try {
      assert.equal(check.prepare("PRAGMA user_version").get().user_version, 99);
    } finally {
      check.close();
    }
    assert.match(
      (
        await refusedStart({
          ...f.environment,
          LOOP2_DATABASE_PATH: join(f.directory, "absent", "db.sqlite"),
        })
      ).stderr,
      /LOOP2_DATABASE_PATH/,
    );
  },
);

/** The one failure line of a start, parsed; a start writes no other line. */
function startFailure(result) {
  const lines = result.stderr.split(/\r?\n/).filter((line) => line !== "");
  assert.equal(lines.length, 1, result.stderr);
  return JSON.parse(lines[0]);
}

test(
  "a start that fails names the setting and the original error's kind and code, so that two causes of one setting read apart",
  boundFor(3),
  async (t) => {
    // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
    // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
    // decision: D-111 "The configured origin is HTTPS without credentials, non-root path, query or fragment; the signing file is at most 16 KiB of UTF-8 JSON containing a nonempty array of distinct base64url strings, each encoding exactly 32 random bytes with the newest first; the sender is one address of printable ASCII with exactly one `@` and no whitespace or address delimiter, the SMTP host at most 253 characters of labels of ASCII letters, digits and hyphens joined by dots, the port a decimal integer from 1 to 65535, the login text of at most 254 characters without whitespace or control character, and the password file a regular file of at most 1 KiB of UTF-8 that decodes to a password with no control character that is nonempty once every U+FEFF is taken out, so an empty file, a file of byte-order marks and nothing else and a trailing newline are refused while a byte-order mark followed by other characters is accepted with the mark dropped by the decoder, read once; unreadable or invalid settings report their setting or path rather than contents"
    // decision: D-112 "The account server opens one application-owned SQLite connection before readiness, and the operator's blocking command of D-137, its command for the previous-save privilege of D-400, its command for the role of an account of D-410 and the backup command of D-231 each open one short-lived connection beside it under the same rules; opening reads the schema version and, in the same transaction, applies in order every migration step after it up to the current version 6 — one step per version, a step never edited once deployed, a later version adding one step at the end — so it initializes a new database, moves an existing older known version forward keeping every account, session, emailed link and saved game state and their values, and refuses an unknown newer schema without changing it"
    // D-111, D-252. Faults: every failure of the database reading as one
    // bad path, which sends the operator to look for a wrong setting; a value of
    // the setting or of a secret file in the line.
    const f = await configurationFixture(t);
    const future = new DatabaseSync(f.environment.LOOP2_DATABASE_PATH);
    future.exec("PRAGMA user_version = 99");
    future.close();
    const unsupported = startFailure(await refusedStart(f.environment));
    assert.deepEqual(
      {
        failure: unsupported.failure,
        kind: unsupported.kind,
        code: unsupported.code,
      },
      {
        failure:
          "Invalid or unavailable account configuration: LOOP2_DATABASE_PATH",
        kind: "ReasonedFailure",
        code: "UNSUPPORTED_SCHEMA",
      },
    );

    const absent = join(f.directory, "absent", "db.sqlite");
    const unavailable = startFailure(
      await refusedStart({ ...f.environment, LOOP2_DATABASE_PATH: absent }),
    );
    assert.equal(unavailable.failure, unsupported.failure);
    assert.equal(unavailable.code, "ERR_SQLITE_ERROR");
    assert.equal(unavailable.errcode, 14, "SQLite's number for a failed open");
    assert.ok(!JSON.stringify(unavailable).includes("absent"));

    await writeFile(f.keyFile, "not-json-private-sentinel");
    const unreadable = await refusedStart({
      ...f.environment,
      LOOP2_DATABASE_PATH: join(f.directory, "other.sqlite"),
    });
    assert.equal(startFailure(unreadable).kind, "SyntaxError");
    assert.ok(!unreadable.stderr.includes("not-json"), "the file's content");
  },
);

for (const [mode, origin] of [
  ["uncaught", "an exception"],
  ["rejected", "a rejected promise"],
]) {
  test(
    `${origin} no code of the server handled ends it with one line of its kind, code and place`,
    boundFor(1),
    async (t) => {
      // decision: D-253 "Each process that touches the data of accounts — the server, `account-block`, `account-previous-save`, `account-role` and `account-backup` — has one last-resort handler of its own, which writes the kind, the code and the place of what no code handled"
      // D-253. Faults: no handler, so the default print
      // writes the message and the stack; a handler that keeps the process.
      const f = await configurationFixture(t);
      const standin = new URL(
        "./account-database-check-standin.mjs",
        import.meta.url,
      ).href;
      const result = spawnSync(
        process.execPath,
        ["--import", standin, entryPoint],
        {
          encoding: "utf8",
          timeout: START_BOUND_MS,
          env: {
            ...f.environment,
            LOOP2_CHECK_STANDIN: mode,
            LOOP2_LISTEN_HOST: "127.0.0.1",
            LOOP2_LISTEN_PORT: String(await freePort()),
          },
        },
      );
      assert.equal(result.error, undefined, result.error?.message);
      assert.equal(result.status, 1, result.stderr);
      assert.deepEqual(startFailure(result), {
        failure: "uncaught",
        kind: "RangeError",
        code: "ERR_STANDIN_FAULT",
        place: "main",
      });
    },
  );
}

test(
  "configured process becomes ready with public health response and exits on shutdown",
  boundFor(1),
  async (t) => {
    // decision: D-110 "Explicit local loopback-proxy mode trusts only a loopback peer, requires forwarded https and uses the actual peer as identity, while direct mode trusts no forwarding and anonymous static and health requests require no proxy metadata"
    // decision: D-111 "After configuration and required resources validate, a start with neither listen variable set retains `127.0.0.1:3000` and the existing occupied-address error, and startup failure or shutdown disposes opened resources"
    const f = await configurationFixture(t);
    const port = await freePort();
    const child = spawn(process.execPath, [entryPoint], {
      env: {
        ...f.environment,
        LOOP2_LISTEN_HOST: "127.0.0.1",
        LOOP2_LISTEN_PORT: String(port),
      },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "",
      stderr = "";
    child.stdout.on("data", (value) => {
      stdout += value;
    });
    child.stderr.on("data", (value) => {
      stderr += value;
    });
    const exited = new Promise((resolve) =>
      child.once("exit", (code, signal) => resolve({ code, signal })),
    );
    try {
      await new Promise((resolve, reject) => {
        const deadline = setTimeout(
          () => reject(new Error(`Readiness timeout: ${stderr}`)),
          START_BOUND_MS,
        );
        child.stdout.on("data", () => {
          if (stdout.includes(`Loop: http://127.0.0.1:${port}`)) {
            clearTimeout(deadline);
            resolve();
          }
        });
        child.once("error", (error) => {
          clearTimeout(deadline);
          reject(error);
        });
        child.once("exit", () => {
          clearTimeout(deadline);
          reject(new Error(`Premature exit: ${stderr}`));
        });
      });
      const response = await fetch(`http://127.0.0.1:${port}/`, {
        signal: AbortSignal.timeout(5000),
      });
      assert.equal(response.status, 200);
      assert.equal(response.headers.get("set-cookie"), null);
      await response.arrayBuffer();
      const unavailable = await fetch(`http://127.0.0.1:${port}/api/account`, {
        signal: AbortSignal.timeout(5000),
      });
      assert.equal(unavailable.status, 403);
      await unavailable.arrayBuffer();
    } finally {
      child.kill("SIGTERM");
      const timer = setTimeout(() => child.kill("SIGKILL"), 6000);
      const result = await exited;
      clearTimeout(timer);
      assert.notEqual(
        result.signal,
        "SIGKILL",
        "shutdown must release resources promptly",
      );
      if (process.platform !== "win32") assert.equal(result.code, 0);
    }
  },
);
