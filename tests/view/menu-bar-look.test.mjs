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

/** What the rules say of the bar's wrapping and of the order of its parts under `media`. */
function wrapUnder(bar, media) {
  const part = (selector) => bar.querySelector(selector);
  return {
    display: declared(bar, "display", media),
    wrap: declared(bar, "flex-wrap", media),
    accountOrder: declared(part(".account-menu"), "order", media),
    itemsOrder: declared(part(".menu-bar-items"), "order", media),
    itemsBasis: declared(part(".menu-bar-items"), "flex-basis", media),
  };
}

// Catches a rule of the phone layout that reaches the computer layout, whose one line stays as it was
// (the name, the items and „Konto” at the right edge); a phone layout that wraps or reorders the bar
// where its name, items and „Konto” fit in one line; and, where they do not and the page marks the bar
// `menu-bar-stacked`, „Konto” left to wrap after the items instead of standing on the first line with
// the name, at its right edge, with the items under the two across the whole bar. Whether they fit is
// measured by the bar (menu-bar.tsx) in a real layout, which jsdom has none of: the walk's (D-88).
test("the bar keeps one line wherever its parts fit, and the stacked form puts „Konto” on the line of the name with the items under them", async () => {
  // decision: D-280 "The menu bar holds at its left the game's name, which stands alone on the waiting screens (D-262), and over the game the items Siedziba, Mapy, Programy and Wiedza, with no icons, and the menu „Konto” with the address and „Wyloguj”"
  await withPage(async (page) => {
    const bar = await drawnBar(page);
    const none = { wrap: null, accountOrder: null, itemsOrder: null };
    const one = { display: "flex", ...none, itemsBasis: null };
    assert.deepEqual(wrapUnder(bar, null), one);
    assert.equal(
      declared(bar.querySelector(".account-menu"), "margin-left"),
      "auto",
      "„Konto” at the right edge of the computer layout's line",
    );
    assert.deepEqual(
      wrapUnder(bar, PHONE),
      one,
      "unstacked, the phone layout keeps the one line",
    );
    bar.classList.add("menu-bar-stacked");
    assert.deepEqual(
      wrapUnder(bar, null),
      one,
      "no stacking outside the phone layout",
    );
    assert.deepEqual(wrapUnder(bar, PHONE), {
      display: "flex",
      wrap: "wrap",
      accountOrder: "1",
      itemsOrder: "2",
      itemsBasis: "100%",
    });
  });
});
