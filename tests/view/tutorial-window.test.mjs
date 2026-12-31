// The window of the tutorial (D-501, D-482, D-529), on jsdom through tests/view/page-document.mjs (D-264): it stands
// in the middle of the page area below the menu bar, over a dimming layer drawn into the body of the page, as a modal
// dialog named by its title; while it stands, the parts of the page it is given are out of the reach of a click and
// the keyboard, save „Zamknij” of a sentence of a loss, Escape does nothing, the wheel still scrolls, and the focus goes back to the screen when it closes.
// jsdom lays nothing out, so the place of the window is measured from stubs here; the look and the touch targets are
// checked in a real browser (D-88).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { createPageSentences } from "../../dist/browser/view/page-sentences.js";
import {
  ReactTutorialWindow,
  windowScroll,
  windowSpot,
} from "../../dist/browser/view/controls/react-tutorial-window.js";
import { hintScrolls } from "../../dist/browser/view/controls/tutorial-reach.js";

/**
 * A page as the game builds it: the header with an item of the menu bar and the row of warnings under it, and `main`
 * with the host of a screen, which takes the focus from a script (`tabindex` -1), holding a button and the element
 * `#lit` a step would light up. Each control notes what reaches it in `heard`.
 */
function buildPage(document) {
  const heard = [];
  const header = document.createElement("header");
  const item = document.createElement("a");
  item.className = "menu-bar-item";
  item.href = "#/mapy";
  item.textContent = "Mapy";
  const row = document.createElement("div");
  row.className = "save-line";
  row.textContent = "Nie udało się zapisać gry.";
  header.append(item, row);
  const main = document.createElement("main");
  const screen = document.createElement("div");
  screen.className = "headquarters-host";
  screen.tabIndex = -1;
  const button = document.createElement("button");
  button.textContent = "Załóż";
  const element = document.createElement("div");
  element.id = "lit";
  element.textContent = "Drużyna";
  screen.append(button, element);
  main.append(screen);
  document.body.append(header, main);
  for (const [name, control] of [
    ["item", item],
    ["button", button],
    ["screen", screen],
  ]) {
    for (const type of [
      "click",
      "pointerdown",
      "mousedown",
      "touchstart",
      "wheel",
      "keydown",
    ]) {
      control.addEventListener(type, () => heard.push(`${name} ${type}`));
    }
  }
  return { heard, header, main, screen, item, button, element };
}

/** Draws the window over `page.screen` into a host of its own, with a log of its buttons; `show(more)` draws it anew. */
async function drawWindow(document, page, props = {}) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const log = [];
  const base = {
    home: page.screen,
    outOfReach: [page.header, page.main],
    heading: "Nowa część gry",
    title: "Jak myśli Ala",
    points: [
      [{ text: "Każda postać sama wybiera, co zrobić." }],
      [{ text: "Umiejętności dają jej wprawę." }],
    ],
    skip: { label: "Pomiń", onClick: () => log.push("skip") },
    main: { label: "Dalej", onClick: () => log.push("main") },
  };
  const show = (more) =>
    inAct(() =>
      root.render(
        createElement(ReactTutorialWindow, { ...base, ...props, ...more }),
      ),
    );
  await show({});
  return { root, log, show };
}

/** Sends a key as a browser does, from `target`, bubbling and cancelable; returns the event. */
function key(target, name) {
  const { KeyboardEvent } = target.ownerDocument.defaultView;
  const event = new KeyboardEvent("keydown", {
    key: name,
    bubbles: true,
    cancelable: true,
  });
  target.dispatchEvent(event);
  return event;
}

const frameOf = (document) => document.querySelector(".tutorial-window");
const dimOf = (document) => document.querySelector(".tutorial-window-dim");
const buttonOf = (document, text) =>
  [...frameOf(document).querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );

// --- the window and its parts -----------------------------------------------------------------------------------

// Catches a window that lacks one of its parts, a point that is lost, or a picture or a drawing that stands outside
// the frame, where the player does not read it with the title.
test("the window is a dialog named by its title, with its heading, points, picture, drawing and buttons", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawWindow(document, page, {
      picture: createElement("i", { className: "picture-stand" }, "obraz"),
      drawing: createElement("i", { className: "drawing-stand" }, "rysunek"),
    });
    const frame = frameOf(document);
    assert.equal(frame.getAttribute("role"), "dialog");
    assert.equal(frame.getAttribute("aria-modal"), "true");
    const title = frame.querySelector("h2");
    assert.equal(title.textContent, "Jak myśli Ala");
    assert.equal(frame.getAttribute("aria-labelledby"), title.id);
    assert.equal(
      frame.querySelector(".tutorial-window-heading").textContent,
      "Nowa część gry",
    );
    assert.equal(frame.querySelectorAll("li").length, 2, "both points stand");
    const picture = frame.querySelector(".picture-stand");
    const drawing = frame.querySelector(".drawing-stand");
    assert.ok(picture, "the picture stands in the frame");
    assert.ok(drawing, "the drawing stands in the frame");
    assert.ok(
      title.compareDocumentPosition(drawing) &
        document.DOCUMENT_POSITION_FOLLOWING,
      "the drawing stands under the title",
    );
    assert.ok(
      picture.compareDocumentPosition(title) &
        document.DOCUMENT_POSITION_FOLLOWING,
      "the picture stands above the title",
    );
    assert.ok(buttonOf(document, "Pomiń"), "the secondary action stands");
    assert.ok(buttonOf(document, "Dalej"), "the main button stands");
  });
});

// Catches points drawn as a list with no order, where the window loses the numbers „1.”, „2.” and „3.” the points of the
// window of the first skills carry, or points drawn out of the order of the data.
test("the points stand numbered, in an ordered list, in the order of the data", async () => {
  // decision: D-482 "The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawWindow(document, page);
    const list = frameOf(document).querySelector(".tutorial-window-points");
    assert.equal(list.tagName, "OL");
    assert.deepEqual(
      [...list.children].map((point) => [point.tagName, point.textContent]),
      [
        ["LI", "Każda postać sama wybiera, co zrobić."],
        ["LI", "Umiejętności dają jej wprawę."],
      ],
    );
  });
});

// Catches a window that draws its dimming or itself inside a screen or the header, where a screen's re-drawing would
// take it away or the menu bar would lie over it.
test("the dimming and the window stand in the body of the page, outside the screens and the header", async () => {
  // decision: D-482 "A step or a window lies over the screen (D-40) and moves nothing, save that in the phone layout (D-396) the end of the page holds, from the moment a step of a later moment stands until that hint is gone, as much blank room as lets everything at the end of the page be scrolled above the frame of the step."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawWindow(document, page);
    assert.equal(dimOf(document).parentNode, document.body);
    assert.equal(frameOf(document).parentNode, document.body);
    assert.equal(page.main.contains(frameOf(document)), false);
    assert.equal(page.header.contains(frameOf(document)), false);
  });
});

// Catches a window with no main button, one that a secondary action of an empty row leaves out, or a window whose
// secondary action stays when the window has none to show.
test("a window with no secondary action has its main button alone", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawWindow(document, page, { skip: undefined });
    assert.equal(buttonOf(document, "Pomiń"), undefined);
    assert.ok(buttonOf(document, "Dalej"));
  });
});

// --- the place of the window ------------------------------------------------------------------------------------

// Catches a window standing over the menu bar or the row of warnings under it: the room below the header is the one
// the window takes, centred, with the margin of 8 px at each edge.
test("windowSpot centres the window in the room below the header and keeps it off the header", () => {
  assert.deepEqual(
    windowSpot({ takenBottom: 120, height: 300, viewport: 500 }),
    {
      top: 160,
      maxHeight: 364,
    },
  );
  assert.deepEqual(windowSpot({ takenBottom: 0, height: 0, viewport: 768 }), {
    top: 384,
    maxHeight: 752,
  });
});

// Catches a window taller than the room below the header that is not limited, which then stands over the header or
// out of the window; a header scrolled off the top counts as no header.
test("a window taller than the room below the header is limited to it, and a header above the window counts as none", () => {
  assert.deepEqual(
    windowSpot({ takenBottom: 120, height: 600, viewport: 500 }),
    {
      top: 128,
      maxHeight: 364,
    },
  );
  assert.deepEqual(windowSpot({ takenBottom: -30, height: 0, viewport: 768 }), {
    top: 384,
    maxHeight: 752,
  });
});

// Catches a window that the page measures at its real place: the frame's top comes from the header's rectangle and
// the window's height, with the stubs of a layout the page does not make.
test("the window stands under the header in the page, from its measured rectangles", async () => {
  // decision: D-529 "While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light."
  await withPage(async ({ window, document }) => {
    // The window of this case has its own prototypes, so the stub lasts for this case alone.
    Object.defineProperty(window.HTMLElement.prototype, "offsetHeight", {
      configurable: true,
      get() {
        return this.classList.contains("tutorial-window") ? 300 : 0;
      },
    });
    window.innerHeight = 500;
    const page = buildPage(document);
    page.header.getBoundingClientRect = () => ({
      left: 0,
      top: 0,
      right: 0,
      bottom: 120,
    });
    await drawWindow(document, page);
    const frame = frameOf(document);
    assert.equal(frame.style.top, "160px");
    assert.equal(frame.style.maxHeight, "364px");
    assert.ok(
      parseFloat(frame.style.top) >= 120,
      "the window stands under the header",
    );
  });
});

/** Puts a sentence of a loss with its „Zamknij” above the screen, as the page does; returns its block and its button. */
async function drawLoss(page, onClose = () => {}) {
  let sentences;
  await inAct(() => {
    sentences = createPageSentences({
      sentences: [{ role: "refused-load", text: "Zapis był uszkodzony." }],
      onClose,
    });
    page.main.prepend(sentences.element);
  });
  const block = sentences.element.querySelector(".page-loss");
  return { sentences, block, close: block.querySelector("button") };
}

// Catches a window that lies on a sentence of a loss, or one that stays low when the player has closed that sentence.
test("the window stands under a sentence of a loss, limited to the room left there, and takes the room back when the sentence leaves", async () => {
  // decision: D-529 "A sentence of a loss, which stands above every screen until the player closes it (D-286), stands light too, and its „Zamknij” stays in the reach of the mouse, of a touch and of the keyboard and closes that sentence alone; a window of the tutorial stands below it"
  await withPage(async ({ window, document }) => {
    Object.defineProperty(window.HTMLElement.prototype, "offsetHeight", {
      configurable: true,
      get() {
        return this.classList.contains("tutorial-window") ? 300 : 0;
      },
    });
    window.innerHeight = 500;
    const observed = [];
    window.ResizeObserver = class {
      constructor(notify) {
        this.notify = notify;
      }
      observe(element) {
        observed.push({ element, notify: this.notify });
      }
      disconnect() {}
    };
    const page = buildPage(document);
    page.header.getBoundingClientRect = () => ({ top: 0, bottom: 60 });
    const { sentences, block } = await drawLoss(page);
    block.getBoundingClientRect = () => ({ top: 60, bottom: 284 });
    await drawWindow(document, page);
    // 500 - 284 - 2 × 8 = 200 px of room, from 284 + 8.
    assert.equal(frameOf(document).style.top, "292px");
    assert.equal(frameOf(document).style.maxHeight, "200px");
    await inAct(() => sentences.update([]));
    // The row of the sentences changed its size, which the browser tells the window.
    const row = observed.find(({ element }) => element === sentences.element);
    assert.ok(row, "the window hears of a change of the row");
    await inAct(() => row.notify());
    // 500 - 60 - 16 = 424 px of room: 60 + 8 + (424 - 300) / 2.
    assert.equal(frameOf(document).style.top, "130px");
    assert.equal(frameOf(document).style.maxHeight, "424px");
  });
});

// --- the reach, the keys and the focus ----------------------------------------------------------------------------

// Catches a control under the window that a click still reaches, a link under it that a click still follows, or a
// window whose own buttons no longer answer.
test("under a window no click reaches the menu bar or the screen, and the window's own buttons answer", async () => {
  // decision: D-482 "While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons and what D-529 excepts."
  await withPage(async ({ window, document }) => {
    const page = buildPage(document);
    const { log } = await drawWindow(document, page);
    const follow = new window.MouseEvent("click", {
      bubbles: true,
      cancelable: true,
    });
    await inAct(() => page.item.dispatchEvent(follow));
    await press(page.button);
    await press(page.element);
    assert.deepEqual(page.heard, [], "nothing under the window hears a click");
    assert.equal(follow.defaultPrevented, true, "the link is not followed");
    await press(buttonOf(document, "Dalej"));
    await press(buttonOf(document, "Pomiń"));
    assert.deepEqual(log, ["main", "skip"]);
  });
});

// Catches a window that lets Escape reach the page, where it would press a button of the window or close a block
// under the dimming.
test("Escape does nothing at a window: no button of it is pressed and nothing under it hears the key", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { log } = await drawWindow(document, page);
    key(page.button, "Escape");
    key(page.screen, "Escape");
    await inAct(async () => {});
    assert.deepEqual(log, [], "no button of the window is pressed");
    assert.deepEqual(page.heard, [], "nothing under the window hears the key");
    assert.ok(frameOf(document), "the window stands");
  });
});

// Catches a window that stops the wheel, so the page or the strip of a region under it stands still, where the
// player scrolls to read the window's element.
test("the wheel still reaches the screen under the window", async () => {
  // decision: D-529 "While a step or a window of the tutorial stands, the scrolling of the page and of the strip of a region by the wheel, by a finger and by the keys of scrolling — the arrows, Page Up and Page Down, Home and End — stays, and the frame of a step moves with its element; Space and Enter on a button of a step press that button."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawWindow(document, page);
    fire(page.screen, "wheel");
    assert.ok(
      page.heard.includes("screen wheel"),
      "the wheel reaches the screen",
    );
  });
});

// Catches a window that lets the focus fall to the page when it closes, which sends a reader of the keyboard back to
// the top of the page, or one that does not take the focus when it stands.
test("the window takes the focus when it stands, and the focus goes back to the screen when it closes", async () => {
  // decision: D-482 "A step or a window lies over the screen (D-40) and moves nothing, save that in the phone layout (D-396) the end of the page holds, from the moment a step of a later moment stands until that hint is gone, as much blank room as lets everything at the end of the page be scrolled above the frame of the step."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { root } = await drawWindow(document, page);
    assert.equal(
      document.activeElement,
      frameOf(document),
      "the window holds the focus",
    );
    await inAct(() => root.unmount());
    assert.equal(
      document.activeElement,
      page.screen,
      "the focus goes to the screen",
    );
  });
});

// Catches „Zamknij” of a sentence of a loss held out of reach under a window, by a press or by Tab.
test("under a window „Zamknij” of a sentence of a loss answers a click and stands in the round of Tab, the screen out of reach", async () => {
  // decision: D-482 "While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons and what D-529 excepts."
  // decision: D-529 "While it stands beside a step of a first visit, a step of the first map run or a window, Tab and Shift+Tab go round the buttons of the step or the window and that „Zamknij” alone."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const closed = [];
    const { close } = await drawLoss(page, () => closed.push("closed"));
    await drawWindow(document, page);
    const met = [];
    for (let at = 0; at < 4; at += 1) {
      await inAct(() => key(document.activeElement, "Tab"));
      met.push(document.activeElement.textContent);
    }
    assert.deepEqual(met, ["Pomiń", "Dalej", "Zamknij", "Pomiń"]);
    await press(close);
    await press(page.button);
    assert.deepEqual(closed, ["closed"]);
    assert.deepEqual(page.heard, []);
  });
});

// Catches a button of the window that takes the keyboard's focus below the edge of the page, where a long sentence of a
// loss leaves the window no room, and a page that scrolls though the button has its room.
test("a button of the window that takes the focus from the keyboard scrolls the page where the room under a sentence of a loss is too low for it", async () => {
  await withPage(async ({ window, document }) => {
    Object.defineProperty(window.HTMLElement.prototype, "offsetHeight", {
      configurable: true,
      get() {
        if (this.classList.contains("tutorial-window")) return 30;
        return this.matches("button") ? 48 : 0;
      },
    });
    Object.defineProperty(window.HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get: () => 330,
    });
    window.innerHeight = 740;
    const scrolls = [];
    window.scrollTo = ({ top }) => scrolls.push(top);
    const page = buildPage(document);
    const { block } = await drawLoss(page);
    let lossBottom = 714;
    block.getBoundingClientRect = () => ({ top: 0, bottom: lossBottom });
    await drawWindow(document, page);
    assert.deepEqual(scrolls, [], "the window scrolls nothing as it stands");
    await inAct(() => key(document.activeElement, "Tab"));
    assert.equal(document.activeElement.textContent, "Pomiń");
    // The window of 360 px, its frame's 30 px included, with 8 px at each side: 714 + 360 + 16 - 740.
    assert.deepEqual(scrolls, [350]);
    lossBottom = 600;
    await inAct(() => key(document.activeElement, "Tab"));
    assert.equal(document.activeElement.textContent, "Dalej");
    // 740 - 600 - 16 = 124 px of room hold a button of 48 px.
    assert.deepEqual(scrolls, [350]);
  });
});

// Catches a window whose scroll for a button with no room is taken as the player's: an open bottom sheet closes at a
// scroll of the player (`over-screen.tsx`), so the scroll must be marked as a hint's, as a step's scroll is.
test("the scroll that gives a button of the window its room is a scroll of the hint, not of the player", async () => {
  // The rule is the styleguide's: a scroll of the player closes a sheet, a scroll a hint makes does not.
  await withPage(async ({ window, document }) => {
    Object.defineProperty(window.HTMLElement.prototype, "offsetHeight", {
      configurable: true,
      get() {
        if (this.classList.contains("tutorial-window")) return 30;
        return this.matches("button") ? 48 : 0;
      },
    });
    Object.defineProperty(window.HTMLElement.prototype, "scrollHeight", {
      configurable: true,
      get: () => 330,
    });
    window.innerHeight = 740;
    const scrolls = [];
    window.scrollTo = ({ top }) => scrolls.push([top, hintScrolls(document)]);
    const page = buildPage(document);
    const { block } = await drawLoss(page);
    block.getBoundingClientRect = () => ({ top: 0, bottom: 714 });
    await drawWindow(document, page);
    await inAct(() => key(document.activeElement, "Tab"));
    assert.equal(document.activeElement.textContent, "Pomiń");
    assert.deepEqual(scrolls, [[350, true]], "the scroll is one a hint makes");
  });
});

test("windowScroll scrolls by what the window lacks to stand whole, and no further than what stands above it", () => {
  assert.equal(
    windowScroll({ takenBottom: 714, height: 360, viewport: 740 }),
    350,
  );
  assert.equal(
    windowScroll({ takenBottom: 1743, height: 900, viewport: 740 }),
    1743,
  );
  assert.equal(
    windowScroll({ takenBottom: 100, height: 360, viewport: 740 }),
    0,
  );
});
