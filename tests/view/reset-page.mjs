// The page on jsdom started through `startApp` with a client that holds every call until the case
// answers it, and the acts of a player on its screen Programy: the shared part of the cases of the
// reset of the game.
import { assert, inAct, press, settle, withPage } from "./page-document.mjs";
import { mock } from "node:test";
import { newGame, withSaveTime } from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { savedGame } from "../../dist/browser/sim/saved-game.js";

/** The real date the page's clock reads. */
export const CLOCK_MS = 1_760_000_000_000;
export const PROGRAMS = "#/programy";
export const HEADQUARTERS = "#/";

/** A stand-in for `performance` that a case moves by hand (the page's React measures through it). */
export const handClock = (now) => ({
  now,
  measure: () => undefined,
  clearMeasures: () => undefined,
});

/** Runs `body` on a window of its own with Node's mocked timers and the real date at `CLOCK_MS`. */
export async function onPage(body) {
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

export const all = (root) => [root, ...root.querySelectorAll("*")];
export const pageDocument = () => globalThis.document;

/** The address of the page with a history of its own, as the page's tests build it. */
export function fakeAddress(hash) {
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

export const failure = (status, code = null) => ({
  ok: false,
  failure: { kind: "refused", status, code, message: "Odmowa." },
});
export const NO_CONNECTION = {
  ok: false,
  failure: { kind: "unreachable", reason: "network", message: "Brak sieci." },
};

/** The game of a new player with a second program, „Program 2”. */
export const twoPrograms = () => createProgram(newGame()).state;
export function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === pageDocument().body) return true;
  }
  return false;
}
export const RESET_TEXT = "Zacznij od nowa";
export const WITHDRAW_TEXT = "Wróć";
export const RESET_OK = { ok: true, value: null };
export const FORBIDDEN = failure(403, "previous-save-forbidden");
export const SERVER_ERROR = failure(500);
export const NO_SESSION = failure(401, "unauthenticated");
export const EXPIRED_SENTENCE =
  "Sesja wygasła. Zaloguj się ponownie, aby zapisać postęp.";

/**
 * The page started through `startApp` with a client that holds every call until the case answers
 * it, signed in as an account with (or without) the privilege and showing Programy with the game of
 * `state`, loaded at `revision`. `log` is every call in the order it was made.
 */
export async function startedPage(options = {}) {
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
    loadPreviousSavedGame: hold("loadPreviousSavedGame"),
    saveGame: hold("saveGame"),
    logout: hold("logout"),
    login: hold("login"),
    reportBrowserFailure: () => Promise.resolve({ ok: true, value: null }),
  };
  const address = fakeAddress(PROGRAMS);
  const page = {
    address,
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
  await inAct(() => startApp(pageDocument().body, client, address));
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

export const pageButton = (text) =>
  all(pageDocument().body).find(
    (element) => element.localName === "button" && element.textContent === text,
  );
export const programNames = () =>
  [...pageDocument().body.querySelectorAll(".program-list-item")].map(
    (element) => element.textContent,
  );
export const resetLines = () =>
  [
    ...pageDocument().body.querySelectorAll(".program-actions .form-warning"),
  ].map((element) => element.textContent);
export const pageNotices = () =>
  [...pageDocument().body.querySelectorAll(".confirmation-notice")].map(
    (element) => [element.className, element.textContent],
  );
export const bodyText = () => pageDocument().body.textContent;

/** The server's answer to a load: the save of `twoPrograms` at `revision`, or none for null. */
export const loaded = (revision) => ({
  ok: true,
  value:
    revision === null
      ? null
      : { ...savedGame(withSaveTime(twoPrograms(), CLOCK_MS)), revision },
});

/** The player opens the window, ticks „Wszystko” and confirms it. */
export async function confirmReset() {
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
export const savePresent = (page, revision = 4) =>
  page.answer("saveGame", { kind: "saved", revision });
