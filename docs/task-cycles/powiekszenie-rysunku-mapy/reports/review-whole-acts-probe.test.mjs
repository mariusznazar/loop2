// Second probe of the review: acts on the window of the large map in a real browser. Run as
// review-whole-probe.test.mjs. Prints what it reads and asserts nothing.
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { knownGame } from "./known-game.mjs";
import { goTo, openGame, settled, withLocalGame } from "./local-game.mjs";
import { SCREENS } from "./screens.mjs";

const out = [];
const say = (name, value) => {
  out.push(`${name}: ${JSON.stringify(value)}`);
  console.log(out.at(-1));
};
let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  const state = knownGame();
  // No tile stands revealed at minute 0 of this state, so half of them are revealed here.
  const tiles = state.run.tiles.map((tile, i) => ({ ...tile, revealed: i < 8 }));
  await player.putState({ ...state, run: { ...state.run, tiles } });
});
const read = (page) =>
  page.evaluate(() => {
    const active = document.activeElement;
    const style = getComputedStyle(active);
    return {
      window: document.querySelector(".map-window") !== null,
      active: `${active.tagName}.${active.className} ${active.textContent.slice(0, 12)}`,
      focusVisible: active.matches(":focus-visible"),
      outline: `${style.outlineStyle} ${style.outlineWidth}`,
      marked: document.querySelectorAll(".tile.hovered").length,
      clock: document.body.innerText.match(/Minuta[^\n]*/)?.[0],
    };
  });
const opener = (page) => page.getByRole("button", { name: "Powiększ" });

test("acts", async () => {
  for (const by of ["mouse", "keyboard"])
    await game.onPage({ layout: "computer", player }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.run);
      if (by === "mouse") await opener(page).click();
      else {
        await opener(page).focus();
        await page.keyboard.press("Enter");
      }
      await settled(page);
      say(`${by}, opened`, await read(page));
      await page.setViewportSize({ width: 1100, height: 800 });
      await settled(page);
      say(`${by}, turned to the phone layout with the window open`, await read(page));
      await page.screenshot({ path: `review-turn-${by}.png` });
      await page.setViewportSize({ width: 1280, height: 720 });
      await settled(page);
      say(`${by}, back at 1280`, await read(page));
    });
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.maps);
    await goTo(page, SCREENS.run);
    await opener(page).click();
    await page.locator(".map-window .tile.revealed polygon").first().hover({ force: true });
    say("hovered in the window", await read(page));
    await page.goBack();
    await settled(page);
    say("after back", await read(page));
    await page.goForward();
    await settled(page);
    say("after forward", await read(page));
    await opener(page).click();
    await page.locator(".map-window .tile.revealed polygon").first().hover({ force: true });
    await page.keyboard.press("Escape");
    await settled(page);
    say("after Escape with the cursor on a tile", await read(page));
    await opener(page).click();
    await page.getByRole("button", { name: "Wznów" }).first().click();
    await settled(page);
    say("after a click on Wznów outside", await read(page));
    await opener(page).click();
    await page.waitForTimeout(2500);
    say("2.5 s later with the window open", await read(page));
  });
  writeFileSync("review-acts-out.txt", out.join("\n"));
});
