async (page) => {
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const order = () => page.evaluate(() => [...([...document.querySelectorAll('.rule-list')].find((l) => l.offsetParent !== null)).querySelectorAll('[data-group]')].map((g) => g.dataset.group + ':' + [...g.querySelectorAll('.rule-list-rules > [data-rule]')].map((r) => r.dataset.rule).join(',')).join(' | '));
  const out = { start: await order() };
  const row = page.locator('.rule-list [data-rule="4"]:visible');
  await row.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 150));
  await page.waitForTimeout(300);
  const r = await row.boundingBox();
  const t = await page.locator('.rule-list [data-group="3"] .rule-list-header:visible').boundingBox();
  out.boxes = { r: Math.round(r.y), t: Math.round(t.y) };
  const sx = r.x + 120, sy = r.y + r.height / 2;
  const s0 = await page.evaluate(() => scrollY);
  await touch('touchStart', sx, sy);
  await page.waitForTimeout(500);
  for (let i = 1; i <= 6; i++) { await touch('touchMove', sx, sy + ((t.y + t.height + 4 - sy) * i) / 6); await page.waitForTimeout(30); }
  out.during = await page.evaluate(() => {
    const lift = document.querySelector('.rule-drag-lift');
    const line = document.querySelector('.drop-line');
    const lb = lift && lift.getBoundingClientRect();
    const label = document.querySelector('.drop-line-label');
    const lab = label && label.getBoundingClientRect();
    const hit = lab && document.elementFromPoint(lab.left + 4, lab.top + lab.height / 2);
    return { scrollY, lift: lb && Math.round(lb.top), line: line && Math.round(line.getBoundingClientRect().top), labelOnTop: hit === label || (hit && label.contains(hit)) };
  });
  out.scrollMoved = out.during.scrollY - s0;
  await page.screenshot({ path: '.runs/executor-26/walk/run-phone-during.png' });
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.after = await order();
  out.editing = await page.evaluate(() => !!document.querySelector('.rule-panel'));
  return JSON.stringify(out, null, 1);
}
