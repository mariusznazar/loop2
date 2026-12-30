// The block over the screen (D-499, D-40, D-503, D-396) on jsdom through tests/view/page-document.mjs
// (D-264): the three forms the later screens take — a window beside its anchor, a sheet across the
// window with a layer under it, and a window in the middle of the screen — the ways they close, where
// the focus goes after each, the layer of the sheet, the closing at a scroll and at a change of layout,
// the scroll a hint of the tutorial makes, which closes nothing, and the place of the window beside its
// anchor. The layout is read as the part reads it, from the page
// area, `window.innerWidth`. Real pointing, real focus and the look in a browser are checked there
// (D-88); here the focus is set where a browser would have put it before the click reaches the page.
// Every number is written out from the task and the decisions, not computed by the code under test (D-73).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { readFileSync } from "node:fs";
import { createElement, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  OverScreen,
  phoneLayout,
  windowPlace,
} from "../../dist/browser/view/over-screen.js";
import { ReactTutorialStep } from "../../dist/browser/view/controls/react-tutorial-step.js";

// --- the page ------------------------------------------------------------------------------

const COMPUTER = 1400;
const PHONE = 800;

/** Sets the page area the way a browser reports it: the width the layout is read from, and the height. */
function setPageArea(window, { width = COMPUTER, height = 800, area = width }) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  Object.defineProperty(window, "innerHeight", {
    value: height,
    configurable: true,
  });
  Object.defineProperty(window.document.documentElement, "clientWidth", {
    value: area,
    configurable: true,
  });
}

/** Changes the width the way a resized window does, and tells the page. */
function resizeTo(window, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  return inAct(() => window.dispatchEvent(new window.Event("resize")));
}

/**
 * What a document with no layout cannot give: the rectangle of the control with the id `tile`, and the
 * size of a block over the screen.
 */
function stubGeometry(window, { tile, size }) {
  const prototype = window.HTMLElement.prototype;
  prototype.getBoundingClientRect = function getBoundingClientRect() {
    const rect = this.id === "tile" ? tile : { left: 0, top: 0, bottom: 0 };
    return {
      right: rect.left,
      ...rect,
      width: 0,
      height: rect.bottom - rect.top,
    };
  };
  for (const [name, value] of [
    ["offsetWidth", size.width],
    ["offsetHeight", size.height],
  ]) {
    Object.defineProperty(prototype, name, {
      configurable: true,
      get() {
        return this.classList.contains("over-screen") ? value : 0;
      },
    });
  }
}

/**
 * A control that opens the block, a button and a field elsewhere, and a log of what happened. The
 * block is closed by what `onClose` does, as a screen closes it; the control opens and closes it as a
 * toggle, so that a click on it that the part took for a click outside would show.
 */
function Screen({ log, block = {}, startOpen = true, typed = null }) {
  const tile = useRef(null);
  const [open, setOpen] = useState(startOpen);
  return createElement(
    "div",
    { onClick: () => log.push("wrapper") },
    createElement(
      "button",
      { id: "tile", ref: tile, onClick: () => setOpen((now) => !now) },
      "Kafel",
    ),
    createElement(
      "button",
      { id: "elsewhere", onClick: () => log.push("elsewhere") },
      "Gdzie indziej",
    ),
    createElement("input", { id: "field" }),
    open
      ? createElement(
          OverScreen,
          {
            opener: tile,
            label: "Szczegóły",
            onClose: () => {
              log.push("closed");
              setOpen(false);
            },
            place: "beside-anchor",
            sheetOnPhone: true,
            ...block,
          },
          createElement("p", { id: "content" }, "Treść"),
          typed === null
            ? null
            : createElement("input", { id: "typed", type: typed }),
        )
      : null,
  );
}

/** Draws `element` into a root of its own and leaves the focus on the control that opened the block. */
async function draw(document, element) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() => root.render(element));
  // A block that takes the focus has it already; otherwise it stays on the control that opened the block.
  if (document.activeElement === document.body) {
    document.getElementById("tile")?.focus();
  }
  return { host, root };
}

const blockOf = (document) => document.querySelector(".over-screen");
const closes = (log) => log.filter((entry) => entry === "closed").length;
const active = () => globalThis.document.activeElement;

function pressKey(document, key) {
  const { KeyboardEvent } = document.defaultView;
  return inAct(() =>
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }),
    ),
  );
}

const scrollPage = (document) =>
  inAct(() => document.dispatchEvent(new document.defaultView.Event("scroll")));

// --- the ways it closes and where the focus goes --------------------------------------------

// Catches a block that Escape leaves open, that closes twice, or that leaves the focus where the
// block was, which goes with it, in place of the control that opened it.
test("Escape closes the block once and gives the focus to the control that opened it", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(
      document,
      createElement(Screen, { log, block: { takesFocus: true } }),
    );
    assert.equal(active(), blockOf(document), "the block took the focus");
    await pressKey(document, "Escape");
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
    assert.equal(active(), document.getElementById("tile"));
  });
});

// Catches a key other than Escape that closes the block.
test("another key leaves the block open", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log }));
    await pressKey(document, "Enter");
    await pressKey(document, "a");
    assert.ok(blockOf(document));
    assert.equal(closes(log), 0);
  });
});

// Catches a block with a „✕” that nobody asked for, a „✕” that does not close it or leaves the focus on
// the block, and a „✕” inside the part that scrolls, where it would go with the text.
test("the block has a „✕” only where asked, outside its scrolling part, and it closes the block and gives the focus to the opener", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    await draw(document, createElement(Screen, { log: [] }));
    assert.equal(blockOf(document).querySelectorAll("button").length, 0);
  });
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(
      document,
      createElement(Screen, { log, block: { closeButton: true } }),
    );
    const cross = [...blockOf(document).querySelectorAll("button")].filter(
      (button) => button.textContent === "✕",
    );
    assert.equal(cross.length, 1);
    assert.equal(cross[0].closest(".over-screen-content"), null);
    assert.equal(
      blockOf(document).querySelector(".over-screen-content").textContent,
      "Treść",
    );
    cross[0].focus();
    await press(cross[0]);
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
    assert.equal(active(), document.getElementById("tile"));
  });
});

// Catches a click outside the block that is taken from the page: stopped, prevented, or one that
// sends the focus to the opener from a control the player clicked, so that the click is lost.
test("a click outside closes the block and acts where it landed; the focus stays where the click put it", async () => {
  // decision: D-503 "The details hold the icon and the name of the item, how many of it the chest holds, its description, where it comes from and its base values as the screen Wiedza gives them for that item (D-416), and of a piece its numbers in the words of its kind (D-471), and they close with „✕”, with a click outside them and with Escape."
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log }));
    const elsewhere = document.getElementById("elsewhere");
    elsewhere.focus();
    let prevented = null;
    document.addEventListener("click", (event) => {
      prevented = event.defaultPrevented;
    });
    await press(elsewhere);
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
    assert.equal(
      log.includes("elsewhere"),
      true,
      "the click acted where it landed",
    );
    assert.equal(prevented, false);
    assert.equal(active(), elsewhere, "the focus stays where the click put it");
  });
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log }));
    const field = document.getElementById("field");
    field.focus();
    await press(field);
    assert.equal(closes(log), 1);
    assert.equal(active(), field, "the caret stays in the field clicked");
  });
});

// Catches a click on a place that takes no focus that leaves the focus on the body, where the block
// it came from has gone.
test("a click outside on a place that takes no focus gives the focus to the opener", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log }));
    active().blur();
    assert.equal(
      active(),
      document.body,
      "the browser leaves the focus on the body",
    );
    await press(document.body);
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
    assert.equal(active(), document.getElementById("tile"));
  });
});

// Catches a click outside on plain text of a screen that leaves the focus on the host of the screen, a
// container that takes the focus with tabindex -1 and is no control, where the player goes on from the top
// of the screen: the browser puts the focus on the host, and the block, which has gone, must give it to the opener.
test("a click outside on plain text, where the focus lands on the host of a screen, gives the focus to the opener", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log }));
    const host = document.createElement("div");
    host.setAttribute("tabindex", "-1");
    const text = document.createElement("h1");
    text.textContent = "Siedziba";
    host.append(text);
    document.body.append(host);
    host.focus();
    assert.equal(active(), host, "the browser puts the focus on the host");
    await press(text);
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
    assert.equal(active(), document.getElementById("tile"));
  });
});

// Catches a click inside the block that closes it, and an opening click that closes the block it
// opens at once, or a click on the opener that the part takes for one outside and so closes the block
// before the opener closes it, which reopens it.
test("a click inside the block, and a click on its opener, leave the closing to the block and to the opener", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log, startOpen: false }));
    const tile = document.getElementById("tile");
    await press(tile);
    assert.ok(
      blockOf(document),
      "the click that opens the block leaves it open",
    );
    await press(document.getElementById("content"));
    assert.ok(blockOf(document), "a click inside leaves it open");
    await press(tile);
    assert.equal(
      blockOf(document),
      null,
      "the opener closed it, and nothing reopened it",
    );
    assert.equal(
      closes(log),
      0,
      "the part was not asked to close what the opener closed",
    );
  });
});

// D-503: a click on another tile shows its details at once, and the second click on the open tile leaves
// them open. Catches a block that closes after the click on the other tile has opened its own.
function TwoTiles({ log }) {
  const a = useRef(null);
  const b = useRef(null);
  const [which, setWhich] = useState("a");
  return createElement(
    "div",
    null,
    createElement(
      "button",
      { id: "a", ref: a, onClick: () => setWhich("a") },
      "A",
    ),
    createElement(
      "button",
      { id: "b", ref: b, onClick: () => setWhich("b") },
      "B",
    ),
    which === null
      ? null
      : createElement(
          OverScreen,
          {
            key: which,
            opener: which === "a" ? a : b,
            label: which,
            onClose: () => {
              log.push("closed");
              setWhich(null);
            },
          },
          createElement("p", { id: "details" }, which),
        ),
  );
}

test("a click on another opener shows its block at once, and a second click on the open one leaves its block open", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(TwoTiles, { log }));
    const details = () =>
      document.getElementById("details")?.textContent ?? null;
    assert.equal(details(), "a");
    await press(document.getElementById("b"));
    assert.equal(details(), "b", "the block of the tile clicked stands");
    await press(document.getElementById("b"));
    assert.equal(details(), "b", "the second click leaves it open");
    await press(document.getElementById("a"));
    assert.equal(details(), "a");
  });
});

// Catches a listener left on the page after the block has gone, which closes a block no longer there.
test("after the block is gone, Escape and a click outside ask nothing of it", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    const log = [];
    await draw(document, createElement(Screen, { log }));
    await pressKey(document, "Escape");
    await pressKey(document, "Escape");
    await press(document.getElementById("elsewhere"));
    assert.equal(closes(log), 1);
  });
});

// --- the layer of the sheet --------------------------------------------------------------

// Catches a sheet with no layer under it, a layer over the sheet, a layer where there is no sheet and a
// sheet where the page area is that of a computer.
test("in the phone layout a block that asks for a sheet is a sheet over a layer, and no other block has a layer", async () => {
  // decision: D-396 "A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout, whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide."
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    await draw(document, createElement(Screen, { log: [] }));
    const sheet = document.querySelector(".over-screen-sheet");
    const layer = document.querySelector(".over-screen-layer");
    assert.ok(sheet && layer);
    assert.equal(sheet, blockOf(document));
    assert.equal(
      layer.nextElementSibling,
      sheet,
      "the layer lies under the sheet",
    );
  });
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    await draw(
      document,
      createElement(Screen, { log: [], block: { sheetOnPhone: false } }),
    );
    assert.equal(document.querySelector(".over-screen-sheet"), null);
    assert.equal(document.querySelector(".over-screen-layer"), null);
    assert.ok(document.querySelector(".over-screen-window"));
  });
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: COMPUTER });
    await draw(document, createElement(Screen, { log: [] }));
    assert.equal(document.querySelector(".over-screen-sheet"), null);
    assert.equal(document.querySelector(".over-screen-layer"), null);
    assert.ok(document.querySelector(".over-screen-window"));
  });
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: COMPUTER });
    await draw(
      document,
      createElement(Screen, { log: [], block: { place: "middle" } }),
    );
    assert.ok(document.querySelector(".over-screen-middle"));
    assert.equal(document.querySelector(".over-screen-layer"), null);
  });
});

// Catches a layer that lets the touch through to what lies under it or to the page's other handlers,
// that does not close the sheet, or that leaves the focus on the page.
test("a touch on the layer only closes the sheet, and the focus goes to the opener", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    const log = [];
    await draw(document, createElement(Screen, { log }));
    let reachedThePage = false;
    document.addEventListener("click", () => {
      reachedThePage = true;
    });
    document.getElementById("elsewhere").focus();
    await press(document.querySelector(".over-screen-layer"));
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
    assert.equal(
      log.includes("wrapper"),
      false,
      "no handler of the screen heard it",
    );
    assert.equal(log.includes("elsewhere"), false);
    assert.equal(reachedThePage, false);
    assert.equal(active(), document.getElementById("tile"));
  });
});

// Catches a sheet that closes at a touch on itself.
test("a touch on the sheet itself leaves it open", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    const log = [];
    await draw(document, createElement(Screen, { log }));
    await press(document.getElementById("content"));
    await press(blockOf(document));
    assert.ok(blockOf(document));
    assert.equal(closes(log), 0);
  });
});

// --- scroll and change of layout ----------------------------------------------------------

// Catches a sheet that stays open when the page scrolls, one that closes when its own content scrolls
// (the handle and „✕” stay in place and the content scrolls in it), and a window that closes at a
// scroll, though it stands in the page and moves with its anchor.
test("the page scrolling closes the sheet, its own content scrolling does not, and no window closes at a scroll", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    const log = [];
    await draw(document, createElement(Screen, { log }));
    await inAct(() =>
      document
        .getElementById("content")
        .dispatchEvent(new window.Event("scroll")),
    );
    await inAct(() =>
      blockOf(document)
        .querySelector(".over-screen-content")
        .dispatchEvent(new window.Event("scroll")),
    );
    assert.ok(
      blockOf(document),
      "the scroll of its own content leaves the sheet",
    );
    document.getElementById("elsewhere").focus();
    await scrollPage(document);
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
  });
  for (const [width, block] of [
    [COMPUTER, {}],
    [COMPUTER, { place: "middle" }],
    [PHONE, { sheetOnPhone: false }],
  ]) {
    await withPage(async ({ window, document }) => {
      setPageArea(window, { width });
      const log = [];
      await draw(document, createElement(Screen, { log, block }));
      await scrollPage(document);
      assert.ok(blockOf(document), `a window at ${width} px stays at a scroll`);
      assert.equal(closes(log), 0);
    });
  }
});

// Catches a sheet that the keyboard of a phone closes under the player's typing by scrolling the page, one
// that then stays at every scroll, and one kept open by a control that brings up no keyboard or by a field
// outside it.
test("the page scrolling leaves the sheet while the focus stands in its text or number field, and closes it otherwise", async () => {
  for (const [type, stays] of [
    ["text", true],
    ["number", true],
    ["checkbox", false],
  ]) {
    await withPage(async ({ window, document }) => {
      setPageArea(window, { width: PHONE });
      const log = [];
      await draw(document, createElement(Screen, { log, typed: type }));
      document.getElementById("typed").focus();
      await scrollPage(document);
      assert.equal(blockOf(document) !== null, stays, type);
      if (!stays) return;
      document.getElementById("typed").blur();
      await scrollPage(document);
      assert.equal(blockOf(document), null, `${type}, the field left`);
    });
  }
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    await draw(document, createElement(Screen, { log: [] }));
    document.getElementById("field").focus();
    await scrollPage(document);
    assert.equal(blockOf(document), null, "a field outside the sheet");
  });
});

/**
 * Draws a step of a first visit at an element far below the browser's window, so that the step scrolls the
 * page to it as it stands. jsdom scrolls nothing and fires no `scroll` or `scrollend`, so the test notes
 * what the step asked of `scrollTo` and fires both itself, as a browser would.
 */
async function drawScrollingStep(window, document) {
  const scrolls = [];
  window.scrollTo = (options) => scrolls.push(options);
  Object.defineProperty(document.documentElement, "scrollHeight", {
    value: 3000,
    configurable: true,
  });
  const lit = document.createElement("div");
  lit.getBoundingClientRect = () => ({
    left: 0,
    top: 1500,
    right: 100,
    bottom: 1600,
  });
  document.body.append(lit);
  await draw(
    document,
    createElement(ReactTutorialStep, {
      element: lit,
      heading: "Samouczek",
      title: "Drużyna",
      text: [{ text: "To twoje postacie." }],
      main: { label: "Dalej", onClick: () => {} },
    }),
  );
  assert.equal(scrolls.length, 1, "the step scrolled the page");
}

const scrollEnds = (document) =>
  inAct(() =>
    document.dispatchEvent(
      new document.defaultView.Event("scrollend", { bubbles: true }),
    ),
  );

// Catches a sheet that the scroll of a hint closes, at its first `scroll` or at a later one of a smooth
// scroll, and a sheet that the scroll of a hint leaves open for good: after that scroll has ended, a scroll of
// the page closes it.
test("the page scrolled by a hint of the tutorial leaves the sheet open, and a scroll after it closes it", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: PHONE });
    const log = [];
    await draw(document, createElement(Screen, { log }));
    await drawScrollingStep(window, document);
    await scrollPage(document);
    await scrollPage(document);
    assert.ok(blockOf(document), "the scroll of the hint leaves the sheet");
    assert.equal(closes(log), 0);
    await scrollEnds(document);
    await scrollPage(document);
    assert.equal(blockOf(document), null);
    assert.equal(closes(log), 1);
  });
});

// Catches a scroll of the player taken for the hint's because it comes while the hint's scroll still goes on:
// a finger, a pointer, a wheel or a key of the player ends it, and the scroll that follows is the player's.
test("a finger, a pointer, a wheel or a key while a hint scrolls the page makes the next scroll the player's", async () => {
  for (const type of ["touchstart", "pointerdown", "wheel", "keydown"]) {
    await withPage(async ({ window, document }) => {
      setPageArea(window, { width: PHONE });
      await draw(document, createElement(Screen, { log: [] }));
      await drawScrollingStep(window, document);
      await inAct(() =>
        document
          .querySelector(".over-screen-layer")
          .dispatchEvent(new window.Event(type, { bubbles: true })),
      );
      assert.ok(blockOf(document), `${type} alone closes nothing`);
      await scrollPage(document);
      assert.equal(blockOf(document), null, type);
    });
  }
});

// Catches a block that stays open when the layout changes at 1280 px, whichever form it has, one
// that closes at a resize that changes no layout, and a layout read from another threshold.
test("a change of layout at 1280 px closes the block of any form, and a resize within one layout leaves it", async () => {
  // decision: D-396 "A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout, whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide."
  const forms = [
    ["a window beside its anchor", COMPUTER, {}],
    ["a sheet", PHONE, {}],
    ["a window in the middle", COMPUTER, { place: "middle" }],
    [
      "a window beside its anchor in the phone layout",
      PHONE,
      { sheetOnPhone: false },
    ],
  ];
  for (const [name, width, block] of forms) {
    await withPage(async ({ window, document }) => {
      setPageArea(window, { width });
      const log = [];
      await draw(document, createElement(Screen, { log, block }));
      await resizeTo(window, width === COMPUTER ? 1500 : 1000);
      assert.ok(
        blockOf(document),
        `${name} stays at a resize within its layout`,
      );
      await resizeTo(window, width === COMPUTER ? 1279 : 1280);
      assert.equal(
        blockOf(document),
        null,
        `${name} closes at the change of layout`,
      );
      assert.equal(closes(log), 1, name);
    });
  }
});

// Catches a threshold read as 1280 px and under, or a layout read from the width of the screen.
test("the layout is read from the page area: 1279 px is the phone layout and 1280 px the computer layout", async () => {
  // decision: D-396 "A window whose page area — the area of the page inside the browser's window, not the resolution of the screen — is 1280 px wide or wider shows the computer layout, whose smallest window has a page area of 1280 × 720 px; a narrower window, of a phone or of a computer, shows the phone layout, made for a phone held upright with a page area 360 px wide."
  await withPage(async ({ window }) => {
    setPageArea(window, { width: 1279 });
    assert.equal(phoneLayout(), true);
    setPageArea(window, { width: 1280 });
    assert.equal(phoneLayout(), false);
    setPageArea(window, { width: 360 });
    assert.equal(phoneLayout(), true);
  });
});

// --- focus at the opening and the form of the dialog ----------------------------------------

// Catches a block that takes the focus where it was asked to leave it on its opener, or a window and a
// sheet that keep it on the opener where the block was asked to take it.
test("the block takes the focus when it opens only where asked, a sheet too, and otherwise the focus stays on the opener", async () => {
  for (const width of [COMPUTER, PHONE]) {
    await withPage(async ({ window, document }) => {
      setPageArea(window, { width });
      await draw(document, createElement(Screen, { log: [] }));
      assert.equal(active(), document.getElementById("tile"), `${width} px`);
    });
    await withPage(async ({ window, document }) => {
      setPageArea(window, { width });
      await draw(
        document,
        createElement(Screen, { log: [], block: { takesFocus: true } }),
      );
      assert.equal(active(), blockOf(document), `${width} px`);
    });
  }
});

// Catches a block a reader of the screen is not told is a dialog or has no name.
test("the block is a dialog named by the label it is given", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, {});
    await draw(document, createElement(Screen, { log: [] }));
    assert.equal(blockOf(document).getAttribute("role"), "dialog");
    assert.equal(blockOf(document).getAttribute("aria-label"), "Szczegóły");
  });
});

// --- the place of the window beside its anchor ------------------------------------------------

const WINDOW = { width: 300, height: 200 };
const AREA = { width: 1000, height: 800 };
const at = (anchor, overrides = {}) =>
  windowPlace({
    anchor: { right: anchor.left + 56, ...anchor },
    size: WINDOW,
    area: AREA,
    scroll: { x: 0, y: 0 },
    ...overrides,
  });

// Catches a window that opens above where the room below holds it, one that opens below where it
// does not and the room above holds it, one that opens above where neither holds it, the gap of 8 px
// left out or doubled, and a room that is taken as holding the window one pixel short.
test("the window opens 8 px under its anchor, and 8 px above it where the room below does not hold it and the room above does", () => {
  // Room below holds it: 800 - 356 = 444 against 8 + 200.
  assert.deepEqual(at({ left: 100, top: 300, bottom: 356 }), {
    left: 100,
    top: 364,
  });
  // Room below is 44 and does not hold it; the room above, 700, does: 700 - 8 - 200.
  assert.deepEqual(at({ left: 100, top: 700, bottom: 756 }), {
    left: 100,
    top: 492,
  });
  // The room below is exactly the gap and the window: it opens below.
  assert.deepEqual(
    at(
      { left: 100, top: 300, bottom: 356 },
      { area: { width: 1000, height: 564 } },
    ),
    { left: 100, top: 364 },
  );
  // One pixel less below, and the room above of exactly the window and the gap, 208: it opens above.
  assert.deepEqual(
    at(
      { left: 100, top: 208, bottom: 264 },
      { area: { width: 1000, height: 471 } },
    ),
    { left: 100, top: 0 },
  );
  // One pixel less above too: neither holds it, and it stands beside the anchor.
  assert.deepEqual(
    at(
      { left: 100, top: 207, bottom: 264 },
      { area: { width: 1000, height: 471 } },
    ),
    { left: 164, top: 207 },
  );
});

// Catches a window that neither room holds left running past the lower or the upper edge of the browser's
// window, one that covers its anchor though a side has room, and one pushed off the area.
test("where neither the room below nor the room above holds the window, it stands beside its anchor, whole in the browser's window", () => {
  const tall = { size: { width: 300, height: 600 } };
  // Level with the anchor, 8 px right of it, moved up so that its lower edge is 8 px above the window's.
  assert.deepEqual(at({ left: 100, top: 300, bottom: 356 }, tall), {
    left: 164,
    top: 192,
  });
  // No room on the right: 8 px left of the anchor.
  assert.deepEqual(at({ left: 800, top: 150, bottom: 206 }, tall), {
    left: 492,
    top: 150,
  });
  // An anchor scrolled above the window: 8 px under the window's upper edge, in the page's coordinates.
  assert.deepEqual(
    at(
      { left: 100, top: -100, bottom: -44 },
      { size: { width: 300, height: 900 }, scroll: { x: 0, y: 300 } },
    ),
    { left: 164, top: 308 },
  );
  // No room on either side: as far right as the area allows.
  assert.equal(
    at(
      { left: 100, top: 300, bottom: 356 },
      { ...tall, area: { width: 420, height: 800 } },
    ).left,
    120,
  );
});

// Catches a window that stands past the right edge of the area, one that stands short of where its
// anchor is when it fits, one pushed to the left a pixel too far, and one pushed off the left edge.
test("the window stands at the left edge of its anchor and no further right than the area allows", () => {
  const anchor = (left) => ({ left, top: 300, bottom: 356 });
  assert.equal(at(anchor(100)).left, 100);
  assert.equal(at(anchor(700)).left, 700, "300 wide, it ends at 1000 exactly");
  assert.equal(at(anchor(701)).left, 700);
  assert.equal(at(anchor(950)).left, 700);
  assert.equal(
    at(anchor(50), { area: { width: 200, height: 800 } }).left,
    0,
    "an area narrower than the window leaves it at the left edge",
  );
});

// Catches a window placed in the window's own coordinates, which does not move with its anchor when
// the page has been scrolled: it stands in the page, so the scroll is added.
test("the window is placed in the coordinates of the page, so that it moves with its anchor", () => {
  assert.deepEqual(
    at({ left: 100, top: 300, bottom: 356 }, { scroll: { x: 40, y: 300 } }),
    { left: 140, top: 664 },
  );
  assert.deepEqual(
    at({ left: 100, top: 700, bottom: 756 }, { scroll: { x: 0, y: 300 } }),
    { left: 100, top: 792 },
  );
});

// The same placement as the part makes it from what it measures: the anchor's rectangle, the page
// area, the scroll and its own size. Catches a part that measures none of them or places the window
// anywhere but in the page, as a window of the page, so that it scrolls with its anchor.
test("the part places its window from the rectangle of the anchor and from the page, and again after a resize", async () => {
  await withPage(async ({ window, document }) => {
    setPageArea(window, { width: COMPUTER, height: 800 });
    Object.defineProperty(window, "scrollY", {
      value: 300,
      configurable: true,
    });
    Object.defineProperty(window, "scrollX", { value: 0, configurable: true });
    stubGeometry(window, {
      tile: { left: 100, top: 700, bottom: 756 },
      size: WINDOW,
    });
    await draw(document, createElement(Screen, { log: [] }));
    const block = blockOf(document);
    assert.equal(
      block.style.top,
      "792px",
      "above the anchor, in the page's coordinates",
    );
    assert.equal(block.style.left, "100px");
    assert.equal(block.parentElement, document.body, "it stands in the page");

    // The page area narrows to 350 px, within the computer layout: the window moves in, to 350 - 300.
    Object.defineProperty(document.documentElement, "clientWidth", {
      value: 350,
      configurable: true,
    });
    await resizeTo(window, 1350);
    assert.equal(block.style.left, "50px", "pushed to where the area allows");
  });
});

// --- the look, through the real stylesheet ---------------------------------------------------

/** The sheet of the game, in a style element of the page. */
function gameSheet(document) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  return style.sheet;
}

const rulesOf = (sheet, media = null) =>
  media === null
    ? [...sheet.cssRules]
    : [...sheet.cssRules]
        .filter((rule) => rule.media?.mediaText === media)
        .flatMap((rule) => [...rule.cssRules]);

/** What the last rule with exactly this selector declares, outside a media block or in the one named. */
function declared(sheet, selector, property, media = null) {
  let last = null;
  for (const rule of rulesOf(sheet, media)) {
    if (rule.selectorText !== selector) continue;
    const value = rule.style.getPropertyValue(property);
    if (value !== "") last = value.replace(/\s+/g, " ");
  }
  return last;
}

const NO_MOTION = "(prefers-reduced-motion: no-preference)";

// Catches a block over the screen that is not on `panel`, framed in anything but `accent`, or that
// casts a shadow, in any of its forms and layers.
test("every block over the screen stands on panel, framed in accent, and none of its rules casts a shadow", async () => {
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar, at the left of a section heading, around or at the left of the thing whose details stand open beside its list or over it, such as a tile of Wiedza or of the chest or a row of a list, and around each block that lies over the screen beneath it on `panel`, a step and a window of the tutorial (D-482), the details of an item and a sheet that slides in from the bottom among them, and, for a moment, inside the edge of what the player has just changed in a program and in the place of what the player has just deleted from it (D-1221)."
  await withPage(async ({ document }) => {
    const sheet = gameSheet(document);
    assert.equal(declared(sheet, ".over-screen", "background"), "var(--panel)");
    assert.equal(declared(sheet, ".over-screen", "color"), "var(--text)");
    assert.equal(
      declared(sheet, ".over-screen", "border"),
      "var(--frame-width) solid var(--accent)",
    );
    const everyRule = [...sheet.cssRules].flatMap((rule) => [
      rule,
      ...(rule.cssRules ? [...rule.cssRules] : []),
    ]);
    const own = everyRule.filter((rule) =>
      rule.selectorText?.startsWith(".over-screen"),
    );
    assert.ok(
      own.length >= 6,
      "the part's rules stand in the stylesheet the page links",
    );
    for (const rule of own) {
      assert.equal(
        rule.style.getPropertyValue("box-shadow"),
        "",
        `${rule.selectorText} casts none`,
      );
    }
  });
});

// Catches a window that is not 300 px wide, not 8 px rounded or not padded 14 px over and under and
// 16 px at the sides, that does not stand in the page, and a block whose content cannot scroll.
test("the window is 300 px wide with the radius of a block over the screen and its padding, and stands in the page", async () => {
  await withPage(async ({ document }) => {
    const sheet = gameSheet(document);
    const window = ".over-screen-window";
    assert.equal(declared(sheet, window, "position"), "absolute");
    assert.equal(declared(sheet, window, "width"), "var(--over-window-width)");
    assert.equal(
      declared(sheet, window, "max-height"),
      "calc(100vh - 2 * var(--space-s))",
    );
    assert.equal(
      declared(sheet, window, "border-radius"),
      "var(--radius-block)",
    );
    assert.equal(
      declared(sheet, window, "padding"),
      "var(--over-window-padding-block) var(--over-window-padding-inline)",
    );
    assert.equal(declared(sheet, ".over-screen-content", "overflow-y"), "auto");
    assert.equal(declared(sheet, ".over-screen-content", "min-height"), "0px");
  });
});

// Catches a sheet short of the window's lower edge or its sides, a frame all round or a radius all
// round, a padding other than 20 over, 16 at the sides and 24 under, a handle other than 40 × 4 in
// `control-border`, a height of more than 80 % of the window's, and a layer with a look.
test("the sheet lies across the window at its lower edge with its frame at the top alone, its radius, its padding and its handle, and the layer under it has no look", async () => {
  await withPage(async ({ document }) => {
    const sheet = gameSheet(document);
    const own = ".over-screen-sheet";
    assert.equal(declared(sheet, own, "position"), "fixed");
    for (const side of ["left", "right", "bottom"]) {
      assert.equal(declared(sheet, own, side), "0px", side);
    }
    assert.equal(declared(sheet, own, "max-height"), "80vh");
    assert.equal(
      declared(sheet, own, "border-width"),
      "var(--frame-width) 0 0",
      "a frame at the top alone",
    );
    assert.equal(
      declared(sheet, own, "border-radius"),
      "var(--radius-sheet) var(--radius-sheet) 0 0",
    );
    assert.equal(
      declared(sheet, own, "padding"),
      "var(--sheet-padding-top) var(--sheet-padding-inline) var(--sheet-padding-bottom)",
    );
    const handle = ".over-screen-sheet::before";
    assert.equal(declared(sheet, handle, "width"), "var(--sheet-handle-width)");
    assert.equal(
      declared(sheet, handle, "height"),
      "var(--sheet-handle-height)",
    );
    assert.equal(
      declared(sheet, handle, "background"),
      "var(--control-border)",
    );

    const layer = ".over-screen-layer";
    assert.equal(declared(sheet, layer, "position"), "fixed");
    for (const side of ["top", "left", "right", "bottom"]) {
      assert.equal(declared(sheet, layer, side), "0px", `the layer's ${side}`);
    }
    for (const property of [
      "border",
      "box-shadow",
      "opacity",
      "backdrop-filter",
    ]) {
      assert.equal(declared(sheet, layer, property), null, `no ${property}`);
    }
    const background = declared(sheet, layer, "background");
    assert.ok(
      background === null || background === "transparent",
      "no background but none",
    );
  });
});

// Catches a „✕” that stands at the scale's 4 px from the corner and not at the mockup's 10 px, or that
// stands in another corner.
test("the „✕” stands 10 px from the upper right corner of the block, as the mockup draws it", async () => {
  // The value is the mockup's (siedziba.html line 140, `.itempop .x { right:10px; top:10px }`), a token with its source.
  await withPage(async ({ document }) => {
    const sheet = gameSheet(document);
    const close = ".over-screen-close";
    assert.equal(declared(sheet, close, "position"), "absolute");
    assert.equal(
      declared(sheet, close, "top"),
      "var(--over-screen-close-offset)",
    );
    assert.equal(
      declared(sheet, close, "right"),
      "var(--over-screen-close-offset)",
    );
    assert.equal(
      readFileSync(
        new URL("../../src/browser/tokens.css", import.meta.url),
        "utf8",
      ).match(/--over-screen-close-offset:\s*([^;]+);/)?.[1],
      "10px",
    );
  });
});

// Catches a window in the middle that is not centred on the window, or that may grow past 80 % of its height.
test("the window in the middle of the screen stands in the middle of the window and no higher than 80 % of it", async () => {
  await withPage(async ({ document }) => {
    const sheet = gameSheet(document);
    const middle = ".over-screen-middle";
    assert.equal(declared(sheet, middle, "position"), "fixed");
    assert.equal(declared(sheet, middle, "top"), "50%");
    assert.equal(declared(sheet, middle, "left"), "50%");
    assert.equal(declared(sheet, middle, "transform"), "translate(-50%, -50%)");
    assert.equal(declared(sheet, middle, "max-height"), "80vh");
  });
});

// Catches a sheet that slides in at a system setting for reduced motion, one that never slides, and
// motion written outside the media rule.
test("the sheet slides in only where the system asks for no less motion, with its time in the rule", async () => {
  await withPage(async ({ document }) => {
    const sheet = gameSheet(document);
    for (const property of [
      "animation",
      "animation-name",
      "transition",
      "transform",
    ]) {
      assert.equal(
        declared(sheet, ".over-screen-sheet", property),
        null,
        `${property} stands outside the media rule`,
      );
    }
    assert.equal(
      [...sheet.cssRules].some((rule) => rule.name === "over-screen-sheet-in"),
      false,
      "the keyframes stand inside the media rule",
    );
    const slide = declared(sheet, ".over-screen-sheet", "animation", NO_MOTION);
    assert.match(slide ?? "", /^over-screen-sheet-in \d+ms /);
    const inside = rulesOf(sheet, NO_MOTION).some(
      (rule) => rule.name === "over-screen-sheet-in",
    );
    assert.equal(inside, true, "the keyframes of the slide");
  });
});
