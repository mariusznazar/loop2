async (page) => {
  await page.waitForTimeout(800);
  await page.getByRole('link', { name: 'Programy', exact: true }).click();
  await page.waitForTimeout(800);
  await page.locator('.rule-list-row').first().locator('.rule-sentence').click();
  await page.waitForTimeout(500);
  return page.evaluate(() => document.querySelectorAll('.condition-bracket').length);
}
