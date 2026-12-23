// The reset of the previous save's game on the screen Programy (D-402, D-400, D-209, D-211, D-97) on
// jsdom through tests/view/page-document.mjs (D-264). The game view is built as the page builds it
// (tests/view/end-question.test.mjs does the same), with a client whose saves the case keeps, and the
// reset is driven through the buttons the player presses; the game state is read back from the
// document the view keeps (`keep`) and the saves from what the client was sent. The page's part of the
// reset runs through `startApp` with a client that holds every call until the case answers it. Every
// expected value is written out here. Real events, the look and the focus ring are the browser
// check's (D-88).
import { assert, inAct, press, settle, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";
import {
  GAME_STARTS_ANEW,
  RESET_FAILED,
  RESET_NOT_ALLOWED,
} from "../../dist/browser/view/previous-save-lines.js";

// --- the page on jsdom --------------------------------------------------------------------------

/** The real date the page's clock reads. */
const CLOCK_MS = 1_760_000_000_000;
const PROGRAMS = "#/programy";
const HEADQUARTERS = "#/";

/** A stand-in for `performance` that a case moves by hand (the page's React measures through it). */
const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/** Runs `body` on a window of its own with Node's mocked timers and the real date at `CLOCK_MS`. */
async function onPage(body) {
  await withPage(async ({ root }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const saved = Object.getOwnPropertyDescriptor(globalThis, "performance");
    Object.defineProperty(globalThis, "performance", {
      configurable: true,
      value: handClock(() => 0),
    });
    try {
      await body({ root });
    } finally {
      Object.defineProperty(globalThis, "performance", saved);
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

const all = (root) => [root, ...root.querySelectorAll("*")];
const pageDocument = () => globalThis.document;

/** The address of the page with a history of its own, as the page's tests build it. */
function fakeAddress(hash) {
  const listeners = new Set();
  const address = {
    entries: [hash],
    index: 0,
    hash: () => address.entries[address.index],
    go(next) {
      address.entries.splice(address.index + 1);
      address.entries.push(next);
      address.index += 1;
    },
    replace(next) {
      address.entries[address.index] = next;
    },
    reload() {},
    onChange(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    follow(next) {
      address.go(next);
      for (const listener of listeners) listener();
    },
  };
  return address;
}

/** A client whose `saveGame` answers at once and keeps what it was sent. */
function heldClient({ saveAnswer = { kind: "saved", revision: 2 } } = {}) {
  const saves = [];
  return {
    saves,
    client: {
      saveGame(submission) {
        saves.push(submission);
        return Promise.resolve(saveAnswer);
      },
    },
  };
}

/** The game of `state` built in the page as a reload at `hash` builds it. */
async function viewOf(
  state,
  client,
  { hash = PROGRAMS, allowed, onReset } = {},
) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const address = fakeAddress(hash);
  const signedOut = [];
  const view = await inAct(() =>
    createGameView({
      client,
      state,
      revision: 1,
      address,
      entry: "address",
      ...(allowed === undefined ? {} : { previousSaveAllowed: allowed }),
      ...(onReset === undefined ? {} : { onReset }),
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => signedOut.push("signed-out"),
    }),
  );
  pageDocument().body.append(view.element);
  return { view, address, signedOut };
}

/** The game state the view holds now, read from the document it keeps. */
const heldState = (view) => inAct(() => view.keep().document.game);
/** The lines next to the list's acts: each with its class and its text. */
const linesOf = (view) =>
  all(view.element)
    .filter(
      (element) =>
        element.parentElement?.classList.contains("program-actions") &&
        (element.classList.contains("form-note") ||
          element.classList.contains("form-warning")),
    )
    .map((element) => [element.className, element.textContent]);
/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === pageDocument().body) return true;
  }
  return false;
}

const failure = (status, code = null) => ({
  ok: false,
  failure: { kind: "refused", status, code, message: "Odmowa." },
});
const NO_CONNECTION = {
  ok: false,
  failure: { kind: "unreachable", reason: "network", message: "Brak sieci." },
};

/** The game of a new player with a second program, „Program 2”. */
const twoPrograms = () => createProgram(newGame()).state;

// --- the page's flag ------------------------------------------------------------------------------

// invariant: save-version
// Catches the page not giving the game the account's flag (the control then stands for every account,
// or for none), and a page that asks the server for the previous save at all: the flag comes from the
// account the server names, a missing flag counts as false, and nothing asks for the previous save
// (D-400, D-402).
test("the page gives the game the account's flag: the reset control stands only for a privileged account, and nothing asks for the previous save", async () => {
  // decision: D-400 "The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save, so the page shows no control for the privilege and sends no request for the previous save or the reset where the flag is false"
  for (const allowed of [true, false, undefined]) {
    await onPage(async () => {
      const page = await startedPage({ allowed });
      assert.equal(Boolean(pageButton(RESET_TEXT)), allowed === true);
      assert.deepEqual(page.log, ["currentAccount", "loadSavedGame"]);
    });
  }
});

// --- the reset of the game (D-402) ----------------------------------------------------------------

const RESET_TEXT = "Zacznij od nowa";
const WITHDRAW_TEXT = "Wróć";
const buttonOf = (view, text) =>
  all(view.element).find(
    (element) => element.localName === "button" && element.textContent === text,
  );
const resetButton = (view) => buttonOf(view, RESET_TEXT);
/** The window „Zacznij od nowa”, which the control opens; none stands at rest. */
const confirmation = (view) => view.element.querySelector(".start-anew");
/** A field of the window by its label, and its checkbox. */
const fieldOf = (view, label) =>
  [...confirmation(view).querySelectorAll("label")]
    .find((element) => element.textContent === label)
    .querySelector("input");
/** The confirm of the window: the same text as the control, found inside the window alone. */
const windowButton = (view, text) =>
  all(confirmation(view)).find(
    (element) => element.localName === "button" && element.textContent === text,
  );

// Catches the control on an account the page gives no privilege, or a game given no callback for a
// confirmed reset: the control then stands in the page of no one who may not reset (D-402).
test("the reset control stands only for a privileged account whose page gives the game a callback", async () => {
  // decision: D-402 "The click that opens the window changes nothing, with no field ticked the window cannot be confirmed, and an account without the privilege has no such control."
  // decision: D-400 "The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save, so the page shows no control for the privilege"
  const cases = [
    [undefined, undefined],
    [false, () => {}],
    [true, undefined],
  ];
  for (const [allowed, onReset] of cases) {
    await onPage(async () => {
      const held = heldClient();
      const { view } = await viewOf(twoPrograms(), held.client, {
        allowed,
        onReset,
      });
      assert.equal(resetButton(view), undefined);
      await inAct(() => view.dispose());
    });
  }
  await onPage(async () => {
    const held = heldClient();
    const { view } = await viewOf(twoPrograms(), held.client, {
      allowed: true,
      onReset: () => {},
    });
    assert.ok(
      resetButton(view),
      "the control stands for the privileged account",
    );
    await inAct(() => view.dispose());
  });
});

// Catches a click that resets, saves or changes the game before the player confirms (D-402): the
// click that opens the confirmation sends nothing and changes nothing.
test("the click that opens the confirmation sends nothing and changes nothing", async () => {
  // decision: D-402 "The click that opens the window changes nothing, with no field ticked the window cannot be confirmed, and an account without the privilege has no such control."
  await onPage(async () => {
    const held = heldClient();
    const resets = [];
    const { view } = await viewOf(twoPrograms(), held.client, {
      allowed: true,
      onReset: () => resets.push("reset"),
    });
    const before = await heldState(view);
    await press(resetButton(view));
    assert.ok(confirmation(view), "the confirmation stands");
    assert.deepEqual(resets, []);
    assert.deepEqual(held.saves, []);
    assert.deepEqual(await heldState(view), before);
    await inAct(() => view.dispose());
  });
});

// Catches a confirmation that does not say that an earlier previous save is replaced and that its
// programs can no longer be pulled, and a withdraw that changes anything (D-402).
test("the confirmation names the replacement of an earlier previous save, and withdrawing changes nothing", async () => {
  // decision: D-402 "The window says before the confirmation what vanishes, that the present game goes to the place of the previous save, from which it can be restored (D-544), and that a previous save already there is replaced."
  await onPage(async () => {
    const held = heldClient();
    const resets = [];
    const { view } = await viewOf(twoPrograms(), held.client, {
      allowed: true,
      onReset: () => resets.push("reset"),
    });
    const before = await heldState(view);
    await press(resetButton(view));
    const sentence = confirmation(view).textContent;
    assert.match(sentence, /poprzedniego zapisu/);
    assert.match(sentence, /zastąp/);
    assert.match(sentence, /przywrócić/);
    await press(buttonOf(view, WITHDRAW_TEXT));
    assert.equal(confirmation(view), null);
    assert.deepEqual(resets, []);
    assert.deepEqual(held.saves, []);
    assert.deepEqual(await heldState(view), before);
    await inAct(() => view.dispose());
  });
});

// Catches a confirmed reset that calls the page twice, a control that stays pressable while the page
// waits, a save sent before the page's act, and a failure that does not return the control to rest
// with its sentence (D-402, D-44).
test("a confirmed reset calls the page once, waits for its answer, and a failure returns the control to rest with its sentence", async () => {
  // decision: D-402 "After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so."
  // decision: D-44 "A control awaiting a server response is disabled with text in `text-disabled`"
  await onPage(async () => {
    const held = heldClient();
    const resets = [];
    const { view } = await viewOf(twoPrograms(), held.client, {
      allowed: true,
      onReset: () => resets.push("reset"),
    });
    await press(resetButton(view));
    await inAct(() => fieldOf(view, "Wszystko").click());
    await press(windowButton(view, RESET_TEXT));
    assert.deepEqual(resets, ["reset"]);
    assert.equal(confirmation(view), null);
    assert.equal(resetButton(view).disabled, true);
    await press(resetButton(view));
    assert.deepEqual(resets, ["reset"]);
    assert.deepEqual(held.saves, []);
    await inAct(() =>
      view.setReset({ waiting: false, sentence: RESET_FAILED }),
    );
    assert.equal(resetButton(view).disabled, false);
    assert.deepEqual(linesOf(view), [["form-warning", RESET_FAILED]]);
    await inAct(() => view.setReset({ waiting: false, sentence: null }));
    assert.deepEqual(linesOf(view), []);
    await inAct(() => view.dispose());
  });
});

// Catches a confirmation that stays open when the player leaves Programy, and a game that asks the
// server for the reset itself: the client given has no reset method, so a call of one would throw.
test("leaving Programy closes the confirmation, and the game asks the server for no reset", async () => {
  await onPage(async () => {
    const held = heldClient();
    const resets = [];
    const { view, address } = await viewOf(twoPrograms(), held.client, {
      allowed: true,
      onReset: () => resets.push("reset"),
    });
    await press(resetButton(view));
    assert.ok(confirmation(view), "the confirmation stands");
    await inAct(() => address.follow(HEADQUARTERS));
    await inAct(() => address.follow(PROGRAMS));
    assert.equal(confirmation(view), null);
    assert.ok(resetButton(view));
    assert.deepEqual(resets, []);
    assert.deepEqual(held.saves, []);
    await inAct(() => view.dispose());
  });
});

// Catches a window that hands the page the whole game when two fields are ticked, or one that calls the
// page twice; the scope is the ticked fields, as the window shows them (D-402).
test("„Mapy” and „Skrzynka” ticked and confirmed call the page once with that scope", async () => {
  // decision: D-402 "An account with the previous-save privilege has on the screen Programy the control „Zacznij od nowa”, which opens a window with the fields „Postacie”, „Skrzynka”, „Mapy”, „Odkrycia” and „Programy” and the shortcut „Wszystko”"
  await onPage(async () => {
    const held = heldClient();
    const resets = [];
    const { view } = await viewOf(twoPrograms(), held.client, {
      allowed: true,
      onReset: (scope) => resets.push(scope),
    });
    await press(resetButton(view));
    await inAct(() => fieldOf(view, "Mapy").click());
    await inAct(() => fieldOf(view, "Skrzynka").click());
    await press(windowButton(view, RESET_TEXT));
    assert.deepEqual(resets, [
      {
        characters: false,
        chest: true,
        maps: true,
        discoveries: false,
        programs: false,
      },
    ]);
    await inAct(() => view.dispose());
  });
});

// --- the page's reset (D-402, D-209, D-211, D-97) -------------------------------------------------

const RESET_OK = { ok: true, value: null };
const FORBIDDEN = failure(403, "previous-save-forbidden");
const SERVER_ERROR = failure(500);
const NO_SESSION = failure(401, "unauthenticated");
const EXPIRED_SENTENCE =
  "Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.";

/**
 * The page started through `startApp` with a client that holds every call until the case answers
 * it, signed in as an account with (or without) the privilege and showing Programy with the game of
 * `state`, loaded at `revision`. `log` is every call in the order it was made.
 */
async function startedPage(options = {}) {
  // An `allowed` the case gives as undefined stays undefined: the account answer then has no flag.
  const { allowed, state, revision } = {
    allowed: true,
    state: twoPrograms(),
    revision: 3,
    ...options,
  };
  const { startApp } = await import("../../dist/browser/view/app.js");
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
    currentAccount: hold("currentAccount"),
    loadSavedGame: hold("loadSavedGame"),
    resetSavedGame: hold("resetSavedGame"),
    saveGame: hold("saveGame"),
    logout: hold("logout"),
    reportBrowserFailure: () => Promise.resolve({ ok: true, value: null }),
  };
  const page = {
    log,
    named: (name) => calls.filter((entry) => entry.name === name),
    async answer(name, result) {
      const index = calls.findIndex((entry) => entry.name === name);
      assert.notEqual(index, -1, `no ${name} call is waiting`);
      const [entry] = calls.splice(index, 1);
      entry.resolve(result);
      await settle();
    },
  };
  await inAct(() =>
    startApp(pageDocument().body, client, fakeAddress(PROGRAMS)),
  );
  await settle();
  await page.answer("currentAccount", {
    ok: true,
    value: {
      id: "a1",
      email: "ala@example.test",
      emailConfirmed: true,
      ...(allowed === undefined ? {} : { previousSaveAllowed: allowed }),
    },
  });
  await page.answer("loadSavedGame", {
    ok: true,
    value: { ...savedGame(withSaveTime(state, CLOCK_MS)), revision },
  });
  return page;
}

const pageButton = (text) =>
  all(pageDocument().body).find(
    (element) => element.localName === "button" && element.textContent === text,
  );
const programNames = () =>
  [...pageDocument().body.querySelectorAll(".program-list-item")].map(
    (element) => element.textContent,
  );
const resetLines = () =>
  [
    ...pageDocument().body.querySelectorAll(".program-actions .form-warning"),
  ].map((element) => element.textContent);
const pageNotices = () =>
  [...pageDocument().body.querySelectorAll(".confirmation-notice")].map(
    (element) => [element.className, element.textContent],
  );
const bodyText = () => pageDocument().body.textContent;

/** The player opens the window, ticks „Wszystko” and confirms it. */
async function confirmReset() {
  await press(pageButton(RESET_TEXT));
  const window = pageDocument().body.querySelector(".start-anew");
  const row = [...window.querySelectorAll("label")].find(
    (element) => element.textContent === "Wszystko",
  );
  await inAct(() => row.querySelector("input").click());
  await press(
    all(window).find(
      (element) =>
        element.localName === "button" && element.textContent === RESET_TEXT,
    ),
  );
}

/** Answers the oldest save waiting, the one of the present game in a reset, as saved. */
const savePresent = (page, revision = 4) =>
  page.answer("saveGame", { kind: "saved", revision });

// Catches a reset control, or a request for a reset, on the page of an account the server names
// without the privilege or with the flag missing (D-400), and a page that asks the server before the
// player confirms (D-402).
test("the page gives the reset control to a privileged account alone, and sends nothing for it before the confirmation", async () => {
  // decision: D-402 "The click that opens the window changes nothing, with no field ticked the window cannot be confirmed, and an account without the privilege has no such control."
  // decision: D-400 "The answers that carry the account — `GET /api/account`, the login and the registration — hold the flag as the boolean `previousSaveAllowed` and nothing of the previous save, so the page shows no control for the privilege and sends no request for the previous save or the reset where the flag is false"
  for (const allowed of [false, undefined]) {
    await onPage(async () => {
      const page = await startedPage({ allowed });
      assert.equal(pageButton(RESET_TEXT), undefined);
      assert.deepEqual(page.named("resetSavedGame"), []);
    });
  }
  await onPage(async () => {
    const page = await startedPage({ allowed: true });
    assert.ok(pageButton(RESET_TEXT), "the control stands");
    await press(pageButton(RESET_TEXT));
    await press(pageButton(WITHDRAW_TEXT));
    assert.deepEqual(page.log, ["currentAccount", "loadSavedGame"]);
  });
});

// Catches a reset asked of the server before the present game is saved (the previous save would not
// hold it), a reset sent more than once, and a "Wyloguj" that stays pressable while the act goes on
// (the logout would save and end the session).
test("a confirmed reset saves the present game, then asks for the reset, and „Wyloguj” cannot be pressed while it goes on", async () => {
  // decision: D-402 "After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so."
  // decision: D-402 "For „Wszystko” the page then sends `POST /api/saved-game-reset`"
  await onPage(async () => {
    const page = await startedPage();
    await confirmReset();
    assert.deepEqual(page.log, ["currentAccount", "loadSavedGame", "saveGame"]);
    assert.equal(pageButton(RESET_TEXT).disabled, true, "the control waits");
    await press(pageButton("Konto"));
    const logout = pageButton("Wyloguj");
    assert.equal(logout.disabled, true);
    assert.equal(logout.textContent, "Wyloguj");
    await press(logout);
    assert.deepEqual(page.named("logout"), []);
    assert.equal(page.named("saveGame").length, 1);
    await savePresent(page);
    assert.deepEqual(page.log.slice(3), ["resetSavedGame"]);
    assert.equal(pageButton(RESET_TEXT).disabled, true);
    assert.equal(pageButton("Wyloguj").disabled, true);
    // The failure gives „Wyloguj” back.
    await page.answer("resetSavedGame", SERVER_ERROR);
    assert.equal(pageButton("Wyloguj").disabled, false);
    assert.equal(pageButton(RESET_TEXT).disabled, false);
  });
});

// Catches a new game built on a revision other than 0, one saved at once, one that loads the server's
// save again, a missing sentence above it, and the game left on another screen (D-402, D-209).
test("on 204 the page builds a new game on revision 0 with the sentence above it, and sends no save at once", async () => {
  // decision: D-402 "On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once, with one sentence above it that the game starts anew and the previous game waits as the previous save"
  await onPage(async () => {
    const page = await startedPage();
    assert.deepEqual(programNames(), ["Program", "Program 2"]);
    await confirmReset();
    await savePresent(page);
    await page.answer("resetSavedGame", RESET_OK);
    assert.deepEqual(programNames(), ["Program"], "the game is a new one");
    assert.ok(shown(pageDocument().body.querySelector(".program-list-item")));
    const notices = pageNotices();
    assert.equal(notices.length, 1);
    assert.match(notices[0][0], /positive/);
    assert.equal(notices[0][1], GAME_STARTS_ANEW);
    assert.deepEqual(page.named("saveGame"), [], "no save at once");
    assert.equal(page.named("loadSavedGame").length, 0);
    // The first save of the new game is based on 0, as for an account with no save.
    await press(pageButton("Nowy program"));
    const saves = page.named("saveGame");
    assert.equal(saves.length, 1);
    assert.equal(saves[0].args[0].basedOn, 0);
    assert.equal(saves[0].args[0].game.programs.length, 2);
  });
});

const HELD_OUTCOMES = [
  {
    name: "a conflict",
    outcome: { kind: "conflict" },
    acted: (page) =>
      assert.equal(page.named("loadSavedGame").length, 1, "the server's save"),
  },
  {
    name: "a signed-out answer",
    outcome: { kind: "signed-out" },
    acted: () => assert.match(bodyText(), /Sesja wygasła/),
  },
];

// Catches a reset that goes on over a save of the old game that lost, and an outcome held during the
// act and then lost: the act ends and the outcome goes its usual way (D-402, D-209, D-211).
for (const held of HELD_OUTCOMES) {
  test(`${held.name} of a save on its way when the reset is confirmed ends the act, with no reset`, async () => {
    // decision: D-402 "After the confirmation the page saves the present game first, the game standing still from then on as D-207 gives, with the control disabled and „Wyloguj” not pressable, and where that save does not succeed, nothing is reset, the game goes on and one sentence says so."
    await onPage(async () => {
      const page = await startedPage();
      await press(pageButton("Nowy program"));
      await confirmReset();
      await page.answer("saveGame", held.outcome);
      assert.deepEqual(page.named("resetSavedGame"), []);
      assert.deepEqual(page.named("saveGame"), []);
      held.acted(page);
    });
  });
}

const FAILED_RESETS = [
  {
    name: "403 previous-save-forbidden",
    answer: FORBIDDEN,
    line: RESET_NOT_ALLOWED,
  },
  { name: "another refusal", answer: SERVER_ERROR, line: RESET_FAILED },
  { name: "no connection", answer: NO_CONNECTION, line: RESET_FAILED },
];

// Catches a failed reset that drops the game, leaves the control waiting or the saving stopped, or
// shows no sentence, or the wrong one for a 403 (D-402, D-400).
for (const { name, answer, line } of FAILED_RESETS) {
  test(`a reset answered with ${name} shows its one sentence, and the game stays, saving on, with the control at rest`, async () => {
    await onPage(async () => {
      const page = await startedPage();
      await confirmReset();
      await savePresent(page);
      await page.answer("resetSavedGame", answer);
      assert.deepEqual(resetLines(), [line]);
      assert.deepEqual(programNames(), ["Program", "Program 2"]);
      assert.equal(pageButton(RESET_TEXT).disabled, false);
      assert.deepEqual(pageNotices(), []);
      assert.equal(page.named("loadSavedGame").length, 0);
      await press(pageButton("Nowy program"));
      const saves = page.named("saveGame");
      assert.equal(saves.length, 1, "the game goes on saving");
      assert.equal(saves[0].args[0].basedOn, 4);
    });
  });
}

// Catches a reset answered 401 that is not handled as a save with no session (D-211): the game goes,
// the forms stand with the sentence, and the state is kept for the same account.
test("a reset answered with no session shows the forms with the expired sentence, as a save does", async () => {
  await onPage(async () => {
    const page = await startedPage();
    await confirmReset();
    await savePresent(page);
    await page.answer("resetSavedGame", NO_SESSION);
    assert.deepEqual(programNames(), []);
    assert.ok(bodyText().includes(EXPIRED_SENTENCE));
  });
});

// Catches a page that stops a reset while a logout waits, or lets the reset's late answer build a
// game over the forms the logout brought (D-402): the logout's own answer decides what stands.
test("a reset confirmed while a logout waits for the server is sent, and the logout's answer decides what the page shows", async () => {
  // decision: D-97 "A confirmed logout returns to the account forms and hides the game, while a failed server operation keeps the game with a warning instead of claiming that logout succeeded; logout disposes the mounted game's timers and owned events, and stale account responses cannot remount it"
  await onPage(async () => {
    const page = await startedPage();
    await press(pageButton("Konto"));
    await press(pageButton("Wyloguj"));
    await savePresent(page);
    await confirmReset();
    await savePresent(page, 5);
    assert.equal(page.named("resetSavedGame").length, 1, "the reset is sent");
    await page.answer("logout", { ok: true, value: null });
    assert.deepEqual(programNames(), [], "the forms stand");
    await page.answer("resetSavedGame", RESET_OK);
    assert.deepEqual(programNames(), [], "the late answer builds no game");
    assert.deepEqual(pageNotices(), []);
  });
});

/** The text of the page with the menu „Konto” open, where the logout's sentence stands. */
async function textWithMenuOpen() {
  if (!pageButton("Wyloguj")) await press(pageButton("Konto"));
  return bodyText();
}

/** The player opens the menu and presses „Wyloguj”, which sends the logout's own save. */
async function pressLogout() {
  await press(pageButton("Konto"));
  await press(pageButton("Wyloguj"));
}

// Catches the uncertain end of a logout, answered after a reset built the new game, acting on the
// new game: its failure sentence on it (D-402, D-97).
test("a logout that fails after the reset built the new game leaves that game as it is", async () => {
  await onPage(async () => {
    const page = await startedPage();
    await pressLogout();
    await savePresent(page);
    assert.equal(page.named("logout").length, 1, "the logout is sent");
    await confirmReset();
    await savePresent(page, 5);
    await page.answer("resetSavedGame", RESET_OK);
    assert.deepEqual(programNames(), ["Program"], "the new game");
    await page.answer("logout", NO_CONNECTION);
    assert.deepEqual(programNames(), ["Program"]);
    assert.equal(page.named("loadSavedGame").length, 0, "no reload");
    assert.equal(pageNotices().length, 1, "the sentence of the reset stands");
    assert.ok(
      !(await textWithMenuOpen()).includes(NO_CONNECTION.failure.message),
      "no sentence of the old game's logout",
    );
  });
});

// Catches the reset's success leaving the sentence of an uncertain logout, or „Wyloguj” pressed out
// by it, on the new game that the other order built (D-402, D-97).
test("a reset that succeeds after a logout failed uncertainly builds the new game without that logout's sentence", async () => {
  await onPage(async () => {
    const page = await startedPage();
    await pressLogout();
    await savePresent(page);
    await confirmReset();
    await savePresent(page, 5);
    await page.answer("logout", NO_CONNECTION);
    assert.ok(
      (await textWithMenuOpen()).includes(NO_CONNECTION.failure.message),
      "precondition: the old game shows the uncertain end of its logout",
    );
    await page.answer("resetSavedGame", RESET_OK);
    assert.deepEqual(programNames(), ["Program"], "the new game");
    assert.ok(
      !(await textWithMenuOpen()).includes(NO_CONNECTION.failure.message),
    );
    assert.equal(pageButton("Wyloguj").disabled, false);
    assert.equal(page.named("loadSavedGame").length, 0);
    assert.equal(pageNotices().length, 1, "the sentence of the reset stands");
  });
});

// Catches a logout that the server ended, answered after a reset built the new game, left without
// effect: the session is over, so the forms stand, as when the logout answers first (D-97, D-402).
test("a logout that the server ended after the reset built the new game brings the forms", async () => {
  await onPage(async () => {
    const page = await startedPage();
    await pressLogout();
    await savePresent(page);
    await confirmReset();
    await savePresent(page, 5);
    await page.answer("resetSavedGame", RESET_OK);
    assert.deepEqual(programNames(), ["Program"], "the new game");
    await page.answer("logout", { ok: true, value: null });
    assert.deepEqual(programNames(), [], "the forms stand");
    assert.ok(pageButton("Zaloguj się"), "the login card");
  });
});

// Catches the outcome of the saver of the game a reset built, which comes while the old game's
// logout still waits, held until that logout answers and then lost with it: the new game's conflict
// would never reload it, and its missing session never show the forms. D-402 holds only the old
// game's outcomes, so the new game's act at once (D-209, D-211).
for (const held of HELD_OUTCOMES) {
  test(`${held.name} of the game a reset built acts at once, while the logout of the old game still waits`, async () => {
    // decision: D-402 "On 204 the page replaces the game with a new one built as for an account with no saved game state, revision 0 and no save sent at once"
    // decision: D-402 "An outcome of the saver of the game a reset built is not held for the logout of the old game, which may still wait for its answer."
    await onPage(async () => {
      const page = await startedPage();
      await pressLogout();
      await savePresent(page);
      await confirmReset();
      await savePresent(page, 5);
      assert.equal(
        page.named("logout").length,
        1,
        "precondition: the logout of the old game waits",
      );
      await page.answer("resetSavedGame", RESET_OK);
      assert.deepEqual(
        programNames(),
        ["Program"],
        "precondition: the new game stands",
      );
      await press(pageButton("Nowy program"));
      assert.equal(
        page.named("saveGame").length,
        1,
        "precondition: the new game saves",
      );

      await page.answer("saveGame", held.outcome);

      held.acted(page);
      assert.equal(
        page.named("logout").length,
        1,
        "the logout of the old game still waits",
      );
    });
  });
}
