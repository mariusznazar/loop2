// The page marks the first save after a refused load (D-206, D-204, D-211) on jsdom through
// tests/view/page-document.mjs (D-264): the page is started through `startApp` with a client whose
// calls the case answers when it chooses, as tests/view/owner-panel.test.mjs does. The case reads
// what the page sends — the mark beside the three fields, or none — and never the look of the page.
// The loader's refusal of each saved document is checked first with the product's own loader, so a
// case that expects a refusal stands on one.
import {
  assert,
  fire,
  inAct,
  press,
  settle,
  typeInto,
  withPage,
} from "./page-document.mjs";
import { mock, test } from "node:test";
import {
  createCharacter,
  newGame,
  withSaveTime,
} from "../../dist/browser/sim/game.js";
import {
  loadSavedGame,
  SAVED_GAME_VERSION,
  savedGame,
} from "../../dist/browser/sim/saved-game.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

// Each case has a time limit of its own, so that a call the product does not make fails the case
// instead of waiting for the test runner's default.
const CASE_LIMIT_MS = 15_000;
const bounded = (name, body) => test(name, { timeout: CASE_LIMIT_MS }, body);

const pageDocument = () => globalThis.document;
const all = (root, selector) => [...root.querySelectorAll(selector)];
const buttonNamed = (root, text) =>
  all(root, "button").find((button) => button.textContent === text);

const ACCOUNT = {
  id: "a3",
  email: "ala@example.test",
  emailConfirmed: true,
  previousSaveAllowed: false,
  role: "player",
};
const FAILED = {
  kind: "failed",
  failure: {
    kind: "unreachable",
    reason: "network",
    message: "Brak połączenia z serwerem. Spróbuj ponownie.",
  },
};
const CONFLICT = { kind: "conflict" };
const SIGNED_OUT = { kind: "signed-out" };

/** The moment every saved document here holds as its save time (D-248). */
const SAVE_MS = 1_000_000;

/** A saved document of this version whose team names an archetype the data lacks. */
function absentArchetypeDocument() {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  const document = { ...savedGame(withSaveTime(state, SAVE_MS)), revision: 4 };
  document.game.team.characters[0].archetypeId = "no-such-archetype";
  return document;
}

/** The three documents a refused load meets, each checked by the product's loader first. */
const REFUSED = {
  version: { version: SAVED_GAME_VERSION - 1, revision: 4, game: {} },
  archetype: absentArchetypeDocument(),
  shape: { version: SAVED_GAME_VERSION, revision: 4, game: {} },
};
assert.equal(loadSavedGame(REFUSED.version).reason, "version");
assert.equal(loadSavedGame(REFUSED.archetype).reason, "archetype");
assert.equal(loadSavedGame(REFUSED.shape).reason, "shape");

/** A saved document the loader reads, so that the load succeeds. */
const LOADED = {
  ...savedGame(withSaveTime(newGame(), SAVE_MS)),
  revision: 4,
};
assert.equal(loadSavedGame(LOADED).ok, true);

/**
 * The page started through `startApp` at `#/`, with a client that holds every call until the case
 * answers it. `named` gives the calls of one method in the order they were made.
 */
async function startedPage() {
  globalThis.history.replaceState(null, "", "#/");
  const { startApp } = await import("../../dist/browser/view/app.js");
  const { browserAddress } =
    await import("../../dist/browser/view/email-confirmation.js");
  const calls = [];
  // Every call the page made, answered or not, in the order it made them.
  const log = [];
  const hold =
    (name) =>
    (...args) =>
      new Promise((resolve) => {
        log.push({ name, args });
        calls.push({ name, args, resolve });
      });
  const client = {
    currentAccount: hold("currentAccount"),
    login: hold("login"),
    loadSavedGame: hold("loadSavedGame"),
    loadPreviousSavedGame: hold("loadPreviousSavedGame"),
    listAccounts: hold("listAccounts"),
    saveGame: hold("saveGame"),
    logout: hold("logout"),
    reportBrowserFailure: () => Promise.resolve({ ok: true, value: null }),
  };
  await inAct(() => startApp(pageDocument().body, client, browserAddress()));
  await settle();
  return {
    named: (name) => log.filter((entry) => entry.name === name),
    async answer(name, result) {
      const index = calls.findIndex((entry) => entry.name === name);
      assert.notEqual(index, -1, `no ${name} call is waiting`);
      const [entry] = calls.splice(index, 1);
      entry.resolve(result);
      await settle();
    },
  };
}

/**
 * Runs a case on a window of its own, under Node's mocked intervals and timeouts, so that the
 * saver's retry waits for the case's tick and no real second passes.
 */
async function onPage(body) {
  await withPage(async () => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    try {
      await body();
    } finally {
      mock.timers.reset();
    }
  });
}

/** The page started and the load of `document` answered, so the game stands with its first save. */
async function startedWithLoad(document) {
  const page = await startedPage();
  await page.answer("currentAccount", { ok: true, value: ACCOUNT });
  await page.answer("loadSavedGame", { ok: true, value: document });
  return page;
}

/** Whether the save submitted at `index` carries the mark of the first save after a refused load. */
const marked = (page, index) =>
  page.named("saveGame")[index].args[0].afterRefusedLoad === true;

/** Types the account's address and password into the card and sends the form. */
async function signIn() {
  const [email, password] = all(pageDocument().body, "input");
  await typeInto(email, ACCOUNT.email);
  await typeInto(password, "test-password-1");
  await inAct(() => fire(pageDocument().body.querySelector("form"), "submit"));
}

// decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
for (const [reason, document] of Object.entries(REFUSED)) {
  bounded(
    `a save sent at once after a load refused as ${reason} carries the mark`,
    async () => {
      await onPage(async () => {
        const page = await startedWithLoad(document);
        assert.equal(
          page.named("saveGame").length,
          1,
          "the game saves at once after the refused load",
        );
        assert.equal(marked(page, 0), true, "the save carries the mark");
        assert.equal(
          page.named("saveGame")[0].args[0].basedOn,
          4,
          "the save is based on the revision the refused save had",
        );
      });
    },
  );
}

// decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
bounded("the retry after a failed save carries the mark too", async () => {
  await onPage(async () => {
    const page = await startedWithLoad(REFUSED.version);
    await page.answer("saveGame", FAILED);
    mock.timers.tick(5_000);
    await settle();
    assert.equal(page.named("saveGame").length, 2, "the retry is sent");
    assert.equal(marked(page, 1), true, "the retry carries the mark");
  });
});

// decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
bounded(
  "a save after a conflict, loaded refused, carries the mark",
  async () => {
    await onPage(async () => {
      const page = await startedWithLoad(REFUSED.version);
      await page.answer("saveGame", CONFLICT);
      assert.equal(
        page.named("loadSavedGame").length,
        2,
        "the page loads the server's save after the conflict",
      );
      await page.answer("loadSavedGame", {
        ok: true,
        value: REFUSED.archetype,
      });
      const saves = page.named("saveGame");
      assert.equal(saves.length, 2, "the save at once after that load");
      assert.equal(marked(page, 1), true, "that save carries the mark");
    });
  },
);

// decision: D-211 "After a sign-in to the same account the game sends that state and goes on from it, a manual map run in it coming back as D-96 and D-212 give"
// decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
bounded(
  "the kept state after a 401 is sent with the mark after a sign-in to the same account",
  async () => {
    await onPage(async () => {
      const page = await startedWithLoad(REFUSED.shape);
      await page.answer("saveGame", SIGNED_OUT);
      assert.equal(page.named("saveGame").length, 1, "no save is stored yet");
      await signIn();
      await page.answer("login", { ok: true, value: ACCOUNT });
      const saves = page.named("saveGame");
      assert.equal(saves.length, 2, "the kept state is sent after the sign-in");
      assert.equal(marked(page, 1), true, "the kept state carries the mark");
    });
  },
);

// decision: D-206 "The browser marks the first save after every refused load — of another version, of an archetype missing from the data or of a shape the game does not admit — whether the load read a saved game state the server sent or the unsaved game state kept in the page's memory (D-211), and the server knows that save by its mark, not by its version, reading nothing of the game."
bounded("the save after a load that succeeded carries no mark", async () => {
  await onPage(async () => {
    const page = await startedWithLoad(LOADED);
    assert.equal(
      page.named("saveGame").length,
      0,
      "a load that succeeded saves nothing at once",
    );
    await inAct(() => press(buttonNamed(pageDocument().body, "Konto")));
    await inAct(() => press(buttonNamed(pageDocument().body, "Wyloguj")));
    const saves = page.named("saveGame");
    assert.equal(saves.length, 1, "the save before the logout is sent");
    assert.equal(
      Object.hasOwn(saves[0].args[0], "afterRefusedLoad"),
      false,
      "the save carries no mark field",
    );
  });
});
