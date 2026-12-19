// The windows brought back while the menu „Konto” stands open (D-528, D-285): the real menu bar inside the real places of
// the start page tells the game that stands whether its menu is open, so that the tracker of the hints, which holds a hint
// that begins to stand while the menu stands open (tests/view/tutorial-paths.test.mjs), hears of it. The page places and the
// menu bar are the real ones, on jsdom through tests/view/page-document.mjs (D-264); the game view is a stand-in that
// records what the page tells it. Where the window lies on a screen of 1280 × 720 or of 360 px is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createPagePlaces } from "../../dist/browser/view/page-places.js";

const ACCOUNT = { id: "a1", email: "ala@example.com", emailConfirmed: true };
const SILENT_CLIENT = {
  sendConfirmationMessage: () => new Promise(() => {}),
};
const PLACE = { screen: { kind: "headquarters" }, returnEntry: null };
const IDLE = { kind: "idle", sentence: null };

/** A game view that records each `accountMenu` the page told it. */
function viewOf(told) {
  const element = globalThis.document.createElement("div");
  return {
    element,
    saveLine: globalThis.document.createElement("div"),
    restoreHints: () => undefined,
    accountMenu: (open) => {
      told.push(open);
    },
    dispose: () => undefined,
  };
}

function gamePage(view) {
  return {
    kind: "game",
    view,
    account: ACCOUNT,
    place: PLACE,
    notices: [],
    message: null,
    logout: IDLE,
    reset: { kind: "idle" },
  };
}

async function withGame(body) {
  await withPage(async ({ root }) => {
    let places = null;
    await inAct(() => {
      places = createPagePlaces({
        root,
        client: SILENT_CLIENT,
        waiting: { kind: "asking", text: "…" },
        onLogout: () => undefined,
        onRestoreHints: () => undefined,
        onRetry: () => undefined,
      });
      root.append(places.header, places.main);
    });
    await body({ root, places });
  });
}

const button = (root, text) =>
  [...root.querySelectorAll("button")].find(
    (each) => each.textContent === text,
  );

test("the menu „Konto” tells the game that stands when it opens and when it closes, by the button and by Escape", async () => {
  // decision: D-528 "Brought back, the window of the first skills (D-523) stands at the next entry to the screen Postać on which the tab „Umiejętności” stands, and the window of the first bracket (D-524) at the next editing of a program rule or of a rule group in which a bracket stands: at once where such an editing is open when the hints are brought back, and, while the menu „Konto” with the button that brings them back still stands open (D-285), once the player closes it, where the editing with a bracket is still open."
  // Fault: the menu never telling the game, telling only when it opens, or not telling when Escape closes it.
  await withGame(async ({ root, places }) => {
    const told = [];
    await inAct(() => {
      places.change(gamePage(viewOf(told)));
    });
    await press(button(root, "Konto"));
    assert.equal(told.at(-1), true, "open");
    await press(button(root, "Konto"));
    assert.equal(told.at(-1), false, "closed by the button");
    await press(button(root, "Konto"));
    assert.equal(told.at(-1), true, "open again");
    await inAct(() => {
      globalThis.document.dispatchEvent(
        new globalThis.window.KeyboardEvent("keydown", { key: "Escape" }),
      );
    });
    assert.equal(told.at(-1), false, "closed by Escape");
  });
});

test("a game that comes while the menu stands open is told that it stands open", async () => {
  // decision: D-528 "Brought back, the window of the first skills (D-523) stands at the next entry to the screen Postać on which the tab „Umiejętności” stands, and the window of the first bracket (D-524) at the next editing of a program rule or of a rule group in which a bracket stands: at once where such an editing is open when the hints are brought back, and, while the menu „Konto” with the button that brings them back still stands open (D-285), once the player closes it, where the editing with a bracket is still open."
  // Fault: a new game's tracker left believing the menu closed while it stands open, so a window begins to stand over it.
  await withGame(async ({ root, places }) => {
    const first = [];
    await inAct(() => {
      places.change(gamePage(viewOf(first)));
    });
    await press(button(root, "Konto"));
    const second = [];
    await inAct(() => {
      places.change(gamePage(viewOf(second)));
    });
    assert.equal(second.at(-1), true);
  });
});
