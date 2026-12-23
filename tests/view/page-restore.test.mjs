// The page's act of a restore (D-544, D-204, D-207) on jsdom through tests/view/page-document.mjs
// (D-264). No control of a screen calls it here, so a case calls the act itself on the places of the
// page and a game view built as the page builds it; the step that builds the next game stands here
// for the page's own, with the same revision, mark and save at once, while the opening of the save
// into a game is the page's own `startFrom`. The client holds every request until the case answers it.
import { assert, inAct, press, settle, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import {
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { startFrom } from "../../dist/browser/view/app.js";
import { createGameView } from "../../dist/browser/view/game-view.js";
import { whenNotBusy } from "../../dist/browser/view/page-game-acts.js";
import { createPagePlaces } from "../../dist/browser/view/page-places.js";
import { restoreGame } from "../../dist/browser/view/page-swap-acts.js";
import { DOCUMENT_OF_24 } from "../sim/carried-documents.mjs";

/** The real date the page's clock reads. */
const CLOCK_MS = 1_760_000_000_000;
/** The moment the games of the cases were made. */
const MADE_MS = CLOCK_MS - 86_400_000;

const NEW_VERSION =
  "Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.";
const NO_PREVIOUS =
  "Nie ma poprzedniego zapisu do przywrócenia. Gra zostaje bez zmian.";
const UNREADABLE =
  "Ta wersja gry nie umie wczytać poprzedniego zapisu. Gra zostaje bez zmian.";
const NOT_LOADED =
  "Nie udało się wczytać poprzedniego zapisu. Gra zostaje bez zmian.";
const NOT_SAVED =
  "Nie udało się zapisać obecnej gry, więc poprzedni zapis nie wraca. Gra zostaje bez zmian.";
const NOT_FETCHED =
  "Nie udało się pobrać poprzedniego zapisu. Gra zostaje bez zmian.";
const NOT_ALLOWED =
  "To konto nie ma już uprawnienia do przywrócenia poprzedniego zapisu.";

/** The present game of the cases. */
const presentGame = () => createProgram(newGame(MADE_MS)).state;

/** The previous save of a game with the programs „Program”, „Program 2” and „Program 3”. */
const formerSave = () => {
  const former = createProgram(createProgram(newGame(MADE_MS)).state).state;
  return JSON.parse(
    JSON.stringify(savedGame(withSaveTime(former, CLOCK_MS - 60_000))),
  );
};

const pageDocument = () => globalThis.document;
const all = (root) => [root, ...root.querySelectorAll("*")];
const pageButton = (text) =>
  all(pageDocument().body).find(
    (element) => element.localName === "button" && element.textContent === text,
  );
const lines = () =>
  [
    ...pageDocument().body.querySelectorAll(".program-actions .form-warning"),
  ].map((element) => element.textContent);
const programNames = () =>
  [...pageDocument().body.querySelectorAll(".program-list-item")].map(
    (element) => element.textContent,
  );

const SAVED = { kind: "saved", revision: 4 };
const found = (document) => ({ ok: true, value: document });

/** The page standing on the present game, loaded at revision 3, on the screen Programy. */
async function onGame(body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    mock.method(Date, "now", () => CLOCK_MS);
    const calls = [];
    const log = [];
    const hold =
      (name) =>
      (...args) =>
        new Promise((resolve) => {
          log.push(name);
          calls.push({ name, args, resolve });
        });
    const client = {
      saveGame: hold("saveGame"),
      loadSavedGame: hold("loadSavedGame"),
      loadPreviousSavedGame: hold("loadPreviousSavedGame"),
    };
    const owner = {
      id: "a1",
      email: "ala@example.test",
      emailConfirmed: true,
      previousSaveAllowed: true,
    };
    const places = await inAct(() =>
      createPagePlaces({
        root: pageDocument().body,
        client,
        waiting: { kind: "asking", text: "" },
        onLogout: () => {},
        onRestoreHints: () => {},
        onRetry: () => {},
      }),
    );
    pageDocument().body.append(places.header, places.main);
    const memory = { pendingNotice: null, entry: "address" };
    const shows = [];
    const outcomes = [];

    function showGame(account, start, saveAtOnce) {
      shows.push({ start, saveAtOnce });
      places.change({
        kind: "checking",
        waiting: { kind: "asking", text: "" },
      });
      const view = createGameView({
        client,
        accountId: account.id,
        state: start.state,
        revision: start.revision,
        afterRefusedLoad: start.afterRefusedLoad === true,
        address: {
          hash: () => "#/programy",
          go() {},
          replace() {},
          reload() {},
          onChange: () => () => undefined,
        },
        entry: "address",
        onReset: () => {},
        // The restore's sentence stands beside its own control, which a game draws only with its act (D-544).
        onRestore: () => {},
        onScreen: () => {},
        onConflict: () =>
          whenNotBusy(places, view, () => outcomes.push("conflict")),
        onOutdated: () => {},
        onSignedOut: () =>
          whenNotBusy(places, view, () => outcomes.push("signed-out")),
      });
      places.change({
        kind: "game",
        view,
        account,
        place: null,
        notices: start.notice === null ? [] : [start.notice],
        message: null,
        logout: { kind: "idle", sentence: null },
        reset: { kind: "idle" },
      });
      if (saveAtOnce || start.notice !== null) view.saveNow();
    }

    const page = {
      places,
      memory,
      client,
      calls: {
        showGame,
        startFrom,
        expire: () => outcomes.push("expired"),
      },
    };
    const restore = async () => {
      await inAct(() => restoreGame(page));
      await settle();
    };
    const answer = async (name, result) => {
      const index = calls.findIndex((call) => call.name === name);
      assert.notEqual(index, -1, `no ${name} call is waiting`);
      const [call] = calls.splice(index, 1);
      await inAct(() => call.resolve(result));
      await settle();
    };
    try {
      const state = presentGame();
      await inAct(() =>
        showGame(owner, { state, revision: 3, notice: null }, false),
      );
      shows.length = 0;
      await body({
        places,
        log,
        shows,
        outcomes,
        restore,
        answer,
        args: (name) => calls.filter((call) => call.name === name).at(-1)?.args,
        /** Restores as far as the answer to the fetch of the previous save. */
        async fetched(result) {
          await restore();
          await answer("saveGame", SAVED);
          await answer("loadPreviousSavedGame", result);
        },
      });
    } finally {
      await inAct(() =>
        places.change({ kind: "checking", waiting: { kind: "stopped" } }),
      );
      mock.timers.reset();
      mock.restoreAll();
    }
  });
}

// Catches a restore that fetches before the present game is saved (the previous save would then be
// lost in the move), that saves the former game unmarked (the server would not put the present one
// away) or on another revision, a game that keeps the moment of making its document holds, and a
// keyboard left on the page.
test("a restore saves the present game, fetches the previous save and saves it marked, with a new moment of making, and shows it", async () => {
  // decision: D-544 "Every reset (D-402) puts the present game in the place of the previous save, so a restore takes the reset back."
  // decision: D-204 "The body of the first save after a refused load, after the carrying that follows one (D-206, D-213), after a restore (D-544) and after a reset of a part of the game (D-402) holds as well the field `afterRefusedLoad` with the value `true`"
  // decision: D-207 "It saves at once as well after the carrying of a saved game state (D-206, D-213), a restore (D-544) and a reset of a part of the game (D-402)."
  // decision: D-04 "A carried game (D-206) takes the moment of its carrying, and a restored game, whether carried or strictly loaded, the moment of its restore (D-544)."
  // decision: D-399 "An accepted save so marked — the first after a refused load, a carried game included (D-206, D-213), after a restore (D-544) or after a reset of a part of the game (D-402) — moves the stored saved game state into the previous save whatever the version of either, in the transaction that writes the save, the server knowing the save by its mark alone and reading nothing of the game."
  // decision: D-441 "The browser keeps the judging each character, program and map last had (D-440) in its lasting storage (`localStorage`), one value under a key of its own for each such triple, the key naming the version of the stored form, the signed-in account by its identifier, the game by the moment it was made, carried or restored (D-04), the character, the program and the map, and the value holding the kind of each of the twelve results, the equipment the judging took, and the content revision of the program (D-442) and the generation number of the character in the game state the judging read."
  await onGame(async (page) => {
    await page.restore();
    assert.deepEqual(page.log, ["saveGame"]);
    const [present] = page.args("saveGame");
    assert.equal(present.basedOn, 3);
    assert.equal("afterRefusedLoad" in present, false);
    assert.equal(present.game.madeAtMs, MADE_MS);

    await page.answer("saveGame", SAVED);
    assert.deepEqual(page.log, ["saveGame", "loadPreviousSavedGame"]);
    assert.equal(page.shows.length, 0, "nothing before the fetch is answered");
    await page.answer("loadPreviousSavedGame", found(formerSave()));

    assert.deepEqual(page.log, [
      "saveGame",
      "loadPreviousSavedGame",
      "saveGame",
    ]);
    const [former] = page.args("saveGame");
    assert.equal(former.basedOn, 4);
    assert.equal(former.afterRefusedLoad, true);
    assert.equal(former.game.madeAtMs, CLOCK_MS);
    assert.deepEqual(programNames(), ["Program", "Program 2", "Program 3"]);
    assert.deepEqual(page.places.shown().notices, []);
    assert.equal(
      pageDocument().activeElement.classList.contains("programs-screen"),
      true,
      "the keyboard goes on from the screen",
    );
  });
});

// Catches a restore that goes on at the revision of the save found instead of that of the save after
// it, a clock that runs meanwhile, and a mark that outlives the restored game's own save found on the
// server: the next save would put the restored game over the previous save.
test("a restore finds its game's own save on the server, before it and after it, and saves on with no mark", async () => {
  // decision: D-209 "Where the game does not know the outcome of a save it sent since the last revision it learned, because no answer came or the answer does not say what became of the save, it first fetches the server's saved game state, and when the save time of that state (D-248) is that of one of those saves, the state is its own save: the game takes over its revision and at once sends the current game state, with no sentence of another browser, nothing taken back and a map run going on, and the save found counts as accepted, also for the mark of D-204"
  await onGame(async (page) => {
    const own = async (sent, revision) => {
      await page.answer("saveGame", { kind: "conflict" });
      await page.answer(
        "loadSavedGame",
        found({ version: sent.version, revision, game: sent.game }),
      );
    };
    await page.restore();
    const [present] = page.args("saveGame");
    await page.answer("saveGame", { kind: "failed" });
    await page.restore();
    await own(present, 4);
    assert.equal(page.shows.length, 0, "the state goes again first");
    assert.equal(page.args("saveGame")[0].basedOn, 4);
    await page.answer("saveGame", { kind: "saved", revision: 5 });
    await page.answer("loadPreviousSavedGame", found(formerSave()));

    const [restored] = page.args("saveGame");
    assert.equal(restored.basedOn, 5);
    assert.equal(restored.afterRefusedLoad, true);
    await page.answer("saveGame", { kind: "failed" });
    mock.timers.tick(5_000);
    await settle();
    await own(restored, 6);
    const [next] = page.args("saveGame");
    assert.equal(next.basedOn, 6);
    assert.equal("afterRefusedLoad" in next, false);
    assert.deepEqual(page.outcomes, []);
  });
});

// Catches a carried previous save shown without its notice, or saved twice.
test("a restored previous save of an older version shows the notice of its carrying and is saved once", async () => {
  await onGame(async (page) => {
    await page.fetched(found(DOCUMENT_OF_24));
    assert.equal(page.log.filter((name) => name === "saveGame").length, 2);
    const [notice] = page.places.shown().notices;
    assert.equal(notice.sentences[0], NEW_VERSION);
    const [former] = page.args("saveGame");
    assert.equal(former.afterRefusedLoad, true);
    assert.equal(former.game.madeAtMs, CLOCK_MS);
  });
});

// Catches a restore that goes on where there is nothing to restore or it cannot be read, which would
// put a new game in the place of the standing one, and a game left standing still or with no sentence.
test("where the previous save gives no game, nothing changes, the game goes on and one sentence says which", async () => {
  // decision: D-544 "Where the first save does not succeed, there is no previous save, it cannot be fetched, or it is one that D-206 discards whole, nothing changes, the game goes on and one sentence says which it was, for the last that this version of the game cannot read it."
  const refused = (status, code) => ({
    ok: false,
    failure: { kind: "refused", status, code, message: "Odmowa." },
  });
  const cases = [
    ["none", found(null), NO_PREVIOUS],
    ["older than 24", found({ version: 23, game: {} }), UNREADABLE],
    [
      "above the current one",
      found({ version: SAVED_GAME_VERSION + 1, game: {} }),
      UNREADABLE,
    ],
    ["taken away", refused(403, "previous-save-forbidden"), NOT_ALLOWED],
    ["a failed fetch", refused(500, null), NOT_FETCHED],
  ];
  for (const [name, result, sentence] of cases) {
    await onGame(async (page) => {
      await page.fetched(result);
      assert.equal(page.shows.length, 0, name);
      assert.deepEqual(page.log, ["saveGame", "loadPreviousSavedGame"], name);
      assert.deepEqual(lines(), [sentence], name);
      assert.equal(page.places.shown().reset.kind, "idle", name);
      await press(pageButton("Nowy program"));
      const [next] = page.args("saveGame");
      assert.equal(next.basedOn, 4, name);
      assert.equal("afterRefusedLoad" in next, false, name);
    });
  }
});

// Catches an error of the code that takes the game off the page, sends a game, or writes no line.
test("an error of the code in the opening leaves the game standing, writes the line of a load failure and says so", async () => {
  // decision: D-544 "An error of the code while the previous save is opened leaves the present game standing too, sends nothing, writes the line of a load failure to the console and says that the previous save could not be loaded."
  await onGame(async (page) => {
    const errors = mock.method(console, "error", () => {});
    // A fault of the code inside the real load: a language function fails on the previous save.
    await page.restore();
    await page.answer("saveGame", SAVED);
    const ownKeys = Reflect.ownKeys;
    Reflect.ownKeys = (value) => {
      if (Object.hasOwn(value, "version") && Object.hasOwn(value, "game"))
        throw new TypeError("a fault of the code");
      return ownKeys(value);
    };
    try {
      await page.answer("loadPreviousSavedGame", found(formerSave()));
    } finally {
      Reflect.ownKeys = ownKeys;
    }
    assert.equal(page.shows.length, 0);
    assert.deepEqual(page.log, ["saveGame", "loadPreviousSavedGame"]);
    assert.deepEqual(lines(), [NOT_LOADED]);
    assert.deepEqual(
      errors.mock.calls.map((call) => call.arguments.join(" ")),
      [
        "saved-game-load kind=TypeError code=none place=view/app.startFrom accountId=a1",
      ],
    );
  });
});

// Catches a restore that goes on after the present game was not saved, which loses it.
test("a save of the present game that does not succeed fetches nothing", async () => {
  await onGame(async (page) => {
    await page.restore();
    await page.answer("saveGame", { kind: "failed" });
    assert.deepEqual(page.log, ["saveGame"]);
    assert.deepEqual(lines(), [NOT_SAVED]);
    assert.equal(page.shows.length, 0);
  });
});

// Catches an ended session during the fetch answered with a sentence, which leaves the game signed out.
test("a session ended at the fetch goes the way of a save with no session", async () => {
  await onGame(async (page) => {
    await page.fetched({
      ok: false,
      failure: { kind: "refused", status: 401, code: null, message: "" },
    });
    assert.deepEqual(page.outcomes, ["expired"]);
    assert.equal(page.shows.length, 0);
  });
});

// Catches a late answer that builds the restored game over whatever the page shows by then.
test("a previous save that arrives after the game left the page builds nothing", async () => {
  await onGame(async (page) => {
    await page.restore();
    await page.answer("saveGame", SAVED);
    await inAct(() =>
      page.places.change({ kind: "checking", waiting: { kind: "stopped" } }),
    );
    await page.answer("loadPreviousSavedGame", found(formerSave()));
    assert.equal(page.shows.length, 0);
    assert.deepEqual(page.log, ["saveGame", "loadPreviousSavedGame"]);
  });
});
