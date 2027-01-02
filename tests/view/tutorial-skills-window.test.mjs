// The window of the first skills on the screen Postać (D-523, D-528, D-482): the screen marks an element that stands
// with the tab „Umiejętności” for the window and tells the tracker that an entry with that tab goes on, the layer
// draws the window with its picture, three points and note, and „Pokaż umiejętności” picks the tab. The screen is
// the real entry of Postać built in the real store of the game state, with the real tracker and the real layer
// over it, on jsdom through tests/view/page-document.mjs (D-264); where the window stands on the page and how it
// looks is not proved here, since jsdom lays nothing out (D-88): the walk in the browser shows it.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { createCharacterEntry } from "../../dist/browser/view/character-entry.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const CHARACTER_1 = { kind: "character", characterId: 1 };

/** Ala in a new game at the camp, with the tab „Umiejętności” standing from the tree of exploration. */
const withTab = () => {
  const state = createCharacter(withEdgeSolved(newGame()), "Ala").state;
  return {
    ...state,
    understanding: { ...state.understanding, trees: ["exploration"] },
  };
};

/** The same game with no tree known: the tab does not stand. */
const withoutTab = () => {
  const state = withTab();
  return { ...state, understanding: { ...state.understanding, trees: [] } };
};

/** The state with the hints in `shown` counted as shown, so that they do not stand. */
const withShown = (state, ...shown) => ({
  ...state,
  hints: { ...state.hints, shown },
});

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the store built on `state`, the real entry of Postać built for Ala as the registry builds it
 * after telling the tracker of the entry, and the layer of the tutorial over the element the screen stands in.
 * `enter()` leaves the screen and builds it again, as a new entry.
 */
async function onScreen(state, body) {
  await withPage(async ({ document }) => {
    mock.timers.enable({ apis: ["setInterval", "setTimeout"] });
    const date = mock.method(Date, "now", () => CLOCK_MS);
    const now = mock.method(globalThis.performance, "now", () => 0);
    const store = createStateStore({
      state,
      revision: 0,
      client: {
        saveGame: () => Promise.resolve({ kind: "saved", revision: 1 }),
      },
      onConflict: () => undefined,
      onOutdated: () => undefined,
      onSignedOut: () => undefined,
      onTaken: () => undefined,
      onReading: () => undefined,
    });
    const gameElement = document.createElement("div");
    document.body.append(gameElement);
    let layer = null;
    let instance = null;
    const enter = () =>
      doing(() => {
        instance?.dispose();
        store.hints.moved(CHARACTER_1, true);
        instance = createCharacterEntry({ store }).build(null, CHARACTER_1);
        gameElement.append(instance.element);
      });
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => CHARACTER_1,
        });
      });
      await enter();
      await body({
        store,
        hints: store.hints,
        document,
        enter,
        draw: () => doing(() => instance.drawResult()),
      });
    } finally {
      await doing(() => {
        instance?.dispose();
        layer?.dispose();
      });
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

const textOf = (document, selector) =>
  document.querySelector(selector)?.textContent ?? null;

const windowOf = (document) => document.querySelector(".tutorial-window");

/** The button of the page with the text `label`. */
const buttonOf = (document, label) =>
  [...document.querySelectorAll("button")].find(
    (button) => button.textContent === label,
  );

const pickedTabOf = (document) =>
  [...document.querySelectorAll(".tab-bar button")]
    .filter((button) => button.getAttribute("aria-pressed") === "true")
    .map((button) => button.textContent.slice(0, 5));

const SHOWN_STEPS = ["characterSteps"];

// Catches a window that never stands, or one that stands without its words, its three points, its note, its picture
// or its one button: the player would not learn what the skills are for, and why.
test("the window of the first skills stands at the entry with the tab, with its heading, title, three points, note, picture and one button", async () => {
  // decision: D-523 "The window of the first skills, the window of the tutorial that opens the skills (D-482), stands at the first entry to the screen Postać on which the tab „Umiejętności” stands (D-199), together with that tab."
  await onScreen(
    withShown(withTab(), ...SHOWN_STEPS),
    async ({ hints, document }) => {
      assert.deepEqual(hints.standing(), { id: "skillsWindow" });
      assert.equal(
        textOf(document, ".tutorial-window-heading"),
        "Nowe · Umiejętności",
      );
      assert.equal(
        textOf(document, ".tutorial-window-title"),
        "Ala nabiera wprawy",
      );
      const points = [
        ...document.querySelectorAll(".tutorial-window-points li"),
      ];
      assert.equal(points.length, 3);
      assert.ok(
        points[0].textContent.startsWith("Postać uczy się tego, co robi."),
      );
      assert.ok(
        points[2].textContent.startsWith("Za punkty kupujesz stopnie gałęzi:"),
      );
      assert.ok(
        textOf(document, ".tutorial-window-note").startsWith(
          "Wprawę chroni wskrzeszenie",
        ),
      );
      const picture = windowOf(document).querySelector(
        ".tutorial-window-picture .tutorial-picture .camp",
      );
      assert.ok(picture, "the picture of the camp stands at the top");
      assert.deepEqual(
        [...windowOf(document).querySelectorAll("button")].map(
          (button) => button.textContent,
        ),
        ["Pokaż umiejętności"],
      );
    },
  );
});

// Catches a window that stands where no tab does: its button would lead to a tab that is not there.
test("no window stands while the screen shows no tab „Umiejętności”, and one stands once the tab does", async () => {
  // decision: D-523 "The window of the first skills, the window of the tutorial that opens the skills (D-482), stands at the first entry to the screen Postać on which the tab „Umiejętności” stands (D-199), together with that tab."
  await onScreen(
    withShown(withoutTab(), ...SHOWN_STEPS),
    async ({ store, hints, document, draw }) => {
      assert.equal(hints.standing(), null);
      assert.equal(windowOf(document), null);
      await doing(() =>
        store.act((take) =>
          take({ state: withShown(withTab(), ...SHOWN_STEPS), events: [] }),
        ),
      );
      await draw();
      assert.deepEqual(
        hints.standing(),
        { id: "skillsWindow" },
        "the window comes with the tab, in the same visit",
      );
    },
  );
});

// Catches a button that closes the window and leaves the tab „Wyposażenie”, or one that does not count the window.
test("„Pokaż umiejętności” picks the tab „Umiejętności” and closes the window, which counts as shown", async () => {
  // decision: D-482 "A hint counts as shown once it has stood on the screen, and the steps of a screen together once the player has gone past the last of them or skipped them"
  await onScreen(
    withShown(withTab(), ...SHOWN_STEPS),
    async ({ store, hints, document }) => {
      assert.deepEqual(pickedTabOf(document), ["Wypos"]);
      await press(buttonOf(document, "Pokaż umiejętności"));
      assert.deepEqual(pickedTabOf(document), ["Umiej"]);
      assert.equal(windowOf(document), null);
      assert.equal(hints.standing(), null);
      assert.deepEqual(store.get().hints.shown, [
        ...SHOWN_STEPS,
        "skillsWindow",
      ]);
    },
  );
});

// Catches a window that stands once more at every entry after it counted: it stands at the first entry only.
test("a window that counted as shown does not stand at the next entry", async () => {
  // decision: D-523 "The window of the first skills, the window of the tutorial that opens the skills (D-482), stands at the first entry to the screen Postać on which the tab „Umiejętności” stands (D-199), together with that tab."
  await onScreen(
    withShown(withTab(), ...SHOWN_STEPS),
    async ({ hints, document, enter }) => {
      await press(buttonOf(document, "Pokaż umiejętności"));
      await enter();
      assert.equal(hints.standing(), null);
      assert.equal(windowOf(document), null);
    },
  );
});

// Catches a window standing over the first step of Postać, whose button would lead to the skills while the next step
// leads away from them; and a window that never comes after the steps.
test("where the steps of Postać and the window fall on one entry, the steps stand first and the window after „Pomiń”", async () => {
  // decision: D-523 "Where the window and the steps of the first visit of Postać fall on one entry, the steps stand first, and the window stands after the last step or after „Pomiń”."
  await onScreen(withTab(), async ({ store, hints, document }) => {
    assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
    assert.equal(windowOf(document), null, "no window over the first step");
    await press(buttonOf(document, "Pomiń"));
    assert.deepEqual(hints.standing(), { id: "skillsWindow" });
    assert.equal(
      textOf(document, ".tutorial-window-title"),
      "Ala nabiera wprawy",
    );
    assert.deepEqual(store.get().hints.shown, ["characterSteps"]);
  });
});

// Catches a window after the last step that does not come, or one that comes in the middle of the steps.
test("the window stands after the last step of Postać and not between the steps", async () => {
  // decision: D-523 "Where the window and the steps of the first visit of Postać fall on one entry, the steps stand first, and the window stands after the last step or after „Pomiń”."
  await onScreen(withTab(), async ({ hints, document }) => {
    await press(buttonOf(document, "Dalej"));
    assert.deepEqual(hints.standing(), { id: "characterSteps", step: 1 });
    assert.equal(windowOf(document), null);
    await press(buttonOf(document, "Dalej"));
    assert.deepEqual(hints.standing(), { id: "characterSteps", step: 2 });
    await press(buttonOf(document, "Rozumiem"));
    assert.deepEqual(hints.standing(), { id: "skillsWindow" });
    assert.ok(windowOf(document));
  });
});

// Catches a window that never comes back once the hints are brought back, or one that stands at the very click.
test("brought back, the window stands at the next entry with the tab, not at once", async () => {
  // decision: D-528 "Brought back, the window of the first skills (D-523) stands at the next entry to the screen Postać on which the tab „Umiejętności” stands, and the window of the first bracket (D-524) at the next editing of a program rule or of a rule group in which a bracket stands: at once where such an editing is open when the hints are brought back, and, while the menu „Konto” with the button that brings them back still stands open (D-285), once the player closes it, where the editing with a bracket is still open."
  await onScreen(
    withShown(withTab(), ...SHOWN_STEPS, "skillsWindow"),
    async ({ hints, document, enter }) => {
      assert.equal(hints.standing(), null);
      await doing(() => hints.restore());
      assert.equal(
        hints.standing(),
        null,
        "not at the click: an entry does not last",
      );
      await enter();
      assert.deepEqual(hints.standing(), { id: "characterSteps", step: 0 });
      await press(buttonOf(document, "Pomiń"));
      assert.deepEqual(hints.standing(), { id: "skillsWindow" });
      assert.ok(windowOf(document));
    },
  );
});

// Catches a margin on the band (`.camp`), which would make the picture higher than its 96 px with an empty strip
// under the camp under the amber layer, or a second rule of the band in another sheet, whose place in the page
// would then decide what wins.
test("the picture of the window keeps no space of the band under it", () => {
  // decision: D-389 "The picture at the top of a window of the tutorial that opens a new part of the game (D-272) is a picture band of the camp, about 96 px high"
  const rules = gameStylesheetText().match(/\.camp\s*\{[^}]*\}/g);
  assert.equal(rules.length, 1);
  assert.doesNotMatch(rules[0], /margin/);
});
