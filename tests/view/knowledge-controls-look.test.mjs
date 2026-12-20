// The look of the parts of Wiedza that the shared controls draw (D-535, D-534, D-499): the tile of a
// thing with its frame and its plaque „nowe”, and the dot of a tab that holds something new. The
// React forms come from the shared button and the bar of tabs; their look is the real stylesheet,
// read as the game's page links it (D-421). jsdom lays nothing out and does not match `:hover`, so
// a case asks the rules what they declare for the element, with a hover rule taken to apply where
// the pointer is over the element (`underPointer`). The expected values are the token names the
// decisions give, written out below.
import { assert, inAct, withPage } from "./page-document.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { declared, rulesUnder } from "./stylesheet-rules.mjs";
import { test } from "node:test";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReactButton } from "../../dist/browser/view/controls/react-button.js";
import { ReactTabBar } from "../../dist/browser/view/controls/react-tab-bar.js";

const PHONE_WITHOUT_HOVER = "(width < 1280px) and (hover: none)";

/** Draws `element` under the page's body in a React root, in act. */
async function drawn(document, element) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await inAct(() => root.render(element));
  return container;
}

/** The game's stylesheet as the first sheet of the document, which the rule helpers read. */
function laidStyles(document) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
}

/**
 * A property as the rules of `media` give it to `element` with the pointer over it: every rule
 * that matches once its `:hover` is taken away applies, the last one wins, as in the cascade.
 */
function underPointer(element, property, media = null) {
  let value = null;
  for (const rule of rulesUnder(element.ownerDocument, media)) {
    if (rule.selectorText === undefined) continue;
    if (!element.matches(rule.selectorText.replaceAll(":hover", ""))) continue;
    const text = rule.style.getPropertyValue(property);
    if (text !== "") value = text.replace(/\s+/g, " ").trim();
  }
  return value;
}

// Catches a tile of a thing that stands on another background, or in another frame, than the
// `highlight` and `control-border` that the decision gives it at rest.
test("the tile of a thing stands on highlight framed in control-border at rest", async () => {
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer"
  await withPage(async ({ document }) => {
    laidStyles(document);
    const container = await drawn(
      document,
      createElement(ReactButton, {
        kind: "thing-tile",
        icon: "stick",
        text: "Patyk",
        expanded: false,
      }),
    );
    const tile = container.querySelector(".button.thing-tile");
    assert.equal(declared(tile, "background"), "var(--highlight)");
    assert.equal(declared(tile, "border-color"), "var(--control-border)");
  });
});

// Catches a tile that takes another look under the pointer than at rest, which the decision forbids.
test("the tile of a thing keeps its look under the pointer", async () => {
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer"
  await withPage(async ({ document }) => {
    laidStyles(document);
    const container = await drawn(
      document,
      createElement(ReactButton, {
        kind: "thing-tile",
        icon: "stick",
        text: "Patyk",
        expanded: false,
      }),
    );
    const tile = container.querySelector(".button.thing-tile");
    assert.equal(underPointer(tile, "background"), "var(--highlight)");
    assert.equal(underPointer(tile, "border-color"), "var(--control-border)");
    assert.equal(
      underPointer(tile, "border-width"),
      declared(tile, "border-width"),
    );
  });
});

// Catches a tile whose card stands open and keeps the frame of rest, or a tile framed in `accent`
// while its card stands shut.
test("the tile is framed 2 px in accent while its card stands open, and not while it stands shut", async () => {
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer, and framed in `accent` while the card of its thing stands open, which it says by `aria-expanded`"
  await withPage(async ({ document }) => {
    laidStyles(document);
    const open = await drawn(
      document,
      createElement(ReactButton, {
        kind: "thing-tile",
        icon: "stick",
        text: "Patyk",
        expanded: true,
      }),
    );
    const shut = await drawn(
      document,
      createElement(ReactButton, {
        kind: "thing-tile",
        icon: "stick",
        text: "Patyk",
        expanded: false,
      }),
    );
    const openTile = open.querySelector(".button.thing-tile");
    const shutTile = shut.querySelector(".button.thing-tile");
    assert.equal(openTile.getAttribute("aria-expanded"), "true");
    assert.equal(declared(openTile, "border-color"), "var(--accent)");
    assert.equal(declared(openTile, "border-width"), "var(--bar-width)");
    assert.equal(declared(shutTile, "border-color"), "var(--control-border)");
    assert.equal(declared(shutTile, "border-width"), "var(--frame-width)");
  });
});

// Catches a plaque „nowe” filled with another colour than `discovery`, or with its words in another
// role than `page`, and a plaque that stands away from the upper right corner of the tile.
test("the plaque of a new thing is a pill filled with discovery with its words in page, in the upper right corner", async () => {
  // decision: D-534 "The plaque „nowe” of a thing new since that visit stands in its card as well, and in the card and beside the name of a tree it is a pill filled with `discovery` with its words in `page`"
  await withPage(async ({ document }) => {
    laidStyles(document);
    const container = await drawn(
      document,
      createElement(ReactButton, {
        kind: "thing-tile",
        icon: "stick",
        text: "Patyk",
        isNew: true,
        expanded: false,
      }),
    );
    const tile = container.querySelector(".button.thing-tile");
    const plaque = tile.querySelector(".plaque-new");
    assert.notEqual(plaque, null, "the tile of a new thing carries its plaque");
    assert.equal(declared(plaque, "background"), "var(--discovery)");
    assert.equal(declared(plaque, "color"), "var(--page)");
    assert.equal(declared(plaque, "border-radius"), "var(--radius-pill)");
    assert.equal(declared(plaque, "position"), "absolute");
    assert.equal(declared(plaque, "top"), "var(--thing-tile-plaque-offset)");
    assert.equal(declared(plaque, "right"), "var(--thing-tile-plaque-offset)");
  });
});

// Catches a dot of a tab in another colour than `discovery`, or a dot that stands on no tab.
test("the dot of a tab that holds something new is filled with discovery beside the tab's name", async () => {
  // decision: D-499 "`discovery` and `character` stand on no button and no frame of a block over the screen, and on a tab only as the dot beside its name that says something new waits in it"
  await withPage(async ({ document }) => {
    laidStyles(document);
    const container = await drawn(
      document,
      createElement(ReactTabBar, {
        tabs: [
          { key: "actions", text: "Czynności" },
          { key: "skills", text: "Umiejętności", fresh: true },
        ],
        chosen: "actions",
        onPick() {},
      }),
    );
    const dot = container.querySelector(".button.tab .tab-dot");
    assert.notEqual(dot, null, "the tab that holds something new has its dot");
    assert.equal(declared(dot, "background"), "var(--discovery)");
    assert.equal(declared(dot, "width"), "var(--tab-dot-size)");
    assert.equal(declared(dot, "height"), "var(--tab-dot-size)");
    assert.equal(declared(dot, "margin-left"), "var(--tab-dot-gap)");
  });
});

// Catches a tile that takes a background under the pointer on a device that does not hover, which
// would stay lit on the card the player last touched.
test("in the phone layout on a device with no hover the tile keeps highlight under the pointer", async () => {
  // decision: D-535 "It stands always on `highlight` framed in `control-border`, unchanged under the pointer"
  await withPage(async ({ document }) => {
    laidStyles(document);
    const container = await drawn(
      document,
      createElement(ReactButton, {
        kind: "thing-tile",
        icon: "stick",
        text: "Patyk",
        expanded: false,
      }),
    );
    const tile = container.querySelector(".button.thing-tile");
    assert.equal(
      underPointer(tile, "background", PHONE_WITHOUT_HOVER),
      "var(--highlight)",
    );
  });
});
