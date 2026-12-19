async (page) => {
  await page.locator(".rule-panel-groups").last().getByRole("button", { name: "Wytwarzanie" }).tap();
  await page.locator('.rule-panel-pick[aria-label="Czynność"]').getByRole("button", { name: /^Wytwórz/ }).first().tap();
  await page.locator(".rule-panel-step").last().scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -20));
  return page.evaluate(() => ({ steps: [...document.querySelectorAll(".rule-panel-step")].map((s) => s.textContent) }));
}
