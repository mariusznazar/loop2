// Heights of the group headers before and while the animation of the pick plays, with the phone rule of
// the change and with the rule of the base put back; and the sizes of the pace buttons. Run from .runs/review-whole/.
import { test } from "node:test";
import { knownGame } from "../../tests/browser/known-game.mjs";
import { openGame, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";
let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(knownGame());
});
const heights = (page) => page.evaluate(() =>
  [...globalThis.document.querySelectorAll(".rule-list-header")].filter((e) => e.checkVisibility())
    .map((e) => Math.round(e.getBoundingClientRect().height)).join(" "));
const BASE = ".rule-list-header .rule-list-title{flex-direction:row!important;flex-wrap:wrap!important;align-items:baseline!important}";
for (const base of [false, true])
  test(base ? "base" : "change", { timeout: 120000 }, () =>
    game.onPage({ layout: "phone", player }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.run);
      if (base) await page.addStyleTag({ content: BASE });
      await settled(page);
      console.log(base, "before", await heights(page));
      const play = page.locator(".program-panel button, button").filter({ hasText: /wybór|wybiera|Pokaż/i });
      console.log("buttons", JSON.stringify(await play.allTextContents()));
      await play.filter({ visible: true }).first().click();
      await page.locator(".scan-mark").first().waitFor({ state: "attached" });
      await settled(page);
      console.log(base, "playing", await heights(page));
      console.log("marks", await page.evaluate(() => [...globalThis.document.querySelectorAll(".rule-list-header .scan-mark")].map((e) => { const r = e.getBoundingClientRect(); return `${e.textContent} ${Math.round(r.width)}x${Math.round(r.height)}`; }).join(" | ")));
      await page.locator(".rule-list-header").filter({ visible: true }).first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(3000);
      await page.screenshot({ path: `.runs/review-whole/pick-${base ? "base" : "change"}.png` });
      if (base) return;
      const paces = () => page.evaluate(() => [...globalThis.document.querySelectorAll("button")].filter((b) => b.checkVisibility() && /×|Pauza|Wzn|Zako/.test(b.textContent)).map((b) => { const r = b.getBoundingClientRect(); return `${b.textContent} ${r.width.toFixed(0)}x${r.height.toFixed(0)}`; }).join(" | "));
      console.log("paused", await paces());
      await page.getByRole("button", { name: /Wznów/ }).first().click();
      await page.getByRole("button", { name: /Pauza/ }).first().waitFor();
      await settled(page);
      console.log("running", await paces());
    }));
