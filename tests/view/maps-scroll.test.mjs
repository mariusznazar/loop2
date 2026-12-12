// The places the screen Mapy keeps while it stands (D-325, D-331, D-396) on jsdom through
// tests/view/page-document.mjs (D-264): the place of the strip of each region and the vertical place of
// the catalog, across the page of a map under `#/mapy/{map}`, across the tabs, and across a leaving to
// another screen and a coming back. The strips scroll in a browser; jsdom lays nothing out, so the
// cases give the strips the width and the scrolling a scroll box has (tests/view/strip-layout.mjs) and
// fire the scroll events a browser fires. The places in a real browser, at both sizes, are the browser
// check's (D-88).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { layOutStrips } from "./strip-layout.mjs";
import { test } from "node:test";
import { newGame } from "../../dist/browser/sim/game.js";
import { createMapsScreen } from "../../dist/browser/view/maps-screen.js";

const NOW = 1_800_000_000_000;
// The width of the scroll box of each strip, narrower than the path of Las (2120 px).
const VIEW = 300;
// Skraj lasu, Las and Las — głębiej solved: Las — wataha, the fourth map of Las, is the first that waits.
const LAS_START = ["forestEdge", "forest", "forestDeep"];

/** What the page gives the screen: a game with the maps solved, and the map the address names or none. */
const propsOf = (solvedMaps, mapId = null) => ({
  state: { ...newGame(), solvedMaps },
  nowMs: NOW,
  mapId,
  readRecord: () => null,
  readMapRecord: () => null,
});

const CONTROLS = {
  pick() {},
  enter() {},
  startLoop() {},
  stop() {},
  judge() {
    throw new Error("these cases judge nothing");
  },
};

/** Builds the screen as the page builds it, and places it in the page's body. */
async function enter({ root }, props) {
  let screen = null;
  await inAct(() => {
    screen = createMapsScreen({ controls: CONTROLS, props });
    root.append(screen.element);
  });
  return screen;
}

const all = (root, selector) => [...root.querySelectorAll(selector)];

/** The scroll box of the strip of the region named `name`. */
function boxOf(root, name) {
  const region = all(root, ".region").find(
    (each) => each.querySelector(".region-name").textContent === name,
  );
  assert.ok(region, `no region ${name}`);
  return region.querySelector(".region-scroll");
}

/** The tab of the catalog whose name begins `name`. */
function tabOf(root, name) {
  const tab = all(root, ".tabs button").find((each) =>
    each.textContent.startsWith(name),
  );
  assert.ok(tab, `no tab ${name}`);
  return tab;
}

/** Puts a strip at `left` and tells the page, as a browser does when the player scrolls it. */
async function scrollStrip(box, left) {
  box.scrollLeft = left;
  await inAct(() => fire(box, "scroll"));
}

/** Gives the page the vertical place `at`, which a browser keeps in the scrollTop of the document element. */
function givePlace(document, at) {
  Object.defineProperty(document.documentElement, "scrollTop", {
    value: at,
    writable: true,
    configurable: true,
  });
}

/** Scrolls the page to `at` and tells it, as a browser does. */
async function scrollPage(document, at) {
  document.documentElement.scrollTop = at;
  await inAct(() => fire(document, "scroll"));
}

// Breaks: a strip that goes back to the map it opens at after „← Mapy” or after another tab, a place
// kept by the catalog alone, which the page of a map takes down, a place of one strip given to
// another, and a strip that does not open at its map when the screen is entered anew.
test("each strip stands where the player left it across the page of a map and the tabs, and opens at its map again when the screen is entered from another screen", async () => {
  // decision: D-331 "It opens so when the player enters the screen Mapy from another screen, and while the screen Mapy stands it stays where the player left it, a return by „← Mapy” included"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const screen = await enter(page, propsOf(LAS_START));
    const opened = {
      Las: boxOf(page.root, "Las").scrollLeft,
      Zbocze: boxOf(page.root, "Zbocze").scrollLeft,
      Pustkowie: boxOf(page.root, "Pustkowie").scrollLeft,
    };
    assert.ok(opened.Las > 0, "Las opens scrolled to its map that waits");

    await scrollStrip(boxOf(page.root, "Las"), 1000);
    await scrollStrip(boxOf(page.root, "Pustkowie"), 400);

    await inAct(() => screen.update(propsOf(LAS_START, "forest")));
    assert.deepEqual(
      all(page.root, ".region-scroll"),
      [],
      "the page of a map stands in place of the strips",
    );
    await inAct(() => screen.update(propsOf(LAS_START)));
    assert.equal(
      boxOf(page.root, "Las").scrollLeft,
      1000,
      "Las after „← Mapy”",
    );
    assert.equal(
      boxOf(page.root, "Pustkowie").scrollLeft,
      400,
      "Pustkowie after „← Mapy”",
    );
    assert.equal(
      boxOf(page.root, "Zbocze").scrollLeft,
      opened.Zbocze,
      "a strip the player did not touch stands where it opened",
    );

    await press(tabOf(page.root, "Postęp"));
    await press(tabOf(page.root, "Krainy"));
    assert.equal(
      boxOf(page.root, "Las").scrollLeft,
      1000,
      "Las after another tab",
    );

    await inAct(() => screen.dispose());
    await enter(page, propsOf(LAS_START));
    assert.equal(
      boxOf(page.root, "Las").scrollLeft,
      opened.Las,
      "a screen entered anew opens Las at its map that waits",
    );
    assert.equal(boxOf(page.root, "Pustkowie").scrollLeft, opened.Pustkowie);
  });
});

// Breaks: a page of a map that opens in the middle where the catalog was scrolled to, a catalog that
// opens at the top after „← Mapy”, a place that the scrolling of the page of a map overwrites, a place
// kept for one tab only, and a screen entered from another screen at the place the other one left.
test("the page of a map opens at the top, „← Mapy” brings the catalog back where the player left it whatever the tab, and entering the screen opens it at the top", async () => {
  // decision: D-325 "A click or tap on a circle opens the page of its map at the top of the window, with the picture of the region and the name of the map in sight, and „← Mapy” brings „Krainy” back scrolled vertically to where the player left it while the screen Mapy stands, while entering the screen Mapy from another screen opens it at the top."
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    const { document } = page;
    // The screen the player came from stood scrolled to 500 px.
    givePlace(document, 500);
    const screen = await enter(page, propsOf(LAS_START));
    assert.equal(
      document.documentElement.scrollTop,
      0,
      "entered from another screen",
    );

    await scrollPage(document, 640);
    await inAct(() => screen.update(propsOf(LAS_START, "forest")));
    assert.equal(
      document.documentElement.scrollTop,
      0,
      "a circle opens the page at the top",
    );
    await scrollPage(document, 25);
    await inAct(() => screen.update(propsOf(LAS_START)));
    assert.equal(
      document.documentElement.scrollTop,
      640,
      "„← Mapy” brings the catalog back; the page of a map keeps no place of it",
    );

    await press(tabOf(page.root, "Postęp"));
    await scrollPage(document, 900);
    await inAct(() => screen.update(propsOf(LAS_START, "forest")));
    assert.equal(document.documentElement.scrollTop, 0);
    await inAct(() => screen.update(propsOf(LAS_START)));
    assert.equal(
      tabOf(page.root, "Postęp").getAttribute("aria-pressed"),
      "true",
      "the tab picked stands",
    );
    assert.equal(
      document.documentElement.scrollTop,
      900,
      "the one place of the catalog serves the tab that stands",
    );

    await inAct(() => screen.dispose());
    givePlace(document, 300);
    await enter(page, propsOf(LAS_START));
    assert.equal(
      document.documentElement.scrollTop,
      0,
      "a screen entered anew forgets the place of the one before",
    );
  });
});

// Breaks: a page of a map reached by its address, as after a reload, that opens at the place the page
// before it stood at.
test("a page of a map the address names when the screen is entered opens at the top", async () => {
  // decision: D-325 "A click or tap on a circle opens the page of its map at the top of the window"
  await withPage(async (page) => {
    layOutStrips(page.window, VIEW);
    givePlace(page.document, 400);
    await enter(page, propsOf(LAS_START, "forest"));
    assert.equal(page.document.documentElement.scrollTop, 0);
  });
});
