// The frame of a hint of the tutorial, the shared control ReactHints (D-482, D-44), on the document
// imitation of tests/view/page-document.mjs (D-264). jsdom lays nothing out, so each case gives the
// boxes itself, as tests/view/rule-window.test.mjs does; the look of the frame is the browser check's
// (D-88). The frame counts as shown once a part of it stands on the screen, takes the controls after
// it in its area and under its box out of reach while it stands, and a window of a rule lying over it
// takes the frame's close button out of reach and nothing inside the window.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";

// The boxes of the probes, the controls of the screen around the frame, as `[top, bottom]`.
const PROBES = {
  before: [120, 160],
  under: [160, 180],
  elsewhere: [400, 440],
  "other-area": [120, 160],
  "in-over": [160, 190],
};

// Made-up hints, as a screen gives them; each text is unique, so a case finds its frame's box by it.
const FIRST = "Pierwsza podpowiedź.";
const SECOND = "Druga podpowiedź.";
const ALL_HINTS = [
  { id: "1", text: FIRST },
  { id: "2", text: SECOND },
];

/** The props of the control: the hints, the handlers that do nothing and no window over it, unless given. */
function propsOf(overrides) {
  return {
    hints: ALL_HINTS,
    onClose() {},
    onShown() {},
    over: null,
    ...overrides,
  };
}

/**
 * The box of `element` as `boxes` gives it: the box of a frame for the frame and every element inside
 * it, the box `boxes.panel` for a window over the frame, a probe's own box for a probe, and none, the
 * zero box, for the rest of the page.
 */
function boxOf(element, boxes) {
  const frame = element.closest(".hint");
  if (frame !== null) {
    return boxes[frame.querySelector(".hint-text").textContent];
  }
  if (element.matches(".rule-panel")) return boxes.panel;
  return PROBES[element.dataset.probe];
}

/** Gives each element of the page the box `boxes` gives it, read at each call so that a case can move it. */
function layOut(window, boxes) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const [top, bottom] = boxOf(this, boxes) ?? [0, 0];
    return { top, bottom, left: 0, right: 0, width: 0, height: bottom - top };
  };
}

function area(document) {
  const element = document.createElement("div");
  element.className = "screen-area";
  return element;
}

function probe(document, name) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.probe = name;
  button.textContent = name;
  return button;
}

/**
 * The screen the frame lies over: two areas of the screen, one after the other. The frame's host
 * stands in the first between a probe before it and probes after it; the second holds a probe too.
 */
function screen(document) {
  const first = area(document);
  const second = area(document);
  const host = document.createElement("div");
  first.append(
    probe(document, "before"),
    host,
    probe(document, "under"),
    probe(document, "elsewhere"),
  );
  second.append(probe(document, "other-area"));
  document.body.append(first, second);
  return { host };
}

/** A window of a rule as the screen puts it over the frame: a `.rule-panel` holding a control. */
function windowOver(document, host) {
  const panel = document.createElement("div");
  panel.className = "rule-panel";
  panel.append(probe(document, "in-over"));
  host.after(panel);
  return panel;
}

/**
 * Draws the control into `host` and returns the way to draw it again, which a screen does whenever
 * the page it stands on changes. The control is loaded here, so a case that needs it fails on its
 * missing module alone.
 */
async function mountHints(host, props) {
  const { ReactHints } =
    await import("../../dist/browser/view/controls/react-hint.js");
  const root = createRoot(host);
  const render = (next) =>
    inAct(() => root.render(createElement(ReactHints, next)));
  await render(props);
  return render;
}

/** The names of the probes that stand out of reach, in the order the page holds them. */
function inertProbes(document) {
  return [...document.querySelectorAll("[data-probe]")]
    .filter((each) => each.hasAttribute("inert"))
    .map((each) => each.dataset.probe);
}

const closeButton = (document) => document.querySelector("aside.hint button");
const sorted = (list) => [...list].sort();

// Breaks: a frame counted as shown in a hidden page, where the player never saw it, or one counted
// again at each drawing of the page.
test("a hint counts as shown once it stands on the screen, once for each, and not while an ancestor of its frame holds hidden", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ document }) => {
    const page = document.createElement("div");
    page.hidden = true;
    document.body.append(page);
    const host = document.createElement("div");
    page.append(host);
    const shown = [];
    const onShown = (id) => shown.push(id);
    const render = await mountHints(host, propsOf({ onShown }));
    assert.deepEqual(shown, [], "a frame in a hidden page is not shown");

    page.hidden = false;
    await render(propsOf({ onShown }));
    assert.deepEqual(sorted(shown), ["1", "2"], "each hint once it stands");
    await render(propsOf({ onShown }));
    assert.deepEqual(sorted(shown), ["1", "2"], "no hint is counted twice");
  });
});

// Breaks: a control before the frame, or one in another area, taken out of reach; a control under the
// frame's box that is out of reach nowhere; the frame's own close button out of reach, which the
// player could not press; reach not given back when the frame goes.
test("while the frame stands, only the controls after it in its area and under its box are out of reach, its own close button is not, and reach comes back when it goes", async () => {
  // decision: D-288 "It is as tall as its content and stands directly under the row of the rule or the header of the rule group that opened it, lying over the rows below it; the rows above the window and below its lower edge stay in sight and are tapped and clicked as before, and the rows it lies over are out of the reach of the keyboard and the mouse while it stands."
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [100, 200] });
    const { host } = screen(document);
    const render = await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    assert.deepEqual(inertProbes(document), ["under"]);
    assert.equal(closeButton(document).hasAttribute("inert"), false);

    await press(closeButton(document));
    await render(propsOf({ hints: [] }));
    assert.equal(closeButton(document), null, "the frame is gone");
    assert.deepEqual(inertProbes(document), [], "every control in reach again");
  });
});

// Breaks: a window over the frame that takes the controls inside it out of reach, which the player
// must press to close it; a close button of a frame under the window left in reach, which the
// keyboard and the mouse then reach through the window; the frame's close button out of reach after
// the window goes.
test("with a window over the frame, the frame's close button is out of reach and nothing inside the window is, and both are given back when the window goes", async () => {
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [150, 200], panel: [100, 300] });
    const { host } = screen(document);
    const panel = windowOver(document, host);
    const render = await mountHints(
      host,
      propsOf({ hints: [ALL_HINTS[0]], over: panel }),
    );
    assert.deepEqual(
      inertProbes(document),
      ["under"],
      "the frame's own reach, and nothing inside the window",
    );
    assert.equal(
      closeButton(document).hasAttribute("inert"),
      true,
      "the close button of a frame lying under the window",
    );

    panel.remove();
    await render(propsOf({ hints: [ALL_HINTS[0]], over: null }));
    assert.deepEqual(
      inertProbes(document),
      ["under"],
      "the frame's reach stays",
    );
    assert.equal(
      closeButton(document).hasAttribute("inert"),
      false,
      "the close button in reach once the window goes",
    );
  });
});

// Breaks: a frame counted as shown while the window covers its box whole, which spends the hint on a
// moment in which the player did not see it; a frame that is never counted once a part of it lies
// outside the window; a frame counted twice.
test("a frame whose box lies whole under the window is not shown while it covers it, and counts as shown once a part of its box lies outside", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ document, window }) => {
    const boxes = {
      [FIRST]: [150, 200],
      [SECOND]: [400, 440],
      panel: [100, 300],
    };
    layOut(window, boxes);
    const { host } = screen(document);
    const panel = windowOver(document, host);
    const shown = [];
    const onShown = (id) => shown.push(id);
    const render = await mountHints(host, propsOf({ onShown, over: panel }));
    assert.deepEqual(
      shown,
      ["2"],
      "the frame lying whole under the window spends nothing",
    );

    boxes[FIRST] = [250, 350];
    await render(propsOf({ onShown, over: panel }));
    assert.deepEqual(
      sorted(shown),
      ["1", "2"],
      "shown once a part lies outside",
    );
    await render(propsOf({ onShown, over: panel }));
    assert.deepEqual(sorted(shown), ["1", "2"], "each hint once");
  });
});
