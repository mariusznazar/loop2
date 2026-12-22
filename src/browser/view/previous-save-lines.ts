/**
 * The sentences of the reset of the previous save on the screen Programy (D-402): the two sentences
 * of failure and the one above the new game. Plain constants that draw nothing, and nothing runs when
 * the module is imported. A failure is shown as a warning, never as a positive result (D-39, D-40).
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
