async (page) => {
  const rows = page.locator(".rule-panel:visible .condition-body > .button:visible");
  await rows.last().tap();
  await page.waitForTimeout(600);
  return page.evaluate(() => {
    const open = [...document.querySelectorAll(".rule-panel .condition-open")].find((e) => e.getBoundingClientRect().width > 0);
    const r = open.getBoundingClientRect();
    const cells = [...open.querySelectorAll(".pick-cell")].filter((c) => c.getBoundingClientRect().width > 0);
    const widths = cells.map((c) => Math.round(c.getBoundingClientRect().width));
    const crossing = cells.filter((c) => c.scrollWidth > c.clientWidth || [...c.querySelectorAll("*")].some((e) => e.scrollWidth > e.clientWidth)).map((c) => c.textContent.slice(0, 30));
    return { open: [Math.round(r.left), Math.round(r.right)], cells: cells.length, minWidth: Math.min(...widths), maxHeight: Math.max(...cells.map((c) => Math.round(c.getBoundingClientRect().height))), crossing, scrollWidth: document.documentElement.scrollWidth, innerWidth };
  });
}
