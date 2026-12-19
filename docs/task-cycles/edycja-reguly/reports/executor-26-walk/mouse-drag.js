async (page) => {
  const out = {};
  await page.evaluate(() => window.scrollTo(0, 0));
  const row = page.locator('[data-rule="1"]');
  const box = await row.boundingBox();
  const header3 = page.locator('[data-group="3"] .rule-list-header');
  const x = box.x + 60, y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  out.gripUnderPointer = await page.evaluate(() => getComputedStyle(document.querySelector('[data-rule="1"] .rule-grip')).visibility);
  out.gripOtherRow = await page.evaluate(() => getComputedStyle(document.querySelector('[data-rule="2"] .rule-grip')).visibility);
  await page.mouse.down();
  await page.mouse.move(x, y + 3);
  out.after3px = await page.evaluate(() => ({ lift: !!document.querySelector('.rule-drag-lift'), line: !!document.querySelector('.drop-line') }));
  const h3 = await header3.boundingBox();
  const target = h3.y + h3.height + 2;
  for (let i = 1; i <= 10; i++) await page.mouse.move(x, y + ((target - y) * i) / 10);
  out.during = await page.evaluate(() => {
    const lift = document.querySelector('.rule-drag-lift');
    const line = document.querySelector('.drop-line');
    const row = document.querySelector('[data-rule="1"]');
    const header = document.querySelector('[data-group="3"] .rule-list-header');
    const cs = lift && getComputedStyle(lift);
    return {
      lift: lift && { pos: cs.position, top: Math.round(lift.getBoundingClientRect().top), bg: cs.backgroundColor, border: cs.borderTopColor, rotate: cs.rotate, dataRule: lift.hasAttribute('data-rule'), inert: lift.hasAttribute('inert') },
      rowOpacity: getComputedStyle(row).opacity,
      lineText: line && line.textContent,
      lineTop: line && Math.round(line.getBoundingClientRect().top),
      header3Bottom: Math.round(header.getBoundingClientRect().bottom),
      bodyClass: document.body.className,
      cursor: getComputedStyle(document.querySelector('.rule-list')).cursor,
    };
  });
  await page.screenshot({ path: '.runs/executor-26/walk/mouse-during.png' });
  await page.mouse.up();
  await page.waitForTimeout(300);
  out.after = await page.evaluate(() => ({ lift: !!document.querySelector('.rule-drag-lift'), line: !!document.querySelector('.drop-line'), editing: !!document.querySelector('.rule-panel'), bodyClass: document.body.className, focused: document.activeElement && (document.activeElement.dataset.rule || document.activeElement.className) }));
  return JSON.stringify(out);
}
