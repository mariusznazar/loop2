// The reach, the keys and the focus of the step of the tutorial (D-529, D-482, D-501), on jsdom through
// tests/view/page-document.mjs (D-264). A step of a first visit or of the first map run takes the parts of the page
// it is given out of the reach of a click, a touch and the keyboard, save its own buttons and „Zamknij” of a sentence
// of a loss, leaves the scrolling to the page, swallows Escape, stands as a dialog named by its title and takes the focus on its own frame; a step of a
// later moment leaves everything in reach, stands as a region named „Podpowiedź”, takes no focus and presses
// „Rozumiem” at Escape, save that an Escape first closes a block the player opened. When a step closes, the focus
// goes to the element it lit where that takes focus, else to the screen's container, never to the page.
// A press on a step or a window is no click outside a block over the screen or the menu „⋯” the player opened (D-1130).
//
// jsdom lays nothing out and scrolls nothing, so the cases show which events the page lets through and which it
// stops; that the wheel, a finger and the keys scroll the page and the strip of a region, that Space and Enter press
// a button of the step, and the focus ring are checked in a real browser (D-88).
import { assert, fire, inAct, press, withPage } from "./page-document.mjs";
import { test } from "node:test";
import { createElement, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { ReactTutorialStep } from "../../dist/browser/view/controls/react-tutorial-step.js";
import { ReactMoreMenu } from "../../dist/browser/view/controls/react-more-menu.js";
import { createPageSentences } from "../../dist/browser/view/page-sentences.js";
import { OverScreen } from "../../dist/browser/view/over-screen.js";
import { ReactTutorialWindow } from "../../dist/browser/view/controls/react-tutorial-window.js";

const TEXT = [{ text: "Scena pokazuje, co postać robi." }];

/**
 * A page as the game builds it: the header with an item of the menu bar and the row of warnings under it, and
 * `main` with the host of a screen, which takes the focus from a script (`tabindex` -1), holding a button, the
 * element `#lit` the step lights up and a strip that scrolls. `lit` makes `#lit` a button where it is "button".
 * Each control notes what reaches it in `heard`.
 */
function buildPage(document, { lit = "div" } = {}) {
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
  const element = document.createElement(lit);
  element.id = "lit";
  element.textContent = "Drużyna";
  const strip = document.createElement("div");
  strip.className = "region-strip";
  screen.append(button, element, strip);
  main.append(screen);
  document.body.append(header, main);
  for (const [name, control] of [
    ["item", item],
    ["button", button],
    ["strip", strip],
  ]) {
    for (const type of [
      "click",
      "pointerdown",
      "mousedown",
      "touchstart",
      "wheel",
      "focus",
    ]) {
      control.addEventListener(type, () => heard.push(`${name} ${type}`));
    }
  }
  return { heard, header, main, screen, item, row, button, element, strip };
}

/** Draws the step at `page.element` into a host of its own, with a log of its buttons; `show(more)` draws it anew. */
async function drawStep(document, page, props = {}) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  const log = [];
  const base = {
    element: page.element,
    outOfReach: [page.header, page.main],
    heading: "Samouczek · 1 z 6",
    title: "Tu postać działa sama",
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
  return { root, log, show };
}

/**
 * Puts above the screen the row of the page's sentences, as the page does: the sentence of a confirmation, which has
 * no button, and a sentence of a loss with its „Zamknij”, whose act the case gives.
 */
async function drawSentences(page, onClose) {
  await inAct(() => {
    const sentences = createPageSentences({
      sentences: [
        { role: "positive", text: "Adres e-mail potwierdzony." },
        { role: "refused-load", text: "Zapis był uszkodzony." },
      ],
      onClose,
    });
    page.main.prepend(sentences.element);
  });
  return page.main.querySelector(".page-loss button");
}

/** The props of a step of a later moment, with its one button „Rozumiem”. */
function later(log) {
  return {
    later: true,
    heading: "Podpowiedź",
    title: "Postać marznie",
    skip: undefined,
    main: { label: "Rozumiem", onClick: () => log.push("understood") },
  };
}

/** Sends a key as a browser does, from `target`, bubbling and cancelable; returns the event. */
function key(target, name, held = {}) {
  const { KeyboardEvent } = target.ownerDocument.defaultView;
  const event = new KeyboardEvent("keydown", {
    key: name,
    bubbles: true,
    cancelable: true,
    ...held,
  });
  target.dispatchEvent(event);
  return event;
}

const frameOf = (document) => document.querySelector(".tutorial-step");
const buttonOf = (document, text) =>
  [...frameOf(document).querySelectorAll("button")].find(
    (button) => button.textContent === text,
  );

// --- a step of a first visit or of the first map run -----------------------------------------------------

// Catches a control under a step of a first visit that a click still reaches — the menu bar's item or a button of
// the screen —, a link under it that a click still follows, or a step whose own buttons no longer answer.
test("under a step of a first visit no click reaches the menu bar or the screen, and the step's own buttons answer", async () => {
  // decision: D-482 "While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons and what D-529 excepts."
  // decision: D-529 "While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light."
  await withPage(async ({ window, document }) => {
    const page = buildPage(document);
    const { log } = await drawStep(document, page);
    const { MouseEvent } = window;
    const follow = new MouseEvent("click", { bubbles: true, cancelable: true });
    await inAct(() => page.item.dispatchEvent(follow));
    await press(page.button);
    await press(page.element);
    assert.deepEqual(page.heard, [], "nothing under the step hears a click");
    assert.equal(follow.defaultPrevented, true, "the link is not followed");
    await press(buttonOf(document, "Dalej"));
    await press(buttonOf(document, "Pomiń samouczek"));
    assert.deepEqual(log, ["main", "skip"]);
  });
});

// Catches a touch or a press of a pointer that still starts something under the step, such as the drag of a rule,
// which starts at the press of a pointer, not at a click.
test("under a step of a first visit no touch nor press of a pointer reaches the screen", async () => {
  // decision: D-482 "While a step of a first visit, those of the first map run included, or a window stands, everything under it, the element a step lights up included, is out of the reach of the keyboard and the mouse, save its own buttons and what D-529 excepts."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawStep(document, page);
    await inAct(() => {
      for (const type of ["pointerdown", "mousedown", "touchstart"]) {
        fire(page.button, type);
        fire(page.item, type);
      }
    });
    assert.deepEqual(page.heard, []);
  });
});

// Catches a control under the step that the keyboard still reaches: Tab, or a script of the screen, moving the
// focus onto it, where it would answer Enter.
test("under a step of a first visit the focus does not stay on a control of the page: it goes back to the step", async () => {
  // decision: D-529 "While a step of a first visit, a step of the first map run or a window of the tutorial stands (D-482), the menu bar at the top of the page lies dimmed and out of the reach of the keyboard and the mouse, as the rest of the page does, and the row of warnings under it stays light."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawStep(document, page);
    await inAct(() => page.button.focus());
    assert.equal(document.activeElement, frameOf(document));
    await inAct(() => page.item.focus());
    assert.equal(document.activeElement, frameOf(document));
  });
});

// Catches a reach taken by stopping the scrolling too: a wheel over the page or over the strip of a region that the
// step stops, or a key of scrolling it cancels, so that the page and the strip would stand still.
test("under a step of a first visit the wheel reaches the page and the strip, and no key of scrolling nor Space or Enter on its button is cancelled", async () => {
  // decision: D-529 "While a step or a window of the tutorial stands, the scrolling of the page and of the strip of a region by the wheel, by a finger and by the keys of scrolling — the arrows, Page Up and Page Down, Home and End — stays, and the frame of a step moves with its element; Space and Enter on a button of a step press that button."
  await withPage(async ({ window, document }) => {
    const page = buildPage(document);
    await drawStep(document, page);
    const { WheelEvent } = window;
    const wheel = new WheelEvent("wheel", {
      bubbles: true,
      cancelable: true,
      deltaX: 300,
    });
    await inAct(() => page.strip.dispatchEvent(wheel));
    assert.deepEqual(page.heard, ["strip wheel"]);
    assert.equal(wheel.defaultPrevented, false);
    const frame = frameOf(document);
    for (const name of [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight",
      "PageDown",
      "PageUp",
      "Home",
      "End",
    ]) {
      const event = await inAct(() => key(frame, name));
      assert.equal(event.defaultPrevented, false, `${name} scrolls`);
    }
    for (const name of [" ", "Enter"]) {
      const event = await inAct(() => key(buttonOf(document, "Dalej"), name));
      assert.equal(event.defaultPrevented, false, `${name} presses`);
    }
  });
});

// Catches Escape at a step of a first visit that presses a button of the step, or that reaches a handler of the page
// under it, such as the menu „⋯” or a block over the screen, which would close behind the dimming.
test("at a step of a first visit Escape does nothing: it presses no button of the step and reaches nothing under it", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { log } = await drawStep(document, page);
    const reached = [];
    document.addEventListener("keydown", (event) => reached.push(event.key));
    await inAct(() => key(frameOf(document), "Escape"));
    await inAct(() => key(buttonOf(document, "Dalej"), "Escape"));
    assert.deepEqual(log, []);
    assert.deepEqual(reached, []);
  });
});

// Catches a step of a first visit drawn with no role of a dialog, one that does not say it is modal, one with no
// name, or one that leaves the focus on the control the player just used, which is now out of reach.
test("a step of a first visit stands as a modal dialog named by its title and takes the focus on its own frame", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    page.button.focus();
    await drawStep(document, page);
    const frame = frameOf(document);
    assert.equal(frame.getAttribute("role"), "dialog");
    assert.equal(frame.getAttribute("aria-modal"), "true");
    const title = document.getElementById(
      frame.getAttribute("aria-labelledby"),
    );
    assert.equal(title.textContent, "Tu postać działa sama");
    assert.equal(document.activeElement, frame);
    assert.equal(frame.getAttribute("tabindex"), "-1");
  });
});

// Catches a step that keeps the focus where the step before left it, on a button that now stands for another act,
// rather than giving the new step to a reader of the screen.
test("the next step of a path, at a new element, takes the focus on its frame again", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { show } = await drawStep(document, page);
    await inAct(() => buttonOf(document, "Dalej").focus());
    const next = document.createElement("div");
    next.id = "next";
    page.screen.append(next);
    await show({ element: next, title: "„Teraz” i „Potem”" });
    assert.equal(document.activeElement, frameOf(document));
  });
});

// Catches a closed step that leaves the focus on the page, or that gives it to the screen's container where the
// element it lit takes the focus itself.
test("when a step closes, the focus goes to the element it lit where that takes focus", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document, { lit: "button" });
    const { root } = await drawStep(document, page);
    await inAct(() => buttonOf(document, "Dalej").focus());
    await inAct(() => root.unmount());
    assert.equal(document.activeElement, page.element);
  });
});

// Catches a closed step whose element takes no focus that leaves the focus on the page.
test("when a step whose element takes no focus closes, the focus goes to the screen's container, never to the page", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { root } = await drawStep(document, page);
    assert.equal(document.activeElement, frameOf(document));
    await inAct(() => root.unmount());
    assert.equal(document.activeElement, page.screen);
  });
});

// Catches a reach left taken after the step closes, so that the page would no longer answer a click or a focus.
test("when a step of a first visit closes, the page is in reach again", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { root } = await drawStep(document, page);
    await inAct(() => root.unmount());
    await press(page.button);
    await inAct(() => page.item.focus());
    assert.deepEqual(page.heard, ["button click", "item focus"]);
    assert.equal(document.activeElement, page.item);
  });
});

// --- a sentence of a loss beside a step ----------------------------------------------------------------

// Catches „Zamknij” of a sentence of a loss that a step of a first visit still holds out of reach of a press or of the
// focus, a control of the page let into reach with it, or a close that leaves the focus on the page.
test("under a step of a first visit „Zamknij” of a sentence of a loss answers and hands the focus to the step, and nothing else of the page answers", async () => {
  // decision: D-529 "A sentence of a loss, which stands above every screen until the player closes it (D-286), stands light too, and its „Zamknij” stays in the reach of the mouse, of a touch and of the keyboard and closes that sentence alone"
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const closed = [];
    const close = await drawSentences(page, (sentence) => {
      closed.push(sentence.role);
      // As the page closes a sentence: the focus goes to the screen before the button leaves.
      page.screen.focus();
    });
    await drawStep(document, page);
    const pressed = [];
    for (const type of ["pointerdown", "mousedown", "touchstart"]) {
      close.addEventListener(type, () => pressed.push(type));
      await inAct(() => fire(close, type));
    }
    assert.deepEqual(pressed, ["pointerdown", "mousedown", "touchstart"]);
    await inAct(() => close.focus());
    assert.equal(document.activeElement, close, "the button keeps the focus");
    await press(close);
    assert.deepEqual(closed, ["refused-load"]);
    assert.equal(document.activeElement, frameOf(document));
    await press(page.button);
    await press(page.item);
    assert.deepEqual(page.heard, [], "the rest stays out of reach");
    await inAct(() => page.button.focus());
    assert.equal(document.activeElement, frameOf(document));
  });
});

// Catches Tab that leaves the step for the page or the browser before it comes to „Zamknij”, one that stops on a control
// out of reach, or Shift+Tab that goes round another way.
test("beside a sentence of a loss Tab and Shift+Tab go round the buttons of a step of a first visit and „Zamknij” alone", async () => {
  // decision: D-529 "While it stands beside a step of a first visit, a step of the first map run or a window, Tab and Shift+Tab go round the buttons of the step or the window and that „Zamknij” alone."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    await drawSentences(page, () => {});
    await drawStep(document, page);
    const walk = async (held) => {
      const met = [];
      for (let at = 0; at < 4; at += 1) {
        const event = await inAct(() =>
          key(document.activeElement, "Tab", held),
        );
        assert.equal(event.defaultPrevented, true);
        met.push(document.activeElement.textContent);
      }
      return met;
    };
    assert.deepEqual(await walk({}), [
      "Pomiń samouczek",
      "Dalej",
      "Zamknij",
      "Pomiń samouczek",
    ]);
    await inAct(() => frameOf(document).focus());
    assert.deepEqual(await walk({ shiftKey: true }), [
      "Zamknij",
      "Dalej",
      "Pomiń samouczek",
      "Zamknij",
    ]);
  });
});

// Catches Tab taken from the browser where no sentence of a loss stands, or at a step of a later moment, which leaves
// the whole page in reach.
test("with no sentence of a loss, and at a step of a later moment beside one, Tab is the browser's", async () => {
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const { root } = await drawStep(document, page);
    const alone = await inAct(() => key(frameOf(document), "Tab"));
    assert.equal(alone.defaultPrevented, false);
    await inAct(() => root.unmount());
    const close = await drawSentences(page, () => {});
    await drawStep(document, page, later([]));
    const beside = await inAct(() => key(close, "Tab"));
    assert.equal(beside.defaultPrevented, false);
  });
});

// --- a step of a later moment -------------------------------------------------------------------------

// Catches a step of a later moment that takes anything out of reach, such as „Pauza”, or that takes the focus from
// where the player works.
test("a step of a later moment leaves the page in reach, stands as a region named „Podpowiedź” and takes no focus", async () => {
  // decision: D-482 "A step of a later moment lights up its element while the map run goes on and everything on the screen stays in reach, and it closes with its button or when its moment ends."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    page.button.focus();
    const log = [];
    await drawStep(document, page, later(log));
    const frame = frameOf(document);
    assert.equal(frame.getAttribute("role"), "region");
    assert.equal(frame.getAttribute("aria-label"), "Podpowiedź");
    assert.equal(frame.hasAttribute("aria-modal"), false);
    assert.equal(document.activeElement, page.button);
    assert.deepEqual(page.heard, ["button focus"], "precondition: focused");
    await press(page.button);
    await press(page.item);
    assert.deepEqual(page.heard, [
      "button focus",
      "button click",
      "item click",
    ]);
  });
});

// Catches Escape at a step of a later moment that does nothing, or that presses „Rozumiem” and keeps the key from the
// page as a step of a first visit does.
test("at a step of a later moment Escape presses „Rozumiem”", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const log = [];
    await drawStep(document, page, later(log));
    await inAct(() => key(page.button, "Escape"));
    assert.deepEqual(log, ["understood"]);
  });
});

/** The menu „⋯” of the header of a map run, drawn in a host of its own as the header draws it. */
async function drawMoreMenu(document) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() =>
    root.render(
      createElement(ReactMoreMenu, {
        items: [{ kind: "action", key: "end", text: "Zakończ", onPick() {} }],
      }),
    ),
  );
  return host;
}

// Catches one Escape that closes both the menu „⋯” the player opened and the step beside it, or one that closes the
// step and leaves the menu open.
test("beside an open menu „⋯” one Escape closes the menu and the next presses „Rozumiem”", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const log = [];
    await drawStep(document, page, later(log));
    const menu = await drawMoreMenu(document);
    await press(menu.querySelector("button"));
    assert.ok(menu.querySelector(".more-menu-block"), "precondition: open");
    await inAct(() => key(document.activeElement, "Escape"));
    assert.equal(menu.querySelector(".more-menu-block"), null);
    assert.deepEqual(log, []);
    await inAct(() => key(document.activeElement, "Escape"));
    assert.deepEqual(log, ["understood"]);
  });
});

/** A plaque that opens a block over the screen beside it, as the explanation of the resurrections opens. */
function Opener() {
  const opener = useRef(null);
  const [open, setOpen] = useState(false);
  return createElement(
    "div",
    null,
    createElement(
      "button",
      { ref: opener, id: "opener", onClick: () => setOpen(true) },
      "♥ Wskrzeszenia",
    ),
    open
      ? createElement(
          OverScreen,
          { opener, label: "Wskrzeszenia", onClose: () => setOpen(false) },
          "Wskrzeszenia wracają co godzinę.",
        )
      : null,
  );
}

// Catches one Escape that closes both a block over the screen the player opened and the step beside it.
test("beside an open block over the screen one Escape closes the block and the next presses „Rozumiem”", async () => {
  // decision: D-529 "At a step of a first visit, at a step of the first map run and at a window of the tutorial Escape does nothing, and at a step of a later moment it presses „Rozumiem”; where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands beside such a step too, one Escape closes that first and the step only at the next."
  await withPage(async ({ document }) => {
    const page = buildPage(document);
    const log = [];
    await drawStep(document, page, later(log));
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    await inAct(() => root.render(createElement(Opener)));
    await press(document.getElementById("opener"));
    assert.ok(document.querySelector(".over-screen"), "precondition: open");
    await inAct(() => key(document.activeElement, "Escape"));
    assert.equal(document.querySelector(".over-screen"), null);
    assert.deepEqual(log, []);
    await inAct(() => key(document.activeElement, "Escape"));
    assert.deepEqual(log, ["understood"]);
  });
});

/** The window of the tutorial with its main button, drawn in a host of its own; it notes a press in `log`. */
async function drawWindow(document, page, log) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() =>
    root.render(
      createElement(ReactTutorialWindow, {
        home: page.screen,
        heading: "Nowa część gry",
        title: "Umiejętności",
        main: { label: "Zobacz", onClick: () => log.push("window") },
      }),
    ),
  );
}

/** A block over the screen the player opened; returns what finds it while it stands. */
async function openBlock(document) {
  const host = document.createElement("div");
  document.body.append(host);
  const root = createRoot(host);
  await inAct(() => root.render(createElement(Opener)));
  await press(document.getElementById("opener"));
  return () => document.querySelector(".over-screen");
}

/** The menu „⋯” the player opened; returns what finds its block while it stands. */
async function openMoreMenu(document) {
  const menu = await drawMoreMenu(document);
  await press(menu.querySelector("button"));
  return () => menu.querySelector(".more-menu-block");
}

const HINTS = [
  [
    "step",
    (document, page, log) => drawStep(document, page, later(log)),
    "Rozumiem",
    "understood",
  ],
  ["window", drawWindow, "Zobacz", "window"],
];

// Catches a press on a hint taken for a click outside what the player opened, which closes it with the hint.
for (const [opened, open] of [
  ["a block over the screen", openBlock],
  ["the menu „⋯”", openMoreMenu],
]) {
  for (const [hint, draw, button, pressed] of HINTS) {
    test(`a press on the button or the title of a ${hint} of the tutorial leaves ${opened} open`, async () => {
      // decision: D-1130 "A press on a step or a window of the tutorial, on its buttons or on any other place of it, is no click outside anything the player opened"
      await withPage(async ({ document }) => {
        const page = buildPage(document);
        const standing = await open(document);
        const log = [];
        await draw(document, page, log);
        assert.ok(standing(), "precondition: open");

        await press(document.querySelector(`.tutorial-${hint} h2`));
        assert.ok(standing(), "it stands after a press on the title");
        await press(
          [...document.querySelectorAll(`.tutorial-${hint} button`)].find(
            (each) => each.textContent === button,
          ),
        );

        assert.deepEqual(log, [pressed]);
        assert.ok(standing(), "it stands after a press on the button");
      });
    });
  }
}

// Catches a step of a later moment closed from its own button that leaves the focus on the page.
test("a step of a later moment closed from its own button gives the focus to the element it lit", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document, { lit: "button" });
    const { root } = await drawStep(document, page, later([]));
    await inAct(() => buttonOf(document, "Rozumiem").focus());
    await inAct(() => root.unmount());
    assert.equal(document.activeElement, page.element);
  });
});

// Catches a step of a later moment that, ending with its moment, takes the focus from where the player works.
test("a step of a later moment that closes while the focus stands elsewhere leaves the focus where it is", async () => {
  await withPage(async ({ document }) => {
    const page = buildPage(document, { lit: "button" });
    const { root } = await drawStep(document, page, later([]));
    await inAct(() => page.item.focus());
    await inAct(() => root.unmount());
    assert.equal(document.activeElement, page.item);
  });
});
