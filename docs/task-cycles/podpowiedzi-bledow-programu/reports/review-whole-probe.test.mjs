import { test } from "node:test";
import { advanceMinutes } from "../../dist/browser/sim/game.js";
import { HINTS } from "../../dist/browser/sim/data/hints.js";
import { LAYOUTS, openGame, OPEN_SCREEN, settled, withLocalGame } from "../../tests/browser/local-game.mjs";
import { ALWAYS, EXPLORE, WANDER, rule, gatherBelow, sent, ready } from "../../tests/sim/fault-marks-fixture.mjs";
const hints = { shown: Object.keys(HINTS), restored: false };
function big(n) {
  const mid = Array.from({ length: n }, (_, i) => gatherBelow(10 + i, 3 + i));
  return {
    groups: [
      { id: 1, name: "A", condition: ALWAYS, rules: [rule(1, WANDER)] },
      { id: 2, name: "B", condition: ALWAYS, rules: mid },
      { id: 3, name: "C", condition: ALWAYS, rules: [rule(2, EXPLORE)] },
    ],
    tripPlan: { take: [], bring: [] }, nextGroupId: 4, nextRuleId: 60,
  };
}
const RUN = { kind: "run", characterId: 1 };
let player, state;
const game = withLocalGame(async () => { player = await game.newPlayer(); });
const rows = (page) => page.evaluate((ids) => {
  const d = globalThis.document;
  const box = (e) => { const b = e?.getBoundingClientRect(); return b ? [Math.round(b.top), Math.round(b.bottom)] : null; };
  const open = d.querySelector(".game-view > :not([hidden])");
  const at = (id) => { const e = open.querySelector(`[data-rule="${id}"]`); if (!e) return null; const b = e.getBoundingClientRect(); const top = d.elementFromPoint(b.left + 60, (b.top + b.bottom) / 2); return { box: box(e), apart: e.className.includes("rule-apart"), seen: e.contains(top), over: e.contains(top) ? "" : top?.className }; };
  return { cause: at(ids[0]), of: at(ids[1]), inner: globalThis.innerHeight, y: Math.round(globalThis.scrollY), max: d.documentElement.scrollHeight };
}, [1, 2]);
for (const layout of Object.keys(LAYOUTS))
  for (const n of [0, 2, 3, 4, 5, 6, 12])
    test(`${layout} ${n}`, async () => {
      state = { ...advanceMinutes(sent(big(n)), 60).state, hints };
      await player.putState(state);
      await game.onPage({ layout, player }, async ({ page }) => {
        await openGame(page, game.origin(), RUN);
        const own = page.locator(`${OPEN_SCREEN} [data-rule="2"]`);
        // fold the group A so that the button has to unfold it
        await page.locator(`${OPEN_SCREEN} .rule-list-header button[aria-label="Zwiń grupę"]`).first().click();
        await own.locator(".rule-fault-mark button").focus();
        await page.keyboard.press("Enter");
        const text = await page.locator(`${OPEN_SCREEN} .rule-fault-explain`).innerText();
        await page.getByRole("button", { name: "Pokaż obie reguły" }).click();
        await settled(page);
        console.log(layout, n, JSON.stringify(await rows(page)), text.replace(/\n/g, " / "));
        if (n === 4) await page.screenshot({ path: `.runs/review-whole/both-${layout}.png` });
      });
    });
const COLD = { kind: "temperatureBelow", value: 36.5 };
const shared = (id, first) => ({ groups: [{ id, name: "G" + id, condition: ALWAYS, rules: [rule(first, EXPLORE, COLD), rule(first + 1, WANDER, COLD), rule(first + 2, EXPLORE, COLD), rule(first + 3, WANDER)] }], tripPlan: { take: [], bring: [] }, nextGroupId: 9, nextRuleId: 99 });
for (const layout of Object.keys(LAYOUTS))
  test(`advice ${layout}`, async () => {
    const base = ready(shared(1, 1));
    const programs = [base.programs[0], { ...base.programs[0], id: 2, name: "Drugi", program: shared(5, 21) }];
    await player.putState({ ...base, programs, nextProgramId: 3, hints: { shown: Object.keys(HINTS).filter((h) => h !== "sharedCondition"), restored: false } });
    await game.onPage({ layout, player }, async ({ page }) => {
      await openGame(page, game.origin(), { kind: "program", programId: 1 });
      const step = page.locator(".tutorial-step");
      console.log(layout, "on entry", await step.count());
      await page.locator(`${OPEN_SCREEN} [data-rule="4"] .rule-sentence`).click();
      await page.getByRole("button", { name: "Gotowe", exact: true }).click();
      await settled(page);
      console.log(layout, "after closing", await step.count(), (await step.allInnerTexts()).join("|").replace(/\n/g, " / "), JSON.stringify(await step.first().boundingBox()), JSON.stringify(await page.locator("[data-tutorial=sharedRule]").first().boundingBox()));
      await page.screenshot({ path: `.runs/review-whole/advice-${layout}.png` });
      await page.evaluate(() => { globalThis.location.hash = "#/programy/2"; });
      await settled(page); await page.waitForTimeout(300);
      console.log(layout, "other program", await page.evaluate(() => globalThis.location.hash), await step.count(), (await step.allInnerTexts()).join("|").slice(0, 80).replace(/\n/g, " / "), await page.locator("[data-tutorial=sharedRule]").evaluateAll((all) => all.map((e) => e.closest("[data-rule]")?.dataset.rule)));
    });
  });
