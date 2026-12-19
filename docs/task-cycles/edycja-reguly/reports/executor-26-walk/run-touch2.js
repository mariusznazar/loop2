async (page) => {
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const row = page.locator('.rule-list [data-rule="2"]:visible');
  await row.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const r = await row.boundingBox();
  const sx = r.x + 150, sy = r.y + r.height / 2;
  await touch('touchStart', sx, sy);
  await page.waitForTimeout(500);
  for (let i = 1; i <= 4; i++) { await touch('touchMove', sx, sy + 20 * i); await page.waitForTimeout(30); }
  await page.screenshot({ path: '.runs/executor-26/walk/run-phone-lift.png' });
  await touch('touchMove', sx, sy);
  await touch('touchEnd');
  await page.waitForTimeout(400);
  return JSON.stringify({ y: Math.round(sy), editing: await page.evaluate(() => !!document.querySelector('.rule-panel')) });
}
