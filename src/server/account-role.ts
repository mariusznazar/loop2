import { type RoleOutcome } from "./database.js";
import { installLastResort, writeEvent } from "./log-line.js";
import {
  changeAccountDatabase,
  exitNoAccount,
  readArguments,
  stop,
} from "./operator-command.js";

// The operator gives or takes the owner role of one account, named by its email
// address, from a shell in the loop2 container (D-410):
//
//   node dist/server/account-role.js owner <email>
//   node dist/server/account-role.js player <email>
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
  "Usage: node dist/server/account-role.js owner|player <email address>";

// Exit codes: 0 the account has the requested role; otherwise nothing changed.
// 1 stands for any failure of the database other than the one of 3, 2 for
// arguments the command does not read, 3 for a path that names no account
// database, a missing file or a file the server never set up, each with a
// sentence of its own, and 4 for an address that no account has.
installLastResort("account-role");

const { action: role, email } = readArguments(usage, [
  "owner",
  "player",
] as const);

const result: RoleOutcome = changeAccountDatabase("account-role", (database) =>
  database.setAccountRole(email, role),
);

if (result.outcome === "unknown")
  stop(exitNoAccount, `No account has the address ${email}. Nothing changed.`);
const reports: Record<typeof result.outcome, string> = {
  "made-owner": `Made ${email} an owner: it can use the owner panel from its next request; its sessions and emailed links stay as they were.`,
  "already-owner": `${email} was already an owner; nothing changed.`,
  "made-player": `Made ${email} a player: it no longer has the owner panel from its next request; its sessions and emailed links stay as they were.`,
  "already-player": `${email} was already a player; nothing changed.`,
};
if (result.outcome === "made-owner")
  writeEvent("account-owner-granted", { accountId: result.accountId });
if (result.outcome === "made-player")
  writeEvent("account-owner-revoked", { accountId: result.accountId });
console.log(reports[result.outcome]);
