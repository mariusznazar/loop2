// The look of the menu bar that the game's stylesheets give (D-280, D-396): where its name, its items and
// „Konto” stand in the computer layout and in the phone layout. The bar is drawn on jsdom through
// tests/view/page-document.mjs (D-264) with the game's stylesheets in the document, and a case reads the
// stylesheet's own rules for the parts the bar drew, outside any `@media` of a feature or inside the block
// of the phone layout: jsdom applies no `@media` and lays nothing out, so how the parts wrap at a page
// area 360 px wide is the walk's (D-87, D-88; styleguide rule "A change is checked in both layouts").
// Every comparison is of plain data (D-268).
import { assert, inAct, withPage } from "./page-document.mjs";
import { declared } from "./stylesheet-rules.mjs";
import { gameStylesheetText } from "./game-stylesheets.mjs";
import { test } from "node:test";
import { createMenuBar } from "../../dist/browser/view/menu-bar.js";

const PHONE = "(width < 1280px)";

/** The bar of a signed-in player on Siedziba, with „Wróć do przejścia”, under the game's stylesheets. */
async function drawnBar({ root, document }) {
  const style = document.createElement("style");
  style.textContent = gameStylesheetText();
  document.head.append(style);
  await inAct(() => {
    const bar = createMenuBar({
      client: { sendConfirmationMessage: () => new Promise(() => {}) },
      onLogout: () => {},
      onRestoreHints: () => {},
      props: {
        account: { id: "a1", email: "ala@example.test", emailConfirmed: true },
        screen: { kind: "headquarters" },
        returnEntry: {
          text: "Wróć do przejścia · Las · minuta 212",
          address: "#/postac/1/przejscie",
        },
        registrationMessage: null,
        logout: { waiting: false, sentence: null, unavailable: false },
      },
    });
    root.append(bar.element);
  });
  return root.querySelector(".menu-bar");
}

/** Where the rules place the bar and its three parts under `media`. */
function placesUnder(bar, media) {
  const part = (selector) => bar.querySelector(selector);
  return {
    display: declared(bar, "display", media),
    areas: declared(bar, "grid-template-areas", media),
    columns: declared(bar, "grid-template-columns", media),
    name: declared(part(".menu-bar-name"), "grid-area", media),
    items: declared(part(".menu-bar-items"), "grid-area", media),
    account: declared(part(".account-menu"), "grid-area", media),
  };
}

// Catches „Konto” left to wrap after the items in the phone layout, where at a page area 360 px wide it
// breaks onto a line of its own under them: in the phone layout the name and „Konto” share the first
// line of the bar, „Konto” at its right edge, and the items stand under the two, across the whole bar.
// Catches also a rule of the phone layout that reaches the computer layout, whose one line stays as it
// was: the name, the items and „Konto” at the right edge.
test("in the phone layout the bar puts the name and „Konto” on its first line and the items under them, and the computer layout keeps its one line", async () => {
  // decision: D-280 "The menu bar holds at its left the game's name, which stands alone on the waiting screens (D-262), and over the game the items Siedziba, Mapy, Programy and Wiedza, with no icons, and the menu „Konto” with the address and „Wyloguj”"
  await withPage(async (page) => {
    const bar = await drawnBar(page);
    assert.deepEqual(placesUnder(bar, null), {
      display: "flex",
      areas: null,
      columns: null,
      name: null,
      items: null,
      account: null,
    });
    assert.equal(
      declared(bar.querySelector(".account-menu"), "margin-left"),
      "auto",
      "„Konto” at the right edge of the computer layout's line",
    );
    assert.deepEqual(placesUnder(bar, PHONE), {
      display: "grid",
      areas: '"name account" "items items"',
      columns: "minmax(0, 1fr) auto",
      name: "name",
      items: "items",
      account: "account",
    });
  });
});
