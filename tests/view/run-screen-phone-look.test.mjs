// The look of the screen of a map run in the phone layout (D-515, D-396, D-276, D-370): one column, the
// bar of the tabs that sticks to the top of the window, the order the player sees, and the cards of the
// column. The screen is drawn on jsdom through tests/view/page-document.mjs (D-264) with the game's
// stylesheets in the document, and a case reads the stylesheet's own rules for the elements the screen
// drew, outside any `@media` of a feature or inside the block of the phone layout: jsdom applies no
// `@media` and lays nothing out, so what the player sees at 360 px, the stick of the bar while the content
// scrolls, and the overlaps of its layers are the walk's (D-87, D-88; styleguide rule "A change is checked
// in both layouts"). Every comparison is of plain data or of a handful of words (D-268).
import { assert, inAct, press, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import {
  advanceMinutes,
  createCharacter,
  newGame,
  send,
} from "../../dist/browser/sim/game.js";
import { withEdgeSolved } from "../sim/understanding-fixture.mjs";
import { createChronicle } from "../../dist/browser/view/chronicle.js";
import { createPageLayout } from "../../dist/browser/view/page-layout.js";
import { createRunScreen } from "../../dist/browser/view/run-screen.js";

const SENT = { mapId: "forest", characterId: 1 };
const REAL_MS = 1760000000000;
const PHONE = "(width < 1280px)";
const noop = () => undefined;

/** The game stopped at the first chill, game minute 84, with its band of a discovery. */
function firstChill() {
  const sent = send(
    createCharacter(withEdgeSolved(newGame()), "Ala").state,
    SENT,
    REAL_MS,
  );
  const state = advanceMinutes(sent.state, 100).state;
  assert.ok(state.discovery, "precondition: a discovery stands");
  return state;
}

/**
 * Draws the screen of a map run of the first chill in a window `width` px wide, under the game's
 * stylesheets, as the game view gives it the layout of the page, with a program panel that is an
 * element alone: what the cases read is the tree the screen draws and the rules that reach it.
 */
async function drawn({ window, document, root }, width) {
  Object.defineProperty(window, "innerWidth", {
    value: width,
    configurable: true,
  });
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  const state = firstChill();
  const panelElement = document.createElement("div");
  panelElement.className = "program-panel";
  const controls = {
    togglePause: noop,
    setPace: noop,
    restart: noop,
    end: noop,
    saveAndEnd: noop,
    discardAndEnd: noop,
    back: noop,
    openWindow: noop,
    closeWindow: noop,
    openMap: noop,
    effectEnded: noop,
  };
  const screen = await inAct(() =>
    createRunScreen(
      { element: panelElement, update: noop, scrollToRule: noop },
      controls,
      createChronicle(state),
      undefined,
      createPageLayout(),
    ),
  );
  root.append(screen.element);
  await inAct(() => screen.update(state, state.run, []));
  return screen.element;
}

/**
 * The rules of the game's stylesheet that hold under `media`, in the order the cascade reads them:
 * those outside any `@media` of a feature (null), or those outside it followed by those inside the
 * block `media` names, which come later in the sheet and so override.
 */
function rulesUnder(document, media) {
  const held = [];
  const inside = [];
  for (const rule of document.styleSheets[0].cssRules) {
    if (rule.selectorText !== undefined) held.push(rule);
    else if (rule.media?.mediaText === media) inside.push(...rule.cssRules);
  }
  return media === null ? held : [...held, ...inside];
}

/**
 * The value the last rule that matches `element` and declares `property` gives it under `media`, with
 * its white space collapsed, or null where no rule does.
 */
function declared(element, property, media = null) {
  let value = null;
  for (const rule of rulesUnder(element.ownerDocument, media)) {
    if (rule.selectorText === undefined || !element.matches(rule.selectorText))
      continue;
    const text = rule.style.getPropertyValue(property);
    if (text !== "") value = text.replace(/\s+/g, " ").trim();
  }
  return value;
}

/** Whether an element and every ancestor up to the page's body are shown. */
function shown(element) {
  for (let node = element; node; node = node.parentElement) {
    if (node.hidden) return false;
    if (node === element.ownerDocument.body) return true;
  }
  return false;
}

/** The tab button named `name` of the bar of the phone, its counter aside. */
function tabNamed(screen, name) {
  const tab = [...screen.querySelectorAll(".run-phone-tabs .tab")].find(
    (button) => button.firstChild.textContent === name,
  );
  assert.ok(tab, `the tab ${name} stands`);
  return tab;
}

/** The parts of the one column that stand at the level of the areas, by the name the cases give them. */
const ITEMS = {
  "now-frame": ".now-frame",
  "body-row": ".body-row",
  band: ".discovery-band",
  bar: ".run-phone-tabs",
  goods: ".world-goods",
  program: ".run-program-place",
  chronicle: ".chronicle",
  table: ".run-tabs-table",
};

/**
 * The shown parts of the column in the order a browser lays them out: the order of the document, moved
 * by the `order` the phone layout declares for each, a part declaring none standing at 0, and a tie kept
 * in the order of the document, as flex items are.
 */
function visibleOrder(screen) {
  const parts = [...screen.querySelectorAll(Object.values(ITEMS).join(","))]
    .filter(shown)
    .map((element, place) => ({
      name: Object.keys(ITEMS).find((name) => element.matches(ITEMS[name])),
      place,
      order: Number(declared(element, "order", PHONE) ?? 0),
    }));
  parts.sort((a, b) => a.order - b.order || a.place - b.place);
  return parts.map((part) => part.name);
}

// D-515, D-282. Catches the three areas left side by side by the grid of the computer layout in the
// phone layout, and a rule of the phone layout that reaches the computer layout.
test("in the phone layout the areas are one flex column, and in the computer layout the grid of two columns stands as it was", async () => {
  // decision: D-515 "In the phone layout (D-396) the screen of a map run has one column, in which the header, the scene with the frame „Teraz / Potem” under it, the body row and the explanation of a value open under it (D-450) stand above the tabs „Program”, „Kronika” and „Plecak”, whichever tab is picked."
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const areas = screen.querySelector(".run-screen-areas");
    assert.equal(declared(areas, "display"), "grid");
    assert.equal(
      declared(areas, "grid-template-columns"),
      "706px minmax(0, 1fr)",
    );
    assert.equal(declared(areas, "display", PHONE), "flex");
    assert.equal(declared(areas, "flex-direction", PHONE), "column");
    assert.equal(declared(areas, "align-items", PHONE), "stretch");
    for (const name of ["run-world", "run-program", "run-tabs"]) {
      const area = screen.querySelector(`.${name}`);
      assert.equal(
        declared(area, "display"),
        null,
        `${name} in the computer layout`,
      );
    }
  });
});

// D-515, D-276. Catches the bar of the tabs left inside the box of the program area, where it sticks only
// while that area is in view, so it goes away with the program's last row and does not stay for the
// chronicle or for „Plecak”: its box is the first ancestor that draws one, and every ancestor between it and
// the column must draw none.
test("every ancestor of the bar of the tabs below the column draws no box in the phone layout, and none clips or scrolls", async () => {
  // decision: D-276 "The bar of tabs stays at the top of the window while the content under it scrolls."
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const bar = screen.querySelector(".run-phone-tabs");
    const areas = screen.querySelector(".run-screen-areas");
    assert.equal(declared(bar, "position", PHONE), "sticky");
    assert.equal(declared(bar, "top", PHONE), "0px");
    let between = 0;
    for (
      let node = bar.parentElement;
      node !== areas;
      node = node.parentElement
    ) {
      between += 1;
      assert.equal(
        declared(node, "display", PHONE),
        "contents",
        node.className,
      );
    }
    assert.equal(
      between,
      1,
      "precondition: one area between the bar and the column",
    );
    for (let node = bar.parentElement; node !== null; node = node.parentElement)
      for (const property of ["overflow", "overflow-x", "overflow-y"])
        assert.ok(
          [null, "visible"].includes(declared(node, property, PHONE)),
          `${node.className || node.localName} ${property}`,
        );
  });
});

// D-370. Catches a section that stays shown under the window of the end of a map run because its
// `display: contents` beat the `hidden` the screen gives it.
test("an area the window of the end hides stays hidden although it draws no box: the rule of [hidden] is important", async () => {
  // decision: D-370 "While the end-of-run window (D-368) stands, the header and the three areas of the screen of a map run are not shown, though they stay in the page with their state"
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const rule = [...screen.ownerDocument.styleSheets[0].cssRules].find(
      (candidate) => candidate.selectorText === "[hidden]",
    );
    assert.ok(rule, "precondition: a rule of [hidden] stands");
    assert.equal(rule.style.getPropertyValue("display"), "none");
    assert.equal(rule.style.getPropertyPriority("display"), "important");
    assert.equal(
      declared(screen.querySelector(".run-world"), "display", PHONE),
      "contents",
      "precondition: the area draws no box",
    );
  });
});

// D-515, Slice 17's note. Catches the two cards of „Plecak” standing over the band and the bar, as the
// order of the document puts them, and the table of „Plecak” standing before them.
test("each tab shows its content after the bar in the order the player reads: the frame, the body row, the band, the bar, then the program, the chronicle, or the two cards and the table", async () => {
  // decision: D-515 "The band of a discovery (D-122) stands above the tabs, under the body row, whichever tab is picked"
  // decision: D-515 "The tabs hold one content at a time: „Program” the program, over which the window of a rule or a rule group takes the width of the screen (D-288), „Kronika” the chronicle, and „Plecak” the backpack, the gear and the lines below them (D-186), the drawing of the map with the line of a tile and the table of revealed tiles under it."
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const head = ["now-frame", "body-row", "band", "bar"];
    assert.deepEqual(visibleOrder(screen), [...head, "program"]);
    await press(tabNamed(screen, "Kronika"));
    assert.deepEqual(visibleOrder(screen), [...head, "chronicle"]);
    await press(tabNamed(screen, "Plecak"));
    assert.deepEqual(visibleOrder(screen), [...head, "goods", "table"]);
    await press(tabNamed(screen, "Program"));
    assert.deepEqual(visibleOrder(screen), [...head, "program"]);
  });
});

// D-515. Catches `order` declared outside the phone layout, which would move the parts of the computer
// layout the grid places by its areas.
test("the computer layout declares no order and no box change for the parts of the column", async () => {
  await withPage(async (page) => {
    const screen = await drawn(page, 1300);
    for (const selector of Object.values(ITEMS)) {
      const part = screen.querySelector(selector);
      if (part === null) continue;
      assert.equal(declared(part, "order"), null, selector);
    }
    for (const selector of [
      ".run-world",
      ".run-program",
      ".run-tabs",
      ".world-area",
    ])
      assert.equal(
        declared(screen.querySelector(selector), "display"),
        null,
        selector,
      );
  });
});

// D-396, D-276. Catches the tabs left at the width of their names or with the side padding of the
// computer layout, a tab with a counter taller than one without, and the line of the choice in another role.
test("the tabs of the phone share the bar's width with the padding of the phone, each 48 px high with a counter and without, the choice's line in accent", async () => {
  // decision: D-499 "As a line or a frame that is no text, `accent` stands under the chosen tab and under the current item of the menu bar"
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const bar = screen.querySelector(".run-phone-tabs");
    assert.equal(
      declared(bar, "--tab-padding-inline", PHONE),
      "var(--tab-padding-inline-run-phone)",
    );
    const withCounter = tabNamed(screen, "Program");
    const without = tabNamed(screen, "Kronika");
    assert.ok(
      withCounter.querySelector(".tab-counter"),
      "precondition: a counter",
    );
    assert.equal(
      without.querySelector(".tab-counter"),
      null,
      "precondition: none under Kronika",
    );
    for (const tab of [withCounter, without]) {
      assert.equal(declared(tab, "height", PHONE), "var(--touch-target-min)");
      assert.equal(declared(tab, "flex", PHONE), "1 0 0%");
    }
    assert.equal(withCounter.getAttribute("aria-pressed"), "true");
    assert.equal(declared(withCounter, "border-color"), "var(--accent)");
  });
});

// D-515, D-499. Catches the bar of the tabs under the content that scrolls beneath it, which its place
// in the document would give the program's window, and a hint under the body row, which may lie over the
// band or the bar, drawn under the bar.
test("the bar of the tabs stands over the program column, which is a stacking context of its own and the box the window of a rule takes its width from, and a hint under the body row over the bar", async () => {
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const bar = screen.querySelector(".run-phone-tabs");
    const program = screen.querySelector(".run-program-place");
    assert.equal(declared(bar, "z-index", PHONE), "1");
    assert.equal(declared(program, "position", PHONE), "relative");
    assert.equal(declared(program, "isolation", PHONE), "isolate");
    const place = screen.ownerDocument.createElement("div");
    place.className = "hint-place";
    screen.querySelector(".body-row").append(place);
    assert.equal(declared(place, "position", PHONE), "relative");
    assert.equal(declared(place, "z-index", PHONE), "2");
  });
});

// D-311, D-499, D-396. Catches the frame „Teraz / Potem” drawn on no card, the body row fenced into the
// card of the scene or framed as a card of its own, where the mock-up draws its cells on the page, a gap
// between the two other than the column's, and the content cards drawn on no frame.
test("the frame is the card of the scene, the body row stands under it on the page with no frame, apart by the gap of the column, the bar of the tabs is no card, and the program, the chronicle, the table and the band are cards of their own", async () => {
  await withPage(async (page) => {
    const screen = await drawn(page, 360);
    const frame = screen.querySelector(".now-frame");
    const row = screen.querySelector(".body-row");
    assert.ok(frame.classList.contains("card"), "the frame is a card");
    assert.equal(
      declared(frame, "border", PHONE),
      "var(--frame-width) solid var(--divider)",
    );
    assert.equal(row.closest(".card"), null, "the row stands in no card");
    for (const property of ["border", "background", "padding"])
      assert.equal(declared(row, property, PHONE), null, `row ${property}`);
    assert.equal(
      declared(screen.querySelector(".run-screen-areas"), "gap", PHONE),
      "var(--dense-card-gap, var(--space-m))",
    );
    // jsdom writes a zero out with a unit.
    assert.match(declared(row, "margin-top", PHONE) ?? "", /^0(px)?$/);
    // The bar of the tabs is the shared bar on `panel` with its line under the tabs, no card, as the
    // mock-up draws it.
    const bar = screen.querySelector(".run-phone-tabs");
    assert.equal(
      declared(bar, "border", PHONE),
      null,
      "no frame round the bar",
    );
    assert.equal(
      declared(bar, "border-bottom", PHONE),
      "var(--frame-width) solid var(--divider)",
    );
    for (const selector of [
      ".discovery-band",
      ".run-program-place",
      ".chronicle",
      ".run-tabs-table",
    ]) {
      const card = screen.querySelector(selector);
      assert.equal(
        declared(card, "border", PHONE),
        "var(--frame-width) solid var(--divider)",
        selector,
      );
      assert.equal(
        declared(card, "background", PHONE),
        "var(--panel)",
        selector,
      );
      assert.equal(declared(card, "color", PHONE), "var(--text)", selector);
    }
  });
});
