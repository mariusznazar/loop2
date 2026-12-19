async (page) => {
  await page.getByRole("link", { name: "Programy", exact: true }).tap();
  await page.waitForTimeout(800);
  await page.locator('.rule-list-row[data-rule="1"]:visible').tap();
  await page.waitForTimeout(800);
  return page.evaluate(() => ({ hash: location.hash, editing: !!document.querySelector(".rule-panel"), lists: document.querySelectorAll(".rule-panel .condition-list").length, marks: document.querySelectorAll(".rule-panel .condition-mark").length }));
}
