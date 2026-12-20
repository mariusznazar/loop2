import { statSync } from "node:fs";
import { normalizeEmail } from "./account-policy.js";
import {
  AccountDatabase,
  isDatabaseBusy,
  isNotAccountDatabase,
} from "./database.js";
import { writeFailure } from "./log-line.js";

// What the commands of the operator that change one account of the account
// database (account-role, account-block, account-previous-save) share: the
// reading of their arguments, the stop with an exit code, the check of the
// database file and the sentences of its refusals (D-112, D-430, D-436). Each
// command installs its last-resort handler (D-253) before it calls anything
// here, and says its own exit codes in its own comment.

export const exitDatabaseFailure = 1;
export const exitUsage = 2;
export const exitNoDatabase = 3;
export const exitNoAccount = 4;

const noFileSentence =
  "LOOP2_DATABASE_PATH names no existing account database file. Nothing changed.";
const noTablesSentence =
  "LOOP2_DATABASE_PATH names a file that exists but holds no account database set up by the server. Nothing changed.";

export function stop(code: number, message: string): never {
  console.error(message);
  process.exit(code);
}

// Opening a missing file would create an empty database instead of finding it.
export function existingFile(path: string | undefined): string | null {
  if (!path?.trim() || path === ":memory:") return null;
  try {
    return statSync(path).isFile() ? path : null;
  } catch {
    return null;
  }
}

// The action word and the address, or the stop with the usage sentence.
export function readArguments<Action extends string>(
  usage: string,
  actions: readonly Action[],
): { action: Action; email: string } {
  const [action, address, ...rest] = process.argv.slice(2);
  const known = actions.find((word) => word === action);
  if (known === undefined || address === undefined)
    stop(exitUsage, `${usage}\nNothing changed.`);
  if (rest.length > 0) stop(exitUsage, `${usage}\nNothing changed.`);

  // D-99: the address names the account as it does at login.
  const email = normalizeEmail(address);
  if (!email)
    stop(
      exitUsage,
      "The address needs a single @ with text on both sides of it. Nothing changed.",
    );
  return { action: known, email };
}

// Opens the existing database of LOOP2_DATABASE_PATH, runs one change and closes
// it; every refusal and failure stops the command with its sentence.
export function changeAccountDatabase<Result>(
  command: string,
  change: (database: AccountDatabase) => Result,
): Result {
  const path = existingFile(process.env.LOOP2_DATABASE_PATH);
  if (path === null) stop(exitNoDatabase, noFileSentence);
  try {
    const database = new AccountDatabase(path, { existingOnly: true });
    try {
      return change(database);
    } finally {
      database.close();
    }
  } catch (error) {
    if (isNotAccountDatabase(error)) stop(exitNoDatabase, noTablesSentence);
    writeFailure(command, `${command}.change`, error);
    // A second run helps only where the database was busy past the wait.
    stop(
      exitDatabaseFailure,
      isDatabaseBusy(error)
        ? "The account database could not be opened or changed while it was busy for longer than the wait allows. Nothing changed; run the command again."
        : "The account database could not be opened or changed. Nothing changed.",
    );
  }
}
