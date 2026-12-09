// The switch „Opisy” in the game view (D-486) on jsdom through tests/view/page-document.mjs (D-264):
// the game view is built as the page builds it, over the window's own lasting storage, and the window of
// a rule is opened on Programy by „+ reguła”, as the player opens it. What the cases hold is that the
// game gives both program panels the setting, so the switch stands on with nothing stored and reads
// off what an earlier page stored. The setting's refusals are its own test's
// (tests/view/descriptions-setting.test.mjs). Real events and the look are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";

const KEY = "loop2-descriptions-1";
const CLOCK_MS = 1_760_000_000_000;

/** The address of the page, standing on `hash`, with no history of its own. */
function fakeAddress(hash) {
  return {
    hash: () => hash,
    go() {},
    replace() {},
    reload() {},
    onChange: () => () => undefined,
  };
}

/**
 * Runs `body` on a window of its own with Node's mocked timers and a still clock, and with the window's
 * lasting storage holding `stored`, emptied after the case.
 */
async function onPage(stored, body) {
  await withPage(async ({ root }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const { localStorage } = globalThis.window;
    localStorage.clear();
    for (const [key, value] of Object.entries(stored))
      localStorage.setItem(key, value);
    try {
      await body(root);
    } finally {
      localStorage.clear();
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

/** The game of a new account with one character, built on Programy; saves are never answered. */
async function viewOnPrograms() {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const state = createCharacter(newGame(CLOCK_MS), "Ala").state;
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      accountId: "acct-1",
      state,
      revision: 1,
      address: fakeAddress("#/programy"),
      entry: "address",
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  globalThis.document.body.append(view.element);
  return view;
}

/** The window of a rule the player opens with „+ reguła” on Programy. */
async function openedWindow(element) {
  const add = [...element.querySelectorAll(".programs-screen button")].find(
    (button) => button.textContent === "+ reguła",
  );
  assert.ok(add !== undefined, "precondition: „+ reguła” stands on Programy");
  await press(add);
  const window = element.querySelector(".programs-screen .rule-panel");
  assert.ok(window !== null, "precondition: the window of the rule stands");
  return window;
}

const switchOf = (window) =>
  [...window.querySelectorAll(".rule-panel-top button")].find(
    (button) => button.textContent === "Opisy",
  ) ?? null;

// Breaks: a game view that gives its program panels no setting, so the player sees no switch and no
// description, which every test of the panel alone still passes.
test("in the game, the window of a rule holds „Opisy” pressed and a description in its cells, with nothing stored", async () => {
  // decision: D-486 "The window of a rule and the window of a rule group hold the switch „Opisy”, one setting for both windows, which is on by default and which the browser remembers across reloads of the page."
  await onPage({}, async () => {
    const view = await viewOnPrograms();
    try {
      const window = await openedWindow(view.element);
      assert.equal(switchOf(window)?.getAttribute("aria-pressed"), "true");
      assert.ok(
        window.querySelectorAll(".pick-cell-description").length > 0,
        "a cell shows its description",
      );
    } finally {
      await inAct(() => view.dispose());
    }
  });
});

// Breaks: a game view that opens the setting over no storage, or over another one than the window's,
// so the switch a player turned off stands on again after a reload of the page.
test("in the game, the switch stands off and the cells show no description where the browser stored it off", async () => {
  // decision: D-486 "The window of a rule and the window of a rule group hold the switch „Opisy”, one setting for both windows, which is on by default and which the browser remembers across reloads of the page."
  await onPage({ [KEY]: "off" }, async () => {
    const view = await viewOnPrograms();
    try {
      const window = await openedWindow(view.element);
      assert.equal(switchOf(window)?.getAttribute("aria-pressed"), "false");
      assert.equal(window.querySelectorAll(".pick-cell-description").length, 0);
    } finally {
      await inAct(() => view.dispose());
    }
  });
});
