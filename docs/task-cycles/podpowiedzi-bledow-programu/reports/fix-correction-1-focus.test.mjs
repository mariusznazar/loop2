// The keyboard focus of a row set apart by "Pokaz obie reguly": which outline the browser draws (D-47, D-811).
import { writeFileSync } from "node:fs";
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { openGame, OPEN_SCREEN, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { COVERED, sent } from "../../tests/sim/fault-marks-fixture.mjs";

let player;
const game = withLocalGame(async () => {
  player = await game.newPlayer();
  await player.putState({
    ...advanceMinutes(sent(COVERED), 60).state,
    hints: { shown: Object.keys(HINTS), restored: false },
  });
});
test("focus of a row set apart", async () => {
  const out = [];
  await game.onPage({ layout: "computer", player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "run", characterId: 1 });
    const read = async (label) =>
      out.push(label + " " + JSON.stringify(await page.evaluate(() => {
        const el = document.activeElement;
        const s = getComputedStyle(el);
        const root = getComputedStyle(document.documentElement);
        return { rule: el.getAttribute("data-rule"), cls: el.className, visible: el.matches(":focus-visible"),
          outline: s.outline, offset: s.outlineOffset, shadow: s.boxShadow, bar: s.borderLeftColor, bg: s.backgroundColor, focus: root.getPropertyValue("--focus"), warning: root.getPropertyValue("--warning") };
      })));
    const mark = page.locator(`${OPEN_SCREEN} .rule-fault-mark button`).first();
    await mark.focus();
    await page.keyboard.press("Shift+Tab");
    await read("before");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await settled(page);
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Shift+Tab");
    await read("apart");
    await page.screenshot({ path: ".runs/fix-correction-1/apart.png" });
  });
  writeFileSync(new URL("./focus.log", import.meta.url), out.join("\n") + "\n");
});
