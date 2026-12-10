async (page) => {
  const out = [];
  for (const path of ["0", "1.0", "1.1.0", "1.1.1.0", "1.1.1.1.0", "1.1.1.1.1.0"]) {
    const button = page.locator(`.condition-item[data-path="${path}"] > .condition-body > .button`);
    await button.tap();
    await page.waitForTimeout(300);
    out.push(await page.evaluate((path) => {
      document.querySelector(".condition-open").scrollIntoView({ block: "start" });
      const field = document.querySelector(".rule-panel .condition-list[data-path='']");
      const open = document.querySelector(".condition-open");
      const f = field.getBoundingClientRect();
      const o = open.getBoundingClientRect();
      const row = document.querySelector(`.condition-item[data-path="${path}"] > .condition-body > .button`).getBoundingClientRect();
      const cells = [...open.querySelectorAll(".pick-cell")].map((c) => Math.round(c.getBoundingClientRect().width));
      const lines = [...document.querySelectorAll(".rule-panel .condition-bracket")].map((b) => b.getBoundingClientRect().left + 1);
      const y = o.top + 20;
      const covered = lines.filter((x) => x > o.left && x < o.right).map((x) => {
        const el = document.elementFromPoint(x, y);
        return el && open.contains(el) ? "covered" : `shows ${el?.className}`;
      });
      const bg = getComputedStyle(open).backgroundColor;
      return { path, field: [Math.round(f.left), Math.round(f.right)], row: [Math.round(row.left), Math.round(row.right)], open: [Math.round(o.left), Math.round(o.right)], cells: [...new Set(cells)], linesUnderOpen: covered, bg };
    }, path));
  }
  return out;
}
