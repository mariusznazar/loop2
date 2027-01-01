/**
 * What saves that do not succeed leave behind (D-208, D-97, D-209, D-210): the sentence of the
 * header line, given as a value and a way to hear of its changes, so that no element is built here;
 * the run of failed saves, one after another; and the planned retry, whose wait the length of that
 * run chooses. The saver tells it of each outcome and is called back when the retry is due. It is
 * created with the saver and disposed with it; nothing here runs when the module is imported.
 */
const RETRYING = "Nie udało się zapisać postępu. Gra spróbuje ponownie.";
const TOO_LARGE =
  "Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.";
/** The same where the save holds a journey, ended or not, since „Zakończ” takes it out of the save. */
const TOO_LARGE_WITH_JOURNEY =
  "Nie udało się zapisać postępu: stan gry jest za duży. Zakończ podróż, zatrzymaj pętle albo usuń niepotrzebne programy.";
const CONFLICT =
  "Gra została zapisana w innej przeglądarce. Wczytano ten zapis.";
const OUTDATED = "Gra została zaktualizowana. Odśwież stronę.";
const LOGOUT_FAILED =
  "Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.";

/** The waits before each retry after a failed save; the last one repeats (D-208). */
const RETRY_MS = [5_000, 10_000, 20_000, 30_000] as const;

/** What a save that is waited for is for: a logout, or a swap of games. */
export type SavePurpose = "logout" | "swap";

export type SaveFailuresOptions = {
  /** The sentence of a game built after a conflict stands from the start (D-209). */
  readonly afterConflict: boolean;
  /** A planned retry is due. */
  retry(): void;
};

export type SaveFailures = {
  /** The header sentence of saving; null while there is none. */
  sentence(): string | null;
  /** Calls `listener` after each change of the sentence, and returns the call that stops it. */
  subscribe(listener: () => void): () => void;
  /** Whether the last answered save failed, so that its state is still unsent. */
  failing(): boolean;
  /** A save succeeded: the run of failures ends and the sentence goes. */
  saved(): void;
  /** A save was refused as too large, which no retry changes; `withJourney` is whether it held a journey. */
  tooLarge(withJourney: boolean): void;
  /** A save failed; `purpose` is what it was for, null for a save nobody waits for. */
  failed(purpose: SavePurpose | null): void;
  /** The server holds a newer version: its sentence stands for good (D-210). */
  outdated(): void;
  /** Plans the next retry, after the wait the run of failures gives. */
  planRetry(): void;
  cancelRetry(): void;
  /** Drops the planned retry and every listener. */
  dispose(): void;
};

export function createSaveFailures(options: SaveFailuresOptions): SaveFailures {
  let sentence: string | null = options.afterConflict ? CONFLICT : null;
  const listeners = new Set<() => void>();
  /** Failed saves one after another, which choose the wait before the next retry. */
  let failures = 0;
  let retry: ReturnType<typeof setTimeout> | null = null;
  /** A logout failed, so failures meanwhile keep its sentence. */
  let logoutFailed = false;

  const setSentence = (next: string | null): void => {
    if (next === sentence) return;
    sentence = next;
    for (const listener of [...listeners]) {
      // An error of a listener goes to the last resort of the page (D-323) and never stops the work
      // on a save's outcome, which tells of the sentence halfway.
      try {
        listener();
      } catch (error) {
        void Promise.resolve().then(() => {
          throw error;
        });
      }
    }
  };

  const endRun = (next: string | null): void => {
    failures = 0;
    logoutFailed = false;
    setSentence(next);
  };

  const cancelRetry = (): void => {
    if (retry !== null) clearTimeout(retry);
    retry = null;
  };

  return {
    sentence: () => sentence,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    failing: () => failures > 0,
    saved: () => endRun(null),
    tooLarge: (withJourney) =>
      endRun(withJourney ? TOO_LARGE_WITH_JOURNEY : TOO_LARGE),
    failed(purpose) {
      failures += 1;
      // A failed swap asks nobody to log out again, also after a logout that failed.
      if (purpose !== null) logoutFailed = purpose === "logout";
      setSentence(logoutFailed ? LOGOUT_FAILED : RETRYING);
    },
    outdated: () => setSentence(OUTDATED),
    planRetry() {
      const wait = RETRY_MS[Math.min(failures, RETRY_MS.length) - 1];
      retry = setTimeout(() => {
        retry = null;
        options.retry();
      }, wait);
    },
    cancelRetry,
    dispose() {
      listeners.clear();
      cancelRetry();
    },
  };
}
