import { type PreviousSavePrivilegeOutcome } from "./database.js";
import { installLastResort, writeEvent } from "./log-line.js";
import {
  changeAccountDatabase,
  exitNoAccount,
  readArguments,
  stop,
} from "./operator-command.js";

// The operator grants or revokes the previous-save privilege of one player
// account, named by its email address, from a shell in the loop2 container:
//
//   node dist/server/account-previous-save.js grant <email>
//   node dist/server/account-previous-save.js revoke <email>
//
// It opens the existing account database of LOOP2_DATABASE_PATH beside the
// running server, with the server's own opening rules, makes one change in one
// transaction and closes it. A file in which the server has set up no tables,
// whether empty, no SQLite database or one with no schema version, is no
// account database: the command refuses it as a missing file and writes
// nothing in it (D-436). It ends no session and stops no emailed link. It
// reads no other setting and prints no password hash or session identifier, and
// of a database error its kind and code alone.

const usage =
  "Usage: node dist/server/account-previous-save.js grant|revoke <email address>";

// Exit codes: 0 the account is in the requested state; otherwise nothing changed.
// 1 stands for any failure of the database other than the one of 3, 2 for
// arguments the command does not read, 3 for a path that names no account
// database, a missing file or a file the server never set up, each with a
// sentence of its own, and 4 for an address that no account has.
installLastResort("account-previous-save");

const { action, email } = readArguments(usage, ["grant", "revoke"] as const);

const result: PreviousSavePrivilegeOutcome = changeAccountDatabase(
  "account-previous-save",
  (database) => database.setPreviousSavePrivilege(email, action === "grant"),
);

if (result.outcome === "unknown")
  stop(exitNoAccount, `No account has the address ${email}. Nothing changed.`);
const reports: Record<typeof result.outcome, string> = {
  granted: `Granted the previous-save privilege to ${email}: it can pull the programs of its previous save and start the game from zero.`,
  "already-granted": `${email} already held the previous-save privilege; nothing changed.`,
  revoked: `Revoked the previous-save privilege of ${email}: it can no longer pull its previous save or start the game from zero; the previous save stays in place.`,
  "not-granted": `${email} did not hold the previous-save privilege; nothing changed.`,
};
if (result.outcome === "granted")
  writeEvent("account-previous-save-granted", { accountId: result.accountId });
if (result.outcome === "revoked")
  writeEvent("account-previous-save-revoked", { accountId: result.accountId });
console.log(reports[result.outcome]);
