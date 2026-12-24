// Copied into tests/browser/ for a run: the window of the first skills, the one with the picture of the camp.
import { test } from "node:test";
import { knownTeam, CHARACTER_ID } from "./known-game.mjs";
import { withLocalGame, openGame } from "./local-game.mjs";
const game = withLocalGame();
test("tutorial", async () => {
  const player = await game.newPlayer(); const s = knownTeam();
  await player.putState({ ...s, hints: { ...s.hints, shown: s.hints.shown.filter((h) => h !== "skillsWindow") } });
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "character", characterId: CHARACTER_ID }); await page.waitForTimeout(600);
    const tab = page.getByRole("tab", { name: /Umiej/ }); if (await tab.count()) { await tab.first().click(); await page.waitForTimeout(600); }
    console.log("tutorial picture", await page.locator(".tutorial-picture").count());
    await page.screenshot({ path: ".runs/correction-author/shots/more/tutorial.png" });
  });
});
