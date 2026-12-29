// The window „Autorzy grafiki” in a real browser, in both layouts: „✕” stands clear of the text of
// the list wherever the list is scrolled. Only a browser lays the text out under the button. The credits
// are few, so the list fits the window of a usual screen whole, and the page area here is a low one, as
// that of a browser made low, in which the list scrolls.
import assert from "node:assert/strict";
import { test } from "node:test";
import { knownTeam } from "./known-game.mjs";
import { LAYOUTS, openGame, settled, withLocalGame } from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";

/** The height of the page area in px: low enough that the list of credits scrolls in both layouts. */
const LOW_HEIGHT = 180;

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(knownTeam());
});

/**
 * Scrolls what scrolls in the window to `part` of its way, 0 to 1, and reads where the heading
 * stands, how far there is to scroll and each line of text of the window that „✕” lies on, with the
 * sizes of the two and of their overlap, of which none is allowed.
 */
function atPart(window, part) {
  return window.evaluate((block, share) => {
    const { document, getComputedStyle, NodeFilter } = globalThis;
    const scroller = [block, ...block.querySelectorAll("*")].find(
      (element) =>
        element.scrollHeight > element.clientHeight &&
        /auto|scroll/.test(getComputedStyle(element).overflowY),
    );
    const way = scroller.scrollHeight - scroller.clientHeight;
    scroller.scrollTop = way * share;
    const close = block.querySelector('[aria-label="Zamknij"]');
    const button = close.getBoundingClientRect();
    const view = scroller.getBoundingClientRect();
    const under = [];
    const at = (from, to) => `${from.toFixed(1)}–${to.toFixed(1)}`;
    const texts = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
    for (let text = texts.nextNode(); text; text = texts.nextNode()) {
      if (close.contains(text) || text.textContent.trim() === "") continue;
      const range = document.createRange();
      range.selectNodeContents(text);
      for (const line of range.getClientRects()) {
        // What the scroller cuts off is not drawn.
        const inside = scroller.contains(text);
        const top = inside ? Math.max(line.top, view.top) : line.top;
        const bottom = inside
          ? Math.min(line.bottom, view.bottom)
          : line.bottom;
        const width =
          Math.min(line.right, button.right) - Math.max(line.left, button.left);
        const height =
          Math.min(bottom, button.bottom) - Math.max(top, button.top);
        if (width > 0 && height > 0)
          under.push(
            `„${text.textContent}” x ${at(line.left, line.right)} y ${at(top, bottom)}, ` +
              `„✕” x ${at(button.left, button.right)} y ${at(button.top, button.bottom)}, ` +
              `overlap ${width.toFixed(1)} × ${height.toFixed(1)} px, allowed 0 × 0 px`,
          );
      }
    }
    return {
      way,
      heading: block.querySelector("h2").getBoundingClientRect().top,
      under,
    };
  }, part);
}

for (const layout of Object.keys(LAYOUTS))
  test(`the ✕ of „Autorzy grafiki” lies on no text of the list at its start, middle and end, ${layout} layout`, async () => {
    // decision: D-27 "The window of the credits stands in the middle of the screen in the computer layout, its list scrolling in it"
    await game.onPage({ layout, player }, async ({ page }) => {
      const { width } = LAYOUTS[layout].viewport;
      await page.setViewportSize({ width, height: LOW_HEIGHT });
      await openGame(page, game.origin(), SCREENS.headquarters);
      const link = page
        .getByRole("button", { name: "Autorzy grafiki" })
        .filter({ visible: true });
      // The link is the last thing of the screen. The sheet closes at a scroll of the page, so the
      // page is brought to the link and settles before the player's touch.
      await link.scrollIntoViewIfNeeded();
      await settled(page);
      await link.click();
      const window = page.getByRole("dialog", { name: "Autorzy grafiki" });
      await window.waitFor();
      await settled(page);
      const start = await atPart(window, 0);
      assert.ok(start.way > 0, "precondition: the list scrolls");
      for (const [name, share] of [
        ["start", 0],
        ["middle", 0.5],
        ["end", 1],
      ]) {
        const read = await atPart(window, share);
        const where = `headquarters, ${layout} layout, the list at its ${name}`;
        assert.equal(
          read.under.map((found) => `${where}: ${found}`).join("\n"),
          "",
        );
        assert.equal(
          read.heading,
          start.heading,
          `${where}: the top of the heading, measured and allowed in px`,
        );
      }
    });
  });
