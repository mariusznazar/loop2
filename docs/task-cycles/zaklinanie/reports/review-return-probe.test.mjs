import { test } from "node:test";
import { withLocalGame, openGame, settled, OPEN_SCREEN } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";
import { knownGame } from "../../tests/browser/known-game.mjs";
let owner; const state = knownGame();
const game = withLocalGame(async () => { owner = await game.newPlayer(); game.operate("account-role", "owner", owner.email); await owner.putState(state); });
for (const layout of ["phone", "computer"]) test(layout, async () => {
  await game.onPage({ layout, player: owner }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.run);
    const row = page.locator(`${OPEN_SCREEN} .now-row`);
    await row.locator(".now-text").evaluate((t) => { t.textContent = "a long name of an action ".repeat(12) + "END"; });
    await settled(page);
    console.log(layout, "whole text in the accessibility tree:", (await row.ariaSnapshot()).includes("action END"));
    await row.screenshot({ path: `.runs/review-return/${layout}.png` });
  });
});
