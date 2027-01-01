/**
 * The sentences of the reset of the game (D-402) and of the restore of the previous save (D-544) on
 * the screen Programy: the sentences of failure and those above the game a reset built. Plain text that draws nothing, and nothing runs
 * when the module is imported. A failure is shown as a warning, never as a positive result (D-39, D-40).
 */
import { ITEMS, type ItemId } from "../sim/data/items.js";
import type { ResetResult } from "../sim/reset-scope.js";
import { lostSentence } from "./carried-notice.js";

/** The sentence of a 403 of the reset: the account no longer holds the privilege (D-400, D-402). */
export const RESET_NOT_ALLOWED =
  "To konto nie ma już uprawnienia do zacznięcia gry od nowa.";

/** The sentence of a reset that failed otherwise: the game stays, and the control is at rest (D-402). */
export const RESET_FAILED =
  "Nie udało się zacząć gry od nowa. Gra zostaje bez zmian.";

/**
 * The sentence above the new game of a reset that the page took for failed and that did happen, which
 * stands until the player closes it (D-661).
 */
export const RESET_HAPPENED =
  "Gra jednak zaczęła się od nowa. To, co zdarzyło się po komunikacie, że się nie udało, przepadło. Poprzednią grę przywróci „Przywróć poprzedni zapis” na ekranie Programy.";

/** The sentence of a 403 of the restore: the account no longer holds the privilege (D-400). */
export const RESTORE_NOT_ALLOWED =
  "To konto nie ma już uprawnienia do przywrócenia poprzedniego zapisu.";

/** The sentence of a restore whose save of the present game did not succeed. */
export const PRESENT_GAME_NOT_SAVED =
  "Nie udało się zapisać obecnej gry, więc poprzedni zapis nie wraca. Gra zostaje bez zmian.";

/** The sentence of a restore whose fetch of the previous save failed. */
export const PREVIOUS_SAVE_NOT_FETCHED =
  "Nie udało się pobrać poprzedniego zapisu. Gra zostaje bez zmian.";

/** The sentence of a restore of an account that has no previous save. */
export const NO_PREVIOUS_SAVE =
  "Nie ma poprzedniego zapisu do przywrócenia. Gra zostaje bez zmian.";

/** The sentence of a previous save of a version that is not carried, or one that cannot be read. */
export const PREVIOUS_SAVE_UNREADABLE =
  "Ta wersja gry nie umie wczytać poprzedniego zapisu. Gra zostaje bez zmian.";

/** The sentence of a restore whose opening of the previous save met an error of the code. */
export const PREVIOUS_SAVE_NOT_LOADED =
  "Nie udało się wczytać poprzedniego zapisu. Gra zostaje bez zmian.";

/** The one-time sentence above the new game that a reset built; the old game waits as the previous save (D-402). */
export const GAME_STARTS_ANEW =
  "Gra zaczyna się od nowa, a poprzednia czeka jako poprzedni zapis.";

/**
 * The one-time sentence above the game that a reset of a part built (D-402), which names the programs the
 * unsaved changes of the copies of a closed map run and of a closed journey were kept as (D-546), where
 * there are any.
 */
export function partResetSentence({
  keptName,
  keptJourneyName,
}: Pick<ResetResult, "keptName" | "keptJourneyName">): string {
  const waits = "Poprzednia gra czeka jako poprzedni zapis";
  if (keptName !== null && keptJourneyName !== null)
    return `${waits}, a niezapisane zmiany zapisano jako programy „${keptName}” i „${keptJourneyName}”.`;
  if (keptName !== null)
    return `${waits}, a niezapisane zmiany z wyprawy zapisano jako program „${keptName}”.`;
  if (keptJourneyName !== null)
    return `${waits}, a niezapisane zmiany z podróży zapisano jako program „${keptJourneyName}”.`;
  return `${waits}.`;
}

/**
 * The sentence of what a reset of a part could not put into the chest (D-546), or null with nothing
 * lost. It says a loss, so it stands apart from the sentence above, until closed (D-286).
 */
export function partResetLoss(lost: ResetResult["lost"]): string | null {
  return lostSentence(
    Object.entries(lost).map(([item, count]) => ({
      kind: "item",
      name: ITEMS[item as ItemId].name,
      count,
    })),
  );
}
