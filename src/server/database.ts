import { randomUUID } from "node:crypto";
import { backup, DatabaseSync } from "node:sqlite";
import { ReasonedFailure, writeFailure } from "./log-line.js";
import { mayRestoreAndStartAnew } from "./previous-save-access.js";

// The role of an account (D-410): `player` for every account a registration
// makes, `owner` only as the operator's command gives it.
export type AccountRole = "player" | "owner";

export interface Account {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: number;
  // Cut off by the operator from signing in and playing until unblocked; not
  // the 15-minute email lock of the account policy.
  blocked: boolean;
  // The address given at registration has been confirmed through an emailed
  // link (D-156); it never changes (D-159).
  emailConfirmed: boolean;
  // The previous-save privilege (D-400), granted and revoked by the operator;
  // it covers the restore of the previous save and starting anew.
  previousSaveAllowed: boolean;
  role: AccountRole;
}

// A session write refused because its account is blocked, which is what a
// block intends (D-137). It is no failure only for the write the session
// library makes as a response ends (D-353); the first store of a session in
// `establishSession` is another write, and a refusal there keeps its line. It
// stays an `Error` with the message of any other refusal.
export class BlockedSessionRefusal extends Error {
  constructor() {
    super("Session cannot be replaced");
    this.name = "BlockedSessionRefusal";
  }
}

export type BlockOutcome =
  | { outcome: "blocked" | "already-blocked"; accountId: string }
  | { outcome: "unknown" };
export type UnblockOutcome =
  | { outcome: "unblocked" | "not-blocked"; accountId: string }
  | { outcome: "unknown" };
export type PreviousSavePrivilegeOutcome =
  | {
      outcome: "granted" | "already-granted" | "revoked" | "not-granted";
      accountId: string;
    }
  | { outcome: "unknown" };
// One account as the owner panel lists it (D-411): its address, role, blocked
// state and previous-save privilege, and nothing else of the account.
export interface AccountSummary {
  email: string;
  role: AccountRole;
  blocked: boolean;
  previousSaveAllowed: boolean;
}
export type RoleOutcome =
  | {
      outcome:
        "made-owner" | "already-owner" | "made-player" | "already-player";
      accountId: string;
    }
  | { outcome: "unknown" };
// The block of the owner panel: the block's own answers, or a refusal for an
// account with the owner role (D-137).
export type PanelBlockOutcome = BlockOutcome | { outcome: "owner" };
export type ResetSavedGameOutcome = {
  outcome: "moved" | "nothing-to-move" | "blocked" | "unprivileged";
};

export type LinkPurpose = "email-confirmation" | "password-reset";
export type IssueOutcome = "issued" | "limited" | "blocked";
export type ConfirmOutcome =
  { outcome: "confirmed"; accountId: string } | { outcome: "invalid" };
export type ResetOutcome =
  | { outcome: "reset"; accountId: string; email: string }
  | { outcome: "invalid" };

export interface LinkRequest {
  accountId: string;
  purpose: LinkPurpose;
  tokenDigest: string;
  lifetimeMs: number;
}

export interface MessageLimits {
  windowMs: number;
  total: number;
  perAccount: number;
}

// A player's saved game state as the server holds it: the version of its
// shape and its revision, both from 1, and the game's text, which the server
// stores and returns without reading inside it (D-07).
export interface SavedGame {
  version: number;
  revision: number;
  game: string;
}

// A save names the version of its shape (D-210) and the revision it is based
// on, 0 when its browser saw no saved game state (D-209). The mark is absent
// where the caller sends none.
export interface SaveRequest {
  version: number;
  basedOn: number;
  game: string;
  // The mark (D-399, D-435) says this save replaces the stored game by another
  // game, so the stored one is kept as the previous save: the first save after
  // a refused load, a carrying, a rescue, a restore or a partial reset. The
  // name stays, since an open older tab sends it.
  afterRefusedLoad?: boolean;
}

export type SaveOutcome =
  | { outcome: "saved"; revision: number }
  | { outcome: "blocked" | "outdated" | "conflict" };

// The schema's history, one step per version: step N turns version N - 1 into
// version N. A new database runs every step, an existing one the steps after
// its version. A step that has reached the test server is never edited, since
// databases at its version exist there; a later schema adds one step at the end.
const schemaSteps = [
  `
    CREATE TABLE accounts (
      id TEXT PRIMARY KEY NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL
    ) STRICT;
    CREATE TABLE sessions (
      id TEXT PRIMARY KEY NOT NULL,
      account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
      data TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX sessions_expiry ON sessions(expires_at);
    CREATE INDEX sessions_account ON sessions(account_id);
  `,
  `
    ALTER TABLE accounts
      ADD COLUMN blocked INTEGER NOT NULL DEFAULT 0 CHECK (blocked IN (0, 1));
  `,
  `
    ALTER TABLE accounts ADD COLUMN email_confirmed_at INTEGER;
    CREATE TABLE emailed_links (
      token_digest TEXT PRIMARY KEY NOT NULL,
      account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
      purpose TEXT NOT NULL
        CHECK (purpose IN ('email-confirmation', 'password-reset')),
      created_at INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      spent INTEGER NOT NULL DEFAULT 0 CHECK (spent IN (0, 1))
    ) STRICT;
    CREATE INDEX emailed_links_account ON emailed_links(account_id);
    CREATE INDEX emailed_links_created ON emailed_links(created_at);
  `,
  // A text cast to a blob is its bytes in the database's encoding, UTF-8 for
  // every database this code creates, so the check counts bytes, not
  // characters (D-104: at most 64 KiB stored per player).
  `
    CREATE TABLE saved_games (
      account_id TEXT PRIMARY KEY NOT NULL
        REFERENCES accounts(id) ON DELETE CASCADE,
      version INTEGER NOT NULL CHECK (version >= 1),
      revision INTEGER NOT NULL CHECK (revision >= 1),
      game TEXT NOT NULL CHECK (length(CAST(game AS BLOB)) <= 65536)
    ) STRICT;
  `,
  // The previous-save privilege is off for every account, the existing ones
  // included (D-400). The previous save is a copy of a saved game state's row
  // in a table of its own, so the reset's delete of the current row leaves it
  // standing (D-399).
  `
    ALTER TABLE accounts
      ADD COLUMN previous_save_allowed INTEGER NOT NULL DEFAULT 0
        CHECK (previous_save_allowed IN (0, 1));
    CREATE TABLE previous_saves (
      account_id TEXT PRIMARY KEY NOT NULL
        REFERENCES accounts(id) ON DELETE CASCADE,
      version INTEGER NOT NULL CHECK (version >= 1),
      revision INTEGER NOT NULL CHECK (revision >= 1),
      game TEXT NOT NULL CHECK (length(CAST(game AS BLOB)) <= 65536)
    ) STRICT;
  `,
  // The role of an account (D-410). Every account the database holds becomes a
  // player, and a new account is one too by the default.
  `
    ALTER TABLE accounts
      ADD COLUMN role TEXT NOT NULL DEFAULT 'player'
        CHECK (role IN ('player', 'owner'));
  `,
];

const currentVersion = schemaSteps.length;

// An emailed link stays recorded until it has expired and is this old, because
// its row also counts an account message against D-105's hourly limits (D-435,
// D-161); no window of those limits may be longer.
const linkRecordAgeMs = 3_600_000;

export interface StoredSession {
  accountId: string;
  data: string;
  expiresAt: number;
  // The password hash the session stands on. Where given, nothing is stored
  // once the account holds another hash (D-435); a session read has none.
  expectedPasswordHash?: string;
}

interface DatabaseOptions {
  now?: () => number;
  cleanupIntervalMs?: number;
  busyTimeoutMs?: number;
  onCleanupError?: (error: Error) => void;
  // An opening with this option never sets up a new database: it refuses a
  // file in which the server has set up no tables and writes nothing in it
  // (D-436). Every command the operator runs on the server that changes or copies
  // the account database opens with it; the check of the database at the build
  // of the image does not, since it sets up a temporary database of its own.
  existingOnly?: boolean;
}

const NOT_ACCOUNT_DATABASE = "NOT_ACCOUNT_DATABASE";
const SQLITE_NOTADB = 26;

function notAccountDatabase(): ReasonedFailure {
  return new ReasonedFailure(
    NOT_ACCOUNT_DATABASE,
    "The file holds no account database",
  );
}

// Whether an error is the refusal of an opening that may only find a database
// when the file holds none: it is empty, is no SQLite database, or is one that
// carries no schema version of the server's.
export function isNotAccountDatabase(error: unknown): boolean {
  return (
    error instanceof ReasonedFailure && error.code === NOT_ACCOUNT_DATABASE
  );
}

function boundedInteger(value: number, maximum: number): number {
  if (!Number.isSafeInteger(value) || value < 1 || value > maximum) {
    throw new Error("Invalid database timing option");
  }
  return value;
}

// The page count a backup copies per step. It is a positive whole number above
// any page count a database of this server can reach, so the backup is one
// step: a write from another connection restarts a backup at its next step,
// and one step has no next step to suffer it (D-236). Node.js takes a 32-bit
// integer here and refuses a negative one.
const backupRate = 2 ** 31 - 1;

const SQLITE_BUSY = 5;
const RETRY_PAUSE = new Int32Array(new SharedArrayBuffer(4));

// Node.js puts SQLite's extended result code in `errcode`, whose low byte is
// the primary code: a busy database may arrive as SQLITE_BUSY itself or as an
// extended code of it, such as 261 (recovery) or 517 (snapshot).
export function isDatabaseBusy(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "errcode" in error &&
    typeof error.errcode === "number" &&
    (error.errcode & 0xff) === SQLITE_BUSY
  );
}

export class AccountDatabase {
  private readonly connection: DatabaseSync;
  private readonly now: () => number;
  private readonly cleanupTimer: ReturnType<typeof setInterval>;
  private readonly existingOnly: boolean;
  private closed = false;

  constructor(path: string, options: DatabaseOptions = {}) {
    const interval = boundedInteger(
      options.cleanupIntervalMs ?? 60_000,
      2 ** 31 - 1,
    );
    const timeout = boundedInteger(options.busyTimeoutMs ?? 1000, 5000);
    this.now = options.now ?? Date.now;
    this.existingOnly = options.existingOnly ?? false;
    this.connection = new DatabaseSync(path, { timeout });
    try {
      this.connection.exec("PRAGMA foreign_keys = ON");
      // Before the journal mode changes, so that a file refused for its schema
      // stays as it was; the transaction of initializeSchema reads the version
      // again, which is the reading that two processes cannot both act on.
      this.checkSchemaVersionBeforeChanges();
      this.enableWriteAheadLog(timeout);
      this.connection.exec("PRAGMA synchronous = FULL");
      this.initializeSchema();
      this.pruneExpiredSessions();
      this.pruneExpiredLinks();
    } catch (error) {
      this.connection.close();
      throw error;
    }
    this.cleanupTimer = setInterval(() => {
      try {
        this.pruneExpiredSessions();
        this.pruneExpiredLinks();
      } catch (error) {
        const failure =
          error instanceof Error
            ? error
            : new Error("Account database cleanup failed");
        if (options.onCleanupError) options.onCleanupError(failure);
        else writeFailure("database-cleanup", "database.cleanup", error);
      }
    }, interval);
    this.cleanupTimer.unref();
  }

  // SQLite refuses a change of journal mode at once, without its busy
  // handler, while another process holds a write lock on a new database, so
  // two processes opening one fresh database would fail regardless of the
  // busy timeout. The change is retried while the busy timeout lasts, each
  // attempt itself bounded by it, as D-112's bounded busy timeout asks.
  private enableWriteAheadLog(timeoutMs: number): void {
    const deadline = performance.now() + timeoutMs;
    for (;;) {
      try {
        this.connection.exec("PRAGMA journal_mode = WAL");
        return;
      } catch (error) {
        if (!isDatabaseBusy(error) || performance.now() >= deadline)
          throw error;
        Atomics.wait(RETRY_PAUSE, 0, 0, 10);
      }
    }
  }

  // One write transaction: it commits whole or rolls back whole.
  private transaction<Result>(work: () => Result): Result {
    this.connection.exec("BEGIN IMMEDIATE");
    let result: Result;
    try {
      result = work();
      this.connection.exec("COMMIT");
    } catch (error) {
      this.connection.exec("ROLLBACK");
      throw error;
    }
    return result;
  }

  // The schema version the file holds, where this opening may go on with it:
  // 0 is a new database, which an opening that may only find a database refuses,
  // and a version above the current one, or one that is no version, is refused.
  private readSchemaVersion(): number {
    const version = this.connection
      .prepare("PRAGMA user_version")
      .get()?.user_version;
    if (
      typeof version !== "number" ||
      !Number.isSafeInteger(version) ||
      version < 0 ||
      version > currentVersion
    ) {
      throw new ReasonedFailure(
        "UNSUPPORTED_SCHEMA",
        "Unsupported account database schema",
      );
    }
    if (version === 0 && this.existingOnly) throw notAccountDatabase();
    return version;
  }

  // The first read of the file, outside any transaction and before the journal
  // mode changes, which writes to a file that is empty or a database of
  // another journal mode. A file that is no SQLite database fails here, and an
  // opening that may only find a database reports that as its own refusal.
  private checkSchemaVersionBeforeChanges(): void {
    try {
      this.readSchemaVersion();
    } catch (error) {
      if (
        this.existingOnly &&
        (error as { errcode?: unknown }).errcode === SQLITE_NOTADB
      )
        throw notAccountDatabase();
      throw error;
    }
  }

  // Version 0 is a new database. The version is read inside the transaction
  // that migrates, so two processes opening one database cannot both migrate it.
  private initializeSchema(): void {
    this.transaction(() => {
      const version = this.readSchemaVersion();
      if (version === currentVersion) return;
      for (const step of schemaSteps.slice(version)) this.connection.exec(step);
      this.connection.exec(`PRAGMA user_version = ${currentVersion}`);
    });
  }

  createAccount(email: string, passwordHash: string): Account | null {
    const account: Account = {
      id: randomUUID(),
      email,
      passwordHash,
      createdAt: this.now(),
      blocked: false,
      emailConfirmed: false,
      previousSaveAllowed: false,
      role: "player",
    };
    const result = this.connection
      .prepare(
        `
      INSERT INTO accounts (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)
      ON CONFLICT(email) DO NOTHING
    `,
      )
      .run(account.id, email, passwordHash, account.createdAt);
    return result.changes === 0 ? null : account;
  }

  findAccountByEmail(email: string): Account | null {
    return this.readAccount("SELECT * FROM accounts WHERE email = ?", email);
  }

  findAccountById(id: string): Account | null {
    return this.readAccount("SELECT * FROM accounts WHERE id = ?", id);
  }

  private readAccount(sql: string, value: string): Account | null {
    const row = this.connection.prepare(sql).get(value);
    return row ? this.accountFromRow(row) : null;
  }

  // Checks one stored account row and reads it, the same way for every reader.
  private accountFromRow(row: Record<string, unknown>): Account {
    if (
      typeof row.id !== "string" ||
      typeof row.email !== "string" ||
      typeof row.password_hash !== "string" ||
      typeof row.created_at !== "number" ||
      (row.blocked !== 0 && row.blocked !== 1) ||
      (row.email_confirmed_at !== null &&
        !Number.isSafeInteger(row.email_confirmed_at)) ||
      (row.previous_save_allowed !== 0 && row.previous_save_allowed !== 1) ||
      (row.role !== "player" && row.role !== "owner")
    ) {
      throw new Error("Invalid stored account");
    }
    return {
      id: row.id,
      email: row.email,
      passwordHash: row.password_hash,
      createdAt: row.created_at,
      blocked: row.blocked === 1,
      emailConfirmed: row.email_confirmed_at !== null,
      previousSaveAllowed: row.previous_save_allowed === 1,
      role: row.role,
    };
  }

  saveSession(id: string, session: StoredSession): void {
    if (
      !Number.isSafeInteger(session.expiresAt) ||
      session.expiresAt <= this.now()
    ) {
      throw new Error("Invalid session expiry");
    }
    // The account's state is read by the statement that writes, so a block or
    // a password reset committed by another connection either precedes it and
    // stores nothing or follows it and deletes what it stored. An unknown
    // account still fails on the foreign key; the WHERE clause also keeps the
    // upsert unambiguous. Without an expected hash the password is not looked
    // at. A write that stored nothing reads the block in the same transaction,
    // so what it reports is the state the statement saw (D-353).
    const stored = this.transaction(() => {
      const result = this.connection
        .prepare(
          `
      INSERT INTO sessions (id, account_id, data, expires_at)
      SELECT ?, ?, ?, ?
      WHERE NOT EXISTS (
        SELECT 1 FROM accounts WHERE id = ?
          AND (blocked = 1 OR (? IS NOT NULL AND password_hash <> ?))
      )
      ON CONFLICT(id) DO UPDATE SET data = excluded.data,
        expires_at = MAX(sessions.expires_at, excluded.expires_at)
      WHERE sessions.account_id = excluded.account_id AND sessions.expires_at > ?
    `,
        )
        .run(
          id,
          session.accountId,
          session.data,
          session.expiresAt,
          session.accountId,
          session.expectedPasswordHash ?? null,
          session.expectedPasswordHash ?? null,
          this.now(),
        );
      if (result.changes > 0) return "stored";
      const row = this.connection
        .prepare("SELECT blocked FROM accounts WHERE id = ?")
        .get(session.accountId);
      return row?.blocked === 1 ? "blocked" : "refused";
    });
    if (stored === "blocked") throw new BlockedSessionRefusal();
    if (stored === "refused") throw new Error("Session cannot be replaced");
  }

  readSession(id: string): StoredSession | null {
    const row = this.connection
      .prepare(
        "SELECT account_id, data, expires_at FROM sessions WHERE id = ? AND expires_at > ?",
      )
      .get(id, this.now());
    if (!row) return null;
    if (
      typeof row.account_id !== "string" ||
      typeof row.data !== "string" ||
      typeof row.expires_at !== "number" ||
      !Number.isSafeInteger(row.expires_at)
    ) {
      throw new Error("Invalid stored session");
    }
    return {
      accountId: row.account_id,
      data: row.data,
      expiresAt: row.expires_at,
    };
  }

  renewSession(id: string, accountId: string, expiresAt: number): void {
    if (!Number.isSafeInteger(expiresAt) || expiresAt <= this.now()) {
      throw new Error("Invalid session expiry");
    }
    this.connection
      .prepare(
        `
      UPDATE sessions SET expires_at = MAX(expires_at, ?)
      WHERE id = ? AND account_id = ? AND expires_at > ?
    `,
      )
      .run(expiresAt, id, accountId, this.now());
  }

  // Marks the account of a normalized address blocked, deletes every session of it and stops every
  // emailed link of it in the same transaction; already blocked, it does so again.
  blockAccount(email: string): BlockOutcome {
    return this.transaction((): BlockOutcome => {
      const account = this.findAccountByEmail(email);
      if (!account) return { outcome: "unknown" };
      return this.markBlocked(account);
    });
  }

  // The marking, deletion and stopping of a block; callers run it inside
  // their own transaction.
  private markBlocked(account: Account): BlockOutcome {
    this.connection
      .prepare("UPDATE accounts SET blocked = 1 WHERE id = ?")
      .run(account.id);
    this.connection
      .prepare("DELETE FROM sessions WHERE account_id = ?")
      .run(account.id);
    this.connection
      .prepare("UPDATE emailed_links SET spent = 1 WHERE account_id = ?")
      .run(account.id);
    return {
      outcome: account.blocked ? "already-blocked" : "blocked",
      accountId: account.id,
    };
  }

  // Clears the blocked state only; the sessions deleted and the links stopped
  // by the block stay so.
  unblockAccount(email: string): UnblockOutcome {
    return this.transaction((): UnblockOutcome => {
      const account = this.findAccountByEmail(email);
      if (!account) return { outcome: "unknown" };
      if (!account.blocked)
        return { outcome: "not-blocked", accountId: account.id };
      this.connection
        .prepare("UPDATE accounts SET blocked = 0 WHERE id = ?")
        .run(account.id);
      return { outcome: "unblocked", accountId: account.id };
    });
  }

  // Records a link before its message is handed to the mail service. Its row
  // counts against the limits whatever the sending's outcome (D-161), so the
  // count and the insert share one transaction. The block is read there too:
  // a block committed by the operator's command either comes first, and nothing
  // is recorded or sent, or comes after and stops the recorded link. Recording
  // stops every earlier link of the account and purpose at once, so a sending
  // that then fails leaves no earlier link working (D-155).
  issueLink(request: LinkRequest, limits: MessageLimits): IssueOutcome {
    const lifetime = boundedInteger(request.lifetimeMs, 2 ** 31 - 1);
    const window = boundedInteger(limits.windowMs, linkRecordAgeMs);
    const total = boundedInteger(limits.total, 2 ** 31 - 1);
    const perAccount = boundedInteger(limits.perAccount, 2 ** 31 - 1);
    return this.transaction(() => {
      const now = this.now();
      const account = this.connection
        .prepare("SELECT blocked FROM accounts WHERE id = ?")
        .get(request.accountId);
      if (!account) throw new Error("Unknown account");
      if (account.blocked !== 0) return "blocked";
      const counted = this.connection
        .prepare(
          `
      SELECT count(*) AS total, count(CASE WHEN account_id = ? THEN 1 END) AS own
      FROM emailed_links WHERE created_at > ?
    `,
        )
        .get(request.accountId, now - window);
      if (
        typeof counted?.total !== "number" ||
        typeof counted.own !== "number"
      ) {
        throw new Error("Invalid message count");
      }
      if (counted.total >= total || counted.own >= perAccount) return "limited";
      this.connection
        .prepare(
          `
      UPDATE emailed_links SET spent = 1
      WHERE account_id = ? AND purpose = ? AND spent = 0
    `,
        )
        .run(request.accountId, request.purpose);
      this.connection
        .prepare(
          `
      INSERT INTO emailed_links
        (token_digest, account_id, purpose, created_at, expires_at, spent)
      VALUES (?, ?, ?, ?, ?, 0)
    `,
        )
        .run(
          request.tokenDigest,
          request.accountId,
          request.purpose,
          now,
          now + lifetime,
        );
      return "issued";
    });
  }

  // A link confirms while it is unspent, before its expiry (equal to now is
  // expired, as for sessions) and while its account is not blocked, the block
  // read in the same transaction. Every refusal changes nothing. A confirmation
  // stops every confirmation link of the account, the one used included.
  confirmEmailAddress(tokenDigest: string): ConfirmOutcome {
    return this.transaction((): ConfirmOutcome => {
      const now = this.now();
      const link = this.connection
        .prepare(
          `
      SELECT emailed_links.account_id AS account_id FROM emailed_links
      JOIN accounts ON accounts.id = emailed_links.account_id
      WHERE token_digest = ? AND purpose = 'email-confirmation'
        AND spent = 0 AND expires_at > ? AND accounts.blocked = 0
    `,
        )
        .get(tokenDigest, now);
      if (!link) return { outcome: "invalid" };
      if (typeof link.account_id !== "string") {
        throw new Error("Invalid stored link");
      }
      this.connection
        .prepare(
          `
      UPDATE accounts SET email_confirmed_at = ?
      WHERE id = ? AND email_confirmed_at IS NULL
    `,
        )
        .run(now, link.account_id);
      this.connection
        .prepare(
          `
      UPDATE emailed_links SET spent = 1
      WHERE account_id = ? AND purpose = 'email-confirmation' AND spent = 0
    `,
        )
        .run(link.account_id);
      return { outcome: "confirmed", accountId: link.account_id };
    });
  }

  // The one reading of a reset link, shared by the check before the password
  // is hashed and the check in the transaction that sets it, so the two cannot
  // drift apart: the account of a link of the purpose password-reset that is
  // unspent, before its expiry (equal to now is expired, as for sessions) and
  // whose account is not blocked. Later links and blocks show as a spent link.
  private workingResetLinkAccount(tokenDigest: string): string | null {
    const link = this.connection
      .prepare(
        `
      SELECT emailed_links.account_id AS account_id FROM emailed_links
      JOIN accounts ON accounts.id = emailed_links.account_id
      WHERE token_digest = ? AND purpose = 'password-reset'
        AND spent = 0 AND expires_at > ? AND accounts.blocked = 0
    `,
      )
      .get(tokenDigest, this.now());
    if (!link) return null;
    if (typeof link.account_id !== "string") {
      throw new Error("Invalid stored link");
    }
    return link.account_id;
  }

  // Whether a reset link works now, for the check before password work; it
  // reads and changes nothing else.
  resetLinkWorks(tokenDigest: string): boolean {
    return this.workingResetLinkAccount(tokenDigest) !== null;
  }

  // Sets a password by a reset link in one transaction, which holds the write lock from its start:
  // the link is read again there, so a block through another connection, a later link or an expiry
  // during the hashing either comes first and is seen, or waits and finds the password changed.
  // Without a working link nothing changes; otherwise it replaces the hash, deletes every session
  // of the account, stops every unspent reset link, the used one included, and returns the
  // account's address. Confirmation links are left as they are.
  resetPassword(tokenDigest: string, passwordHash: string): ResetOutcome {
    return this.transaction((): ResetOutcome => {
      const accountId = this.workingResetLinkAccount(tokenDigest);
      if (accountId === null) return { outcome: "invalid" };
      const account = this.findAccountById(accountId);
      if (!account) throw new Error("Unknown account");
      this.connection
        .prepare("UPDATE accounts SET password_hash = ? WHERE id = ?")
        .run(passwordHash, accountId);
      this.connection
        .prepare("DELETE FROM sessions WHERE account_id = ?")
        .run(accountId);
      this.connection
        .prepare(
          `
      UPDATE emailed_links SET spent = 1
      WHERE account_id = ? AND purpose = 'password-reset' AND spent = 0
    `,
        )
        .run(accountId);
      return { outcome: "reset", accountId, email: account.email };
    });
  }

  readSavedGame(accountId: string): SavedGame | null {
    return this.readStoredGame("saved_games", accountId);
  }

  readPreviousSavedGame(accountId: string): SavedGame | null {
    return this.readStoredGame("previous_saves", accountId);
  }

  // Both tables hold the same fields, so one reader validates both (D-399).
  private readStoredGame(
    table: "saved_games" | "previous_saves",
    accountId: string,
  ): SavedGame | null {
    const row = this.connection
      .prepare(
        `SELECT version, revision, game FROM ${table} WHERE account_id = ?`,
      )
      .get(accountId);
    if (!row) return null;
    if (
      typeof row.version !== "number" ||
      !Number.isSafeInteger(row.version) ||
      typeof row.revision !== "number" ||
      !Number.isSafeInteger(row.revision) ||
      typeof row.game !== "string"
    ) {
      throw new Error("Invalid stored saved game");
    }
    return { version: row.version, revision: row.revision, game: row.game };
  }

  // The block, the stored version and the stored revision are read in the transaction that writes,
  // which holds the write lock from its start, so a block or another browser's save committed
  // through another connection either comes first and is seen here or waits until this save is
  // committed. The refusals come in the order of block, stored version greater than the save's
  // (D-210), stored revision other than its basis (D-209), no saved game state counting as revision
  // 0; each writes nothing. Blocking leaves the saved game state where it is.
  writeSavedGame(accountId: string, save: SaveRequest): SaveOutcome {
    if (
      !Number.isSafeInteger(save.version) ||
      save.version < 1 ||
      !Number.isSafeInteger(save.basedOn) ||
      save.basedOn < 0 ||
      typeof save.game !== "string" ||
      (save.afterRefusedLoad !== undefined &&
        typeof save.afterRefusedLoad !== "boolean")
    ) {
      throw new Error("Invalid saved game");
    }
    return this.transaction((): SaveOutcome => {
      const account = this.connection
        .prepare("SELECT blocked FROM accounts WHERE id = ?")
        .get(accountId);
      if (!account) throw new Error("Unknown account");
      if (account.blocked !== 0) return { outcome: "blocked" };
      const stored = this.readSavedGame(accountId);
      if (stored && stored.version > save.version)
        return { outcome: "outdated" };
      const storedRevision = stored?.revision ?? 0;
      if (storedRevision !== save.basedOn) return { outcome: "conflict" };
      // An accepted save of a higher version, or a save marked as replacing the
      // stored game (afterRefusedLoad), replaces the stored one, which becomes
      // the previous save first, in this same transaction (D-210, D-399).
      if (
        stored &&
        (stored.version < save.version || save.afterRefusedLoad === true)
      )
        this.movePreviousSave(accountId);
      const revision = storedRevision + 1;
      this.connection
        .prepare(
          `
      INSERT INTO saved_games (account_id, version, revision, game)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(account_id) DO UPDATE SET version = excluded.version,
        revision = excluded.revision, game = excluded.game
    `,
        )
        .run(accountId, save.version, revision, save.game);
      return { outcome: "saved", revision };
    });
  }

  // Copies the stored saved game state into the previous slot, replacing what
  // the slot held. It is SQL over the stored row, so the game's text is not
  // read here (D-07). Callers run it inside their transaction.
  private movePreviousSave(accountId: string): void {
    this.connection
      .prepare(
        `
      INSERT INTO previous_saves (account_id, version, revision, game)
      SELECT account_id, version, revision, game FROM saved_games
      WHERE account_id = ?
      ON CONFLICT(account_id) DO UPDATE SET version = excluded.version,
        revision = excluded.revision, game = excluded.game
    `,
      )
      .run(accountId);
  }

  // The reset (D-402) reads the block, then the privilege, then the current
  // save, in the transaction that moves the save: a block or a grant committed
  // through another connection is seen here or waits. It moves nothing for a
  // blocked account, an account without the privilege or one with no current
  // save, and each of those answers its own outcome.
  resetSavedGame(accountId: string): ResetSavedGameOutcome {
    return this.transaction((): ResetSavedGameOutcome => {
      const account = this.connection
        .prepare(
          "SELECT blocked, previous_save_allowed FROM accounts WHERE id = ?",
        )
        .get(accountId);
      if (!account) throw new Error("Unknown account");
      if (account.blocked !== 0) return { outcome: "blocked" };
      if (!mayRestoreAndStartAnew(account.previous_save_allowed === 1))
        return { outcome: "unprivileged" };
      if (this.readSavedGame(accountId) === null)
        return { outcome: "nothing-to-move" };
      this.movePreviousSave(accountId);
      this.connection
        .prepare("DELETE FROM saved_games WHERE account_id = ?")
        .run(accountId);
      return { outcome: "moved" };
    });
  }

  // Grants or revokes the previous-save privilege of the account of a
  // normalized address, in one transaction, reporting what it found, as the
  // block and the unblock do (D-400). Neither touches the previous save.
  setPreviousSavePrivilege(
    email: string,
    granted: boolean,
  ): PreviousSavePrivilegeOutcome {
    return this.transaction((): PreviousSavePrivilegeOutcome => {
      const account = this.findAccountByEmail(email);
      if (!account) return { outcome: "unknown" };
      if (account.previousSaveAllowed === granted)
        return {
          outcome: granted ? "already-granted" : "not-granted",
          accountId: account.id,
        };
      this.connection
        .prepare("UPDATE accounts SET previous_save_allowed = ? WHERE id = ?")
        .run(granted ? 1 : 0, account.id);
      return {
        outcome: granted ? "granted" : "revoked",
        accountId: account.id,
      };
    });
  }

  // Every account, sorted by address, with the four fields the owner panel
  // shows (D-411, D-112) and nothing else of it.
  listAccounts(): AccountSummary[] {
    return this.connection
      .prepare("SELECT * FROM accounts ORDER BY email")
      .all()
      .map((row) => {
        const account = this.accountFromRow(row);
        return {
          email: account.email,
          role: account.role,
          blocked: account.blocked,
          previousSaveAllowed: account.previousSaveAllowed,
        };
      });
  }

  // Gives or takes the owner role of the account of a normalized address, in
  // one transaction, reporting what it found (D-410). Neither ends a session
  // nor stops a link, and neither touches the block or the privilege.
  setAccountRole(email: string, role: AccountRole): RoleOutcome {
    return this.transaction((): RoleOutcome => {
      const account = this.findAccountByEmail(email);
      if (!account) return { outcome: "unknown" };
      if (account.role === role)
        return {
          outcome: role === "owner" ? "already-owner" : "already-player",
          accountId: account.id,
        };
      this.connection
        .prepare("UPDATE accounts SET role = ? WHERE id = ?")
        .run(role, account.id);
      return {
        outcome: role === "owner" ? "made-owner" : "made-player",
        accountId: account.id,
      };
    });
  }

  // The block of the owner panel (D-137): the block of `blockAccount` in the
  // same transaction, except that the role is read there first, and an account
  // with the owner role is left as it is, its own included.
  blockForPanel(email: string): PanelBlockOutcome {
    return this.transaction((): PanelBlockOutcome => {
      const account = this.findAccountByEmail(email);
      if (!account) return { outcome: "unknown" };
      if (account.role === "owner") return { outcome: "owner" };
      return this.markBlocked(account);
    });
  }

  // Removes, in a bounded batch, links that have expired and no longer count
  // against the hourly limits.
  pruneExpiredLinks(): void {
    const now = this.now();
    this.connection
      .prepare(
        `
      DELETE FROM emailed_links WHERE token_digest IN (
        SELECT token_digest FROM emailed_links
        WHERE created_at <= ? AND expires_at <= ?
        ORDER BY created_at LIMIT 1000
      )
    `,
      )
      .run(now - linkRecordAgeMs, now);
  }

  destroySession(id: string): void {
    this.connection.prepare("DELETE FROM sessions WHERE id = ?").run(id);
  }

  pruneExpiredSessions(): void {
    this.connection
      .prepare(
        `
      DELETE FROM sessions WHERE id IN (
        SELECT id FROM sessions WHERE expires_at <= ? ORDER BY expires_at LIMIT 1000
      )
    `,
      )
      .run(this.now());
  }

  // Writes one consistent backup of the whole database to a new file at `path`, the rows held only
  // in the write-ahead log included, and returns the steps it took, which D-236 holds at one. The
  // file stands alone: no -wal file belongs to it.
  async backupTo(path: string): Promise<number> {
    let steps = 1;
    await backup(this.connection, path, {
      rate: backupRate,
      progress: ({ remainingPages }) => {
        if (remainingPages > 0) steps += 1;
      },
    });
    return steps;
  }

  close(): void {
    if (this.closed) return;
    clearInterval(this.cleanupTimer);
    this.connection.close();
    this.closed = true;
  }
}
