async (page) => {
  await page.waitForTimeout(1500);
  await page.locator('.rule-list-row[data-rule="1"]:visible').tap();
  await page.waitForTimeout(600);
  await page.locator('.rule-panel:visible .condition-body > .button', { hasText: 'Temperatura poniżej' }).last().tap();
  await page.waitForTimeout(600);
  return page.evaluate(() => {
    const open = document.querySelector('.rule-panel .condition-open');
    const r = open.getBoundingClientRect();
    const cells = [...open.querySelectorAll('.pick-cell')].map(c => { const b=c.getBoundingClientRect(); return [Math.round(b.left),Math.round(b.width),Math.round(b.height)]; });
    const num = open.querySelector('input'); const nb = num && num.getBoundingClientRect();
    return JSON.stringify({ open:[Math.round(r.left),Math.round(r.right)], cells: cells.slice(0,3), num: nb && [Math.round(nb.left),Math.round(nb.width),Math.round(nb.height)], scrollW: document.documentElement.scrollWidth, innerWidth });
  });
}
