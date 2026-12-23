// The page and the game's own save on the server (D-209, D-97, D-211): a save the server took whose
// answer was lost, and the refusal that follows. These tests run the page on jsdom through
// tests/view/page-document.mjs (D-264) with a client the case answers: they prove what the page
// keeps, sends and says, never what a browser draws (D-88). What the saver sends in each order of
// the answers stands in game-saver.test.mjs.
import { assert, press, settle } from "./page-document.mjs";
import {
  ACCOUNT,
  argsOf,
  buttonNamed,
  CLOCK_MS,
  CONFLICT,
  gameShown,
  heldClient,
  loggingOutPage,
  logoutOf,
  NO_CONNECTION,
  onPage,
  pageDocument,
  passing,
  saveLine,
  saveOf,
  shown,
  signIn,
  startPage,
  VERSION,
  waitingCalls,
} from "./page-setup.mjs";
import { mock, test } from "node:test";

const RETRYING = "Nie udało się zapisać postępu. Gra spróbuje ponownie.";
const LOGOUT_FAILED =
  "Nie udało się zapisać postępu. Spróbuj wylogować się ponownie.";
const FAILED = { kind: "failed", failure: NO_CONNECTION.failure };
const CONFLICTED = { kind: "conflict" };
const OTHER_ACCOUNT = {
  ok: true,
  value: { id: "b2", email: "ola@example.test", emailConfirmed: true },
};

/** The server's save at revision 5, whose game is the one `sent` carried. */
const taken = (sent) => ({
  ok: true,
  value: { version: sent.version, revision: 5, game: sent.game },
});

/**
 * The page on ALA's game, its map run going on at 4×, whose save the server took and whose answer
 * was lost; gives what that save carried. The clock is then a second on.
 */
async function lostAnswer(held) {
  await startPage(held);
  await held.answer("currentAccount", ACCOUNT);
  await held.answer("loadSavedGame", saveOf(passing(), 4));
  const root = pageDocument().body;
  await press(buttonNamed(root, "4×"));
  await settle();
  const [sent] = argsOf(held, "saveGame");
  await held.answer("saveGame", FAILED);
  Date.now.mock.mockImplementation(() => CLOCK_MS + 1_000);
  return sent;
}

// Catches the game taken off the page or its map run stopped at the refusal, and the sentence of
// another browser.
test("after a lost answer the refused retry leaves the game and its map run going, and says nothing of another browser", async () => {
  // decision: D-209 "Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const sent = await lostAnswer(held);
    await press(buttonNamed(root, "Wznów"));
    await settle();
    const [retry] = argsOf(held, "saveGame");
    assert.equal(retry.game.paused, false, "precondition: the map run goes on");
    await held.answer("saveGame", CONFLICTED);
    assert.deepEqual(waitingCalls(held), ["loadSavedGame"]);
    assert.equal(gameShown(root), true, "the game stays while the page asks");
    await held.answer("loadSavedGame", taken(sent));

    assert.equal(gameShown(root), true);
    assert.ok(shown(buttonNamed(root, "Pauza")), "the map run goes on");
    assert.equal(saveLine(root).textContent, RETRYING);
    const [next] = argsOf(held, "saveGame");
    assert.equal(next.basedOn, 5);
    assert.equal(next.game.paused, false);
    assert.equal(next.game.saveTimeMs, CLOCK_MS + 1_000);
    await held.answer("saveGame", { kind: "saved", revision: 6 });
    assert.equal(saveLine(root), null);
  });
});

// Catches a real save of another browser lost under a game that had a save without an answer.
test("another browser's save after a lost answer still takes the game's place, with its sentence", async () => {
  // decision: D-209 "The browser whose save it refuses so drops its unsaved game state, loads the server's saved game state — a manual map run that went on coming back paused (D-212) — shows „Gra została zapisana w innej przeglądarce. Wczytano ten zapis.” in `warning` on the header line of D-208 until its first successful save"
  await onPage(async ({ root }) => {
    const held = heldClient();
    await lostAnswer(held);
    mock.timers.tick(5_000);
    await settle();
    await held.answer("saveGame", CONFLICTED);
    const other = saveOf({ ...passing(), pace: 2 }, 6);
    await held.answer("loadSavedGame", other);
    assert.equal(gameShown(root), false);
    await held.answer("loadSavedGame", other);
    assert.ok(buttonNamed(root, "2×").classList.contains("selected"));
    assert.equal(saveLine(root).textContent, CONFLICT);
    assert.deepEqual(waitingCalls(held), []);
  });
});

// Catches a session ended after the comparison alone, with the state since the save found unsent.
test("„Wyloguj” after a lost answer ends the session only once the current state is saved, and not where the server's save cannot be fetched", async () => {
  // decision: D-97 "When the server refuses the save for another revision while it holds the game's own save (D-209), the game sends the current game state, and the outcome of that sending decides about the logout as above; a server's saved game state that cannot be fetched to compare, and an error of the code that takes in the answer, count as a save that fails for want of a connection too."
  await onPage(async ({ root }) => {
    const held = heldClient();
    await loggingOutPage(held);
    const [sent] = argsOf(held, "saveGame");
    await held.answer("saveGame", FAILED);
    assert.equal(saveLine(root).textContent, LOGOUT_FAILED);
    Date.now.mock.mockImplementation(() => CLOCK_MS + 1_000);

    await press(await logoutOf(root));
    await settle();
    await held.answer("saveGame", CONFLICTED);
    await held.answer("loadSavedGame", NO_CONNECTION);
    assert.deepEqual(waitingCalls(held), [], "no logout");
    assert.equal(gameShown(root), true);
    assert.equal(saveLine(root).textContent, LOGOUT_FAILED);

    await press(await logoutOf(root));
    await settle();
    await held.answer("saveGame", CONFLICTED);
    await held.answer("loadSavedGame", taken(sent));
    assert.deepEqual(waitingCalls(held), ["saveGame"], "the state first");
    assert.equal(argsOf(held, "saveGame")[0].basedOn, 5);
    await held.answer("saveGame", { kind: "saved", revision: 6 });
    assert.deepEqual(waitingCalls(held), ["logout"]);
    await held.answer("logout", { ok: true, value: null });
    assert.equal(gameShown(root), false);
  });
});

/** The page after a lost answer whose retry found no session. */
async function expiredAfterLostAnswer(held) {
  const sent = await lostAnswer(held);
  mock.timers.tick(5_000);
  await settle();
  await held.answer("saveGame", { kind: "signed-out" });
  return sent;
}

// invariant: expired-session-unsaved-progress
// D-203, D-211. Catches the memory of the saves without an answer lost with the session, which gives
// the kept progress up to the game's own older save.
test("after a session ended behind a lost answer, a sign-in to the same account finds the own save and saves the kept state", async () => {
  // decision: D-211 "The memory of the saves whose outcome the game does not know (D-209) stays and goes with that state: after a sign-in to the same account the game still finds its own save on the server, and after a sign-in to another account the memory is dropped."
  await onPage(async ({ root }) => {
    const held = heldClient();
    const sent = await expiredAfterLostAnswer(held);
    await signIn(held, ACCOUNT);
    assert.equal(argsOf(held, "saveGame")[0].basedOn, 4);
    await held.answer("saveGame", CONFLICTED);
    await held.answer("loadSavedGame", taken(sent));
    assert.equal(gameShown(root), true);
    const [next] = argsOf(held, "saveGame");
    assert.equal(next.basedOn, 5);
    assert.equal(next.game.pace, 4);
    await held.answer("saveGame", { kind: "saved", revision: 6 });
    assert.equal(saveLine(root), null);
  });
});

// Catches one account's memory carried into the game of another, or back.
test("a sign-in to another account behind a lost answer drops the memory: its refused save goes to the page with no comparison", async () => {
  // decision: D-211 "The memory of the saves whose outcome the game does not know (D-209) stays and goes with that state: after a sign-in to the same account the game still finds its own save on the server, and after a sign-in to another account the memory is dropped"
  await onPage(async ({ root }) => {
    const held = heldClient();
    const sent = await expiredAfterLostAnswer(held);
    await signIn(held, OTHER_ACCOUNT);
    await held.answer("loadSavedGame", saveOf(passing(), 4));
    await press(buttonNamed(root, "8×"));
    await settle();
    await held.answer("saveGame", CONFLICTED);
    assert.equal(gameShown(root), false, "the refusal is for another's save");
    await held.answer("loadSavedGame", taken(sent));
    assert.equal(saveLine(root).textContent, CONFLICT);
  });
});

/**
 * The faults that make the kept document not load whole. It lies in the page's memory, where no test
 * reaches it, so a language function reads it otherwise while the page loads it: an unknown key of
 * the game once, which the load refuses and the reader then carries, or a version that is no number,
 * which both refuse.
 */
const FAULTS = {
  carried() {
    let left = 1;
    const ownKeys = Reflect.ownKeys;
    return mock.method(Reflect, "ownKeys", (value) => {
      const keys = ownKeys(value);
      if (left === 0 || !keys.includes("saveTimeMs")) return keys;
      left -= 1;
      return [...keys, "unknown"];
    });
  },
  discarded() {
    const isSafeInteger = Number.isSafeInteger;
    return mock.method(
      Number,
      "isSafeInteger",
      (value) => value !== VERSION && isSafeInteger(value),
    );
  },
};

// Catches a carried or a new game that takes the whole save on the server for its own and writes
// over it.
test("a kept state that does not load whole takes no save for its own: the server's save wins", async () => {
  // decision: D-211 "It is dropped as well when the kept state does not load whole, so that the new or the carried game takes no save on the server for its own and the server's saved game state wins."
  for (const [name, fault] of Object.entries(FAULTS)) {
    await onPage(async ({ root }) => {
      const held = heldClient();
      const sent = await expiredAfterLostAnswer(held);
      const errors = mock.method(console, "error", () => {});
      const faulty = fault();
      try {
        await signIn(held, ACCOUNT);
      } finally {
        faulty.mock.restore();
        errors.mock.restore();
      }
      assert.equal(argsOf(held, "saveGame")[0].afterRefusedLoad, true, name);
      await held.answer("saveGame", CONFLICTED);
      assert.equal(gameShown(root), false, `${name}: no comparison`);
      await held.answer("loadSavedGame", taken(sent));
      assert.equal(saveLine(root).textContent, CONFLICT, name);
      assert.deepEqual(waitingCalls(held), [], `${name}: nothing written over`);
    });
  }
});
