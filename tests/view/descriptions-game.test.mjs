// The switch „Objaśnienia” in the game view (D-486) on jsdom through tests/view/page-document.mjs (D-264):
// the game view is built as the page builds it, over the window's own lasting storage, and the editing of
// a rule is opened on Programy by „+ reguła”, as the player opens it. What the cases hold is that the
// game gives both program panels the setting, so the switch stands in the header of the program on
// Programy and on the screen of a map run, on with nothing stored and off where an earlier page stored
// it off, and no editing of a rule holds one. The setting's refusals are its own test's
// (tests/view/descriptions-setting.test.mjs). Real events and the look are the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame, send } from "../../dist/browser/sim/game.js";
import { createProgram } from "../../dist/browser/sim/programs.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const KEY = "loop2-descriptions-1";
const CLOCK_MS = 1_760_000_000_000;
const SWITCH = "Objaśnienia";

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

/** The game of `state` built in the page at `hash`; saves are never answered. */
async function viewAt(state, hash) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      accountId: "acct-1",
      state,
      revision: 1,
      address: fakeAddress(hash),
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

/** The game of a new account with one character, built on Programy. */
function viewOnPrograms() {
  return viewAt(createCharacter(newGame(CLOCK_MS), "Ala").state, "#/programy");
}

/** The game of a new account with one character on a map run, built on the screen of that run. */
function viewOnRun() {
  const idle = createProgram(
    createCharacter(withEdgeSolved(newGame(CLOCK_MS)), "Ala").state,
  ).state;
  const running = send(
    idle,
    { mapId: "forest", characterId: 1, programId: 1 },
    CLOCK_MS,
  ).state;
  return viewAt(running, "#/postac/1/przejscie");
}

/** The editing of a rule the player opens with „+ reguła” on Programy. */
async function openedWindow(element) {
  const add = [...element.querySelectorAll(".programs-screen button")].find(
    (button) => button.textContent === "+ reguła",
  );
  assert.ok(add !== undefined, "precondition: „+ reguła” stands on Programy");
  await press(add);
  const window = element.querySelector(".programs-screen .rule-panel");
  assert.ok(window !== null, "precondition: the editing of the rule stands");
  return window;
}

/** The switches „Objaśnienia” of `root` that stand outside an editing of a rule. */
const headerSwitchesOf = (root) =>
  [...root.querySelectorAll("button")].filter(
    (button) =>
      button.textContent === SWITCH && button.closest(".rule-panel") === null,
  );

/** Whether any button of `window` is the switch „Objaśnienia” or the old „Opisy”. */
const windowHoldsSwitch = (window) =>
  [...window.querySelectorAll("button")].some((button) =>
    [SWITCH, "Opisy"].includes(button.textContent),
  );

// Breaks: a game view that gives its program panels no setting, so the player sees no switch and no
// description, which every test of the panel alone still passes; and a switch that stays in the window.
test("in the game, the header of Programy holds „Objaśnienia” pressed and a description in the cells of the editing of a rule, which holds no switch, with nothing stored", async () => {
  // decision: D-486 "The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page."
  await onPage({}, async () => {
    const view = await viewOnPrograms();
    try {
      const window = await openedWindow(view.element);
      const switches = headerSwitchesOf(view.element);
      assert.equal(switches.length, 1);
      assert.equal(switches[0].getAttribute("aria-pressed"), "true");
      assert.equal(windowHoldsSwitch(window), false);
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
  // decision: D-486 "The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page."
  await onPage({ [KEY]: "off" }, async () => {
    const view = await viewOnPrograms();
    try {
      const window = await openedWindow(view.element);
      const switches = headerSwitchesOf(view.element);
      assert.equal(switches.length, 1);
      assert.equal(switches[0].getAttribute("aria-pressed"), "false");
      assert.equal(window.querySelectorAll(".pick-cell-description").length, 0);
    } finally {
      await inAct(() => view.dispose());
    }
  });
});

// Breaks: a game view that gives the header of the screen of a map run no setting, or one of its own
// that is not the setting of Programy.
for (const [stored, pressed] of [
  [{}, "true"],
  [{ [KEY]: "off" }, "false"],
]) {
  test(`in the game, the header of the screen of a map run holds „Objaśnienia” ${pressed === "true" ? "pressed with nothing stored" : "not pressed where the browser stored it off"}`, async () => {
    // decision: D-486 "The header of the program, on the screen of a map run and on the screen Programy, holds the switch „Objaśnienia”, one setting for both screens, which is on by default and which the browser remembers across reloads of the page."
    await onPage(stored, async () => {
      const view = await viewOnRun();
      try {
        const run = view.element.querySelector(".run-screen");
        assert.ok(run !== null, "precondition: the screen of a map run stands");
        const switches = headerSwitchesOf(run);
        assert.equal(switches.length, 1);
        assert.equal(switches[0].getAttribute("aria-pressed"), pressed);
      } finally {
        await inAct(() => view.dispose());
      }
    });
  });
}
