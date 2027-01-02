// A save the server took whose answer never came to the browser, with the real server, cookies and
// requests: whose game stands on the server afterwards and what the player reads. The orders of the
// answers one by one stand in tests/view/own-save-page.test.mjs and tests/view/game-saver.test.mjs.
import assert from "node:assert/strict";
import { test } from "node:test";
import { gunzipSync } from "node:zlib";
import { SAVED_GAME_VERSION } from "../../dist/browser/sim/saved-game.js";
import { knownTeam } from "./known-game.mjs";
import { openGame, PASSWORD, withLocalGame } from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";

const EXPIRED = "Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.";
const OTHER_BROWSER =
  "Gra została zapisana w innej przeglądarce. Wczytano ten zapis.";
const RETRYING = "Nie udało się zapisać postępu. Gra spróbuje ponownie.";

const game = withLocalGame();

/** A game told from another by the name of its one program. */
function gameNamed(name) {
  const state = knownTeam();
  const [program] = state.programs;
  return { ...state, programs: [{ ...program, name }] };
}

/** The names of the programs a saved game state holds. */
const namesIn = (save) => save.game.programs.map(({ name }) => name);

/** The page of Programy, with what the player does and sees there. */
function programsPage(page) {
  const press = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const list = page.locator(".program-list-item").filter({ visible: true });
  const names = () => list.allTextContents();
  return {
    press,
    names,
    /** Waits until the list holds `count` programs and gives their names. */
    async shows(count) {
      await list.nth(count - 1).waitFor();
      return names();
    },
    /** Opens Programy from the menu, as after a sign-in, which opens Siedziba. */
    open: () => page.getByRole("link", { name: "Programy" }).click(),
    says: (sentence) => page.getByText(sentence).filter({ visible: true }),
    /** An act of the player that changes the list, saved by the server; gives what was sent. */
    async copySaved() {
      const answered = page.waitForResponse(
        (reply) => isSave(reply.request()) && reply.status() === 200,
      );
      await press("Kopiuj");
      return sentSave((await answered).request());
    },
    async signIn(email) {
      await page.getByLabel("Adres e-mail").fill(email);
      await page.getByLabel("Hasło").fill(PASSWORD);
      await page.locator("form button[type=submit]").click();
    },
  };
}

const isSave = (request) =>
  request.method() === "PUT" &&
  new URL(request.url()).pathname === "/api/saved-game";

/** The save a request holds, packed with gzip as the game sends it (D-207). */
const sentSave = (request) =>
  JSON.parse(gunzipSync(request.postDataBuffer()).toString("utf8"));

/**
 * Runs `act`, lets the server take the first save after it that `which` picks and loses the answer;
 * gives the status the browser never got. Every other save goes through.
 */
async function loseAnswerOf(page, act, which = () => true) {
  let taken;
  const lost = new Promise((resolve) => {
    taken = resolve;
  });
  let left = 1;
  await page.route("**/api/saved-game", async (route) => {
    const request = route.request();
    if (left === 0 || !isSave(request) || !which(sentSave(request))) {
      await route.continue();
      return;
    }
    left -= 1;
    const reply = await route.fetch();
    await route.abort();
    taken(reply.status());
  });
  await act();
  return lost;
}

/**
 * Opens the game of `player`, loses the answer of the save of one copied program, ends the session
 * and copies once more, so the page holds a save the server took and one act the server never saw.
 */
async function expiredAfterLostAnswer(page, player) {
  const programs = programsPage(page);
  await openGame(page, game.origin(), SCREENS.programs);
  const lost = await loseAnswerOf(page, () => programs.press("Kopiuj"));
  assert.equal(lost, 200, "the server took the save");
  await programs.shows(2);
  await player.endSession();
  await programs.press("Kopiuj");
  await programs.says(EXPIRED).waitFor();
  assert.equal(namesIn(await player.readSave()).length, 2);
  return programs;
}

// Catches the kept game of one account saved over the game of the next player at the same page.
test("after a lost answer and an expired session another account keeps its own game and sees it", async () => {
  // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
  // decision: D-211 "After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give; after a sign-in to another account the state is dropped and the game loads that account's saved game state."
  const first = await game.newPlayer();
  const second = await game.newPlayer();
  await first.putState(gameNamed("Gra pierwsza"));
  await second.putState(gameNamed("Gra druga"));
  const held = await second.readSave();
  await game.onPage({ layout: "computer", player: first }, async ({ page }) => {
    const programs = await expiredAfterLostAnswer(page, first);
    const left = await first.readSave();
    await programs.signIn(second.email);
    await programs.open();
    assert.deepEqual(await programs.shows(1), ["Gra druga"]);
    assert.deepEqual(await second.readSave(), held);

    // Any save the page still held for the first game would go before this one.
    const sent = await programs.copySaved();
    assert.equal(sent.basedOn, held.revision);
    const [name] = namesIn(await second.readSave());
    assert.equal(name, "Gra druga");
    assert.deepEqual(await first.readSave(), left);
  });
});

/**
 * Faults of the load, put into the page from outside for the one load of the kept game: each gives
 * the way the load then ends. `undo` takes the fault away before the server's save is loaded.
 */
const FAULTS = {
  "is carried in part": () => {
    const { ownKeys } = Reflect;
    Reflect.ownKeys = (value) => {
      const keys = ownKeys(value);
      if (!keys.includes("saveTimeMs")) return keys;
      Reflect.ownKeys = ownKeys;
      return [...keys, "unknown"];
    };
    globalThis.undoFault = () => {
      Reflect.ownKeys = ownKeys;
    };
  },
  "is refused whole": (version) => {
    const { isSafeInteger } = Number;
    Number.isSafeInteger = (value) => value !== version && isSafeInteger(value);
    globalThis.undoFault = () => {
      Number.isSafeInteger = isSafeInteger;
    };
  },
};

let alone;
for (const [ending, fault] of Object.entries(FAULTS))
  // Catches a new or a carried game that takes the whole save on the server for its own.
  test(`a kept game that ${ending} leaves the server's save standing, with the sentence of another browser`, async () => {
    // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
    // decision: D-211 "It is dropped as well when the kept state does not load whole, so that the new or the carried game takes no save on the server for its own and the server's saved game state wins."
    alone ??= await game.newPlayer();
    await alone.putState(gameNamed("Gra"));
    await game.onPage(
      { layout: "computer", player: alone },
      async ({ page }) => {
        const programs = await expiredAfterLostAnswer(page, alone);
        const held = await alone.readSave();
        await page.evaluate(fault, SAVED_GAME_VERSION);
        // The first save after the sign-in is that of the game the kept one gave.
        const marked = page.waitForRequest(isSave);
        await page.route("**/api/saved-game", async (route) => {
          await page.evaluate(() => globalThis.undoFault());
          await route.fallback();
        });
        await programs.signIn(alone.email);
        assert.equal(sentSave(await marked).afterRefusedLoad, true);
        await programs.says(OTHER_BROWSER).waitFor();
        await programs.open();
        assert.deepEqual(await programs.shows(2), namesIn(held));
        assert.deepEqual(await alone.readSave(), held);

        const sent = await programs.copySaved();
        assert.equal(sent.basedOn, held.revision, "nothing was written over");
        assert.equal(namesIn(await alone.readSave()).length, 3);
      },
    );
  });

// Catches the restored game taken back by its own save, which the page then calls another browser's.
test("a restored game whose first save lost its answer goes on, with no sentence of another browser", async () => {
  // decision: D-75 "Permanent tests in a real browser hold a chosen set of what the player meets: every screen opened and measured, a screen scrolled under its tabs, a rule dragged to another group, the focus after a change of the address, and a save whose answer was lost (D-209, D-211)."
  // decision: D-209 "Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser"
  const player = await game.newPlayer();
  game.operate("account-previous-save", "grant", player.email);
  await player.putState(gameNamed("Gra poprzednia"));
  await player.putState(gameNamed("Gra obecna"), { afterRefusedLoad: true });
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    const programs = programsPage(page);
    await openGame(page, game.origin(), SCREENS.programs);
    assert.deepEqual(await programs.names(), ["Gra obecna"]);
    await programs.press("Przywróć poprzedni zapis");
    const lost = await loseAnswerOf(
      page,
      () => programs.press("Przywróć"),
      ({ afterRefusedLoad }) => afterRefusedLoad === true,
    );
    assert.equal(lost, 200, "the server took the save of the restored game");
    await programs.says(RETRYING).waitFor();
    // The page tries again by itself; its line goes once a save is answered.
    await programs.says(RETRYING).waitFor({ state: "hidden" });
    const said = await programs.says(OTHER_BROWSER).count();
    assert.equal(said, 0, `the page says „${OTHER_BROWSER}”`);
    assert.deepEqual(await programs.names(), ["Gra poprzednia"]);
    assert.deepEqual(namesIn(await player.readSave()), ["Gra poprzednia"]);
    await programs.copySaved();
    const [name] = namesIn(await player.readSave());
    assert.equal(name, "Gra poprzednia");
  });
});
