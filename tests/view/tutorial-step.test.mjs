// The step of the tutorial, a shared control in React (D-501, D-482, D-40, D-499, D-274, D-275, D-529, D-536), on jsdom
// through tests/view/page-document.mjs (D-264): its frame with the small heading, the title, the text whose parts
// carry their roles and its buttons; the dimming that lies over the page outside its element; the place of the
// frame beside its element, under it, above it where there is no room under, and stuck to the bottom of the window
// in the phone layout, never on its element nor on a zone kept clear; and the frame moving with its element when
// the page or the element's frame scrolls. The reach, the keys and the focus are another slice's; what a step looks
// like in a real browser is the walk of a later slice (D-88). A document with no layout gives no rectangle, so each
// case gives the rectangles a browser would measure, and every number is written out here, not computed by the
// code under test (D-73).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { createPageSentences } from "../../dist/browser/view/page-sentences.js";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import {
  ReactTutorialStep,
  standingScroll,
  stepPlace,
} from "../../dist/browser/view/controls/react-tutorial-step.js";
import { hintScrolls } from "../../dist/browser/view/controls/tutorial-reach.js";
import { createMenuBar } from "../../dist/browser/view/menu-bar.js";

// --- the place of the frame, from rectangles ------------------------------------------------------

// The frame stands 12 px from its element and at least 8 px from the left and the right edge of the window; stuck to
// the bottom of the window in the phone layout it stands 8 px over that edge (D-536).
const COMPUTER_AREA = { width: 1280, height: 720 };
const PHONE_AREA = { width: 360, height: 640 };
const FRAME = { width: 380, height: 150 };
const PHONE_FRAME = { width: 344, height: 180 };

// Catches a frame set elsewhere than under its element where the window holds it there, or set at another distance.
test("the frame stands 12 px under its element where the window has room for it there", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  assert.deepEqual(
    stepPlace({
      element: { left: 100, top: 200, right: 500, bottom: 260 },
      size: FRAME,
      area: COMPUTER_AREA,
      keepClear: [],
      phone: false,
    }),
    { side: "under", left: 100, top: 272 },
  );
});

// Catches a frame that runs off the bottom of the window where it fits above its element.
test("where the window has no room under the element, the frame stands 12 px above it", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  // Under: 600 + 12 + 150 = 762 > 720.
  assert.deepEqual(
    stepPlace({
      element: { left: 100, top: 520, right: 500, bottom: 600 },
      size: FRAME,
      area: COMPUTER_AREA,
      keepClear: [],
      phone: false,
    }),
    { side: "above", left: 100, top: 358 },
  );
});

// Catches a frame laid on a zone it is told to keep clear, such as the bar pinned to the bottom of Mapy.
test("a frame that would lie on a zone kept clear under its element stands above the element", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // Under: 272 to 422, on the zone from 400 to 460; above: 200 - 12 - 150 = 38.
  assert.deepEqual(
    stepPlace({
      element: { left: 100, top: 200, right: 500, bottom: 260 },
      size: FRAME,
      area: COMPUTER_AREA,
      keepClear: [{ left: 0, top: 400, right: 1280, bottom: 460 }],
      phone: false,
    }),
    { side: "above", left: 100, top: 38 },
  );
});

// Catches a frame that makes the page scroll to the side, or that crosses the left edge of the window.
test("the frame stands at least 8 px from the left and the right edge of the window", () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window"
  const at = (left) =>
    stepPlace({
      element: { left, top: 200, right: left + 100, bottom: 260 },
      size: FRAME,
      area: COMPUTER_AREA,
      keepClear: [],
      phone: false,
    }).left;
  // 1280 - 8 - 380 = 892.
  assert.equal(at(1100), 892);
  assert.equal(at(2), 8);
  assert.equal(at(-40), 8);
});

// Catches the phone layout sticking the frame to the bottom of the window over its element, or the computer layout
// sticking it at all.
test("in the phone layout a frame with no room under its element sticks to the bottom of the window, unless it would lie on the element", () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  // The element in the window: under 520 + 12 + 180 = 712 > 640; stuck from 640 - 8 - 180 = 452, on the element;
  // above 380 - 12 - 180 = 188.
  assert.deepEqual(
    stepPlace({
      element: { left: 8, top: 380, right: 352, bottom: 520 },
      size: PHONE_FRAME,
      area: PHONE_AREA,
      keepClear: [],
      phone: true,
    }),
    { side: "above", left: 8, top: 188 },
  );
  // The element scrolled below the window: stuck from 452 to 632, the element from 700.
  const below = {
    element: { left: 8, top: 700, right: 352, bottom: 900 },
    size: PHONE_FRAME,
    area: PHONE_AREA,
    keepClear: [],
  };
  assert.deepEqual(stepPlace({ ...below, phone: true }), {
    side: "stuck",
    left: 8,
    top: 452,
  });
  // The computer layout sticks no frame: with no room under nor above in the window it stands under the element,
  // out of the window, and moves with it (912 = 900 + 12).
  assert.deepEqual(stepPlace({ ...below, phone: false }), {
    side: "under",
    left: 8,
    top: 912,
  });
});

// Catches a frame laid on the menu bar or the row of warnings under it where the element stands near the top of the
// page and no room under it is left in the window.
test("a frame that would lie on the header of the page stands under its element, out of the window, rather than on the header", () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings"
  // Under: 600 + 12 + 150 = 762 > 720; above: 230 - 12 - 150 = 68, on the header down to 100; no room at either side
  // (1100 + 12 + 380 > 1272, 100 - 12 - 380 < 8).
  assert.deepEqual(
    stepPlace({
      element: { left: 100, top: 230, right: 1100, bottom: 600 },
      size: FRAME,
      area: COMPUTER_AREA,
      keepClear: [{ left: 0, top: 0, right: 1280, bottom: 100 }],
      phone: false,
    }),
    { side: "under", left: 100, top: 612 },
  );
});

// Catches a frame set above its element across the top edge of the window, where it stands in the window under
// the element no better, rather than under it, where it moves with the element into sight.
test("a frame that would cross the top edge of the window above its element stands under it, out of the window", () => {
  // decision: D-536 "Where none of those places holds it, the frame stands 12 px under its element, else 12 px above it, partly or wholly out of the window"
  // Under: 650 + 12 + 150 = 812 > 720; above: 50 - 12 - 150 = -112; no room at either side.
  assert.deepEqual(
    stepPlace({
      element: { left: 100, top: 50, right: 1100, bottom: 650 },
      size: FRAME,
      area: COMPUTER_AREA,
      keepClear: [],
      phone: false,
    }),
    { side: "under", left: 100, top: 662 },
  );
});

// Catches a frame that, where no side holds it in the window, covers its element or a zone kept clear rather than
// standing out of the window.
test("where neither side holds the frame in the window and a zone kept clear lies under the element, the frame stands above it, out of the window", () => {
  // decision: D-536 "Where none of those places holds it, the frame stands 12 px under its element, else 12 px above it, partly or wholly out of the window"
  // An element taller than the window: under 612 to 792 lies on the bar from 560; stuck lies on the element;
  // above from -100 - 12 - 180 = -292.
  assert.deepEqual(
    stepPlace({
      element: { left: 8, top: -100, right: 352, bottom: 600 },
      size: PHONE_FRAME,
      area: PHONE_AREA,
      keepClear: [{ left: 0, top: 560, right: 360, bottom: 640 }],
      phone: true,
    }),
    { side: "above", left: 8, top: -292 },
  );
});

// The page of a map in the phone layout at 360 × 740 px, the section „Cel” scrolled to
// the middle of the window, from 275 to 464, the header of the page down to 116 and the bar pinned to the bottom of
// the window from 667, which the step keeps clear; the frame 344 × 231.
const GOAL = { left: 8, top: 275, right: 352, bottom: 464 };
const HEADER = { left: 0, top: 0, right: 360, bottom: 116 };
const BAR = { left: 0, top: 667, right: 360, bottom: 740 };
const PHONE_AREA_TALL = { width: 360, height: 740 };
const GOAL_FRAME = { width: 344, height: 231 };

// Catches a frame laid on a zone kept clear, such as the bar pinned to the bottom of the page of a map with
// „Wejdź →”, or on its element, where no side of the element has room in the window as the page stands.
test("where no side of the element has room off the zones, the frame stands under the element past the zone it would lie on, on neither", () => {
  // decision: D-536 "Where none of those places holds it, the frame stands 12 px under its element, else 12 px above it, partly or wholly out of the window, where it lies on neither its element nor a zone kept clear, and where both would lie on a zone, under its element past each zone it would lie on, so that it never covers its element"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  // Under, 476 to 707, and stuck, 501 to 732, lie on the bar; above, 32 to 263, on the header; above out of the window
  // lies on the header too. The frame stands under the element past the bar, from its bottom, 740: out of the window,
  // and the player who scrolls the element up brings it under the element.
  assert.deepEqual(
    stepPlace({
      element: GOAL,
      size: GOAL_FRAME,
      area: PHONE_AREA_TALL,
      keepClear: [HEADER, BAR],
      phone: true,
    }),
    { side: "under", left: 8, top: 740 },
  );
});

// Catches a step that leaves its frame on its element or on a zone where a scroll of the page would give it room,
// or one that scrolls elsewhere than as near to the middle of the window as that room allows.
test("when a step stands where no side has room, the page scrolls as little past the middle as lets the frame stand under the element, off the zones", () => {
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window"
  // The header moves with the page, the bar stays at the bottom of the window. The element stands at the middle
  // already (369.5 against 370); under it the frame needs 464 - by + 12 + 231 <= 667, so by >= 40; above it the
  // frame lies on the header at every scroll, and stuck on the bar.
  assert.equal(
    standingScroll({
      element: GOAL,
      size: GOAL_FRAME,
      area: PHONE_AREA_TALL,
      zones: [
        { rect: HEADER, stays: false },
        { rect: BAR, stays: true },
      ],
      phone: true,
      scroll: { now: 300, max: 2000 },
    }),
    40,
  );
});

// Catches an element taller than the window can hold with its frame for which the step scrolls nowhere useful, or
// lays the frame on its element or on a zone where a scroll gives it room beside the element.
test("an element too tall to stand whole in the window with its frame off the zones is scrolled so that the frame stands beside it, off the zones, a part of the element out of the window", () => {
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window"
  // The element 600 px high in a window 740 high with the bar from 667: element, frame (12 + 231) and bar never fit
  // together. Under the element the frame stands off the bar once 800 - by + 12 + 231 <= 667, so by >= 376: the
  // element from -176 to 424, its top 176 px out of the window, the least any such scroll leaves out; above it the
  // frame would need the page scrolled back, which it cannot be.
  const by = standingScroll({
    element: { left: 8, top: 200, right: 352, bottom: 800 },
    size: GOAL_FRAME,
    area: PHONE_AREA_TALL,
    zones: [{ rect: BAR, stays: true }],
    phone: true,
    scroll: { now: 0, max: 2000 },
  });
  assert.equal(by, 376);
});

// --- the control on a page ------------------------------------------------------------------

/** Sets the page area the way a browser reports it, and how far the page has scrolled. */
function setPage(window, { width, height, scrollY = 0 }) {
  for (const [name, value] of [
    ["innerWidth", width],
    ["innerHeight", height],
    ["scrollX", 0],
    ["scrollY", scrollY],
  ]) {
    Object.defineProperty(window, name, { value, configurable: true });
  }
  Object.defineProperty(window.document.documentElement, "clientWidth", {
    value: width,
    configurable: true,
  });
}

/** Gives `element` the rectangle a browser would measure for it, read anew at each call from `rect`. */
function measured(element, rect) {
  Object.defineProperty(element, "getBoundingClientRect", {
    configurable: true,
    value: () => ({
      ...rect,
      x: rect.left,
      y: rect.top,
      width: rect.right - rect.left,
      height: rect.bottom - rect.top,
    }),
  });
}

/** Gives the frame of a step the size a browser would lay it out at. */
function frameSize(window, size) {
  const prototype = window.HTMLElement.prototype;
  for (const [name, value] of [
    ["offsetWidth", size.width],
    ["offsetHeight", size.height],
  ]) {
    Object.defineProperty(prototype, name, {
      configurable: true,
      get() {
        return this.classList.contains("tutorial-step") ? value : 0;
      },
    });
  }
}

/** A recorder of what the page scrolls: jsdom scrolls nothing, so the window gets a `scrollTo` that notes it. */
function recordScrolls(window) {
  const scrolls = [];
  window.scrollTo = (options) => {
    scrolls.push(options);
  };
  return scrolls;
}

/** Gives the page the height a browser would lay its content out at, so the page can scroll that far. */
function pageHeight(window, height) {
  Object.defineProperty(window.document.documentElement, "scrollHeight", {
    value: height,
    configurable: true,
  });
}

/** The text and the role of each word of a step, as the data of the tutorial give them (D-482). */
const TEXT = [
  { text: "Teraz", role: "running" },
  { text: " — co postać robi w tej chwili. " },
  { text: "Potem", role: "positive" },
  { text: " — co zrobi. Gdy żadna reguła nie pasuje, postać " },
  { text: "stoi", role: "warning" },
  { text: ". Czyta program " },
  { text: "od góry", role: "strong" },
  { text: "." },
];

/**
 * Draws a step at the element `#lit`, whose rectangle `rect` gives, into a host of its own under the game's
 * stylesheets (D-421), with a log of the buttons pressed; `show(props)` draws it anew.
 */
async function drawStep(document, { rect, props = {} }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const frame = document.createElement("div");
  frame.id = "frame";
  const lit = document.createElement("div");
  lit.id = "lit";
  frame.append(lit);
  document.body.append(frame);
  measured(lit, rect);
  const host = document.createElement("div");
  host.id = "host";
  document.body.append(host);
  const root = createRoot(host);
  const log = [];
  const base = {
    element: lit,
    heading: "Samouczek · 2 z 6",
    title: "„Teraz” i „Potem”",
    text: TEXT,
    skip: { label: "Pomiń samouczek", onClick: () => log.push("skip") },
    main: { label: "Dalej", onClick: () => log.push("main") },
  };
  const show = (more) =>
    inAct(() =>
      root.render(
        createElement(ReactTutorialStep, { ...base, ...props, ...more }),
      ),
    );
  await show({});
  return { host, lit, frame, log, show, root };
}

/**
 * The colour of the frame the game's stylesheet gives `element`: jsdom computes no colour from a value that
 * reads a custom property in a shorthand, so this reads the rules themselves. The rules stand in the order the
 * cascade reads them; the last that matches the element and names the colour of its frame wins, and a block of
 * `@media` holds no selector and is left out, as jsdom leaves it out.
 */
function declaredFrame(element) {
  let last = null;
  for (const rule of element.ownerDocument.styleSheets[0].cssRules) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const colour = rule.style.getPropertyValue("border-color");
    if (colour !== "") last = colour;
  }
  return last;
}

const frameOf = (document) => document.querySelector(".tutorial-step");
const holeOf = (document) => document.querySelector(".tutorial-step-hole");

// Catches a frame that leaves out its small heading or its title, or draws the heading or the title in another
// role than the one D-40 gives a label and a heading.
test("the frame holds the small heading in `text-label` and the title in `text-strong`, on `panel` framed in `accent`", async () => {
  // decision: D-40 "A block over the screen, a step and a window of the tutorial (D-482) among them, stands on `panel`, framed in `accent` at 3:1 or more against what it touches (D-42), and may cast a shadow."
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of Wiedza or of the chest or a row of a list, and around each block that lies over the screen beneath it on `panel`, a step and a window of the tutorial (D-482), the details of an item and a sheet that slides in from the bottom among them, and, for a moment, inside the edge of what the player has just changed in a program and in the place of what the player has just deleted from it (D-1221)."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
    });
    const frame = frameOf(document);
    const heading = frame.querySelector(".tutorial-step-heading");
    const title = frame.querySelector(".tutorial-step-title");
    assert.equal(heading.textContent, "Samouczek · 2 z 6");
    assert.equal(title.textContent, "„Teraz” i „Potem”");
    const style = (element) => window.getComputedStyle(element);
    assert.equal(style(heading).color, "var(--text-label)");
    assert.equal(style(title).color, "var(--text-strong)");
    assert.equal(style(frame).backgroundColor, "var(--panel)");
    assert.equal(style(frame).color, "var(--text)");
    assert.equal(declaredFrame(frame), "var(--accent)");
  });
});

// Catches a word drawn in a role the data of the tutorial do not give it, a word of a role drawn plain, or a part
// with no role wrapped in a role of its own.
test("each part of the text stands in the role the data give it, and a part with no role is plain text", async () => {
  // decision: D-482 "The game teaches along a path and at moments, with hints of the tutorial — steps, windows and the first play of the animation of the pick — whose texts, places and moments stand in the game's data."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
    });
    const text = frameOf(document).querySelector(".tutorial-step-text");
    assert.equal(
      text.textContent,
      "Teraz — co postać robi w tej chwili. Potem — co zrobi. Gdy żadna reguła nie pasuje, postać stoi. Czyta program od góry.",
    );
    const words = [...text.querySelectorAll(".tutorial-word")].map((word) => [
      word.textContent,
      window.getComputedStyle(word).color,
    ]);
    assert.deepEqual(words, [
      ["Teraz", "var(--running)"],
      ["Potem", "var(--positive)"],
      ["stoi", "var(--warning)"],
      ["od góry", "var(--text-strong)"],
    ]);
    assert.equal(
      text.children.length,
      4,
      "the parts with no role stand as plain text",
    );
  });
});

// Catches „Pomiń” drawn as a button rather than as the secondary action, the button that goes on drawn other than
// as the main button, a button that does not answer its click, or a secondary action drawn where none is given.
test("the skip stands as the secondary action and the button that goes on as the main button, each pressing its act", async () => {
  // decision: D-275 "An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card —, and „Pomiń” and „Pomiń samouczek”, which skip the steps of the tutorial beside the button that goes on in a step or a window of it (D-482), are secondary actions"
  // decision: D-274 "The main button stands at the one action that takes the player on from a screen, where the screen has one — such as „Wybierz mapę →” in the header card of the screen Postać, „Wejdź jako {imię} →” of the card „Wyślij na wyprawę” and „Wejdź →” in the bar pinned to the bottom of the screen in the phone layout, and „Pauza” or „Wznów” in the header of a map run —, at the one main action of a part with a task of its own, such as „Gotowe” of the editing of a rule, „Zapisz w programie” of the unsaved changes of a copy and the button that leads on in a step or a window of the tutorial"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const { log } = await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
    });
    const buttons = [...frameOf(document).querySelectorAll("button")];
    assert.deepEqual(
      buttons.map((button) => [button.textContent, button.className]),
      [
        ["Pomiń samouczek", "button secondary"],
        ["Dalej", "button main"],
      ],
    );
    await press(buttons[0]);
    await press(buttons[1]);
    assert.deepEqual(log, ["skip", "main"]);
  });
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const { log } = await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
      props: {
        heading: "Podpowiedź",
        skip: undefined,
        beside: {
          label: "Pokaż jeszcze raz",
          onClick: () => log.push("again"),
        },
        main: { label: "Rozumiem", onClick: () => log.push("understood") },
      },
    });
    const buttons = [...frameOf(document).querySelectorAll("button")];
    assert.deepEqual(
      buttons.map((button) => [button.textContent, button.className]),
      [
        ["Pokaż jeszcze raz", "button"],
        ["Rozumiem", "button main"],
      ],
    );
    await press(buttons[0]);
    await press(buttons[1]);
    assert.deepEqual(log, ["again", "understood"]);
  });
});

// Catches a step set in the flow of the screen, which would push down what stands under it, or drawn inside the
// screen, where a layer of the screen could lie over it.
test("the step adds nothing to the screen it is drawn from: its dimming and its frame lie over the page", async () => {
  // decision: D-482 "A step or a window lies over the screen (D-40) and moves nothing, save that in the phone layout (D-396) the end of the page holds, from the moment a step of a later moment stands until that hint is gone, as much blank room as lets everything at the end of the page be scrolled above the frame of the step."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const { host } = await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
    });
    assert.equal(host.children.length, 0);
    assert.equal(frameOf(document).parentElement, document.body);
    assert.equal(holeOf(document).parentElement, document.body);
    const style = window.getComputedStyle(holeOf(document));
    assert.equal(style.position, "fixed");
    assert.equal(window.getComputedStyle(frameOf(document)).position, "fixed");
  });
});

// Catches a dimming that covers the element the step lights up, or one that lies elsewhere than on its rectangle.
test("the dimming lies over the page round the element, which stands lit in a hole of the element's rectangle", async () => {
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800, scrollY: 300 });
    frameSize(window, FRAME);
    recordScrolls(window);
    await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
    });
    const hole = holeOf(document);
    assert.deepEqual(
      [hole.style.left, hole.style.top, hole.style.width, hole.style.height],
      ["200px", "100px", "400px", "80px"],
    );
    assert.match(
      window.getComputedStyle(hole).boxShadow,
      /var\(--tutorial-step-dim\)/,
    );
  });
});

// Catches a frame set at another distance from its element, or one that stays put in the window while the page
// moves its element. The frame stands in the coordinates of the window, as the hole does, so it lengthens no page,
// and takes its place anew at each scroll of the page.
test("the frame stands 12 px under its element in the coordinates of the window, and moves with it when the page scrolls", async () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800, scrollY: 300 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const rect = { left: 200, top: 100, right: 600, bottom: 180 };
    await drawStep(document, { rect });
    const frame = frameOf(document);
    // 180 + 12 = 192, whatever the page has scrolled.
    assert.deepEqual([frame.style.left, frame.style.top], ["200px", "192px"]);
    assert.doesNotMatch(frame.className, /stuck/);
    // The page scrolled 60 px further: the element from 40 to 120, the frame at 120 + 12 = 132.
    rect.top = 40;
    rect.bottom = 120;
    await inAct(() => document.dispatchEvent(new window.Event("scroll")));
    assert.equal(frame.style.top, "132px");
  });
});

// Catches a dimming and a frame that stay where they stood when the frame the element stands in scrolls it away.
test("the dimming and the frame move with their element when the frame the element stands in scrolls", async () => {
  // decision: D-529 "While a step or a window of the tutorial stands, the scrolling of the page and of the strip of a region by the wheel, by a finger and by the keys of scrolling — the arrows, Page Up and Page Down, Home and End — stays, and the frame of a step moves with its element"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800, scrollY: 300 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const rect = { left: 200, top: 100, right: 600, bottom: 180 };
    const { frame } = await drawStep(document, { rect });
    rect.top = 40;
    rect.bottom = 120;
    rect.left = 150;
    rect.right = 550;
    // A scroll of an element does not bubble; the page hears it in the capture phase.
    await inAct(() =>
      frame.dispatchEvent(new window.Event("scroll", { bubbles: false })),
    );
    const hole = holeOf(document);
    assert.deepEqual([hole.style.left, hole.style.top], ["150px", "40px"]);
    // 120 + 12 = 132, in the coordinates of the window.
    const step = frameOf(document);
    assert.deepEqual([step.style.left, step.style.top], ["150px", "132px"]);
  });
});

/**
 * Makes the page of `window` lay out as a browser does where a step's frame may lengthen it: the content is
 * `contentHeight` high, a frame that the game's stylesheet sets in the flow of the page's coordinates (`position:
 * absolute`) lengthens the scroll range to its own bottom, while one set in the window's coordinates (`position:
 * fixed`) lengthens nothing, and the page scrolled towards `scrollTo(target)` stands at the end of that range,
 * rounded down to a whole pixel, as Chromium's scroll offset stands. `lit` stands at `pageRect` of the page, so its
 * rectangle in the window follows the scroll. Returns `scrollTo`.
 */
function pageLengthenedByTheFrame(
  window,
  { width, height, contentHeight, frameHeight, lit, pageRect },
) {
  setPage(window, { width, height });
  const document = window.document;
  let target = 0;
  const range = () => {
    const frame = document.querySelector(".tutorial-step");
    if (frame === null) return contentHeight;
    if (window.getComputedStyle(frame).position === "fixed")
      return contentHeight;
    return Math.max(contentHeight, parseFloat(frame.style.top) + frameHeight);
  };
  Object.defineProperty(window, "scrollY", {
    configurable: true,
    get: () => Math.floor(Math.max(0, Math.min(target, range() - height))),
  });
  Object.defineProperty(lit, "getBoundingClientRect", {
    configurable: true,
    value: () => {
      const top = pageRect.top - window.scrollY;
      const bottom = pageRect.bottom - window.scrollY;
      return {
        left: pageRect.left,
        right: pageRect.right,
        top,
        bottom,
        x: pageRect.left,
        y: top,
        width: pageRect.right - pageRect.left,
        height: bottom - top,
      };
    },
  });
  return (to) => {
    target = to;
  };
}

// Catches a frame whose place feeds back into what it is placed from: a frame that lengthens the page and so moves
// the end of the scroll, which moves its element and its place again, without end. In the phone layout at 360 × 480
// px, a step at the content of the tab „Wyposażenie” at the end of the page, scrolled to its end, made React stop at
// its limit of nested updates and take the step down.
test("a step at the end of the page scrolled to its end stands, its place no longer moving the end of the scroll", async () => {
  // decision: D-529 "While a step or a window of the tutorial stands, the scrolling of the page and of the strip of a region by the wheel, by a finger and by the keys of scrolling — the arrows, Page Up and Page Down, Home and End — stays, and the frame of a step moves with its element; Space and Enter on a button of a step press that button."
  await withPage(async ({ window, document }) => {
    frameSize(window, { width: 344, height: 231 });
    recordScrolls(window);
    const style = document.createElement("style");
    style.textContent = gameStylesheetText();
    document.head.append(style);
    const lit = document.createElement("div");
    document.body.append(lit);
    // The element 344 px high, at the end of a page 818 px high, in a window 480 px high (the walk's numbers).
    const scrollTo = pageLengthenedByTheFrame(window, {
      width: 360,
      height: 480,
      contentHeight: 818,
      frameHeight: 231,
      lit,
      pageRect: { left: 8, top: 473.5, right: 352, bottom: 817.5 },
    });
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    await inAct(() =>
      root.render(
        createElement(ReactTutorialStep, {
          element: lit,
          heading: "Samouczek · 2 z 3",
          title: "Wyposażenie",
          text: TEXT,
          skip: { label: "Pomiń", onClick() {} },
          main: { label: "Dalej", onClick() {} },
        }),
      ),
    );
    let failure = null;
    try {
      scrollTo(9999);
      await inAct(() => document.dispatchEvent(new window.Event("scroll")));
    } catch (error) {
      failure = error.message.slice(0, 120);
    }
    assert.equal(failure, null);
    assert.ok(frameOf(document), "the step stands");
    // The page stands at its end, 818 - 480 = 338; the element in the window from 135.5 to 479.5, so the frame has
    // room neither under nor above it, nor at the bottom of the window, and stands under it, out of the window:
    // 479.5 + 12 = 491.5, in the coordinates of the window.
    assert.equal(window.scrollY, 338);
    assert.equal(frameOf(document).style.top, "491.5px");
  });
});

// Catches a frame that stays where it stood when the window changes its size.
test("the frame takes its place anew when the window changes its size", async () => {
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    await drawStep(document, {
      rect: { left: 200, top: 500, right: 600, bottom: 600 },
    });
    // Under: 600 + 12 = 612, ending at 762 in a window 800 high.
    assert.equal(frameOf(document).style.top, "612px");
    setPage(window, { width: 1400, height: 700 });
    await inAct(() => window.dispatchEvent(new window.Event("resize")));
    // 762 > 700, so above: 500 - 12 - 150 = 338.
    assert.equal(frameOf(document).style.top, "338px");
  });
});

// Catches a frame in the phone layout that runs off the bottom of the window where it could stick there, or one
// stuck there in the coordinates of the page, so that it would scroll away with the page.
test("in the phone layout a frame with no room under its element sticks to the bottom of the window", async () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear"
  // decision: D-501 "The screens build every hint of the tutorial (D-482) from two shared controls: the step, which lights up its element on the dimmed screen and stands beside it, and the window in the middle of the screen."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 360, height: 640, scrollY: 900 });
    frameSize(window, PHONE_FRAME);
    recordScrolls(window);
    await drawStep(document, {
      rect: { left: 8, top: 700, right: 352, bottom: 900 },
    });
    const frame = frameOf(document);
    assert.match(frame.className, /\bstuck\b/);
    assert.equal(window.getComputedStyle(frame).position, "fixed");
    // 640 - 8 - 180 = 452, in the coordinates of the window.
    assert.deepEqual([frame.style.left, frame.style.top], ["8px", "452px"]);
  });
});

// Catches a frame laid on the menu bar or the row of warnings, which stand in the header of the page.
test("the frame keeps off the header of the page, which holds the menu bar and the row of warnings", async () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 720 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const header = document.createElement("header");
    document.body.prepend(header);
    measured(header, { left: 0, top: 0, right: 1400, bottom: 100 });
    await drawStep(document, {
      rect: { left: 100, top: 230, right: 1100, bottom: 600 },
    });
    // Above would be 68, on the header, and neither side has room; under is 612, out of the window.
    assert.equal(frameOf(document).style.top, "612px");
  });
});

// Catches a frame laid on a zone the place of the step asks it to keep clear.
test("the frame keeps off each zone the step is given to keep clear", async () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings, each zone marked in that header, such as the open menu „Konto”, and each zone the screen gives the step, such as a bar pinned to the bottom of the window"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 720 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const bar = document.createElement("div");
    document.body.append(bar);
    measured(bar, { left: 0, top: 400, right: 1400, bottom: 460 });
    await drawStep(document, {
      rect: { left: 100, top: 200, right: 500, bottom: 260 },
      props: { keepClear: [bar] },
    });
    // Under, 272 to 422, would lie on the zone; above: 200 - 12 - 150 = 38.
    assert.equal(frameOf(document).style.top, "38px");
  });
});

// Catches a step that does not bring its element into view, scrolls it elsewhere than to the middle of the window,
// or scrolls the page again at every drawing, so that the player could not scroll it away.
test("when it stands, the step scrolls its element to the middle of the window once, and again for a new element", async () => {
  // decision: D-536 "When a step of a first visit or of the first map run stands at its element, the page scrolls once, of the scrolls it can make at which that place holds the frame whole in the window, to the one that leaves the least of the element out of the window, then the least of it above the window, then the middle of the element nearest to the middle of the window"
  // decision: D-536 "A scroll of the player afterwards is the player's, and the step scrolls the page again only when it stands at another element."
  // decision: D-529 "While a step or a window of the tutorial stands, the scrolling of the page and of the strip of a region by the wheel, by a finger and by the keys of scrolling — the arrows, Page Up and Page Down, Home and End — stays"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    pageHeight(window, 3000);
    frameSize(window, FRAME);
    const scrolls = recordScrolls(window);
    const { show, frame } = await drawStep(document, {
      rect: { left: 200, top: 600, right: 600, bottom: 680 },
    });
    // The element's middle, 640, to the window's, 400: 240, where the frame stands under it, 440 + 12 to 602.
    assert.deepEqual(scrolls, [{ top: 240 }]);
    await show({ title: "Ciało" });
    assert.equal(scrolls.length, 1, "a drawing anew scrolls nothing");
    const next = document.createElement("div");
    next.id = "next";
    frame.append(next);
    measured(next, { left: 200, top: 700, right: 600, bottom: 780 });
    await show({ element: next });
    // 740 - 400 = 340.
    assert.deepEqual(scrolls[1], { top: 340 });
  });
});

// Catches a step of a later moment that scrolls the page by itself while the map run goes on, its element already in
// the window, and so takes the header of the map run with „Pauza” out of it; or one that leaves an element wholly out
// of the window unseen; or one that scrolls such an element further than brings it and its frame into the window.
test("a step of a later moment at an element shorter than the window scrolls the page only where less than half of the element stands in the window, and then as little as brings both in", async () => {
  // decision: D-536 "A step of a later moment scrolls the page only where less than half of its element stands in the window"
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  const scrollsAt = async (rect) => {
    let scrolls = null;
    await withPage(async ({ window, document }) => {
      setPage(window, { width: 1400, height: 800 });
      pageHeight(window, 3000);
      frameSize(window, FRAME);
      scrolls = recordScrolls(window);
      await drawStep(document, { rect, props: { later: true } });
    });
    return scrolls;
  };
  // In the window, though not at its middle (a step of a path scrolls it by 240 to the middle): nothing.
  assert.deepEqual(
    await scrollsAt({ left: 200, top: 600, right: 600, bottom: 680 }),
    [],
  );
  // Partly in the window, its bottom 40 px under the window's: nothing.
  assert.deepEqual(
    await scrollsAt({ left: 200, top: 760, right: 600, bottom: 840 }),
    [],
  );
  // Wholly under the window, from 900 to 980: the least scroll that shows the element whole with the frame whole
  // beside it, the frame above it, 180, which brings the element's bottom to the window's, 800, and the frame from
  // 720 - 12 - 150 = 558; under it the frame would need 342 (980 - 342 + 12 + 150 = 800), and the middle 540.
  assert.deepEqual(
    await scrollsAt({ left: 200, top: 900, right: 600, bottom: 980 }),
    [{ top: 180 }],
  );
});

// Catches a step of a later moment whose element stands partly in the window while its frame has no place in it, left
// so that the player has to scroll to find „Rozumiem”.
test("a step of a later moment whose frame has no place in the window as the page stands scrolls the least that brings it in", async () => {
  // decision: D-536 "A step of a later moment scrolls the page only where less than half of its element stands in the window, or less than half of the window's height for an element taller than the window, or where that place gives its frame no room whole in the window"
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800, scrollY: 300 });
    pageHeight(window, 3000);
    frameSize(window, FRAME);
    const scrolls = recordScrolls(window);
    // The element across the window from 150 to 900, its bottom 100 px under the window: under it the frame would
    // stand from 912, above it from 150 - 12 - 150 = -12, and neither side has room. A scroll 12 px up stands the frame
    // above the element from 0; under it the frame would need 262 px down (900 - 262 + 12 + 150 = 800).
    await drawStep(document, {
      rect: { left: 8, top: 150, right: 1392, bottom: 900 },
      props: { later: true },
    });
    assert.deepEqual(scrolls, [{ top: 288 }]);
  });
});

// Catches a step of a later moment whose frame lies on the open menu „Konto”, or whose dimming lies over that menu, so
// that „Wyloguj” no longer answers a click while the step stands (fix after „Pokaż podpowiedzi od nowa”, D-528).
test("a step of a later moment keeps its frame off the open menu „Konto”, which stands over the dimming", async () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings, each zone marked in that header, such as the open menu „Konto”"
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1280, height: 720 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const header = document.createElement("header");
    document.body.prepend(header);
    measured(header, { left: 0, top: 0, right: 1280, bottom: 60 });
    await inAct(() => {
      const bar = createMenuBar({
        client: { sendConfirmationMessage: () => new Promise(() => {}) },
        onLogout() {},
        onRestoreHints() {},
        props: {
          account: {
            id: "a1",
            email: "ala@example.test",
            emailConfirmed: true,
          },
          screen: { kind: "headquarters" },
          returnEntry: null,
          registrationMessage: null,
          logout: { waiting: false, sentence: null, unavailable: false },
        },
      });
      header.append(bar.element);
    });
    const account = [...header.querySelectorAll("button")];
    await press(account.find((button) => button.textContent === "Konto"));
    const menu = header.querySelector(".account-menu-block");
    // The open menu hangs under the header, from 60 to 300, across 800 to 1100.
    measured(menu, { left: 800, top: 60, right: 1100, bottom: 300 });
    // Under the element the frame would stand from 152, across 892 to 1272, on the menu; above it from -62, on the
    // header; at its left, from 1110 - 12 - 380 = 718, on the menu. It stands under the element past the menu, at 300.
    const { root } = await drawStep(document, {
      rect: { left: 1110, top: 100, right: 1270, bottom: 140 },
      props: { later: true },
    });
    assert.deepEqual(
      [frameOf(document).style.left, frameOf(document).style.top],
      ["892px", "300px"],
    );
    const hole = Number(window.getComputedStyle(holeOf(document)).zIndex);
    const lifted = Number(window.getComputedStyle(menu).zIndex);
    assert.ok(lifted > hole, "the open menu stands over the dimming");
    const { block } = await drawLoss(document);
    const loss = Number(window.getComputedStyle(block).zIndex);
    assert.ok(lifted > loss, "and over a sentence of a loss under the bar");
    await inAct(() => root.unmount());
    assert.equal(window.getComputedStyle(menu).zIndex, "2");
  });
});

// Catches a step on the page of a map in the phone layout that lays its frame on the bar pinned to the bottom of the
// window, which holds „Wejdź →”, rather than scrolling the page so that the frame stands under the element.
test("on a page with a bar pinned to the bottom of the window, the step scrolls so that its frame stands under its element, off the bar", async () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings, each zone marked in that header, such as the open menu „Konto”, and each zone the screen gives the step, such as a bar pinned to the bottom of the window"
  // decision: D-482 "A step or a window lies over the screen (D-40) and moves nothing, save that in the phone layout (D-396) the end of the page holds, from the moment a step of a later moment stands until that hint is gone, as much blank room as lets everything at the end of the page be scrolled above the frame of the step."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 360, height: 740, scrollY: 300 });
    pageHeight(window, 2000);
    frameSize(window, GOAL_FRAME);
    const scrolls = recordScrolls(window);
    const header = document.createElement("header");
    document.body.prepend(header);
    measured(header, HEADER);
    const bar = document.createElement("div");
    bar.style.position = "sticky";
    document.body.append(bar);
    measured(bar, BAR);
    const rect = { ...GOAL };
    await drawStep(document, { rect, props: { keepClear: [bar] } });
    // 300 + 40.
    assert.deepEqual(scrolls, [{ top: 340 }]);
    // Until the scroll lands, the frame stands off the bar, the header and the element, under the element past the
    // bar, out of the window.
    assert.equal(frameOf(document).style.top, "740px");
    // The scroll lands: the element 40 px higher, from 235 to 424, the header with it; the frame under it, at
    // 424 + 12 = 436, its bottom at the bar's top.
    rect.top = 235;
    rect.bottom = 424;
    measured(header, { ...HEADER, top: -40, bottom: 76 });
    await inAct(() => document.dispatchEvent(new window.Event("scroll")));
    assert.equal(frameOf(document).style.top, "436px");
    assert.doesNotMatch(frameOf(document).className, /stuck/);
  });
});

/** Puts a sentence of a loss into `main` above what the page holds, as the page does; returns its row and its block. */
async function drawLoss(document) {
  const main = document.createElement("main");
  let sentences;
  await inAct(() => {
    sentences = createPageSentences({
      sentences: [
        { role: "positive", text: "Adres e-mail potwierdzony." },
        { role: "refused-load", text: "Zapis był uszkodzony." },
      ],
      onClose() {},
    });
    main.append(sentences.element);
  });
  document.body.prepend(main);
  return { sentences, block: main.querySelector(".page-loss") };
}

// Catches a frame that lies on a sentence of a loss, over its „Zamknij”, or that keeps its place when the sentence has
// left and its element has moved up.
test("the frame of a step keeps off a sentence of a loss, and takes its place anew when the sentence leaves", async () => {
  // decision: D-536 "Under its element, above it and stuck to the bottom of the window, the frame stands level with the left edge of its element, moved so that it stands at least 8 px from the left and the right edge of the window, and the zones kept clear are the header of the page, with the menu bar and the row of warnings, each zone marked in that header, such as the open menu „Konto”, and each zone the screen gives the step, such as a bar pinned to the bottom of the window, and each sentence of a loss that stands until the player closes it (D-286)"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 400 });
    frameSize(window, { width: 380, height: 160 });
    recordScrolls(window);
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
    const { sentences, block } = await drawLoss(document);
    measured(block, { left: 16, top: 60, right: 1384, bottom: 200 });
    // Under the element the frame would end at 360 + 12 + 160, out of the window; above it, from 128, it would lie on
    // the sentence; so it stands at the right of the element.
    const rect = { left: 16, top: 300, right: 600, bottom: 360 };
    await drawStep(document, { rect });
    assert.deepEqual(
      [frameOf(document).style.left, frameOf(document).style.top],
      ["612px", "232px"],
    );
    // The sentence leaves and the element moves up by its 140 px and the space under it.
    await inAct(() => sentences.update([]));
    rect.top = 148;
    rect.bottom = 208;
    const row = observed.find(({ element }) => element === sentences.element);
    assert.ok(row, "the step hears of a change of the row");
    await inAct(() => row.notify());
    assert.deepEqual(
      [frameOf(document).style.left, frameOf(document).style.top],
      ["16px", "220px"],
    );
  });
});

// Catches a sentence of a loss dimmed with the rest of the page while a step stands, and a sentence with no button,
// such as that of a confirmed address, lit with it.
test("while a step stands, a sentence of a loss lies over the dimming and a sentence with no button does not", async () => {
  // decision: D-529 "A sentence of a loss, which stands above every screen until the player closes it (D-286), stands light too"
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const { sentences, block } = await drawLoss(document);
    const { root } = await drawStep(document, {
      rect: { left: 200, top: 300, right: 600, bottom: 380 },
    });
    const hole = Number(window.getComputedStyle(holeOf(document)).zIndex);
    const light = window.getComputedStyle(block);
    assert.equal(light.position, "relative");
    assert.ok(Number(light.zIndex) > hole);
    const plain = sentences.element.querySelector(".confirmation-notice");
    assert.equal(window.getComputedStyle(plain).zIndex, "auto");
    await inAct(() => root.unmount());
    assert.equal(window.getComputedStyle(block).zIndex, "auto");
  });
});

// Catches a scroll to the element that moves smoothly under the setting for reduced motion, or never smoothly. The
// setting is read by the stylesheet alone, since the view reads it in TypeScript for the scene and the camp picture only (D-04).
test("the scroll to the element is smooth only where the system's setting asks for no less motion", () => {
  // decision: D-04 "The browser view draws the game only from the game state, the game's content data, the moment of the browser's clock, which it reads and passes to the simulation, the address of the page for the screen it shows (D-281), the system's setting for reduced motion for the scene (D-317)"
  const parts = gameStylesheetText().split(
    "@media (prefers-reduced-motion: no-preference)",
  );
  // Each part after the first begins with the block of the setting, which ends at the first `}` at the start of
  // a line; what follows it, and the first part, stand outside the setting.
  const inside = parts
    .slice(1)
    .map((part) => part.slice(0, part.indexOf("\n}")));
  const outside = [
    parts[0],
    ...parts.slice(1).map((part) => part.slice(part.indexOf("\n}"))),
  ].join("\n");
  const smoothRule =
    /:has\([^)]*\.tutorial-step[^)]*\)[^{]*\{[^}]*scroll-behavior:\s*smooth/;
  assert.ok(
    inside.some((block) => smoothRule.test(block)),
    "a rule under the setting makes the scroll smooth",
  );
  assert.doesNotMatch(
    outside,
    /tutorial-step[^{]*\{[^}]*scroll-behavior/,
    "no rule outside the setting makes it smooth",
  );
});

// Catches the row of warnings under the menu bar dimmed with the rest of the page while a step stands.
test("while a step stands, the row of warnings under the menu bar lies over the dimming", async () => {
  // decision: D-529 "While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light."
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, FRAME);
    recordScrolls(window);
    const header = document.createElement("header");
    const warning = document.createElement("p");
    warning.className = "save-line";
    header.append(warning);
    document.body.prepend(header);
    const { root } = await drawStep(document, {
      rect: { left: 200, top: 100, right: 600, bottom: 180 },
    });
    const hole = Number(window.getComputedStyle(holeOf(document)).zIndex);
    const row = window.getComputedStyle(warning);
    assert.equal(row.position, "relative");
    assert.ok(Number(row.zIndex) > hole, "the row stands over the dimming");
    await inAct(() => root.unmount());
    assert.equal(
      window.getComputedStyle(warning).zIndex,
      "auto",
      "with no step the row keeps its own layer",
    );
  });
});

/**
 * The scrolls of a page scrolled to 1000 px when a step of a later moment comes to stand at an element from 10 to 85,
 * under what sticks to the top of the window there, each of the height given: the row of a waiting journey (D-1472),
 * and a bar of tabs under it, in a box that holds the element too.
 */
async function scrollsUnderStuck({ width, height, row = 0, bar = 0 }) {
  const scrolls = [];
  await withPage(async ({ document, window }) => {
    setPage(window, { width, height, scrollY: 1000 });
    pageHeight(window, 3000);
    window.scrollTo = (options) => scrolls.push(options);
    const area = document.createElement("div");
    const element = document.createElement("div");
    area.append(element);
    document.body.append(area);
    measured(element, { left: 8, top: 10, right: 352, bottom: 85 });
    if (row > 0) {
      const sign = document.createElement("div");
      sign.className = "journey-sign";
      document.body.prepend(sign);
      measured(sign, { left: 0, top: 0, right: width, bottom: row });
    }
    if (bar > 0) {
      const tabs = document.createElement("div");
      tabs.className = "tab-bar";
      tabs.style.position = "sticky";
      area.prepend(tabs);
      measured(tabs, { left: 0, top: row, right: width, bottom: row + bar });
    }
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    await inAct(() =>
      root.render(
        createElement(ReactTutorialStep, {
          element,
          later: true,
          heading: "Podpowiedź",
          title: "Pomarańczowy pasek",
          text: TEXT,
          main: { label: "Rozumiem", onClick: () => {} },
        }),
      ),
    );
    await inAct(() => root.unmount());
  });
  return scrolls;
}

// Catches a step that does not see the bar of tabs that sticks over the element it lights up, so its scroll
// leaves the element under the bar once the page is scrolled to it, and one that forgets the bar or the row of a
// waiting journey where the bar sticks under that row.
test("on a phone a step scrolls its element from under the bar of tabs that sticks over it, under the row of a waiting journey too", async () => {
  // decision: D-1193 "In the phone layout, a bar of tabs that sticks to the top of the window, or there to the foot of the row of a journey that waits (D-1472), and stands before the element in a box that holds both lies over the element once the page scrolls it there"
  const phone = { width: 360, height: 640 };
  // The element's top goes to the foot of the bar: from 10 to 52, and with the row above the bar to 48 + 52.
  assert.deepEqual(await scrollsUnderStuck({ ...phone, bar: 52 }), [
    { top: 1000 - 42 },
  ]);
  assert.deepEqual(await scrollsUnderStuck({ ...phone, row: 48, bar: 52 }), [
    { top: 1000 - 90 },
  ]);
});

/** A step of a later moment at `#lit` on a phone 360 × 640 px, its frame 344 × 180. */
async function drawLaterOnPhone(window, document, rect) {
  setPage(window, { width: 360, height: 640 });
  pageHeight(window, 3000);
  frameSize(window, PHONE_FRAME);
  const scrolls = recordScrolls(window);
  const drawn = await drawStep(document, { rect, props: { later: true } });
  return { scrolls, ...drawn };
}

// Catches a frame of a later step that stands under its element on a phone, over the rules below it, or a page that
// scrolls again when the player moves the element under the frame.
test("on a phone the frame of a later step sticks to the bottom, and the page scrolls once for an element it would cover", async () => {
  // decision: D-536 "The frame of a step of the tutorial (D-501) stands at the first of these places at which it lies whole in the window and on neither its element nor a zone kept clear: 12 px under its element; in the phone layout (D-396), stuck to the bottom of the window, 8 px above its edge; 12 px above its element; and beside its element, 12 px from it at its right, then at its left, level with the element's top, moved into the window where that top stands out of it, and at least 8 px from every edge of the window; a step of a later moment in the phone layout takes the place at the bottom first."
  // decision: D-536 "In the phone layout, where the frame stuck to the bottom of the window would cover the element a step of a later moment comes to stand at, the page scrolls once too, only as far as brings the element above the frame."
  // decision: D-536 "A scroll of the player afterwards is the player's, and the step scrolls the page again only when it stands at another element."
  await withPage(async ({ window, document }) => {
    const rect = { left: 8, top: 400, right: 352, bottom: 500 };
    const { scrolls } = await drawLaterOnPhone(window, document, rect);
    // Stuck from 640 - 8 - 180 = 452; the element's bottom goes to 440.
    assert.deepEqual(scrolls, [{ top: 60 }]);
    Object.assign(rect, { top: 340, bottom: 440 });
    await inAct(() => document.dispatchEvent(new window.Event("scroll")));
    assert.equal(frameOf(document).style.top, "452px");
    assert.match(frameOf(document).className, /\bstuck\b/);
    // The player scrolls the element back under the frame: above it, 400 - 12 - 180 = 208, and no scroll.
    Object.assign(rect, { top: 400, bottom: 500 });
    await inAct(() => document.dispatchEvent(new window.Event("scroll")));
    assert.equal(frameOf(document).style.top, "208px");
    assert.equal(scrolls.length, 1);
  });
});

// Catches a frame that lies on an open bottom sheet and its buttons, or one that keeps its place when a sheet
// opens, has slid in, or closes.
test("on a phone the frame of a later step stands above an open sheet and takes its place anew as sheets come and go", async () => {
  // decision: D-536 "That frame stands above each zone kept clear there, an open sheet with its buttons included"
  await withPage(async ({ window, document }) => {
    await drawLaterOnPhone(window, document, {
      left: 8,
      top: 20,
      right: 352,
      bottom: 100,
    });
    assert.equal(frameOf(document).style.top, "452px");
    const sheet = document.createElement("section");
    sheet.className = "over-screen-sheet";
    const slide = { left: 0, top: 640, right: 360, bottom: 940 };
    measured(sheet, slide);
    await inAct(async () => document.body.append(sheet));
    // The sheet slides in, then stands from 400: 400 - 8 - 180 = 212.
    Object.assign(slide, { top: 400, bottom: 640 });
    await inAct(() =>
      sheet.dispatchEvent(new window.Event("animationend", { bubbles: true })),
    );
    assert.equal(frameOf(document).style.top, "212px");
    await inAct(async () => sheet.remove());
    assert.equal(frameOf(document).style.top, "452px");
  });
});

/** The blank room the root of the page holds for the end of the page. */
const roomOf = (document) =>
  document.documentElement.style.getPropertyValue("--tutorial-step-room");

// Catches a page with no room, or too little, under a frame stuck to its bottom, a room that follows an open sheet
// or goes when the frame stands elsewhere, and a room left behind by a hint that is gone.
test("on a phone a later step holds blank room at the end of the page from the frame at the bottom, until it is gone", async () => {
  // decision: D-482 "A step or a window lies over the screen (D-40) and moves nothing, save that in the phone layout (D-396) the end of the page holds, from the moment a step of a later moment stands until that hint is gone, as much blank room as lets everything at the end of the page be scrolled above the frame of the step."
  await withPage(async ({ window, document }) => {
    const rect = { left: 8, top: 20, right: 352, bottom: 100 };
    const { root } = await drawLaterOnPhone(window, document, rect);
    // 180 of the frame, 8 to the edge and 12 to what stands above it.
    assert.equal(roomOf(document), "200px");
    const sheet = document.createElement("section");
    sheet.className = "over-screen-sheet";
    measured(sheet, { left: 0, top: 400, right: 360, bottom: 640 });
    await inAct(async () => document.body.append(sheet));
    assert.equal(roomOf(document), "200px");
    // The player scrolls the element under the place at the bottom, so the frame stands above it.
    Object.assign(rect, { top: 420, bottom: 500 });
    await inAct(() => document.dispatchEvent(new window.Event("scroll")));
    assert.equal(roomOf(document), "200px");
    await inAct(() => root.unmount());
    assert.equal(roomOf(document), "");
  });
});

// Catches a page that loses its blank room from under the window with no scroll of the hint, whose own
// correction would close an open sheet.
test("a step gone at the end of the page scrolls it back as a hint does, before the blank room goes", async () => {
  await withPage(async ({ window, document }) => {
    const rect = { left: 8, top: 20, right: 352, bottom: 100 };
    const { root } = await drawLaterOnPhone(window, document, rect);
    // The end of a page 3000 px high in a window of 640 px.
    setPage(window, { width: 360, height: 640, scrollY: 2360 });
    const seen = [];
    window.scrollTo = (options) => {
      seen.push([options, roomOf(document), hintScrolls(document)]);
    };
    await inAct(() => root.unmount());
    assert.deepEqual(seen, [
      [{ top: 2160, behavior: "instant" }, "200px", true],
    ]);
  });
});

// Catches the one scroll measured while the fonts still load, which then leaves the element under the frame.
test("a later step whose page still loads its fonts scrolls once they stand", async () => {
  // decision: D-536 "In the phone layout, where the frame stuck to the bottom of the window would cover the element a step of a later moment comes to stand at, the page scrolls once too, only as far as brings the element above the frame."
  await withPage(async ({ window, document }) => {
    let stand;
    const ready = new Promise((resolve) => {
      stand = resolve;
    });
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: { status: "loading", ready },
    });
    const rect = { left: 8, top: 400, right: 352, bottom: 500 };
    const { scrolls } = await drawLaterOnPhone(window, document, rect);
    assert.deepEqual(scrolls, []);
    // The lines above grow by 20 px as the fonts stand.
    Object.assign(rect, { top: 420, bottom: 520 });
    await inAct(async () => stand());
    assert.deepEqual(scrolls, [{ top: 80 }]);
  });
});

// Catches a step that does not see the row of a waiting journey that sticks to the top of the window
// (D-1472), in either layout: its scroll would leave the element it lights up under the row.
test("a step scrolls its element from under the row of a waiting journey that sticks over it, on a phone and on a computer", async () => {
  // decision: D-1193 "In both layouts that row lies so over an element that stands after it in the page."
  for (const area of [
    { width: 360, height: 640 },
    { width: 1280, height: 720 },
  ])
    assert.deepEqual(
      await scrollsUnderStuck({ ...area, row: 48 }),
      [{ top: 1000 - 38 }],
      `${area.width} px wide`,
    );
});

// Catches a frame that stays where its element was when a journey in the background comes to wait, whose row under
// the menu bar moves the page down with no scroll and no change of a size the step would hear of.
test("a step takes its place anew when the row of a waiting journey comes and when it leaves", async () => {
  await withPage(async ({ window, document }) => {
    setPage(window, { width: 1400, height: 800 });
    frameSize(window, { width: 380, height: 160 });
    recordScrolls(window);
    const host = document.createElement("div");
    host.className = "journey-sign-host";
    document.body.prepend(host);
    const rect = { left: 16, top: 300, right: 600, bottom: 360 };
    await drawStep(document, { rect });
    const top = () => frameOf(document).style.top;
    assert.equal(top(), "372px");
    const sign = document.createElement("div");
    sign.className = "journey-sign";
    await inAct(() => {
      rect.top += 48;
      rect.bottom += 48;
      host.append(sign);
    });
    assert.equal(top(), "420px");
    await inAct(() => {
      rect.top -= 48;
      rect.bottom -= 48;
      sign.remove();
    });
    assert.equal(top(), "372px");
  });
});

// Catches a step whose buttons leave the window when a journey in the background comes to wait: its row moves the
// element down, the frame loses its place above it, and the one under it lies out of the window; and one that takes
// the page back from a player who scrolled the frame away.
test("a step scrolls the page again where the row of a waiting journey takes its frame out of the window, and only there", async () => {
  // decision: D-1551 "Where the row of a journey that waits (D-1472) comes while a step of the tutorial stands, and so moves the frame of the step, which stood whole in the window, partly or wholly out of it, the page scrolls once more, as it does when the step comes to stand at its element (D-536)."
  // decision: D-1551 "A step whose frame stays whole in the window then, or of which the player had scrolled a part out of it before, scrolls nothing."
  const moved = async ({ top, scrolledTo = top, later = false }) => {
    const scrolls = [];
    await withPage(async ({ window, document }) => {
      setPage(window, { width: 1280, height: 720, scrollY: 200 });
      pageHeight(window, 3000);
      frameSize(window, { width: 380, height: 268 });
      window.scrollTo = (options) => scrolls.push(options);
      const host = document.createElement("div");
      host.className = "journey-sign-host";
      document.body.prepend(host);
      const rect = { left: 16, top, right: 1264, bottom: top + 193 };
      await drawStep(document, { rect, props: { later } });
      scrolls.length = 0;
      rect.top = scrolledTo;
      rect.bottom = scrolledTo + 193;
      await inAct(() => document.dispatchEvent(new window.Event("scroll")));
      const sign = document.createElement("div");
      sign.className = "journey-sign";
      measured(sign, { left: 0, top: 10, right: 1280, bottom: 58 });
      await inAct(() => {
        rect.top += 48;
        rect.bottom += 48;
        host.append(sign);
      });
    });
    return scrolls;
  };
  // The frame stood above the element, from 0 to 268. The row takes that place, and under the element, from 328 to
  // 521, the frame needs 521 + 12 + 268 = 801 of the 720 px: 81.
  assert.deepEqual(await moved({ top: 280 }), [{ top: 200 + 81 }]);
  // A step of a later moment stands at the same places, and 81 is the least that brings its frame in too.
  assert.deepEqual(await moved({ top: 280, later: true }), [{ top: 200 + 81 }]);
  // The frame under the element, from 305 to 573, stays whole at 353 to 621.
  assert.deepEqual(await moved({ top: 100 }), []);
  // The player scrolled the frame out of the window before the row came.
  assert.deepEqual(await moved({ top: 280, scrolledTo: -300 }), []);
});
