// The focus the game view gives the container of a screen when the address opens that screen
// (D-47, D-281). The game view is built as the page builds it, with the real registry and the real
// entries, on jsdom through tests/view/page-document.mjs (D-264). jsdom counts every focused element
// as `:focus-visible` and ignores the option `focusVisible` of `focus()`, so these cases prove what
// the view asks of the platform, never the ring a browser draws: that the container of the screen
// draws a ring only where the control that held the focus showed one, and that the ring of a control
// the keyboard reached stays, is checked in the browser (D-88). The one `:focus-visible` rule of the
// stylesheet draws every ring, as the invariant browser-view-focus-outline holds, so a container
// whose focus the browser does not count as visible draws none.
import { assert, inAct, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";

/** The real date the page's clock reads; the game's clock never runs on. */
const CLOCK_MS = 1_760_000_000_000;

/** Runs `body` on a window of its own, with Node's mocked timers and the real date fixed. */
async function onPage(body) {
  await withPage(async ({ root }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    try {
      await body({ root });
    } finally {
      mock.timers.reset();
      date.mock.restore();
    }
  });
}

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
    reload: () => undefined,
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

/**
 * The game with the steps of the first visits of Siedziba and Postać counted as shown (D-482): the cases here are
 * about the focus of the screens, and a step standing over them would take the focus itself.
 */
function heldAsShown(state) {
  return {
    ...state,
    hints: { ...state.hints, shown: ["headquartersSteps", "characterSteps"] },
  };
}

/** The game of a team with one character, built in the page as a reload at `hash` builds it. */
async function viewAt(hash) {
  const { createGameView } =
    await import("../../dist/browser/view/game-view.js");
  const address = fakeAddress(hash);
  const view = await inAct(() =>
    createGameView({
      client: { saveGame: () => new Promise(() => undefined) },
      state: heldAsShown(createCharacter(newGame(), "Ala").state),
      revision: 1,
      address,
      entry: "address",
      onScreen: () => {},
      onConflict: () => {},
      onOutdated: () => {},
      onSignedOut: () => {},
    }),
  );
  pageDocument().body.append(view.element);
  return { view, address };
}

/**
 * Records each call of `focus()` of an element of the page, with the element and the options given,
 * and still moves the focus as jsdom does.
 */
function recordFocus() {
  const proto = globalThis.window.HTMLElement.prototype;
  const own = proto.focus;
  const calls = [];
  proto.focus = function focus(options) {
    calls.push({ element: this, options });
    return own.call(this, options);
  };
  return {
    calls,
    stop: () => {
      proto.focus = own;
    },
  };
}

/** The last call of `focus()` that was made on `element`. */
function lastFocusOn(calls, element) {
  return calls.findLast((call) => call.element === element);
}

// Catches the container of a screen asking the focus with no word on its ring, which a browser
// counts as visible after a reload and draws round the whole screen.
test("the address opening a screen from the body focuses its container with no ring asked", async () => {
  await onPage(async () => {
    const { view, address } = await viewAt("#/");
    const record = recordFocus();
    try {
      assert.equal(pageDocument().activeElement, pageDocument().body);
      await inAct(() => address.follow("#/postac/1"));
      const host = view.element.querySelector(".character-screen-host");
      assert.equal(
        pageDocument().activeElement,
        host,
        "the screen has the focus",
      );
      assert.deepEqual(lastFocusOn(record.calls, host).options, {
        preventScroll: true,
        focusVisible: false,
      });
    } finally {
      record.stop();
    }
  });
});

// Catches the container taking the focus with no ring after a move from a control that shows its
// own ring, which is how the keyboard's move looks, and where the ring of the screen is wanted.
test("the address opening a screen from a control that shows its ring asks for the ring", async () => {
  await onPage(async () => {
    const { view, address } = await viewAt("#/");
    const record = recordFocus();
    try {
      const control = view.element.querySelector("button");
      control.focus();
      assert.ok(
        control.matches(":focus-visible"),
        "a precondition: a control with its ring",
      );
      await inAct(() => address.follow("#/postac/1"));
      const host = view.element.querySelector(".character-screen-host");
      assert.equal(
        pageDocument().activeElement,
        host,
        "the screen has the focus",
      );
      assert.deepEqual(lastFocusOn(record.calls, host).options, {
        preventScroll: true,
        focusVisible: true,
      });
    } finally {
      record.stop();
    }
  });
});
