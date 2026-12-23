import type { Account, AccountClient, AccountFailure } from "../account-api.js";
import type { GameState } from "../sim/types.js";
import type { GameView, ScreenPlace } from "./game-view.js";
import type { OpenedSave } from "./opened-save.js";
import type { Logout, PageMemory, PagePlaces } from "./page-places.js";
import { standsUntilClosed, type LossSentence } from "./page-sentences.js";
import { screenAddress } from "./screen-address.js";

/**
 * The acts of the start page on a standing game: the logout of the menu „Konto” (D-97), the holding
 * of the saver's outcomes while it or a swap of games waits, and the game's place (D-280, D-286).
 * The swaps of games themselves stand in `page-swap-acts.ts`. The functions receive the page as a
 * parameter; what they call back in the page (`app.ts`) comes through it, so this module imports
 * nothing of `app.ts`.
 */

const OUTDATED = "Gra została zaktualizowana. Odśwież stronę.";

/** The server's answer that this browser has no valid session: the player is signed out. */
export function signedOut(failure: AccountFailure): boolean {
  return failure.kind === "refused" && failure.status === 401;
}

/**
 * What a game is built from: its state, the revision it is based on, and what it tells of a save
 * the load refused. A kept state carries the mark of the first save after a refused load while that
 * mark is still pending (D-206, D-211), so a game built from it is marked too.
 */
export type GameStart = {
  readonly state: GameState;
  readonly revision: number;
  /**
   * The notice of a carried game or of what a reset of a part lost, or the sentence of a discarded
   * save; none for any other.
   */
  readonly notice: LossSentence | null;
  readonly afterRefusedLoad?: boolean;
  /** The save times of the saves of unknown outcome that came with a kept state loaded whole (D-211). */
  readonly unansweredSaves?: readonly number[];
};

/** What the acts on a standing game call back in the page. */
export type PageCalls = {
  /** No session for a save: the current state stays in the page for the same account (D-211). */
  expire(): void;
  /** The card, with `sentence` in `warning` where one is given, else the notice that waits. */
  showForms(sentence: string | null): void;
  /** Gives the card the focus, where a card stands. */
  focusCard(): void;
  /** Another browser saved first: this game goes and the server's save is loaded (D-209). */
  reloadAfterConflict(): void;
  /**
   * What the game of `owner` is built from, given an opened save, with the console line a rescue or
   * an error of the code leaves; null after such an error.
   */
  startFrom(
    opened: OpenedSave,
    revision: number,
    owner: Account,
  ): GameStart | null;
  /** Builds the game of `owner` from `start`, saved at once where `saveAtOnce` says so. */
  showGame(owner: Account, start: GameStart, saveAtOnce: boolean): void;
};

/** What the acts on a standing game share with the page. */
export type GameActsPage = {
  readonly places: PagePlaces;
  readonly memory: PageMemory;
  readonly client: AccountClient;
  readonly calls: PageCalls;
};

/** The game's place: at its first screen, while the game is being built, the page only keeps it. */
export function onPlace(
  places: PagePlaces,
  view: GameView,
  next: ScreenPlace,
): void {
  const current = places.gameOf(view);
  if (current === null) return;
  // At a change of screen the sentences above the first screen leave, but those of a loss (D-286).
  const changed =
    current.place !== null &&
    screenAddress(current.place.screen) !== screenAddress(next.screen);
  places.change({
    ...current,
    place: next,
    notices: changed
      ? current.notices.filter(standsUntilClosed)
      : current.notices,
  });
}

/**
 * An outcome of the saver acts now, after the answer to a logout under way, or, while the reset
 * waits, only if the reset fails (D-402): the held outcome then goes through here again.
 */
export function whenNotBusy(
  places: PagePlaces,
  view: GameView,
  action: () => void,
): void {
  const current = places.gameOf(view);
  if (current === null) return;
  if (current.reset.kind === "waiting")
    places.change({
      ...current,
      reset: { kind: "waiting", held: () => whenNotBusy(places, view, action) },
    });
  else if (current.logout.kind === "ending")
    places.change({
      ...current,
      logout: {
        kind: "ending",
        held: () => whenNotBusy(places, view, action),
      },
    });
  else action();
}

/** Sets the logout of the game `view`, where the page still holds it. */
function setLogout(places: PagePlaces, view: GameView, logout: Logout): void {
  const current = places.gameOf(view);
  if (current !== null) places.change({ ...current, logout });
}

/**
 * „Wyloguj” of the menu: the page saves first, then ends the session. The bar shows the waiting
 * and, after an uncertain end, the sentence; the failed save before a logout stays in the line of
 * saving under the bar (D-97, D-208).
 */
export function logOut(page: GameActsPage): void {
  const { places, memory, client, calls } = page;
  const current = places.shown();
  if (
    current.kind !== "game" ||
    current.logout.kind !== "idle" ||
    current.reset.kind !== "idle"
  )
    return;
  const { view } = current;
  void (async () => {
    const mine = ++memory.latest;
    places.change({ ...current, logout: { kind: "saving" } });
    const save = await view.saveBeforeLogout();
    if (mine !== memory.latest || places.gameOf(view) === null) return;
    if (save.kind === "failed") {
      // The saver's line asks the player to log out again; its retries go on.
      setLogout(places, view, { kind: "idle", sentence: null });
      return;
    }
    if (save.kind === "signed-out") {
      calls.expire();
      return;
    }
    setLogout(places, view, { kind: "ending", held: null });
    const result = await client.logout();
    const ending = places.gameOf(view)?.logout;
    const later = ending?.kind === "ending" ? ending.held : null;
    if (mine !== memory.latest) return;
    if (result.ok || signedOut(result.failure)) {
      calls.showForms(save.kind === "outdated" ? OUTDATED : null);
      calls.focusCard();
      return;
    }
    // A reset that succeeded meanwhile built a new game: this uncertain end concerns the old one,
    // so the new game gets neither its sentence nor a reload for the old game's lost save.
    if (places.gameOf(view) === null) return;
    // The server may or may not have ended the session: the game stays, and so does „Wyloguj”.
    setLogout(places, view, {
      kind: "idle",
      sentence: result.failure.message,
    });
    // A save that lost to another browser leaves this game behind the server's save (D-209).
    if (save.kind === "conflict") calls.reloadAfterConflict();
    else later?.();
  })();
}
