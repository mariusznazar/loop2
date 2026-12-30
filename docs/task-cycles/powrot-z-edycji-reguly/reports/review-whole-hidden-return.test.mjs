// Probe of the review: an editing left open on Programy, whose rule is deleted from the screen of the map run.
import { test } from "node:test";
import { knownGame } from "./known-game.mjs";
import { goTo, openGame, OPEN_SCREEN, settled, withLocalGame } from "./local-game.mjs";

const players = {};
const game = withLocalGame(async () => {
  for (const layout of ["computer", "phone"]) {
    players[layout] = await game.newPlayer();
    await players[layout].putState(knownGame());
  }
});
const y = (page) => page.evaluate(() => Math.round(globalThis.scrollY));
const rowTop = (page, id) =>
  page.locator(`${OPEN_SCREEN} [data-rule="${id}"]`).evaluate((e) => Math.round(e.getBoundingClientRect().top));

const LEFT = process.env.LEFT !== "0";
const OFF = Number(process.env.OFF);
for (const layout of ["computer", "phone"])
  test(`probe ${layout}`, async () => {
    await game.onPage({ layout, player: players[layout] }, async ({ page }) => {
      const open = page.locator(OPEN_SCREEN);
      await openGame(page, game.origin(), { kind: "program", programId: 1 });
      const ids = await open.locator("[data-rule]").evaluateAll((all) => all.map((e) => e.dataset.rule));
      const id = ids[12];
      await open.locator(`[data-rule="${id}"]`).evaluate((e) => {
        globalThis.scrollBy({ top: e.getBoundingClientRect().top - 300, behavior: "instant" });
      });
      await settled(page);
      const before = await rowTop(page, id);
      // The plain return, for control.
      await open.locator(`[data-rule="${id}"]`).press("Enter");
      await open.locator(".rule-panel").waitFor();
      await open.getByRole("button", { name: "Gotowe", exact: true }).click();
      await settled(page);
      console.log(layout, "plain return: row top", before, "->", await rowTop(page, id));
      // The editing left open on Programy.
      // The marks as the browser draws them.
      const other = ids[13];
      await open.locator(`[data-rule="${other}"]`).press("Enter");
      await open.getByRole("button", { name: "Kopiuj regułę", exact: true }).click();
      await open.getByRole("button", { name: "Gotowe", exact: true }).click();
      await page.screenshot({ path: `../frame-${layout}.png` });
      await page.waitForTimeout(1300);
      await open.locator(`[data-rule="${other}"]`).press("Enter");
      await open.getByRole("button", { name: "Usuń regułę", exact: true }).click();
      await page.screenshot({ path: `../line-${layout}.png` });
      console.log(layout, "line", await page.evaluate(() => { const l = document.querySelector(".change-line"); const c = l && getComputedStyle(l, "::before"); return c && [c.borderTopWidth, c.borderTopColor, l.getBoundingClientRect().height]; }));
      await page.waitForTimeout(1300);
      if (LEFT) {
        await open.locator(`[data-rule="${id}"]`).press("Enter");
        await open.locator(".rule-panel").waitFor();
      }
      await goTo(page, { kind: "run", characterId: 1 });
      if (layout === "phone") await open.getByRole("button", { name: /^Program/ }).first().click();
      await settled(page);
      await open.locator(`[data-rule="${id}"]`).press("Enter");
      await open.locator(".rule-panel").waitFor();
      await open.getByRole("button", { name: "Usuń regułę", exact: true }).click();
      await settled(page);
      const save = open.getByRole("button", { name: /^Zapisz/ }).first();
      await page.evaluate((o) => { globalThis.OFF = o; }, OFF);
      await save.evaluate((e) => {
        globalThis.scrollBy({ top: e.getBoundingClientRect().top - Number(globalThis.OFF), behavior: "instant" });
      });
      await settled(page);
      const from = await y(page);
      const where = await save.evaluate((e) => Math.round(e.getBoundingClientRect().top));
      // A click with no scrolling of its own by the tool.
      const hidden = () => page.evaluate((r) => [...document.querySelectorAll(".program-panel, .programs-screen")].map((e) => [e.className, e.checkVisibility(), e.querySelector(`[data-rule="${r}"]`) !== null, e.querySelector(".rule-panel") !== null, e.querySelector(".rule-list") !== null].join("|")), id);
      console.log(layout, "button:", await save.innerText(), "before", await hidden());
      await page.evaluate(() => {
        globalThis.calls = [];
        const was = globalThis.scrollBy.bind(globalThis);
        globalThis.scrollBy = (o) => { globalThis.calls.push(o.top); was(o); };
      });
      await save.evaluate((e) => e.click());
      await settled(page);
      console.log(layout, "after", await hidden(), "scrollBy", await page.evaluate(() => globalThis.calls));
      const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      const text = await open.innerText();
      console.log(layout, `save clicked at top ${where}: scrollY ${from} -> ${await y(page)} of ${max}`, /Zapisać|odrzucić/.test(text) ? "question" : "");
    });
  });
