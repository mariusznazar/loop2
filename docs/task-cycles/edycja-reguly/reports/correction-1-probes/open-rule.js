async (page) => {
  await page.getByRole("link", { name: /Wróć do przejścia/ }).tap();
  await page.waitForTimeout(800);
  const tab = page.getByRole("button", { name: /^Program/ }).first();
  if (await tab.count()) await tab.tap();
  await page.waitForTimeout(400);
  await page.locator('.rule-list-row[data-rule="1"]:visible').tap();
  await page.waitForTimeout(800);
  return page.evaluate(() => ({ hash: location.hash, editing: !!document.querySelector(".rule-panel"), lists: document.querySelectorAll(".rule-panel .condition-list").length }));
}
