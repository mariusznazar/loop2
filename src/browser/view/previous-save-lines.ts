/**
 * The sentences of the reset of the game on the screen Programy (D-402): the two sentences of
 * failure and those above the game a reset built. Plain text that draws nothing, and nothing runs
 * when the module is imported. A failure is shown as a warning, never as a positive result (D-39, D-40).
 */

/** The sentence of a 403 of the reset: the account no longer holds the privilege (D-400, D-402). */
export const RESET_NOT_ALLOWED =
  "To konto nie ma już uprawnienia do zacznięcia gry od zera.";

/** The sentence of a reset that failed otherwise: the game stays, and the control is at rest (D-402). */
export const RESET_FAILED =
  "Nie udało się zacząć gry od zera. Gra zostaje bez zmian.";

/** The one-time sentence above the new game that a reset built; the old game waits as the previous save (D-402). */
export const GAME_STARTS_ANEW =
  "Gra zaczyna się od nowa, a poprzednia czeka jako poprzedni zapis.";

/**
 * The one-time sentence above the game that a reset of a part built (D-402), which names the program
 * the unsaved changes of a closed map run's copy were kept as (D-546), where there is one.
 */
export function partResetSentence(keptName: string | null): string {
  const waits = "Poprzednia gra czeka jako poprzedni zapis";
  return keptName === null
    ? `${waits}.`
    : `${waits}, a niezapisane zmiany z wyprawy zapisano jako program „${keptName}”.`;
}
