async (page) => {
  const out = {};
  const state = () => page.evaluate(() => {
    const p = document.querySelector(".rule-panel");
    return {
      open: !!p,
      conditionOpen: !!p?.querySelector(".condition-open"),
      actionOpen: !!p?.querySelector(".rule-panel-action-open"),
      rowText: document.querySelector('[data-rule="1"] .rule-condition')?.textContent,
      actionRow: p?.querySelector('button[aria-label^="Czynność"]')?.getAttribute("aria-label"),
      focus: document.activeElement?.className + " | " + (document.activeElement?.textContent ?? "").slice(0, 24),
      numberFocused: document.activeElement?.matches("input[type=number]"),
    };
  });
  // fold the action pick left from before
  await page.getByRole("button", { name: "Gotowe z czynnością" }).tap();
  out.afterGoteAction = await state();
  // close window and reopen from the row: no pick open
  await page.getByRole("button", { name: "Zamknij okno" }).tap();
  await page.locator('[data-rule="1"] .rule-condition').tap();
  out.reopened = await state();
  // open condition pick, change to Temperatura (group Ciało)
  await page.locator(".condition-body > .button").first().tap();
  out.conditionPick = await state();
  await page.locator(".rule-panel-groups").first().getByRole("button", { name: "Ciało" }).tap();
  await page.locator('.rule-panel-pick[aria-label="Warunek"]').getByRole("button", { name: /^Temperatura/ }).tap();
  out.afterCellPick = await state();
  // number: type and Enter
  const number = page.locator('input[type="number"]');
  await number.fill("35");
  await number.press("Enter");
  out.afterEnter = await state();
  out.numberValue = await number.inputValue();
  // opening the action pick folds the condition's
  await page.locator('button[aria-label^="Czynność"]').tap();
  out.actionPickFoldsCondition = await state();
  // done with action: focus returns to the row
  await page.getByRole("button", { name: "Gotowe z czynnością" }).tap();
  out.afterDone = await state();
  return out;
}
