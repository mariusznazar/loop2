async (page) => {
  await page.locator('[data-rule="1"] .rule-condition').tap();
  await page.locator('button[aria-label^="Czynność"]').tap();
  await page.locator(".rule-panel-groups").last().getByRole("button", { name: "Ogień" }).tap();
  await page.locator('.rule-panel-pick[aria-label="Czynność"]').scrollIntoViewIfNeeded();
  return page.evaluate(() => ({ w: innerWidth, scroll: document.documentElement.scrollWidth, cols: [...document.querySelectorAll(".rule-panel-cells")].map((g) => getComputedStyle(g).gridTemplateColumns) }));
}
