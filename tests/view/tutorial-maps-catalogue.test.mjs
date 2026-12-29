// The first step of Mapy in the tutorial (D-482, D-520, D-521): what the catalogue marks for it, and where „Dalej”
// and „Pomiń” of that step lead. The screen is the real screen Mapy built in the real store of the game state, with
// the real tracker and the real layer of the tutorial over it, on jsdom through tests/view/page-document.mjs (D-264).
// The registry of the screens is not built: the layer writes the address of the page it opens, and the case reads that
// address; the steps that stand on that page are marked by the case, since they belong to the page of a map. Where
// the step stands on a real page is the browser check's (D-88).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { mock, test } from "node:test";
import { createCharacter, newGame } from "../../dist/browser/sim/game.js";
import { MAPS } from "../../dist/browser/sim/data/maps.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";
import { createStateStore } from "../../dist/browser/view/state-store.js";
import { createTutorialLayer } from "../../dist/browser/view/tutorial-layer.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";

const CLOCK_MS = 1_760_000_000_000;
const CATALOGUE = { kind: "maps" };

/** Ala alone at the camp of a new game: no map solved. */
const fresh = () => createCharacter(newGame(), "Ala").state;

/** Ala at the camp with Skraj lasu solved, which opens Las. */
const edgeSolved = () => withEdgeSolved(fresh());

/** Ala at the camp with every map of the data solved. */
const allSolved = () => ({ ...fresh(), solvedMaps: Object.keys(MAPS) });

const CONTROLS = {
  pick() {},
  enter() {},
  startLoop() {},
  stop() {},
  judge() {
    throw new Error("these cases judge nothing");
  },
};

/** Does `action`, then gives the page's continuations their turns, all inside React's act. */
function doing(action) {
  let result;
  return inAct(async () => {
    result = await action();
    for (let round = 0; round < 8; round += 1) await Promise.resolve();
  }).then(() => result);
}

/**
 * Runs `body` with the store built on `state`, the real screen Mapy built as the registry builds it after telling
 * the tracker of the entry, and the layer of the tutorial over the element the screen stands in.
 */
async function onCatalogue(state, body) {
  await withPage(async ({ window, document }) => {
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
    let screen = null;
    try {
      await doing(() => {
        layer = createTutorialLayer({
          game: store,
          gameElement,
          screen: () => CATALOGUE,
        });
        store.hints.moved(CATALOGUE, true);
        screen = createMapsScreen({
          controls: CONTROLS,
          props: {
            state: store.get(),
            nowMs: CLOCK_MS,
            mapId: null,
            readRecord: () => null,
            readMapRecord: () => null,
          },
        });
        gameElement.append(screen.element);
      });
      await body({ store, hints: store.hints, window, document, gameElement });
    } finally {
      await doing(() => {
        screen?.dispose();
        layer?.dispose();
      });
      store.dispose();
      mock.timers.reset();
      date.mock.restore();
      now.mock.restore();
    }
  });
}

/** The frame the layer draws now, or null. */
const frameOf = (document) => document.querySelector(".tutorial-step");

const textOf = (document, selector) =>
  document.querySelector(selector)?.textContent ?? null;

/** The button of the page with the text `label`. */
function buttonOf(document, label) {
  return [...document.querySelectorAll("button")].find(
    (button) => button.textContent === label,
  );
}

/** What the page of a map would mark for the second step: the screen of a map is another slice's. */
function markGoal(document, gameElement) {
  return doing(() => {
    const goal = document.createElement("div");
    goal.setAttribute("data-tutorial", "mapGoal");
    gameElement.append(goal);
  });
}

// Catches the mark put on the strip of another region than the first, on every region, or on the heading alone: the
// step would light up the wrong region or the whole list, with no circle in it.
test("the catalogue marks the first region with its strip and its circles for the first step, and no other region", async () => {
  // decision: D-482 "At the first visit of Siedziba, Postać and Mapy and at the first map run of the game, steps lead over the screen one after another, each lighting up one element on the dimmed screen, with the number of the step, a button that goes on and one that skips the steps of that screen; a window stands in the middle of the screen before the steps of the first map run, at the first bracket of a condition, for an archetype met on a map (D-1018) and when a part of the game first opens, such as the skills, with a button that leads into that part; at a later moment, such as a discovery, a chill, the campfire, a change of the copy or a program rule that cannot start, one step stands at the element it speaks of."
  await onCatalogue(fresh(), ({ document }) => {
    const marked = document.querySelectorAll(
      '[data-tutorial="mapsRegionStrip"]',
    );
    assert.equal(marked.length, 1);
    const [first, ...others] = document.querySelectorAll(".region");
    assert.ok(others.length > 0, "precondition: the data holds more regions");
    assert.equal(marked[0], first);
    assert.ok(
      first.querySelector(".region-name"),
      "the mark holds the heading",
    );
    assert.ok(
      first.querySelector(".region-track .region-circle"),
      "the mark holds the strip with its circles",
    );
  });
});

// Catches „Dalej” that goes on with no page opened, so that the step „Cel mapy” has no page to stand on, and one that
// opens a map that is solved while another waits.
test("„Dalej” of the first step opens the page of the first map that waits, and the second step goes on there", async () => {
  // decision: D-521 "„Dalej” of the first step of the first visit of Mapy opens the page of the first map in the order of the catalogue that waits to be solved, and where none waits, the page of Skraj lasu, the first map of the catalogue, and the second and third steps stand on that page; „Pomiń” on the first step leaves the player on the catalogue."
  await onCatalogue(
    fresh(),
    async ({ hints, window, document, gameElement }) => {
      assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
      assert.equal(textOf(document, ".tutorial-step-title"), "Krainy i mapy");
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 1 z 3",
      );
      await press(buttonOf(document, "Dalej"));
      assert.equal(window.location.hash, "#/mapy/forestEdge", "a new game");
      await markGoal(document, gameElement);
      assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 1 });
      assert.equal(textOf(document, ".tutorial-step-title"), "Cel mapy");
      assert.equal(
        textOf(document, ".tutorial-step-heading"),
        "Samouczek · 2 z 3",
      );
    },
  );
  await onCatalogue(edgeSolved(), async ({ window, document }) => {
    await press(buttonOf(document, "Dalej"));
    assert.equal(
      window.location.hash,
      "#/mapy/forest",
      "Skraj lasu is solved and Las waits",
    );
  });
});

// Catches „Dalej” that opens nothing where no map waits, or a page of a map the player cannot open.
test("„Dalej” of the first step opens the page of Skraj lasu where no map waits", async () => {
  // decision: D-521 "„Dalej” of the first step of the first visit of Mapy opens the page of the first map in the order of the catalogue that waits to be solved, and where none waits, the page of Skraj lasu, the first map of the catalogue, and the second and third steps stand on that page; „Pomiń” on the first step leaves the player on the catalogue."
  await onCatalogue(allSolved(), async ({ hints, window, document }) => {
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
    await press(buttonOf(document, "Dalej"));
    assert.equal(window.location.hash, "#/mapy/forestEdge");
  });
});

// Catches „Pomiń” that opens a page too, or leaves the steps standing, or does not count them as shown.
test("„Pomiń” of the first step leaves the player on the catalogue with no step", async () => {
  // decision: D-521 "„Dalej” of the first step of the first visit of Mapy opens the page of the first map in the order of the catalogue that waits to be solved, and where none waits, the page of Skraj lasu, the first map of the catalogue, and the second and third steps stand on that page; „Pomiń” on the first step leaves the player on the catalogue."
  await onCatalogue(fresh(), async ({ store, hints, window, document }) => {
    const before = window.location.hash;
    await press(buttonOf(document, "Pomiń"));
    assert.equal(window.location.hash, before, "no page opened");
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, ["mapsSteps"]);
    assert.ok(
      document.querySelector(".region-circle"),
      "the catalogue stays on the screen",
    );
  });
});

// Catches the circle of a map no longer opening its page while the step stands: the step would take the player's
// click, and the second click of the way from Siedziba would be gone (D-330).
test("while the first step stands the circle of a map is still the link to its page", async () => {
  // decision: D-521 "That „Dalej” is none of the three clicks from Siedziba to a first map run that D-330 names, and it changes none of them."
  await onCatalogue(fresh(), ({ hints, document }) => {
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
    const link = document.querySelector("a.region-circle");
    assert.equal(link.getAttribute("href"), "#/mapy/forestEdge");
  });
});

// Catches steps standing over a camp with no character, and steps lost once the first character is created.
test("with no character at the camp the steps of Mapy wait, and stand once a character is created", async () => {
  // decision: D-520 "The steps of the first visit of Siedziba, Postać and Mapy (D-482) stand at the first visit of that screen, and once the hints are brought back (D-280) at its next visit, at which each of them can stand as the game gives it — on Siedziba and on Mapy where a character is at the camp, on Postać where the character the screen shows is at the camp — and they stand during a visit too, once that comes true; until they stand they do not count as shown."
  await onCatalogue(newGame(), async ({ store, hints, document }) => {
    assert.equal(hints.standing(), null);
    assert.equal(frameOf(document), null);
    assert.deepEqual(store.get().hints.shown, []);
    await doing(() =>
      store.act((take) => take(createCharacter(store.get(), "Ala"))),
    );
    assert.deepEqual(hints.standing(), { id: "mapsSteps", step: 0 });
    assert.ok(frameOf(document));
  });
});
