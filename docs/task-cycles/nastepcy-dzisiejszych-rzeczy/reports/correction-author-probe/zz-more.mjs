// Copied into tests/browser/ for a run: the dust of a real miss, Siedziba, a tutorial window, the credits, the page of drawings.
import { test } from "node:test";
import { mkdirSync } from "node:fs";
import { send, setPaused } from "../../dist/browser/sim/game.js";
import { knownTeam, CHARACTER_ID } from "./known-game.mjs";
import { withLocalGame, openGame, settled } from "./local-game.mjs";
const OUT = ".runs/correction-author/shots/more";
mkdirSync(OUT, { recursive: true });
const game = withLocalGame();
(process.env.CAMP ? test.skip : test)("dust", async () => {
  const player = await game.newPlayer();
  for (const [mapId, resource] of [["forest", "stick"], ["forest", "moss"], ["wasteland", "berry"], ["wastelandDen2", "berry"], ["forestPack3", "stick"]]) {
    const sent = setPaused(send(knownTeam(), { mapId, characterId: CHARACTER_ID }, 0).state, true).state;
    const { run } = sent;
    await player.putState({ ...sent, run: { ...run, tiles: run.tiles.map((t) => ({ ...t, stock: { ...t.stock, [resource]: 0 } })),
      current: { activity: { kind: "rule", ruleId: 1, action: { kind: "gather", resource } }, startMinute: 0, endMinute: 2, stepTo: null } } });
    await game.onPage({ layout: "phone", player }, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await openGame(page, game.origin(), { kind: "run", characterId: CHARACTER_ID });
      await page.locator(".scene canvas").waitFor();
      await page.getByRole("button", { name: "Wznów" }).first().click();
      const t0 = Date.now(); let i = 0;
      const box = await page.locator(".scene").boundingBox();
      while (Date.now() - t0 < 3200) {
        const at = Date.now() - t0;
        if (at < 1500) { await page.waitForTimeout(40); continue; }
        await page.screenshot({ clip: box, path: `${OUT}/dust-${mapId}-${resource}-${String(i++).padStart(2, "0")}.png` });
      }
    });
  }
});
test("camp and credits", async () => {
  const player = await game.newPlayer();
  await player.putState(knownTeam());
  for (const layout of ["phone", "computer"])
    await game.onPage({ layout, player }, async ({ page }) => {
      await openGame(page, game.origin(), { kind: "headquarters" });
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}/hq-${layout}.png` });
      const link = page.getByRole("button", { name: "Autorzy grafiki" }).filter({ visible: true });
      await link.scrollIntoViewIfNeeded(); await settled(page); await link.click(); await page.waitForTimeout(400);
      const text = await page.locator("body").innerText();
      console.log(layout, "lines", text.split("\n").length, "names the pack of the smoke:", /Smoke|Knoble/i.test(text));
      await page.screenshot({ path: `${OUT}/hq-credits-${layout}.png` });
    });
  await game.onPage({ layout: "phone" }, async ({ page }) => {
    await page.goto(game.origin()); await settled(page);
    const link = page.getByText("Autorzy grafiki").filter({ visible: true }).first();
    await link.scrollIntoViewIfNeeded(); await settled(page); await link.click(); await page.waitForTimeout(400);
    const text = await page.locator("body").innerText();
    console.log("login credits: lines", text.split("\n").length, "smoke pack:", /Smoke|Knoble/i.test(text));
    await page.screenshot({ path: `${OUT}/login-credits.png` });
  });
  const fresh = await game.newPlayer();
  await game.onPage({ layout: "phone", player: fresh }, async ({ page }) => {
    await page.goto(game.origin()); await settled(page); await page.waitForTimeout(800);
    await page.locator("input:visible").first().fill("Ala"); await page.getByRole("button", { name: "Załóż", exact: true }).click(); await page.waitForTimeout(800);
    console.log("tutorial picture:", await page.locator(".tutorial-picture").count());
    await page.screenshot({ path: `${OUT}/tutorial.png` });
  });
});
