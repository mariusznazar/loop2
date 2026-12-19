async (page) => {
  await page.getByRole("button", { name: "Objaśnienia" }).click();
  await page.locator(".rule-panel-groups").last().getByRole("button", { name: "Żywność i walka" }).click();
  await page.locator('.rule-panel-pick[aria-label="Czynność"]').getByRole("button", { name: /^Zjedz/ }).click();
  const r = await page.evaluate(() => ({
    pressed: [...document.querySelectorAll("button")].find((b) => b.textContent === "Objaśnienia")?.getAttribute("aria-pressed"),
    descriptions: document.querySelectorAll(".rule-panel .pick-cell-description, .rule-panel-action-description").length,
    notes: [...document.querySelectorAll('.rule-panel-pick[aria-label="Cel czynności"] .pick-cell-note')].map((n) => n.textContent),
  }));
  await page.getByRole("button", { name: "Objaśnienia" }).click();
  r.afterOn = await page.evaluate(() => document.querySelectorAll(".rule-panel .pick-cell-description, .rule-panel-action-description").length > 0);
  await page.locator('.rule-panel-pick[aria-label="Cel czynności"]').scrollIntoViewIfNeeded();
  return r;
}
