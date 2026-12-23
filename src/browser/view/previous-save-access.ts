import type { Account } from "../account-api.js";

// Who may take the previous save back and start the game anew (D-400). The
// account's previous-save flag is the one fact that decides it, and every
// control of either asks this function, so opening both to every account is
// one change here (the server has its own place). The carrying of a saved game
// state asks nothing of it.
export function mayRestoreAndStartAnew(account: Account): boolean {
  return account.previousSaveAllowed;
}
