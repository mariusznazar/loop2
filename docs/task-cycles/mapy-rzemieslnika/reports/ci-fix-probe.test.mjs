// Probe: the one-map end window at several widths, with and without the wrapper of the ways.
import { test } from "node:test";
import { send } from "../../dist/browser/sim/game.js";
import { CHARACTER_ID, FIRST_MAP, knownTeam } from "../../tests/browser/known-game.mjs";
import { openGame, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";

let player;
const game = withLocalGame(async () => {
  const sent = send(knownTeam(), { mapId: FIRST_MAP, characterId: CHARACTER_ID }, 0).state;
  const { run } = sent;
  player = await game.newPlayer();
  await player.putState({ ...sent, run: { ...run, completion: { minute: run.minute }, current: null, deposited: [] } });
});

const read = () => {
  const bar = globalThis.document.querySelector(".end-window-buttons");
  const style = globalThis.getComputedStyle(bar);
  const buttons = [...bar.querySelectorAll("button")].map((b) => b.getBoundingClientRect());
  const room = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  const need = buttons.reduce((s, r) => s + r.width, 0) + parseFloat(style.columnGap) * (buttons.length - 1);
  return { room, need: Math.round(need * 100) / 100, ys: buttons.map((r) => Math.round(r.y)).join(" ") };
};

test("probe", async () => {
  await game.onPage({ layout: "phone", player }, async ({ page }) => {
    await openGame(page, game.origin(), SCREENS.run);
    await page.locator(".end-window").waitFor();
    for (const [width, spacing] of [[360, ""], [359, ""], [358, ""], [360, "0.1px"], [600, "0.1px"]]) {
      await page.setViewportSize({ width, height: 740 });
      await page.evaluate((spacing) => {
        for (const b of globalThis.document.querySelectorAll(".end-window-buttons button")) b.style.letterSpacing = spacing;
      }, spacing);
      await settled(page);
      console.log(width, spacing || "-", "with wrapper", JSON.stringify(await page.evaluate(read)));
      await page.evaluate(() => {
        const ways = globalThis.document.querySelector(".end-window-ways");
        globalThis.probeWays = ways.cloneNode(false);
        ways.replaceWith(...ways.childNodes);
      });
      await settled(page);
      console.log(width, spacing || "-", "without wrapper", JSON.stringify(await page.evaluate(read)));
      await page.evaluate(() => {
        const bar = globalThis.document.querySelector(".end-window-buttons");
        const ways = globalThis.probeWays;
        ways.append(bar.lastElementChild);
        bar.append(ways);
      });
    }
  });
});
