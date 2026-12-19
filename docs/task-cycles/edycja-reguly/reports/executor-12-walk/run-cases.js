async (page) => {
  const out = {};
  await page.getByRole("button", { name: "+ reguła" }).first().click();
  out.addOpens = await page.evaluate(() => ({ conditionOpen: !!document.querySelector(".rule-panel .condition-open"), openRow: document.querySelector(".rule-panel .condition-body > .button")?.textContent }));
  await page.getByRole("button", { name: "Gotowe z warunkiem" }).click();
  await page.locator('button[aria-label^="Czynność"]').click();
  await page.locator(".rule-panel-groups").last().getByRole("button", { name: "Zbieranie" }).click();
  await page.locator('.rule-panel-pick[aria-label="Czynność"]').getByRole("button", { name: /^Zbierz/ }).click();
  const notes = (label) => page.evaluate((label) => [...document.querySelectorAll(`.rule-panel-pick[aria-label="${label}"] .pick-cell`)].map((c) => [c.querySelector(".pick-cell-name").textContent, c.querySelector(".pick-cell-note")?.textContent ?? null, c.querySelector(".pick-cell-reason")?.textContent ?? null, c.querySelector(".pick-cell-description") ? "desc" : null]), label);
  out.gatherTargets = await notes("Cel czynności");
  await page.locator(".rule-panel-groups").last().getByRole("button", { name: "Żywność i walka" }).click();
  await page.locator('.rule-panel-pick[aria-label="Czynność"]').getByRole("button", { name: /^Zjedz/ }).click();
  out.eatTargets = await notes("Cel czynności");
  await page.locator(".rule-panel-groups").last().getByRole("button", { name: "Żywność i walka" }).click();
  await page.locator('.rule-panel-pick[aria-label="Czynność"]').getByRole("button", { name: /^Uderz/ }).click();
  out.strikeTargets = await notes("Cel czynności");
  return out;
}
