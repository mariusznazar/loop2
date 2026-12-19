async (page) => {
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const state = () => page.evaluate(() => ({ scrollY: Math.round(scrollY), lift: !!document.querySelector('.rule-drag-lift'), line: document.querySelector('.drop-line') && Math.round(document.querySelector('.drop-line').getBoundingClientRect().top), editing: !!document.querySelector('.rule-panel'), dimmed: document.querySelector('.rule-list-row.lifted') ? getComputedStyle(document.querySelector('.rule-list-row.lifted')).opacity : null, order: [...document.querySelectorAll('.rule-list [data-group]')].map((g) => g.dataset.group + ':' + [...g.querySelectorAll('.rule-list-rules > [data-rule]')].map((r) => r.dataset.rule).join(',')).join(' | ') }));
  const out = {};
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(300);
  const row = await page.locator('[data-rule="4"]').boundingBox();
  const to = await page.locator('[data-group="1"] .rule-list-actions').boundingBox();
  const sx = row.x + 120, sy = row.y + row.height / 2;
  out.start = { sy: Math.round(sy), toY: Math.round(to.y) };
  await touch('touchStart', sx, sy);
  await page.waitForTimeout(250);
  out.at250 = await state();
  await page.waitForTimeout(300);
  out.afterHold = await state();
  for (let i = 1; i <= 8; i++) { await touch('touchMove', sx, sy + ((to.y - 2 - sy) * i) / 8); await page.waitForTimeout(30); }
  out.during = await state();
  await page.screenshot({ path: '.runs/executor-26/walk/phone-during.png' });
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.afterRelease = await state();
  // Case E: a hold, then the finger at the bottom edge: the page scrolls by the drag, and the rule lands far down.
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(300);
  const r3 = await page.locator('[data-rule="3"]').boundingBox();
  const ex = r3.x + 120, ey = r3.y + r3.height / 2;
  await touch('touchStart', ex, ey);
  await page.waitForTimeout(550);
  const e0 = await state();
  await touch('touchMove', ex, ey + 20);
  await touch('touchMove', ex, 735);
  await page.waitForTimeout(800);
  const e1 = await state();
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.edge = { before: e0, during: e1, after: await state() };
  return JSON.stringify(out, null, 1);
}
