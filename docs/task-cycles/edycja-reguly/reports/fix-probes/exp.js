async (page) => {
  await page.addStyleTag({ content: `
    @media (width < 1280px) {
      .condition-item-row > .condition-body > .condition-open { grid-column: 2 / -1 !important; padding-left: var(--space-m) !important; }
      .condition-bracket .condition-open { margin-left: 0 !important; margin-right: 0 !important; }
    }` });
  await page.waitForTimeout(400);
  return page.evaluate(() => {
    const open = document.querySelector('.rule-panel .condition-open');
    const r = open.getBoundingClientRect();
    const cells = [...open.querySelectorAll('.pick-cell')].map(c => { const b=c.getBoundingClientRect(); return [Math.round(b.left),Math.round(b.width),Math.round(b.height)]; });
    const field = document.querySelector('.rule-panel .condition-field, .rule-panel [class*=condition]');
    return JSON.stringify({ open:[Math.round(r.left),Math.round(r.right)], firstCells: cells.slice(0,6), maxHeights: cells.map(c=>c[2]).slice(0,6), scrollW: document.documentElement.scrollWidth });
  });
}
