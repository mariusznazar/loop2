async (page) => {
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const order = () => page.evaluate(() => [...document.querySelectorAll('.rule-list [data-group]')].map((g) => g.dataset.group + ':' + [...g.querySelectorAll('.rule-list-rules > [data-rule]')].map((r) => r.dataset.rule).join(',')).join(' | '));
  const out = { start: await order() };
  // Empty group 2 first: drag rule 5 out of it into group 3.
  await page.evaluate(() => window.scrollTo(0, 450));
  await page.waitForTimeout(300);
  let r = await page.locator('[data-rule="5"]').boundingBox();
  let t = await page.locator('[data-group="3"] .rule-list-actions').boundingBox();
  await touch('touchStart', r.x + 120, r.y + r.height / 2);
  await page.waitForTimeout(500);
  for (let i = 1; i <= 6; i++) { await touch('touchMove', r.x + 120, r.y + r.height / 2 + ((t.y - 2 - r.y - r.height / 2) * i) / 6); await page.waitForTimeout(30); }
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.groupTwoEmptied = await order();
  // Now drag rule 4 (group 1) into the empty group 2 by touch.
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(300);
  r = await page.locator('[data-rule="4"]').boundingBox();
  const h = await page.locator('[data-group="2"] .rule-list-header').boundingBox();
  await touch('touchStart', r.x + 120, r.y + r.height / 2);
  await page.waitForTimeout(500);
  for (let i = 1; i <= 6; i++) { await touch('touchMove', r.x + 120, r.y + r.height / 2 + ((h.y + h.height + 2 - r.y - r.height / 2) * i) / 6); await page.waitForTimeout(30); }
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.intoEmpty = await order();
  // A group by its header: hold the header of group 3 and drop it at the start of the program.
  await page.evaluate(() => window.scrollTo(0, 300));
  await page.waitForTimeout(300);
  const g3 = await page.locator('[data-group="3"] .rule-list-name').boundingBox();
  const g1 = await page.locator('[data-group="1"]').boundingBox();
  await touch('touchStart', g3.x + 10, g3.y + g3.height / 2);
  await page.waitForTimeout(500);
  const liftIsHeader = await page.evaluate(() => { const l = document.querySelector('.rule-drag-lift'); return l && l.classList.contains('rule-list-header') && !l.querySelector('[data-rule], .rule-list-row'); });
  const groupDim = await page.evaluate(() => { const s = document.querySelector('.rule-list-group.lifted'); return s && getComputedStyle(s).opacity; });
  for (let i = 1; i <= 6; i++) { await touch('touchMove', g3.x + 10, g3.y + g3.height / 2 + ((g1.y + 2 - g3.y - g3.height / 2) * i) / 6); await page.waitForTimeout(30); }
  await touch('touchEnd');
  await page.waitForTimeout(400);
  out.group = { liftIsHeader, groupDim, order: await order(), groups: await page.evaluate(() => [...document.querySelectorAll('.rule-list [data-group]')].map((g) => g.dataset.group).join(',')) };
  out.editing = await page.evaluate(() => !!document.querySelector('.rule-panel'));
  return JSON.stringify(out, null, 1);
}
