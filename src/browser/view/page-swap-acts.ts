import type { Account } from "../account-api.js";
import {
  effectiveScope,
  isWholeScope,
  resetByScope,
  type ResetScope,
} from "../sim/reset-scope.js";
import { newGame } from "../sim/game.js";
import type { GameView } from "./game-view.js";
import { signedOut, type GameActsPage } from "./page-game-acts.js";
import type { PagePlaces } from "./page-places.js";
import {
  GAME_STARTS_ANEW,
  partResetSentence,
  RESET_FAILED,
  RESET_NOT_ALLOWED,
} from "./previous-save-lines.js";
import type { KeptGame } from "./state-store.js";

/**
 * The acts of the start page that put another game in the place of the standing one: the reset of
 * the game, whole or in part (D-402). Each saves the present game first and holds it still until the
 * act ends (D-207), so that the previous save the server keeps holds the game as it stood. Like
 * `page-game-acts.ts` the functions receive the page as a parameter and import nothing of `app.ts`.
 */

/** The present game, saved and held still, with the state and revision the save was given. */
type HeldGame = {
  readonly view: GameView;
  readonly owner: Account;
  readonly present: KeptGame;
};

/**
 * The act ends and the standing game goes on: one sentence beside the control, and the outcome of
 * the saver held meanwhile is acted on (D-209, D-211).
 */
function keepPresentGame(
  places: PagePlaces,
  view: GameView,
  sentence: string,
): void {
  view.goOn();
  view.setReset({ waiting: false, sentence });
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
): Promise<HeldGame | null> {
  const { places } = page;
  const current = places.shown();
  if (current.kind !== "game" || current.reset.kind !== "idle") return null;
  const { view, account: owner } = current;
  if (current.logout.kind === "saving") {
    view.setReset({ waiting: false, sentence: failed });
    return null;
  }
  places.change({ ...current, reset: { kind: "waiting", held: null } });
  const save = await view.saveAndStandStill();
  // The game left the page meanwhile (a logout, a sign-in elsewhere): nothing here concerns it.
  if (places.gameOf(view) === null) return null;
  if (save.kind !== "saved") {
    keepPresentGame(places, view, failed);
    return null;
  }
  // The game stands still, so this is the state and the revision of the save.
  return { view, owner, present: view.keep() };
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
  page.memory.entry = "address";
  page.calls.showGame(owner, next, saveAtOnce);
}

/**
 * The reset of the whole game: the server moves the saved game state to the previous save, and on
 * 204 the page builds a new game on revision 0, saved only at the player's first act. No session
 * goes as for a save (D-211); a refusal of the privilege and any other failure each have a sentence.
 */
async function resetWhole(
  page: GameActsPage,
  { view, owner }: HeldGame,
): Promise<void> {
  const result = await page.client.resetSavedGame();
  if (page.places.gameOf(view) === null) return;
  if (result.ok) {
    showReset(
      page,
      owner,
      GAME_STARTS_ANEW,
      { state: newGame(Date.now()), revision: 0, notice: null },
      false,
    );
    return;
  }
  if (signedOut(result.failure)) {
    page.calls.expire();
    return;
  }
  const { failure } = result;
  const forbidden =
    failure.kind === "refused" &&
    failure.status === 403 &&
    failure.code === "previous-save-forbidden";
  keepPresentGame(
    page.places,
    view,
    forbidden ? RESET_NOT_ALLOWED : RESET_FAILED,
  );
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
  const { state, keptName } = resetByScope(
    present.document.game,
    scope,
    Date.now(),
  );
  showReset(
    page,
    owner,
    partResetSentence(keptName),
    {
      state,
      revision: present.revision,
      notice: null,
      afterRefusedLoad: true,
    },
    true,
  );
}

/** „Zacznij od zera” confirmed, with the scope the player asked for (D-402). */
export function resetGame(page: GameActsPage, scope: ResetScope): void {
  void (async () => {
    const held = await holdPresentGame(page, RESET_FAILED);
    if (held === null) return;
    if (isWholeScope(effectiveScope(scope))) await resetWhole(page, held);
    else resetPart(page, held, scope);
  })();
}
