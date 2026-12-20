import { type BlockOutcome, type UnblockOutcome } from "./database.js";
import { installLastResort, writeEvent } from "./log-line.js";
import {
  changeAccountDatabase,
  exitNoAccount,
  readArguments,
  stop,
} from "./operator-command.js";

// The operator blocks or unblocks one player account, named by its email address,
// from a shell in the loop2 container:
//
//   node dist/server/account-block.js block <email>
//   node dist/server/account-block.js unblock <email>
//
// It opens the existing account database of LOOP2_DATABASE_PATH beside the
// running server, with the server's own opening rules, makes one change in one
// transaction and closes it. A file in which the server has set up no tables,
// whether empty, no SQLite database or one with no schema version, is no
// account database: the command refuses it as a missing file and writes
// nothing in it (D-436). It reads no other setting and prints no password
// hash or session identifier, and of a database error its kind and code alone.

const usage =
  "Usage: node dist/server/account-block.js block|unblock <email address>";

// Exit codes: 0 the account is in the requested state; otherwise nothing changed.
// 1 stands for any failure of the database other than the one of 3, 2 for
// arguments the command does not read, 3 for a path that names no account
// database, a missing file or a file the server never set up, each with a
// sentence of its own, and 4 for an address that no account has.
installLastResort("account-block");

const { action, email } = readArguments(usage, ["block", "unblock"] as const);

const result: BlockOutcome | UnblockOutcome = changeAccountDatabase(
  "account-block",
  (database) =>
    action === "block"
      ? database.blockAccount(email)
      : database.unblockAccount(email),
);

if (result.outcome === "unknown")
  stop(exitNoAccount, `No account has the address ${email}. Nothing changed.`);
const reports: Record<typeof result.outcome, string> = {
  blocked: `Blocked ${email}: it cannot sign in, its sessions in every browser have ended and its emailed links no longer work.`,
  "already-blocked": `${email} was already blocked; it has no session and no working emailed link left.`,
  unblocked: `Unblocked ${email}: it can sign in again; its earlier sessions and emailed links stay ended.`,
  "not-blocked": `${email} was not blocked; nothing changed.`,
};
if (result.outcome === "blocked")
  writeEvent("account-blocked", { accountId: result.accountId });
if (result.outcome === "unblocked")
  writeEvent("account-unblocked", { accountId: result.accountId });
console.log(reports[result.outcome]);
