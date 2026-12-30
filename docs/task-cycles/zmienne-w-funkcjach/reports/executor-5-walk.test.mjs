import { test } from "node:test";
import { withLocalGame, OPEN_SCREEN, settled } from "../../tests/browser/local-game.mjs";
import { DOCUMENT } from "../../tests/sim/saved-game-fixture.mjs";
import { DOCUMENT_OF_44 } from "../../tests/sim/carried-document-44.mjs";
import { newGame } from "../../dist/browser/sim/game.js";
const local = withLocalGame();
const under45 = { ...structuredClone(DOCUMENT), version: 44 };
const broken = structuredClone(DOCUMENT);
const uses = broken.game.programs.flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules)).filter(({ action }) => "use" in action);
uses[0].action.values = { 1: "tallow", 2: "x" };
broken.game.functions[0].variables.push(5);
for (const [name, document] of Object.entries({ v44: DOCUMENT_OF_44, "variables-under-44": under45, "broken-45": broken }))
  test(name, async () => {
    const player = await local.newPlayer();
    await player.putState(newGame(Date.now()), { version: document.version, game: document.game });
    await local.onPage({ layout: "computer", player }, async ({ page }) => {
      const show = async (label) => {
        await settled(page);
        console.log(`=== ${name} ${label} ${page.url()}\n` + (await page.locator("body").innerText()).replace(/\n+/g, " | "));
        await page.screenshot({ path: `.runs/executor-5/${name}-${label}.png`, fullPage: true });
      };
      await page.goto(`${local.origin()}/`);
      await page.locator(OPEN_SCREEN).first().waitFor();
      await show("start");
      const close = page.getByRole("button", { name: /Rozumiem|Zamknij|Dalej|OK/ });
      if (await close.count()) await close.first().click();
      for (const at of ["#/programy", "#/programy/1", "#/programy/funkcja/2"]) {
        await page.evaluate((hash) => { globalThis.location.hash = hash; }, at);
        await show(at.replace(/\W+/g, "-"));
      }
    });
    const held = await player.readSave();
    console.log(`=== ${name} saved`, held.version, JSON.stringify(held.game.functions?.map(({ name, variables }) => [name, variables?.length])), JSON.stringify(held.game.programs.flatMap(({ program }) => program.groups.flatMap(({ rules }) => rules)).filter(({ action }) => "use" in action).map(({ action }) => action)));
  });
