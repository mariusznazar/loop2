async (page) => {
  await page.waitForTimeout(500);
  await page.locator('.rule-list-row[data-rule="1"]:visible').tap();
  await page.waitForTimeout(600);
  await page.locator('.rule-panel:visible .condition-body > .button', { hasText: 'Mam co najmniej' }).first().tap();
  await page.waitForTimeout(600);
  return page.evaluate(() => {
    const open = document.querySelector('.rule-panel .condition-open');
    const r = open.getBoundingClientRect();
    const cells = [...open.querySelectorAll('.pick-cell')].map(c => { const b=c.getBoundingClientRect(); return [Math.round(b.left),Math.round(b.width),Math.round(b.height)]; });
    const frame = open.closest('.condition-frame, .condition-field, .rule-panel-field')?.getBoundingClientRect();
    return JSON.stringify({ open:[Math.round(r.left),Math.round(r.width)], firstCells: cells.slice(0,4), scrollW: document.documentElement.scrollWidth, innerWidth });
  });
}
