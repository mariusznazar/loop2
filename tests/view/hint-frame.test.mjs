// The frame of a hint of the tutorial, the shared control ReactHints (D-482, D-44), on the document
// imitation of tests/view/page-document.mjs (D-264). jsdom lays nothing out, so each case gives the
// boxes itself, as tests/view/hints-program-panel.test.mjs does; the look of the frame is the browser
// check's (D-88). The frame counts as shown once a part of it stands on the screen and takes the
// controls of its screen under its box out of reach while it stands, those before it in the page and
// those below its area too, the editing of a rule that holds it included: the editing stands in place
// of the list and never lies over a frame, so it is no exception to what the frame lies over. A stack
// off the screen does neither, a change of size is read with no new drawing, and the focus of a frame
// that goes stays on a control.
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";

// The boxes of the probes, the controls of the screen around the frame, as `[top, bottom]`; a box
// may give `left` and `right` after them, which are 0 where it does not.
const PROBES = {
  before: [120, 160],
  under: [160, 180],
  elsewhere: [400, 440],
  "other-area": [120, 160],
  "in-editing": [160, 190],
};

// Made-up hints, as a screen gives them; each text is unique, so a case finds its frame's box by it.
const FIRST = "Pierwsza podpowiedź.";
const SECOND = "Druga podpowiedź.";
const ALL_HINTS = [
  { id: "1", text: FIRST },
  { id: "2", text: SECOND },
];

/** The props of the control: the hints, the handlers that do nothing and no window over it, which the editing in place of the list never is, unless given. */
function propsOf(overrides) {
  return {
    hints: ALL_HINTS,
    onClose() {},
    onShown() {},
    over: null,
    ...overrides,
  };
}

/** The name under which `boxes` may give the box of the close button of the frame that shows `text`. */
const closeOfFrame = (text) => `close: ${text}`;

/**
 * The box of `element` as `boxes` gives it: the box of a frame for the frame and every element inside
 * it, save a close button `boxes` gives a box of its own, a probe's own box for a probe, and none, the
 * zero box, for the rest of the page.
 */
function boxOf(element, boxes) {
  const frame = element.closest(".hint");
  if (frame !== null) {
    const text = frame.querySelector(".hint-text").textContent;
    const own = element.matches("button") ? boxes[closeOfFrame(text)] : null;
    return own ?? boxes[text];
  }
  return boxes[element.dataset.probe] ?? PROBES[element.dataset.probe];
}

/** Gives each element of the page the box `boxes` gives it, read at each call so that a case can move it. */
function layOut(window, boxes) {
  window.Element.prototype.getBoundingClientRect = function box() {
    const [top, bottom, left = 0, right = 0] = boxOf(this, boxes) ?? [0, 0];
    const width = right - left;
    return { top, bottom, left, right, width, height: bottom - top };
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

/**
 * The editing of a rule as the screen holds the stack of its hint: a `.rule-panel` that holds the
 * frame's host, with a control of its own after it, which the frame lies over.
 */
function editingHolding(document, host) {
  const editing = document.createElement("div");
  editing.className = "rule-panel";
  host.replaceWith(editing);
  editing.append(host, probe(document, "in-editing"));
  return editing;
}

/**
 * Draws the control into `host` and returns the way to draw it again, which a screen does whenever
 * the page it stands on changes. The control is loaded here from the build, so a case that needs it
 * draws the frame the game ships.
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

// Breaks: a control under the frame's box left in reach, one before the frame in the page included,
// as the tiles above the list „Program” of the card stand before hint 1 laid upward over them; a
// control in another area where no screen holds both taken out of reach; the frame's own close button
// out of reach, which the player could not press; reach not given back when the frame goes.
test("while the frame stands, only the controls of its area under its box, one before it in the page included, are out of reach, its own close button is not, and reach comes back when it goes", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [100, 200] });
    const { host } = screen(document);
    const render = await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    assert.deepEqual(inertProbes(document), ["before", "under"]);
    assert.equal(closeButton(document).hasAttribute("inert"), false);

    await press(closeButton(document));
    await render(propsOf({ hints: [] }));
    assert.equal(closeButton(document), null, "the frame is gone");
    assert.deepEqual(inertProbes(document), [], "every control in reach again");
  });
});

// Breaks: an element that the keyboard reaches, holds the stack and lies under a frame's box taken
// out of reach, which takes the frame's own close button and everything beside the stack with it.
test("an element that holds the stack stays in reach, also where its box lies under the frame's", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [100, 200], holder: [50, 300] });
    const { host } = screen(document);
    const holder = document.createElement("div");
    holder.tabIndex = 0;
    holder.dataset.probe = "holder";
    host.replaceWith(holder);
    holder.append(host);
    await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    assert.equal(holder.hasAttribute("inert"), false);
    assert.equal(closeButton(document).closest("[inert]"), null);
  });
});

// Breaks: the editing of a rule taken for a window lying over the frame, which leaves what it holds in
// reach under the frame, or which takes the frame's own close button out of reach; the frame of the
// editing that lies over a control of the editing and leaves it in reach.
test("a frame the editing of a rule holds takes out of reach what of the editing lies under its box, as it does any control, and keeps its own close button in reach", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [100, 200] });
    const { host } = screen(document);
    const editing = editingHolding(document, host);
    const render = await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    assert.deepEqual(
      inertProbes(document),
      ["before", "in-editing", "under"],
      "the control of the editing under the frame's box is out of reach with the others",
    );
    assert.equal(
      editing.hasAttribute("inert"),
      false,
      "the editing itself stays",
    );
    assert.equal(closeButton(document).hasAttribute("inert"), false);

    await press(closeButton(document));
    await render(propsOf({ hints: [] }));
    assert.deepEqual(inertProbes(document), [], "every control in reach again");
  });
});

// Breaks: the reach measured from the top to the bottom alone, which takes out of reach a control
// that stands beside the frame, as the program's column stands beside the world; and a frame that
// takes out of reach the close button of a stack drawn after it, which is painted over it.
test("a control beside the frame and the close button of a later stack stay in reach", async () => {
  await withPage(async ({ document, window }) => {
    layOut(window, {
      [FIRST]: [100, 200, 0, 400],
      [SECOND]: [150, 250, 0, 400],
      under: [160, 180, 10, 90],
      beside: [160, 180, 424, 500],
    });
    const { host } = screen(document);
    const first = host.closest(".screen-area");
    const later = document.createElement("div");
    first.append(probe(document, "beside"), later);
    await mountHints(later, propsOf({ hints: [ALL_HINTS[1]] }));
    await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    assert.deepEqual(inertProbes(document), ["before", "under"]);
    assert.equal(later.querySelector("button").hasAttribute("inert"), false);
  });
});

// Breaks: a stack on a hidden screen, whose boxes are no place on the screen, taking controls out of
// reach; a stack drawn into a part not yet in the page counted as shown.
test("a stack that is not on the screen, hidden or not yet in the page, takes nothing out of reach and counts no hint", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [100, 200] });
    const { host } = screen(document);
    host.hidden = true;
    const shown = [];
    const onShown = (id) => shown.push(id);
    const props = propsOf({ hints: [ALL_HINTS[0]], onShown });
    await mountHints(host, props);
    assert.deepEqual(
      inertProbes(document),
      [],
      "a hidden stack covers nothing",
    );
    await mountHints(area(document), props);
    assert.deepEqual(shown, [], "no hint stood on the screen");
  });
});

// Breaks: a screen that comes to be shown with no new drawing, as the screen of a map run is after
// „Wejdź”, whose frames then stand uncounted and cover controls still in reach; a layout changed
// under the frame never read again; a watch left behind when the stack goes.
test("a change of size of the area or of a frame is read in the next frame, so a stack shown with no new drawing counts and covers, and the watch stops with the stack", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ document, window }) => {
    const watching = new Set();
    let changed = null;
    const frames = [];
    window.ResizeObserver = class {
      constructor(callback) {
        changed = callback;
      }
      observe(element) {
        watching.add(element);
      }
      disconnect() {
        watching.clear();
      }
    };
    window.requestAnimationFrame = (callback) => frames.push(callback);
    window.cancelAnimationFrame = () => {};
    layOut(window, { [FIRST]: [100, 200] });
    const { host } = screen(document);
    const wrapper = host.closest(".screen-area");
    wrapper.hidden = true;
    const shown = [];
    const onShown = (id) => shown.push(id);
    const render = await mountHints(
      host,
      propsOf({ hints: [ALL_HINTS[0]], onShown }),
    );
    assert.ok(watching.has(wrapper), "the area is watched");
    assert.ok(watching.has(document.querySelector(".hint")), "so is a frame");

    wrapper.hidden = false;
    await inAct(() => changed([]));
    assert.deepEqual(shown, [], "nothing read in the watch's callback");
    await inAct(() => frames.shift()());
    assert.deepEqual(shown, ["1"]);
    assert.deepEqual(inertProbes(document), ["before", "under"]);

    await render(propsOf({ hints: [] }));
    assert.equal(watching.size, 0, "the watch stopped");
  });
});

// Breaks: a hint that comes to stand again, as one brought back does at its next moment, taken for
// the one already reported, so that it never counts as shown and comes back at every moment.
test("a hint that left the stack and comes to stand in it again is reported as shown again", async () => {
  // decision: D-482 "A hint counts as shown only once it has stood on the screen at least once."
  await withPage(async ({ document }) => {
    const { host } = screen(document);
    const shown = [];
    const onShown = (id) => shown.push(id);
    const props = propsOf({ hints: [ALL_HINTS[0]], onShown });
    const render = await mountHints(host, props);
    await render(propsOf({ hints: [ALL_HINTS[1]], onShown }));
    await render(props);
    await render(propsOf({ hints: [], onShown }));
    await render(props);
    assert.deepEqual(shown, ["1", "2", "1", "1"]);
  });
});

// Breaks: the focus left to fall to the page where the only hint of a stack goes, by „✕” or at the
// end of its moment; the focus given to a control before the frame while one stands under it; the
// focus taken from a control the player stands on elsewhere.
test("a stack that goes while its close button has the focus gives it to the control under its place, or before it where none is under, and takes no focus from elsewhere", async () => {
  await withPage(async ({ document }) => {
    const { host } = screen(document);
    const one = propsOf({ hints: [ALL_HINTS[0]] });
    const none = propsOf({ hints: [] });
    const render = await mountHints(host, one);
    const probeNamed = (name) =>
      document.querySelector(`[data-probe="${name}"]`);
    const focused = () => document.activeElement.dataset.probe;

    await inAct(() => closeButton(document).focus());
    await press(closeButton(document));
    await render(none);
    assert.equal(focused(), "under", "after „✕”");

    await render(one);
    await inAct(() => probeNamed("elsewhere").focus());
    await render(none);
    assert.equal(focused(), "elsewhere", "a focus elsewhere stays");

    probeNamed("under").remove();
    probeNamed("elsewhere").remove();
    await render(one);
    await inAct(() => closeButton(document).focus());
    await render(none);
    assert.equal(focused(), "before", "nothing under the place");
  });
});

// Breaks: the focus given to a control a frame holds out of reach, which takes none, so that it falls
// to the page; the focus taken from a control in reach to a frame.
test("the focus for a control a frame holds out of reach goes to that frame's „✕”, and for a control in reach to the control", async () => {
  await withPage(async ({ document, window }) => {
    layOut(window, { [FIRST]: [100, 200] });
    const { host } = screen(document);
    await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    const { focusClearOfHints } =
      await import("../../dist/browser/view/controls/react-hint.js");
    const probeNamed = (name) =>
      document.querySelector(`[data-probe="${name}"]`);

    await inAct(() => focusClearOfHints(probeNamed("elsewhere")));
    assert.equal(document.activeElement.dataset.probe, "elsewhere");
    await inAct(() => focusClearOfHints(probeNamed("under")));
    assert.equal(
      document.activeElement === closeButton(document),
      true,
      "the „✕” of the frame over the control",
    );
  });
});

// Breaks: a control below the area of a stack taller than it left in reach under a frame, as the tabs
// below the program of a map run are in the phone layout; a control beside the frame there, or one
// outside the screen, such as an item of the menu bar, taken out of reach; reach below the area not
// given back; a change below the area never read; the focus meant for such a control falling to the page.
test("a stack taller than its area takes out of reach the controls it lies over below the area on the same screen, and none beside it or outside the screen", async () => {
  // decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"
  await withPage(async ({ document, window }) => {
    const watching = new Set();
    let changed = null;
    const frames = [];
    window.ResizeObserver = class {
      constructor(callback) {
        changed = callback;
      }
      observe(element) {
        watching.add(element);
      }
      disconnect() {
        watching.clear();
      }
    };
    window.requestAnimationFrame = (callback) => frames.push(callback);
    window.cancelAnimationFrame = () => {};
    layOut(window, {
      [FIRST]: [100, 240, 0, 400],
      below: [210, 230, 10, 90],
      later: [220, 235, 10, 90],
      beside: [210, 230, 424, 500],
      outside: [210, 230, 10, 90],
    });
    const whole = document.createElement("div");
    whole.className = "screen";
    const own = area(document);
    const under = area(document);
    const host = document.createElement("div");
    own.append(host);
    under.append(probe(document, "below"), probe(document, "beside"));
    whole.append(own, under);
    document.body.append(whole, probe(document, "outside"));
    const render = await mountHints(host, propsOf({ hints: [ALL_HINTS[0]] }));
    assert.deepEqual(inertProbes(document), ["below"]);

    assert.ok(watching.has(whole), "the screen is watched");
    under.append(probe(document, "later"));
    await inAct(() => changed([]));
    await inAct(() => frames.shift()());
    assert.deepEqual(inertProbes(document), ["below", "later"]);

    const { focusClearOfHints } =
      await import("../../dist/browser/view/controls/react-hint.js");
    await inAct(() =>
      focusClearOfHints(document.querySelector('[data-probe="below"]')),
    );
    assert.equal(
      document.activeElement === closeButton(document),
      true,
      "the „✕” of the frame over the control below the area",
    );

    await render(propsOf({ hints: [] }));
    assert.deepEqual(inertProbes(document), [], "every control in reach again");
  });
});
