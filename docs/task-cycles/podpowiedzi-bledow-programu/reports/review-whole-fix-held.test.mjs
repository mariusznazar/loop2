// The held advice of a common condition after the fix: its text against the rule the step stands at.
import { test } from "node:test";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { LAYOUTS, openGame, OPEN_SCREEN, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { ALWAYS, EXPLORE, WANDER, rule, ready } from "../../tests/sim/fault-marks-fixture.mjs";
const T = (value) => ({ kind: "temperatureBelow", value });
const group = (id, first, value) => ({ id, name: "G" + id, condition: ALWAYS, rules: [rule(first, EXPLORE, T(value)), rule(first + 1, WANDER, T(value)), rule(first + 2, EXPLORE, T(value)), rule(first + 3, WANDER)] });
const program = (...groups) => ({ groups, tripPlan: { take: [], bring: [] }, nextGroupId: 9, nextRuleId: 99 });
let player;
const game = withLocalGame(async () => { player = await game.newPlayer(); });
const open = async (layout, body) => {
  const base = ready(program(group(1, 1, 36.5), group(2, 11, 35)));
  const programs = [base.programs[0], { ...base.programs[0], id: 2, name: "Drugi", program: program(group(5, 21, 34)) }];
  await player.putState({ ...base, programs, nextProgramId: 3, hints: { shown: Object.keys(HINTS).filter((h) => h !== "sharedCondition"), restored: false } });
  await game.onPage({ layout, player }, async ({ page }) => {
    await openGame(page, game.origin(), { kind: "program", programId: 1 });
    await page.locator(`${OPEN_SCREEN} [data-rule="4"] .rule-sentence`).click();
    await page.getByRole("button", { name: "Gotowe", exact: true }).click();
    await settled(page);
    const say = async (when) => {
      await settled(page); await page.waitForTimeout(300);
      const step = page.locator(".tutorial-step");
      const mark = await page.locator("[data-tutorial=sharedRule]").evaluateAll((all) => all.map((e) => e.closest("[data-rule]")?.dataset.rule + ": " + e.innerText.replace(/\n/g, " ")));
      console.log(layout, when, "| steps", await step.count(), "|", (await step.allInnerTexts()).join("").replace(/\s+/g, " ").slice(0, 130), "| at", mark);
    };
    await say("after closing");
    await body(page, say);
  });
};
for (const layout of Object.keys(LAYOUTS)) {
  test(`other program ${layout}`, () => open(layout, async (page, say) => {
    await page.evaluate(() => { globalThis.location.hash = "#/programy/2"; });
    await say("other program");
    await page.screenshot({ path: `.runs/review-whole-fix/other-${layout}.png` });
  }));
  test(`fold ${layout}`, () => open(layout, async (page, say) => {
    // the step holds the pointer; the collapser is pressed by the page, as a fold that comes while the step stands
    await page.evaluate(() => globalThis.document.querySelector('.game-view > :not([hidden]) .rule-list-header button[aria-label="Zwiń grupę"]').click());
    await say("first group folded");
  }));
}
for (const layout of Object.keys(LAYOUTS))
  test(`a player's way ${layout}`, () => open(layout, async (page, say) => {
    await page.getByRole("button", { name: "Rozumiem" }).click();
    await page.locator(`${OPEN_SCREEN} .rule-list-header button[aria-label="Zwiń grupę"]`).first().click();
    if (layout === "phone") await page.locator("header button").first().click().catch(() => undefined);
    const again = page.getByText("Pokaż podpowiedzi od nowa");
    if (!(await again.isVisible())) await page.getByRole("button", { name: /Konto/ }).first().click();
    await again.click();
    await say("Rozumiem, group 1 folded, hints brought back");
    await page.screenshot({ path: `.runs/review-whole-fix/way-${layout}.png` });
  }));
