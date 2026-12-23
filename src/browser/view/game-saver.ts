/**
 * The saver of the game state on the server (D-207, D-208, D-209, D-210, D-211, D-97): one save
 * request at a time, every moment of saving during one coalesced into one more save after its
 * answer, except a moment asked for during the save before a logout that goes on, which is
 * dropped (D-207); a check every 30 real seconds, made only while a manual map run passes, and at a
 * hidden page, that sends only a changed state or the state of a save that failed, and then takes
 * the place of the planned retry, so that one request waits at a time (D-207, D-208); each document
 * holding the clock's moment as its save time, which changes no state (D-248); and the sentence of what the player sees of saving, which it gives as a value and a way
 * to hear of its changes, so that it builds no element. An exception of its own code before the
 * request leaves, and a rejection of the client's promise, count as a failed save, for the
 * sentence, the retries and the save before a logout, and the error is left unhandled for the
 * last resort of the page (D-208, D-97, D-323). For a swap of games it sends the present state as
 * before a logout and then stands still until the game is let go on: it sends nothing, and the
 * store and the clock read `standing()` (D-207). It is created with the game and disposed with it;
 * nothing here runs when the module is imported.
 */
import type { AccountClient, SaveOutcome } from "../account-api.js";
import { withSaveTime } from "../sim/game.js";
import { savedGame } from "../sim/saved-game.js";
import type { GameState } from "../sim/types.js";

const RETRYING = "Nie udało się zapisać postępu. Gra spróbuje ponownie.";
const TOO_LARGE =
  "Nie udało się zapisać postępu: stan gry jest za duży. Zatrzymaj pętle albo usuń niepotrzebne programy.";
const CONFLICT =
  "Gra została zapisana w innej przeglądarce. Wczytano ten zapis.";
const OUTDATED = "Gra została zaktualizowana. Odśwież stronę.";
const LOGOUT_FAILED =
  "Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.";

/** The rhythm of the check for changes, in real milliseconds (D-207). */
const CHECK_MS = 30_000;
/** The waits before each retry after a failed save; the last one repeats (D-208). */
const RETRY_MS = [5_000, 10_000, 20_000, 30_000] as const;

/** What a save that is waited for is for: a logout, or a swap of games. */
type Purpose = "logout" | "swap";

/** What `answered` is given: the outcome of a request, or a failure with no request answered. */
type Answer = SaveOutcome | { readonly kind: "failed" };

export type GameSaverOptions = {
  /** The account client, whose save sends its request with `keepalive`. */
  readonly client: Pick<AccountClient, "saveGame">;
  /** The current game state; the page passes the clock's real time to the simulation first. */
  readonly read: () => GameState;
  /** The real moment of the clock's latest reading, the one `read` has just made (D-248). */
  readonly moment: () => number;
  /**
   * A manual map run passes now: present, not ended, not paused. The 30-second rhythm checks only
   * then; the earning loops are saved at the player's acts, at the end of each of their map runs and
   * at a hidden page (D-207). `check` itself and the hidden page do not ask it.
   */
  readonly runPasses: () => boolean;
  /** The state the game was built on, held as already saved at `revision`. */
  readonly state: GameState;
  /** The revision of the saved game state the game was built on; 0 when the server held none. */
  readonly revision: number;
  /**
   * The game was built from the server's save after a conflict, so „Gra została zapisana w innej
   * przeglądarce. Wczytano ten zapis.” stands from the start until a save succeeds (D-209).
   */
  readonly afterConflict?: boolean;
  /**
   * The game was built after a refused load, so every save request carries `afterRefusedLoad: true`
   * until one is answered `saved` (D-204, D-206). The mark does not depend on `afterConflict`.
   */
  readonly afterRefusedLoad?: boolean;
  /** Another browser saved first: the page drops this game and loads the server's save. */
  onConflict(): void;
  /** The server holds a newer version: the saver has stopped for good; the game stays. */
  onOutdated(): void;
  /** No session: the page keeps the current state for the same account and removes the game. */
  onSignedOut(): void;
};

/**
 * What a save that is waited for came to, before a logout or before a swap of games. Logout goes on
 * for every kind but `failed` (D-97), a swap only for `saved`. `outdated` is also the answer of a
 * saver already stopped as outdated, which sends nothing.
 */
export type LogoutSave = {
  readonly kind:
    "saved" | "conflict" | "too-large" | "outdated" | "signed-out" | "failed";
};

export type GameSaver = {
  /** The header sentence of saving, which the page draws in the role `warning`; null while there is none. */
  sentence(): string | null;
  /**
   * Calls `listener` after each change of the sentence, and returns the call that stops it. The
   * sentence changes only when the saver is created and in the continuation of a save's answer,
   * never inside the work of a screen, so a listener may draw at once.
   */
  subscribe(listener: () => void): () => void;
  /**
   * A moment of saving: sends the current state, at once or after the request in flight, except
   * when that request is the save before a logout that goes on (D-207).
   */
  moment(): void;
  /**
   * Sends the current state only where it is not the one last sent or where the save last sent
   * failed, in place of a planned retry; nothing during a request.
   */
  check(): void;
  /**
   * Waits for the request in flight, sends the current state and reports the outcome; the page
   * callbacks are not called for it. On a failure the retries go on, the header sentence then
   * asking the player to log out again. A saver that stopped reports why without sending; a
   * disposed one, or one that stands still, sends nothing and reports a failure.
   */
  saveBeforeLogout(): Promise<LogoutSave>;
  /**
   * The save of the present game before a swap of games: it waits for the request in flight, sends
   * the current state and reports the outcome, and from the moment that last request leaves the
   * saver stands still. After `saved` it stands until `goOn`; any other outcome lets it go on by
   * itself, with the header sentence and the retries of any failed save, or with the page's callback
   * for a conflict, an outdated page or an ended session (D-207, D-209, D-210, D-211).
   */
  saveAndStandStill(): Promise<LogoutSave>;
  /** Ends the standing still: moments, checks and retries send again. */
  goOn(): void;
  /** Whether the saver stands still, so that no reading is made and no result is taken (D-207). */
  standing(): boolean;
  /** The revision of the saved game state the saver last saw. */
  revision(): number;
  /**
   * Whether the requests it sends still carry the mark of the first save after a refused load: true
   * until one is answered `saved`, also after a halt that took no stored save (D-206, D-211).
   */
  marked(): boolean;
  /** Stops the saver for good: its timers and its listener go, and later answers are ignored. */
  dispose(): void;
};

export function createGameSaver(options: GameSaverOptions): GameSaver {
  const { client, read } = options;
  /** The state of the request last sent, or the state the game was built on. */
  let baseline = options.state;
  let revision = options.revision;
  let inFlight = false;
  /** The requests sent now carry the mark of the first save after a refused load (D-206). */
  let marked = options.afterRefusedLoad === true;
  /** A moment came while a request was in flight. */
  let pending = false;
  /** Failed saves one after another, which choose the wait before the next retry. */
  let failures = 0;
  let retry: ReturnType<typeof setTimeout> | null = null;
  /** The saver sends nothing any more: outdated, or the game is being dropped. */
  let halted: "conflict" | "outdated" | "signed-out" | null = null;
  let disposed = false;
  /** A logout failed, so failures meanwhile keep its sentence. */
  let logoutFailed = false;
  /** The save that is waited for, what it is for, and whether its request is sent. */
  let awaited: {
    readonly for: Purpose;
    resolve(save: LogoutSave): void;
    readonly promise: Promise<LogoutSave>;
    sent: boolean;
  } | null = null;
  /** The save of a swap has left and the game is not let go on yet (D-207). */
  let still = false;

  let sentence: string | null = options.afterConflict ? CONFLICT : null;
  const listeners = new Set<() => void>();

  const setSentence = (next: string | null): void => {
    if (next === sentence) return;
    sentence = next;
    for (const listener of [...listeners]) listener();
  };

  const cancelRetry = (): void => {
    if (retry !== null) clearTimeout(retry);
    retry = null;
  };

  const scheduleRetry = (): void => {
    const wait = RETRY_MS[Math.min(failures, RETRY_MS.length) - 1];
    retry = setTimeout(() => {
      retry = null;
      sendNow(null);
    }, wait);
  };

  const sendNow = (purpose: Purpose | null): void => {
    cancelRetry();
    pending = false;
    inFlight = true;
    let request: Promise<SaveOutcome>;
    try {
      const state = read();
      // The state read stays the baseline: only its document holds the save time (D-248).
      baseline = state;
      const stamped = withSaveTime(state, options.moment());
      // Only now, after the reading that `read` makes: the state sent is the state held.
      if (purpose === "swap") still = true;
      request = client.saveGame({
        ...savedGame(stamped),
        basedOn: revision,
        ...(marked ? { afterRefusedLoad: true } : {}),
      });
    } catch (error) {
      notSent(error, purpose);
      return;
    }
    void request.then(
      (outcome) => answered(outcome, purpose),
      (error: unknown) => notSent(error, purpose),
    );
  };

  /**
   * The saving code threw, or the client's promise was rejected, instead of answering: that is a
   * failed save for the player and for the retries, and for whoever waits for it (D-208, D-97).
   * The error itself is not handled here: it is rejected on, with no handler, to reach the last
   * resort of the page (D-323).
   */
  const notSent = (error: unknown, purpose: Purpose | null): void => {
    answered({ kind: "failed" }, purpose);
    void Promise.resolve().then(() => {
      throw error;
    });
  };

  const finish = (save: LogoutSave): void => {
    const waiting = awaited;
    awaited = null;
    waiting?.resolve(save);
  };

  /**
   * The outcomes that end saving: the page's callback, or the logout's report while it waits. A swap
   * waiting for its save gets both, its game going on first.
   */
  const halt = (kind: "conflict" | "outdated" | "signed-out"): void => {
    halted = kind;
    pending = false;
    cancelRetry();
    if (kind === "outdated") setSentence(OUTDATED);
    const forLogout = awaited?.for === "logout";
    still = false;
    finish({ kind });
    if (forLogout) return;
    if (kind === "conflict") options.onConflict();
    else if (kind === "outdated") options.onOutdated();
    else options.onSignedOut();
  };

  const answered = (outcome: Answer, purpose: Purpose | null): void => {
    if (disposed) return;
    inFlight = false;
    if (outcome.kind === "conflict" || outcome.kind === "outdated") {
      halt(outcome.kind);
      return;
    }
    if (outcome.kind === "signed-out") {
      halt("signed-out");
      return;
    }
    if (outcome.kind === "saved") {
      revision = outcome.revision;
      marked = false;
      failures = 0;
      logoutFailed = false;
      setSentence(null);
    } else if (outcome.kind === "too-large") {
      failures = 0;
      logoutFailed = false;
      setSentence(TOO_LARGE);
    } else {
      failures += 1;
      // A failed swap asks nobody to log out again, also after a logout that failed.
      if (purpose !== null) logoutFailed = purpose === "logout";
      setSentence(logoutFailed ? LOGOUT_FAILED : RETRYING);
    }
    if (awaited !== null && !awaited.sent) {
      // The request that was waited out has its answer: the awaited save goes now.
      awaited.sent = true;
      sendNow(awaited.for);
      return;
    }
    if (purpose !== null) {
      if (purpose === "swap" && outcome.kind !== "saved") still = false;
      finish({ kind: outcome.kind });
      // A logout goes on, and its session's end takes the game away, so the moment asked for
      // during this save is dropped (D-207). The saver goes on: when the logout's request
      // fails, the game stays and later moments and checks still send. A saved swap holds the
      // state sent, so a moment asked for while that state was read is already in it.
      if (
        outcome.kind === "saved" ||
        (purpose === "logout" && outcome.kind !== "failed")
      ) {
        pending = false;
        return;
      }
    }
    if (pending) sendNow(null);
    else if (outcome.kind === "failed") scheduleRetry();
  };

  const check = (): void => {
    if (disposed || halted !== null || inFlight || still) return;
    // A failed save leaves its state as the baseline, so the failure itself calls for the send.
    if (failures > 0 || read() !== baseline) sendNow(null);
  };

  const onVisibility = (): void => {
    if (document.visibilityState === "hidden") check();
  };

  const interval = setInterval(() => {
    if (options.runPasses()) check();
  }, CHECK_MS);
  document.addEventListener("visibilitychange", onVisibility);

  const saveAwaited = (purpose: Purpose): Promise<LogoutSave> => {
    if (awaited !== null) return awaited.promise;
    if (halted !== null) return Promise.resolve({ kind: halted });
    if (disposed || still) return Promise.resolve({ kind: "failed" });
    let resolve: (save: LogoutSave) => void = () => {};
    const promise = new Promise<LogoutSave>((done) => (resolve = done));
    awaited = { for: purpose, resolve, promise, sent: false };
    if (!inFlight) {
      awaited.sent = true;
      sendNow(purpose);
    }
    return promise;
  };

  return {
    sentence: () => sentence,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    moment() {
      if (disposed || halted !== null || still) return;
      if (inFlight) pending = true;
      else sendNow(null);
    },
    check,
    saveBeforeLogout: () => saveAwaited("logout"),
    saveAndStandStill: () => saveAwaited("swap"),
    goOn() {
      still = false;
    },
    standing: () => still,
    revision: () => revision,
    marked: () => marked,
    dispose() {
      disposed = true;
      listeners.clear();
      cancelRetry();
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
