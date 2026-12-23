// Who may take the previous save back and start the game anew (D-400). The
// account's previous-save flag, set by the operator, is the one fact that
// decides it. The route of the previous save and the reset inside its
// transaction both ask this function, and nothing else on the server reads the
// flag for that purpose, so opening both to every account is one change here.
export function mayRestoreAndStartAnew(previousSaveAllowed: boolean): boolean {
  return previousSaveAllowed;
}
