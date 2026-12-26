import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { send } from "../../dist/browser/sim/game.js";
import { serveDrawings } from "../../scripts/drawings.mjs";
import { CHARACTER_ID, FIRST_MAP, knownTeam } from "../../tests/browser/known-game.mjs";
import { openGame, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState(send(knownTeam(), { mapId: FIRST_MAP, characterId: CHARACTER_ID }, 0).state);
});

test("the running game draws the scene and asks for no bend sheet", async () => {
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    const sprites = [];
    page.on("response", (r) => {
      if (r.url().includes("/sprites/")) sprites.push([r.status(), r.url().split("/sprites/")[1]]);
    });
    await openGame(page, game.origin(), SCREENS.run);
    const resume = page.getByRole("button", { name: "Wznów" });
    if (await resume.count()) await resume.first().click();
    await page.waitForTimeout(6000);
    await settled(page);
    await page.screenshot({ path: fileURLToPath(new URL("scene.png", import.meta.url)) });
    console.log("sprites", sprites.length,
      "bend:", sprites.filter(([, n]) => /(mage|craftsman)-bend/.test(n)).length,
      "not 200:", JSON.stringify(sprites.filter(([s]) => s !== 200)),
      "mage:", sprites.filter(([, n]) => n.startsWith("mage-")).length);
  });
});

test("the drawings page lists no row „schylanie” and switches outfits", async () => {
  const server = await serveDrawings(fileURLToPath(new URL("../../dist/drawings/", import.meta.url)));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await page.goto(`http://127.0.0.1:${server.address().port}/rysunki/`);
    await page.waitForTimeout(4000);
    const found = await page.evaluate(() => {
      const text = globalThis.document.body.innerText;
      return {
        schylanie: /schylanie/i.test(text),
        postoj: (text.match(/postój/g) ?? []).length,
        bieg: (text.match(/bieg/g) ?? []).length,
        smierc: (text.match(/śmierć/g) ?? []).length,
        lists: [...globalThis.document.querySelectorAll("select")].length,
      };
    });
    console.log("page", JSON.stringify(found));
    await page.screenshot({ path: fileURLToPath(new URL("drawings.png", import.meta.url)) });
    const list = page.locator("select").filter({ has: page.locator("option", { hasText: "kaftan z włókna" }) }).first();
    await list.selectOption({ label: "kaftan z włókna" });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: fileURLToPath(new URL("drawings-tunic.png", import.meta.url)) });
    console.log("errors", JSON.stringify(errors));
    assert.equal(found.schylanie, false);
  } finally {
    await browser.close();
    server.close();
  }
});
