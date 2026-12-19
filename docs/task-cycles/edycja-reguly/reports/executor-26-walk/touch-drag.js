async (page) => {
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const state = () => page.evaluate(() => ({ scrollY: Math.round(scrollY), lift: !!document.querySelector('.rule-drag-lift'), line: !!document.querySelector('.drop-line'), editing: !!document.querySelector('.rule-panel'), order: [...document.querySelectorAll('.rule-list [data-group]')].map((g) => g.dataset.group + ':' + [...g.querySelectorAll('.rule-list-rules > [data-rule]')].map((r) => r.dataset.rule).join(',')).join(' | ') }));
  const out = {};
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  // Case A: a hold of 0.5 s on rule 4 (group 2), then a move onto the end of group 1, and the release.
  let row = await page.locator('[data-rule="4"]').boundingBox();
  let to = await page.locator('[data-group="1"] .rule-list-actions').boundingBox();
  const sx = row.x + 120, sy = row.y + row.height / 2;
  await touch('touchStart', sx, sy);
  await page.waitForTimeout(250);
  out.at250 = await state();
  await page.waitForTimeout(300);
  out.afterHold = await state();
  const before = out.afterHold.scrollY;
  for (let i = 1; i <= 8; i++) { await touch('touchMove', sx, sy + ((to.y - 2 - sy) * i) / 8); await page.waitForTimeout(30); }
  out.during = await state();
  out.pageScrolledUnderFinger = out.during.scrollY - before;
  await page.screenshot({ path: '.runs/executor-26/walk/phone-during.png' });
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.afterRelease = await state();
  // Case B: a swipe up with no hold scrolls the page and drags nothing.
  row = await page.locator('[data-rule="5"]').boundingBox();
  const bx = row.x + 120, by = row.y + row.height / 2;
  const b0 = await state();
  await touch('touchStart', bx, by);
  for (let i = 1; i <= 10; i++) { await touch('touchMove', bx, by - 15 * i); await page.waitForTimeout(16); }
  await page.waitForTimeout(450);
  const bMid = await state();
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.swipe = { before: b0.scrollY, during: bMid, after: await state() };
  // Case C: a hold with no movement moves nothing and opens nothing.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  row = await page.locator('[data-rule="3"]').boundingBox();
  await touch('touchStart', row.x + 120, row.y + row.height / 2);
  await page.waitForTimeout(800);
  const cMid = await state();
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.holdStill = { during: cMid, after: await state() };
  // Case D: a tap opens the editing.
  await touch('touchStart', row.x + 120, row.y + row.height / 2);
  await page.waitForTimeout(80);
  await touch('touchEnd');
  await page.waitForTimeout(500);
  out.tap = await state();
  return JSON.stringify(out, null, 1);
}
