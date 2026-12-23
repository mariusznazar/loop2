import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { backup as sqliteBackup, DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";
import { AccountDatabase } from "../dist/server/database.js";

// The backup command (D-231) and the method behind it (D-112, D-229, D-236),
// run as
// `docker exec loop2 node dist/server/account-backup.js --to-standard-output`
// runs them: their own process, the database path its only setting, on real
// SQLite files.

const command = fileURLToPath(
  new URL("../dist/server/account-backup.js", import.meta.url),
);
const word = "--to-standard-output";
const sourceDirectory = fileURLToPath(
  new URL("../src/server/", import.meta.url),
);

const SEEDED = 1500;
// 6 KiB of text per row: the backup is some 9 MB, far above a pipe's buffer.
const FILLER = "x".repeat(6144);
const sentinelEmail = "wal-only@example.test";
// Long enough for a loaded computer, short enough that a stuck writer fails the
// test instead of hanging the gate (D-84).
const writerLimitMs = 30_000;

async function sandbox(t) {
  const directory = await mkdtemp(join(tmpdir(), "loop2-backup-test-"));
  // The command's own temporary directory: nothing may stay in it.
  const temporary = join(directory, "tmp");
  await mkdir(temporary);
  const servers = [];
  const writers = [];
  t.after(async () => {
    // A writer left running would hold the files and keep this process open,
    // so a backup that never finishes would hang the run instead of failing.
    for (const writer of writers) await writer.kill();
    for (const server of servers) server.close();
    await rm(directory, { recursive: true, force: true });
  });
  return {
    directory,
    temporary,
    servers,
    writers,
    path: join(directory, "accounts.sqlite"),
  };
}

// A database of SEEDED accounts, and a row committed after them that lives
// only in the write-ahead log. The returned handle stands for the running
// server's connection; while it is open the log is not folded into the file.
function seedDatabase({ path, servers }) {
  const server = new AccountDatabase(path);
  const raw = new DatabaseSync(path);
  raw.exec("BEGIN");
  const insert = raw.prepare(
    "INSERT INTO accounts (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
  );
  for (let i = 0; i < SEEDED; i++)
    insert.run(`id-${i}`, `seed-${i}@example.test`, FILLER, 1000 + i);
  raw.exec("COMMIT");
  raw.exec("PRAGMA wal_checkpoint(TRUNCATE)");
  raw.close();
  servers.push(server);
  const account = server.createAccount(sentinelEmail, "wal-only-hash");
  assert.ok(account, "precondition: the sentinel row is committed");
  return server;
}

function emailsOf(path) {
  const database = new DatabaseSync(path, { readOnly: true });
  try {
    return database
      .prepare("SELECT email FROM accounts")
      .all()
      .map((row) => row.email);
  } finally {
    database.close();
  }
}

function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

// A database of the server whose pages after the first are garbage: it reads
// as a database of the current version and fails on the first table it reads.
async function makeCorruptDatabase(path) {
  const made = new AccountDatabase(path);
  made.createAccount("player@example.test", "hash");
  made.close();
  const bytes = await readFile(path);
  await writeFile(
    path,
    Buffer.concat([
      bytes.subarray(0, 4096),
      Buffer.alloc(bytes.length - 4096, 255),
    ]),
  );
}

const standin = new URL("./account-database-check-standin.mjs", import.meta.url)
  .href;

function environment(databasePath, temporary) {
  const env = { ...process.env };
  for (const name of Object.keys(env))
    if (name.startsWith("LOOP2_")) delete env[name];
  if (databasePath !== undefined) env.LOOP2_DATABASE_PATH = databasePath;
  if (temporary !== undefined) {
    env.TMPDIR = temporary;
    env.TMP = temporary;
    env.TEMP = temporary;
  }
  return env;
}

// Runs the command. `onChunk` may end the run early by destroying the reader.
function runBackup(args, databasePath, temporary, onChunk) {
  const child = spawn(process.execPath, [command, ...args], {
    env: environment(databasePath, temporary),
    stdio: ["ignore", "pipe", "pipe"],
  });
  const chunks = [];
  let stderr = "";
  child.stdout.on("data", (chunk) => {
    chunks.push(chunk);
    onChunk?.(child, chunk);
  });
  child.stdout.on("error", () => {});
  child.stderr.setEncoding("utf8").on("data", (chunk) => {
    stderr += chunk;
  });
  return new Promise((resolve, reject) => {
    const deadline = setTimeout(() => {
      child.kill();
      reject(new Error("backup command deadline"));
    }, 60_000);
    child.once("error", (error) => {
      clearTimeout(deadline);
      reject(error);
    });
    child.once("close", (code) => {
      clearTimeout(deadline);
      resolve({ code, stdout: Buffer.concat(chunks), stderr });
    });
  });
}

// A separate process that commits to the database all the time, in WAL mode
// with full synchronization, as the server's writes do. It prints the number
// of commits so far after each one, and on its standard input closing prints
// the number of failed attempts and ends. It pauses 3 ms between commits: a
// writer that never pauses starves any second connection that wants the write
// lock, the command's own opening of the database included (SQLite's busy
// handler polls, it does not queue), and that is no load the server has.
const writerScript = `
import { DatabaseSync } from "node:sqlite";
const database = new DatabaseSync(process.argv[1], { timeout: 1000 });
database.exec("PRAGMA synchronous = FULL");
const insert = database.prepare(
  "INSERT INTO accounts (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)");
let commits = 0;
let failures = 0;
let stopped = false;
process.stdin.on("data", () => {});
process.stdin.on("end", () => { stopped = true; });
while (!stopped) {
  try {
    insert.run("w-" + commits, "writer-" + commits + "@example.test", "writer-hash", 5);
    commits++;
    process.stdout.write("commit " + commits + "\\n");
  } catch {
    failures++;
  }
  await new Promise((resolve) => setTimeout(resolve, 3));
}
process.stdout.write("failures " + failures + "\\n");
`;

function startWriter({ path, writers }) {
  const child = spawn(
    process.execPath,
    ["--input-type=module", "-e", writerScript, path],
    { stdio: ["pipe", "pipe", "inherit"] },
  );
  const closed = new Promise((resolve) => child.once("close", resolve));
  let commits = 0;
  let failures = null;
  let buffered = "";
  let started;
  const first = new Promise((resolve, reject) => {
    const limit = setTimeout(
      () => reject(new Error("the writer made no commit in time")),
      writerLimitMs,
    );
    started = () => {
      clearTimeout(limit);
      resolve();
    };
    child.once("close", () => {
      clearTimeout(limit);
      reject(new Error("the writer ended before its first commit"));
    });
  });
  child.stdout.setEncoding("utf8").on("data", (chunk) => {
    buffered += chunk;
    const lines = buffered.split("\n");
    buffered = lines.pop();
    for (const line of lines) {
      const [kind, number] = line.split(" ");
      if (kind === "commit") {
        commits = Number(number);
        started();
      } else failures = Number(number);
    }
  });
  const writer = {
    first,
    commits: () => commits,
    async stop() {
      child.stdin.end();
      const limit = setTimeout(() => child.kill(), writerLimitMs);
      await closed;
      clearTimeout(limit);
      return { commits, failures };
    },
    async kill() {
      child.kill();
      await closed;
    },
  };
  writers.push(writer);
  return writer;
}

test("a backup made beside a separate writer finishes, opens and holds everything committed before it started, a row only in the write-ahead log included", async (t) => {
  // decision: D-228 "A completed, consistent backup of the account and save database"
  // decision: D-236 "The backup command of D-231 makes a database backup"
  // decision: D-112 "The account server opens one application-owned SQLite connection before readiness, and the operator's blocking command of D-137, its command for the previous-save privilege of D-400, its command for the role of an account of D-410 and the backup command of D-231 each open one short-lived connection beside it"
  const box = await sandbox(t);
  const { path, temporary, directory } = box;
  seedDatabase(box);
  // Precondition: the sentinel is only in the write-ahead log, so copying the
  // database file alone would lose it.
  const alone = join(directory, "alone.sqlite");
  await writeFile(alone, await readFile(path));
  assert.ok(
    !emailsOf(alone).includes(sentinelEmail),
    "precondition: the database file alone lacks the sentinel",
  );

  const writer = startWriter(box);
  await writer.first;
  const before = writer.commits();
  const result = await runBackup([word], path, temporary);
  const during = writer.commits();
  const { failures } = await writer.stop();

  assert.equal(result.code, 0, result.stderr);
  assert.equal(result.stderr, "", "a good run says nothing");
  assert.ok(
    result.stdout.length > 1_000_000,
    `the backup is far larger than a pipe's buffer: ${result.stdout.length} bytes`,
  );
  assert.equal(
    result.stdout.subarray(0, 16).toString("latin1"),
    "SQLite format 3\0",
    "standard output holds the database and nothing before it",
  );
  assert.ok(
    during > before,
    `the writer committed while the command ran: ${before} to ${during}`,
  );
  assert.equal(failures, 0, "the writer met no busy error");

  const backup = join(directory, "backup.sqlite");
  await writeFile(backup, result.stdout);
  const opened = new DatabaseSync(backup, { readOnly: true });
  try {
    assert.equal(
      opened.prepare("PRAGMA integrity_check").get().integrity_check,
      "ok",
    );
    assert.equal(opened.prepare("PRAGMA user_version").get().user_version, 6);
  } finally {
    opened.close();
  }
  const emails = new Set(emailsOf(backup));
  for (let i = 0; i < SEEDED; i++)
    assert.ok(emails.has(`seed-${i}@example.test`), `seed ${i} is in`);
  assert.ok(emails.has(sentinelEmail), "the row held only in the log is in");
  assert.deepEqual(await readdir(temporary), [], "nothing stays behind");
});

test("a backup takes one step, where the default rate takes many on the same database", async (t) => {
  // decision: D-236 "The backup command of D-231 makes a database backup through `backup()` of `node:sqlite`, on the connection it opens, whole in one step"
  const box = await sandbox(t);
  const { path, directory, servers } = box;
  const server = seedDatabase(box);
  // Precondition: counted the same way, the default rate needs more than one
  // step here, so one step below comes from the method, not from a small file.
  const raw = new DatabaseSync(path);
  servers.push(raw);
  let unfinished = 0;
  await sqliteBackup(raw, join(directory, "default-rate.sqlite"), {
    progress: () => {
      unfinished += 1;
    },
  });
  assert.ok(
    unfinished > 0,
    "precondition: the database takes several steps at the default rate",
  );

  const steps = await server.backupTo(join(directory, "one-step.sqlite"));

  assert.equal(steps, 1);
});

test("without the one fixed word, or with anything else, the command refuses before it opens the database and prints nothing to standard output", async (t) => {
  // decision: D-231 "That command opens only an existing database file, needs its one fixed word `--to-standard-output`, without which it refuses before it opens the database and prints nothing to standard output"
  const box = await sandbox(t);
  const { path, temporary, directory } = box;
  seedDatabase(box).close();
  const before = sha256(await readFile(path));
  // A file that is no database: opening it would end in a database failure
  // (exit 1) and a missing path in exit 3, so exit 2 shows the refusal
  // came first.
  const garbage = join(directory, "garbage.sqlite");
  await writeFile(garbage, "not a database");
  const missing = join(directory, "missing.sqlite");
  const listing = (await readdir(directory)).sort();

  for (const args of [
    [],
    ["backup"],
    ["--to-stdout"],
    [`${word}=1`],
    [` ${word}`],
    [word.toUpperCase()],
    [word, word],
    [word, "extra"],
    ["extra", word],
  ]) {
    for (const target of [path, garbage, missing, undefined]) {
      const result = await runBackup(args, target, temporary);
      const label = `${JSON.stringify(args)} on ${target ?? "no path"}`;
      assert.equal(result.code, 2, label + result.stderr);
      assert.equal(result.stdout.length, 0, `${label} printed to stdout`);
      assert.match(result.stderr, /Usage: .*--to-standard-output/);
    }
  }
  assert.equal(
    sha256(await readFile(path)),
    before,
    "the database is unchanged",
  );
  assert.deepEqual(
    (await readdir(directory)).sort(),
    listing,
    "no -wal, -shm or new file appeared",
  );
  assert.equal(await readFile(garbage, "utf8"), "not a database");
  assert.deepEqual(await readdir(temporary), []);
});

test("a missing database file creates nothing and ends with its own code", async (t) => {
  // decision: D-231 "That command opens only an existing database file"
  const { path, temporary, directory } = await sandbox(t);
  for (const target of [path, undefined, "", "   ", ":memory:", directory]) {
    const result = await runBackup([word], target, temporary);
    const label = `target ${JSON.stringify(target)}`;
    assert.equal(result.code, 3, label + result.stderr);
    assert.equal(result.stdout.length, 0, `${label} printed to stdout`);
    assert.match(
      result.stderr,
      /names no existing account database file\. Nothing was written\./,
      label,
    );
  }
  assert.deepEqual(
    (await readdir(directory)).sort(),
    ["tmp"],
    "no database file was created",
  );
  assert.deepEqual(await readdir(temporary), []);
});

test("a damaged database and a temporary directory that cannot be made each end with the database-failure code, an empty standard output and no secret in the message", async (t) => {
  const box = await sandbox(t);
  const { path, temporary, directory } = box;
  const damaged = join(directory, "damaged-secret-name.sqlite");
  await makeCorruptDatabase(damaged);
  const broken = await runBackup([word], damaged, temporary);
  assert.equal(broken.code, 1, broken.stderr);
  assert.equal(broken.stdout.length, 0);
  assert.notEqual(broken.stderr, "");
  assert.doesNotMatch(broken.stderr, /damaged-secret-name|malformed/i);
  assert.deepEqual(await readdir(temporary), [], "nothing stays behind");

  seedDatabase(box).close();
  const noTemporary = join(directory, "no", "such", "directory");
  const result = await runBackup([word], path, noTemporary);
  assert.equal(result.code, 1, result.stderr);
  assert.equal(result.stdout.length, 0);
  assert.doesNotMatch(result.stderr, /no[\\/]such|accounts\.sqlite/);
});

// D-231, D-436. Faults: a file the server never set up given tables by the
// command, or refused with another code than a missing file, or taken for a
// database whose backup is whole.
test("a file in which the server set up no tables is refused with the code of a missing file, writes nothing in it and leaves nothing on standard output", async (t) => {
  // decision: D-231 "That command opens only an existing database file"
  // decision: D-436 "Beyond the rules of D-112, no command that the operator runs on the server and that changes or copies the account database sets up a new database"
  const { temporary, directory } = await sandbox(t);
  const empty = join(directory, "empty-secret-name.sqlite");
  await writeFile(empty, "");
  const garbage = join(directory, "garbage-secret-name.sqlite");
  await writeFile(garbage, "this is not an SQLite database at all");
  const foreign = join(directory, "foreign-secret-name.sqlite");
  const raw = new DatabaseSync(foreign);
  raw.exec("CREATE TABLE notes (text TEXT)");
  raw.close();
  const listing = (await readdir(directory)).sort();
  const before = new Map();
  for (const path of [empty, garbage, foreign])
    before.set(path, sha256(await readFile(path)));

  for (const path of [empty, garbage, foreign]) {
    const result = await runBackup([word], path, temporary);
    assert.equal(result.code, 3, path + result.stderr);
    assert.equal(result.stdout.length, 0, `${path} printed to stdout`);
    assert.match(
      result.stderr,
      /names a file that exists but holds no account database set up by the server\. Nothing was written\./,
    );
    assert.doesNotMatch(result.stderr, /names no existing/);
    assert.doesNotMatch(result.stderr, /run the command again/);
    assert.doesNotMatch(result.stderr, /secret-name|not a database/i);
    assert.equal(sha256(await readFile(path)), before.get(path), path);
  }
  assert.deepEqual(
    (await readdir(directory)).sort(),
    listing,
    "no -wal, -shm or new file appeared",
  );
  assert.deepEqual(await readdir(temporary), []);
});

// D-231. Faults: the advice to run the command again on a failure a second run
// does not mend, or no advice where the database was only busy.
test("the backup command advises to run it again only when the database was busy longer than the wait allows", async (t) => {
  // decision: D-430 "When a command that the operator runs on the server and that changes or copies the account database cannot open or change it for a reason other than a file in which the server has set up no tables"
  // decision: D-430 "The sentence advises to run the command again only where the database stayed busy longer than the bounded busy timeout of D-112 allowed"
  // decision: D-231 "That command opens only an existing database file"
  const box = await sandbox(t);
  const { path, temporary, directory } = box;
  seedDatabase(box).close();

  const lock = new DatabaseSync(path);
  let busy;
  try {
    lock.exec("BEGIN IMMEDIATE");
    busy = await runBackup([word], path, temporary);
  } finally {
    lock.exec("ROLLBACK");
    lock.close();
  }
  assert.equal(busy.code, 1, busy.stderr);
  assert.equal(busy.stdout.length, 0);
  assert.match(busy.stderr, /busy for longer than the wait allows/);
  assert.match(busy.stderr, /No backup was made; run the command again\./);

  const newer = join(directory, "newer.sqlite");
  const made = new DatabaseSync(newer);
  made.exec("CREATE TABLE accounts (id TEXT); PRAGMA user_version = 7");
  made.close();
  const newerBefore = sha256(await readFile(newer));
  const damaged = join(directory, "damaged.sqlite");
  await makeCorruptDatabase(damaged);

  for (const [label, target] of [
    ["a newer schema", newer],
    ["a damaged file", damaged],
  ]) {
    const result = await runBackup([word], target, temporary);
    assert.equal(result.code, 1, `${label}: ${result.stderr}`);
    assert.equal(result.stdout.length, 0, label);
    assert.match(result.stderr, /No backup was made\./);
    assert.doesNotMatch(result.stderr, /run the command again/, label);
  }
  assert.equal(
    sha256(await readFile(newer)),
    newerBefore,
    "the newer schema stays",
  );
  assert.deepEqual(await readdir(temporary), []);
});

// D-233, D-252. Faults: the failure's reason left out, so the operator reads
// only that the night's copy failed; SQLite's message or the path in standard
// error, which the backup script appends to its log.
test("a failed backup adds the error's kind and code to standard error, and nothing of its text", async (t) => {
  // decision: D-252 "Loop2 adopts all six rules on failures and logs of the coding template of its pinned the-way and departs from none of them"
  // decision: D-252 "A log line of its Node.js code is one JSON object on one line, written through `console` with no library and under fixed field names"
  // decision: D-233 "`/var/log/loop2-backup.log` holds each attempt's start and end, the weekday file and size of each encrypted backup and the stage and exit code of a failure, with no player's data"
  // decision: D-354 "The sentence by which a service command of the account server, `account-block`, `account-previous-save`, `account-role` or `account-backup`, answers the operator is no log line: the log line of such a command is its JSON line of D-252 alone, and the sentence stays beside it"
  const box = await sandbox(t);
  const damaged = join(box.directory, "damaged-secret-name.sqlite");
  await makeCorruptDatabase(damaged);

  const result = await runBackup([word], damaged, box.temporary);

  assert.equal(result.code, 1, result.stderr);
  assert.match(result.stderr, /No backup was made/);
  const [line] = result.stderr
    .split(/\r?\n/)
    .filter((text) => text.startsWith("{"));
  assert.deepEqual(JSON.parse(line), {
    failure: "backup-database",
    kind: "Error",
    code: "ERR_SQLITE_ERROR",
    errcode: 11,
    place: "account-backup.run",
  });
  assert.doesNotMatch(result.stderr, /damaged-secret-name|malformed/i);
});

// The stand-in of account-database-check's tests makes the removal of the
// temporary directory fail in the given mode, after the backup has gone out.
function runBackupWithStandin(box, mode) {
  const child = spawn(process.execPath, ["--import", standin, command, word], {
    env: {
      ...environment(box.path, box.temporary),
      LOOP2_CHECK_STANDIN: mode,
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const chunks = [];
  let stderr = "";
  child.stdout.on("data", (chunk) => chunks.push(chunk));
  child.stderr.setEncoding("utf8").on("data", (chunk) => {
    stderr += chunk;
  });
  return new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("close", (code) =>
      resolve({ code, stdout: Buffer.concat(chunks), stderr }),
    );
  });
}

// D-354, D-233. Faults: the removal's
// failure written as backup-database, so the operator reads "No backup was
// made" after a backup that went out whole.
test("a whole backup whose temporary directory cannot be removed is one failure of its own, with its cause and one sentence, and exits 1", async (t) => {
  // decision: D-354 "The sentence by which a service command of the account server, `account-block`, `account-previous-save`, `account-role` or `account-backup`, answers the operator is no log line: the log line of such a command is its JSON line of D-252 alone, and the sentence stays beside it"
  // decision: D-354 "A failure of the command written as that line and followed by that sentence is one failure recorded once"
  const box = await sandbox(t);
  seedDatabase(box).close();

  const result = await runBackupWithStandin(box, "cleanup-fails");

  assert.equal(result.code, 1, result.stderr);
  const backup = join(box.directory, "cleanup-backup.sqlite");
  await writeFile(backup, result.stdout);
  const opened = new DatabaseSync(backup, { readOnly: true });
  try {
    assert.equal(
      opened.prepare("PRAGMA integrity_check").get().integrity_check,
      "ok",
    );
  } finally {
    opened.close();
  }
  assert.equal(emailsOf(backup).length, SEEDED + 1, "every row is in");
  const lines = result.stderr
    .split(/\r?\n/)
    .filter((text) => text.startsWith("{"));
  assert.equal(lines.length, 1, result.stderr);
  assert.deepEqual(JSON.parse(lines[0]), {
    failure: "backup-cleanup",
    kind: "Error",
    code: "EBUSY",
    place: "account-backup.run",
  });
  assert.match(result.stderr, /went out whole/);
  assert.doesNotMatch(result.stderr, /No backup was made/);
  assert.equal(
    result.stderr.includes(box.temporary),
    false,
    "the message names no path",
  );
  assert.equal(
    (await readdir(box.temporary)).length,
    1,
    "the temporary copy is left in place",
  );
});

// D-253. Faults: no handler, so the default print writes the
// message and the stack; a line on standard output, which carries the backup.
test("what no code of the command handled ends it with one line of its kind, code and place on standard error", async (t) => {
  // decision: D-253 "Each process that touches the data of accounts — the server, `account-block`, `account-previous-save`, `account-role` and `account-backup` — has one last-resort handler of its own, which writes the kind, the code and the place of what no code handled"
  const box = await sandbox(t);
  seedDatabase(box);
  const child = spawn(process.execPath, ["--import", standin, command, word], {
    env: {
      ...environment(box.path, box.temporary),
      LOOP2_CHECK_STANDIN: "uncaught",
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let stderr = "";
  child.stderr.setEncoding("utf8").on("data", (chunk) => {
    stderr += chunk;
  });
  const code = await new Promise((resolve, reject) => {
    child.once("error", reject);
    child.once("close", resolve);
  });
  assert.equal(code, 1, stderr);
  // The stand-in's own "standin-reached" stands beside it.
  const lines = stderr.split(/\r?\n/).filter((text) => text.startsWith("{"));
  assert.equal(lines.length, 1, stderr);
  assert.doesNotMatch(stderr, /player@example|at .*\.js/);
  assert.deepEqual(JSON.parse(lines[0]), {
    failure: "uncaught",
    kind: "RangeError",
    code: "ERR_STANDIN_FAULT",
    place: "account-backup",
  });
});

test("a reader that goes away ends the command with a non-zero code and nothing stays in the temporary directory", async (t) => {
  const box = await sandbox(t);
  const { path, temporary } = box;
  seedDatabase(box);
  const result = await runBackup([word], path, temporary, (child) => {
    // Takes the first chunk and walks away, as a broken pipe does.
    child.stdout.destroy();
  });
  assert.notEqual(result.code, 0, "a cut-off stream is no success");
  assert.notEqual(result.code, null, "the command ended by itself");
  assert.ok(
    result.stdout.length < 5_000_000,
    "the reader left before the whole backup",
  );
  assert.deepEqual(await readdir(temporary), [], "nothing stays behind");
});

// The files of database access: the connection, schema and transactions, and the
// saved game state's part of them.
const databaseFiles = ["database.ts", "saved-game-access.ts"];

test("no SQL and no node:sqlite import stand in src/server outside database access", async () => {
  const names = (await readdir(sourceDirectory)).filter(
    (name) => name.endsWith(".ts") && !databaseFiles.includes(name),
  );
  assert.ok(names.includes("account-backup.ts"), "precondition: it is scanned");
  for (const name of names) {
    const source = await readFile(join(sourceDirectory, name), "utf8");
    assert.doesNotMatch(source, /node:sqlite/, name);
    assert.doesNotMatch(
      source,
      /\b(SELECT\s.+\sFROM|INSERT\s+INTO|UPDATE\s+\w+\s+SET|DELETE\s+FROM|PRAGMA\s|VACUUM)\b/i,
      name,
    );
  }
});
