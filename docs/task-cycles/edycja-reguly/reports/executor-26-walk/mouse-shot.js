async (page) => {
  await page.evaluate(() => window.scrollTo(0, 150));
  await page.waitForTimeout(200);
  const box = await page.locator('[data-rule="4"]').boundingBox();
  const to = await page.locator('[data-rule="3"]').boundingBox();
  const x = box.x + 200, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(x + 10 * i, y + ((to.y + 4 - y) * i) / 8);
  await page.waitForTimeout(150);
  const during = await page.evaluate(() => {
    const line = document.querySelector('.drop-line');
    const r3 = document.querySelector('[data-rule="3"]').getBoundingClientRect();
    return { scrollY, lineTop: line && Math.round(line.getBoundingClientRect().top), rule3Top: Math.round(r3.top), liftTop: Math.round(document.querySelector('.rule-drag-lift').getBoundingClientRect().top) };
  });
  await page.screenshot({ path: '.runs/executor-26/walk/mouse-between.png' });
  await page.keyboard.press('Escape');
  const afterEscape = await page.evaluate(() => ({ lift: !!document.querySelector('.rule-drag-lift'), line: !!document.querySelector('.drop-line'), dimmed: getComputedStyle(document.querySelector('[data-rule="4"]')).opacity }));
  await page.mouse.move(x, y + 30);
  const afterEscapeMove = await page.evaluate(() => !!document.querySelector('.drop-line'));
  await page.mouse.up();
  await page.waitForTimeout(200);
  const editing = await page.evaluate(() => !!document.querySelector('.rule-panel'));
  return JSON.stringify({ during, afterEscape, afterEscapeMove, editing });
}
