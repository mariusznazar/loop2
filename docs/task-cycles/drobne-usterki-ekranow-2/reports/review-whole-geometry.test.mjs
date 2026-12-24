import { test } from "node:test";
import { appendFileSync } from "node:fs";
import { knownTeam } from "./known-game.mjs";
import { LAYOUTS, openGame, settled, withLocalGame } from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";
let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(knownTeam());
});
for (const layout of Object.keys(LAYOUTS))
  for (const height of [null, 360])
    test(`${layout} ${height}`, async () => {
      await game.onPage({ layout, player }, async ({ page }) => {
        if (height)
          await page.setViewportSize({
            width: LAYOUTS[layout].viewport.width,
            height,
          });
        await openGame(page, game.origin(), SCREENS.headquarters);
        const link = page
          .getByRole("button", { name: "Autorzy grafiki" })
          .filter({ visible: true });
        await link.scrollIntoViewIfNeeded();
        await settled(page);
        await link.click();
        const w = page.getByRole("dialog", { name: "Autorzy grafiki" });
        await w.waitFor();
        await settled(page);
        const g = await w.evaluate((b) => {
          const r = (e) => {
            const x = e.getBoundingClientRect();
            return [x.left, x.top, x.right, x.bottom].map(Math.round);
          };
          const c = b.querySelector('[aria-label="Zamknij"]');
          const l = b.querySelector(".credits");
          const hit = [];
          const k = r(c);
          for (let y = k[1] - 12; y < k[3] + 14; y++) {
            const e = document.elementFromPoint((k[0] + k[2]) / 2, y);
            if (e && c.contains(e)) hit.push(y);
          }
          return {
            block: r(b),
            close: k,
            hit: [hit[0], hit.at(-1)],
            h2: r(b.querySelector("h2")),
            list: r(l),
            sideways: l.scrollWidth - l.clientWidth,
            way: l.scrollHeight - l.clientHeight,
          };
        });
        await page.keyboard.press("Tab");
        await page.keyboard.press("PageDown");
        await page.waitForTimeout(400);
        g.afterKeys = await w.evaluate((b) => [
          b.querySelector(".credits").scrollTop,
          document.activeElement?.textContent?.slice(0, 30),
        ]);
        await page.screenshot({
          path: process.env.OUT + `/${layout}-${height}.png`,
        });
        appendFileSync(
          process.env.OUT + "/geometry.txt",
          `${layout} ${height} ${JSON.stringify(g)}\n`,
        );
      });
    });
