// Review probe: the icons of chip and split in the open pick and in the credits window, both layouts.
import { test } from "node:test";
import { writeFileSync } from "node:fs";
import { ACTIONS } from "../../dist/browser/sim/data/actions.js";
import { knownTeam } from "../../tests/browser/known-game.mjs";
import { LAYOUTS, openGame, OPEN_SCREEN, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { SCREENS } from "../../tests/browser/screens.mjs";

const OUT = ".runs/review-slice-22";
const state = knownTeam();
let owner;
const game = withLocalGame(async () => {
  owner = await game.newPlayer();
  await owner.putState(state);
});
const report = {};

for (const layout of Object.keys(LAYOUTS)) {
  test(`look ${layout}`, async () => {
    await game.onPage({ layout, player: owner }, async ({ page }) => {
      await openGame(page, game.origin(), SCREENS.program);
      const [rule] = state.programs[0].program.groups
        .flatMap(({ rules }) => rules)
        .filter(({ action }) => ACTIONS[action.kind].question !== undefined);
      const row = page.locator(`${OPEN_SCREEN} [data-rule="${rule.id}"]`);
      await row.locator(".rule-condition").click();
      await page.locator(`${OPEN_SCREEN} button[aria-label^="Czynność"]`).filter({ visible: true }).click();
      const panel = page.locator(`${OPEN_SCREEN} .rule-panel-action-open`).filter({ visible: true });
      await panel.waitFor();
      await settled(page);
      await panel.getByRole('button', { name: 'Zbieranie', exact: true }).click();
      await settled(page);
      writeFileSync(`${OUT}/panel-${layout}.txt`, await panel.innerHTML());
      await page.screenshot({ path: `${OUT}/panel-${layout}.png`, fullPage: true });
      const cell = panel.getByRole("button", { name: /Odłup/ }).first();
      await cell.scrollIntoViewIfNeeded();
      report[`${layout}-pick`] = await panel.getByRole("button", { name: /Odłup|Rozłup|Zbierz|Obchód/ }).evaluateAll((buttons) =>
        buttons.map((b) => ({
          name: b.textContent,
          icons: [...b.querySelectorAll("*")].map((n) => {
            const s = globalThis.getComputedStyle(n);
            const box = n.getBoundingClientRect();
            return { mask: s.maskImage, src: n.getAttribute("src"), w: box.width, h: box.height };
          }).filter((i) => i.src || (i.mask && i.mask !== "none")),
        })),
      );
      await panel.screenshot({ path: `${OUT}/pick-${layout}.png` });
      await openGame(page, game.origin(), SCREENS.headquarters).catch(() => {});
      await page.goto(`${game.origin()}/#/siedziba`);
      await page.getByRole("button", { name: "Autorzy grafiki" }).or(page.getByRole("link", { name: "Autorzy grafiki" })).filter({ visible: true }).first().click();
      const dialog = page.getByRole("dialog", { name: "Autorzy grafiki" });
      await dialog.waitFor();
      const lines = dialog.locator("li").filter({ hasText: /Chisel|Hammer break|Grab/ });
      report[`${layout}-credits`] = await lines.allInnerTexts();
      await lines.filter({ hasText: "Hammer break" }).first().scrollIntoViewIfNeeded();
      await page.screenshot({ path: `${OUT}/credits-${layout}.png` });
    });
    writeFileSync(`${OUT}/look.json`, JSON.stringify(report, null, 1));
  });
}
