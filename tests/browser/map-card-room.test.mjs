// The card with the drawing of a map in a real browser, computer layout: marking another tile, whose
// line is shorter or longer, neither changes the height of the card nor moves the table of revealed
// tiles under it. Read on a journey, where the lines differ by whole lines of text. jsdom lays nothing
// out, so this stands here (D-88).
import assert from "node:assert/strict";
import { test } from "node:test";
import { knownGame } from "./known-game.mjs";
import { openGame, settled, withLocalGame } from "./local-game.mjs";
import { chosen, openTabs, SCREENS } from "./screens.mjs";

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(knownGame());
});

/** The heights of the line and of the card, and where the table under the card starts. */
const layoutOf = (page) =>
  page.evaluate(() => {
    const { document } = globalThis;
    const [card] = [...document.querySelectorAll(".world-map")].filter((each) =>
      each.checkVisibility(),
    );
    const line = card.querySelector(".tile-line > span");
    const table = [...document.querySelectorAll(".tile-list")].find((each) =>
      each.checkVisibility(),
    );
    return {
      line: line.getBoundingClientRect().height,
      card: card.getBoundingClientRect().height,
      table: table.getBoundingClientRect().top + globalThis.scrollY,
    };
  });

test("marking any tile of a journey keeps the card of the drawing and the table under it in place", async () => {
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.journey);
    // The table of revealed tiles stands in the tab „Teren” under the card.
    const tab = openTabs(page).filter({ hasText: "Teren" });
    await tab.click();
    await chosen(page, tab);
    const drawing = page.locator(".world-drawing").filter({ visible: true });
    const tiles = await drawing
      .locator("[data-tile]")
      .evaluateAll((all) => all.map((tile) => tile.dataset.tile));
    const seen = [];
    for (const tile of tiles) {
      await drawing
        .locator(`[data-tile="${tile}"] polygon`)
        .first()
        .hover({ force: true });
      await settled(page);
      seen.push(await layoutOf(page));
    }
    const heights = (part) => [...new Set(seen.map((each) => each[part]))];
    // Lines that differ by no line of text would prove nothing.
    assert.ok(heights("line").length > 1, "the lines differ in height");
    assert.equal(heights("card").length, 1, `card: ${heights("card")}`);
    assert.equal(heights("table").length, 1, `table: ${heights("table")}`);
  });
});
