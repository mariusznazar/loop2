import {
  signedOut,
  type Account,
  type AccountFailure,
} from "../account-api.js";
import {
  effectiveScope,
  isWholeScope,
  resetByScope,
  type ResetScope,
} from "../sim/reset-scope.js";
import { newGame, withMadeMoment } from "../sim/game.js";
import type { GameView } from "./game-view.js";
import { openedSave } from "./opened-save.js";
import type { GameActsPage } from "./page-game-acts.js";
import type { PagePlaces } from "./page-places.js";
import {
  GAME_STARTS_ANEW,
  NO_PREVIOUS_SAVE,
  partResetLoss,
  partResetSentence,
  PRESENT_GAME_NOT_SAVED,
  PREVIOUS_SAVE_NOT_FETCHED,
  PREVIOUS_SAVE_NOT_LOADED,
  PREVIOUS_SAVE_UNREADABLE,
  RESET_FAILED,
  RESET_NOT_ALLOWED,
  RESTORE_NOT_ALLOWED,
} from "./previous-save-lines.js";
import type { KeptGame } from "./state-store.js";

/**
 * The acts of the start page that put another game in the place of the standing one: the reset of
 * the game, whole or in part (D-402, D-661), and the restore of the previous save (D-544). Each
 * saves the present game first and holds it still until the act ends (D-207), so that the previous save the
 * server keeps holds the game as it stood. Like `page-game-acts.ts` the functions receive the page as
 * a parameter and import nothing of `app.ts`.
 */

/** The present game, saved and held still, with the state and revision the save was given. */
type HeldGame = {
  readonly view: GameView;
  readonly owner: Account;
  readonly present: KeptGame;
};

/** The control of the start page an act answers: the reset of the game (D-402) or the restore (D-544). */
type Control = "reset" | "restore";

/** Shows the answer of an act on its own control, so that the other one stays as it stands. */
function setControl(
  view: GameView,
  control: Control,
  next: { waiting: boolean; sentence: string | null },
): void {
  if (control === "reset") view.setReset(next);
  else view.setRestore(next);
}

/**
 * The act ends and the standing game goes on: one sentence beside the control, and the outcome of
 * the saver held meanwhile is acted on (D-209, D-211).
 */
function keepPresentGame(
  places: PagePlaces,
  view: GameView,
  sentence: string,
  control: Control,
): void {
  view.goOn();
  setControl(view, control, { waiting: false, sentence });
  const now = places.gameOf(view);
  if (now === null) return;
  const held = now.reset.kind === "waiting" ? now.reset.held : null;
  places.change({ ...now, reset: { kind: "idle" } });
  held?.();
}

/**
 * The first step of a swap: saves the present game, which stands still from then on, with
 * „Wyloguj” not pressable. Null where the act ends here, with the sentence `failed` where the game
 * stays. While the save before a logout waits nothing is sent: the saver would answer with that
 * save, which holds no game still.
 */
async function holdPresentGame(
  page: GameActsPage,
  failed: string,
  control: Control,
): Promise<HeldGame | null> {
  const { places } = page;
  const current = places.shown();
  if (current.kind !== "game" || current.reset.kind !== "idle") return null;
  const { view, account: owner } = current;
  if (current.logout.kind === "saving") {
    setControl(view, control, { waiting: false, sentence: failed });
    return null;
  }
  places.change({ ...current, reset: { kind: "waiting", held: null } });
  setControl(view, control, { waiting: true, sentence: null });
  const save = await view.saveAndStandStill();
  // The game left the page meanwhile (a logout, a sign-in elsewhere): nothing here concerns it.
  if (places.gameOf(view) === null) return null;
  if (save.kind !== "saved") {
    keepPresentGame(places, view, failed, control);
    return null;
  }
  // The game stands still, so this is the state and the revision of the save.
  return { view, owner, present: view.keep() };
}

/** Whether the server said that the account no longer holds the previous-save privilege (D-400). */
function forbidden(failure: AccountFailure): boolean {
  return (
    failure.kind === "refused" &&
    failure.status === 403 &&
    failure.code === "previous-save-forbidden"
  );
}

/**
 * A request of the act that the server did not grant. No session goes as for a save (D-211); a
 * refusal of the privilege and any other failure each have a sentence, and the game goes on.
 */
function refused(
  page: GameActsPage,
  view: GameView,
  failure: AccountFailure,
  sentences: { readonly forbidden: string; readonly failed: string },
  control: Control,
): void {
  if (signedOut(failure)) {
    // The state the page keeps for a new sign-in holds the time the request took (D-207).
    view.goOn();
    page.calls.expire();
    return;
  }
  keepPresentGame(
    page.places,
    view,
    forbidden(failure) ? sentences.forbidden : sentences.failed,
    control,
  );
}

/**
 * Puts the next game in the place of the held one. The control that was pressed left with the old
 * game, so the keyboard goes on from the screen of the new one.
 */
function showSwapped(
  page: GameActsPage,
  owner: Account,
  next: Parameters<GameActsPage["calls"]["showGame"]>[1],
  saveAtOnce: boolean,
): void {
  page.memory.entry = "address";
  page.calls.showGame(owner, next, saveAtOnce);
  const shown = page.places.shown();
  if (shown.kind === "game") shown.view.focusIfLost();
}

/** Puts the next game in the place of the held one, under the sentence of the reset. */
function showReset(
  page: GameActsPage,
  owner: Account,
  sentence: string,
  next: Parameters<GameActsPage["calls"]["showGame"]>[1],
  saveAtOnce: boolean,
): void {
  page.memory.pendingNotice = { text: sentence, role: "positive" };
  showSwapped(page, owner, next, saveAtOnce);
}

/**
 * The reset of the whole game: the server moves the saved game state to the previous save, and on
 * 204 the page builds a new game on revision 0, saved only at the player's first act.
 */
async function resetWhole(
  page: GameActsPage,
  { view, owner }: HeldGame,
): Promise<void> {
  const result = await page.client.resetSavedGame();
  if (page.places.gameOf(view) === null) return;
  const sentences = { forbidden: RESET_NOT_ALLOWED, failed: RESET_FAILED };
  const startAnew = (): void =>
    showReset(
      page,
      owner,
      GAME_STARTS_ANEW,
      { state: newGame(Date.now()), revision: 0, notice: null },
      false,
    );
  if (result.ok) {
    startAnew();
    return;
  }
  if (signedOut(result.failure) || forbidden(result.failure)) {
    refused(page, view, result.failure, sentences, "reset");
    return;
  }
  // The answer does not say whether the server moved the save: the save itself says it (D-661).
  const load = await page.client.loadSavedGame();
  if (page.places.gameOf(view) === null) return;
  if (load.ok && load.value === null) {
    startAnew();
    return;
  }
  view.rememberUnknownReset();
  const failure =
    !load.ok && signedOut(load.failure) ? load.failure : result.failure;
  refused(page, view, failure, sentences, "reset");
}

/**
 * The reset of a part: the next game is made here from the state just saved and saved at once with
 * the mark, so that the server puts the former game in the previous save (D-399). The server gets no
 * other request, and a failure of that save is retried like any save.
 */
function resetPart(
  page: GameActsPage,
  { owner, present }: HeldGame,
  scope: ResetScope,
): void {
  const { state, keptName, lost } = resetByScope(
    present.document.game,
    scope,
    Date.now(),
  );
  const loss = partResetLoss(lost);
  showReset(
    page,
    owner,
    partResetSentence(keptName),
    {
      state,
      revision: present.revision,
      notice: loss === null ? null : { role: "carried", sentences: [loss] },
      afterRefusedLoad: true,
    },
    true,
  );
}

/** „Zacznij od nowa” confirmed, with the scope the player asked for (D-402). */
export function resetGame(page: GameActsPage, scope: ResetScope): void {
  void (async () => {
    const held = await holdPresentGame(page, RESET_FAILED, "reset");
    if (held === null) return;
    if (isWholeScope(effectiveScope(scope))) await resetWhole(page, held);
    else resetPart(page, held, scope);
  })();
}

/**
 * The restore of the previous save over the game just saved: the game it opens to is saved at once
 * with the mark at the revision of that save, so that the server puts the former game in the
 * previous save (D-399). It takes a new moment of making, the moment of the restore (D-441). Where
 * the previous save gives no game, nothing changes and one sentence says why; no new game ever
 * stands in its place.
 */
async function restorePrevious(
  page: GameActsPage,
  { view, owner, present }: HeldGame,
): Promise<void> {
  const result = await page.client.loadPreviousSavedGame();
  if (page.places.gameOf(view) === null) return;
  if (!result.ok) {
    refused(
      page,
      view,
      result.failure,
      { forbidden: RESTORE_NOT_ALLOWED, failed: PREVIOUS_SAVE_NOT_FETCHED },
      "restore",
    );
    return;
  }
  if (result.value === null) {
    keepPresentGame(page.places, view, NO_PREVIOUS_SAVE, "restore");
    return;
  }
  const nowMs = Date.now();
  const opened = openedSave(result.value, nowMs);
  if (opened.kind === "discarded") {
    keepPresentGame(page.places, view, PREVIOUS_SAVE_UNREADABLE, "restore");
    return;
  }
  // Null after an error of the code, whose console line the page has written.
  const start = page.calls.startFrom(opened, present.revision, owner);
  if (start === null) {
    keepPresentGame(page.places, view, PREVIOUS_SAVE_NOT_LOADED, "restore");
    return;
  }
  showSwapped(
    page,
    owner,
    {
      ...start,
      state: withMadeMoment(start.state, nowMs),
      afterRefusedLoad: true,
    },
    true,
  );
}

/** „Przywróć poprzedni zapis” confirmed: the present game and the previous save change places. */
export function restoreGame(page: GameActsPage): void {
  void (async () => {
    const held = await holdPresentGame(page, PRESENT_GAME_NOT_SAVED, "restore");
    if (held !== null) await restorePrevious(page, held);
  })();
}
