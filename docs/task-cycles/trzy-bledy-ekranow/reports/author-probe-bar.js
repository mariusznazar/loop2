async (page) => {
  const state = () => page.evaluate(() => {
    const who = document.querySelector(".maps-who");
    const heading = document.querySelector(".maps-who-heading");
    const bar = document.querySelector(".maps-choose-bar");
    const r = who.getBoundingClientRect();
    const firstRow = document.querySelector(".maps-catalog-region")?.getBoundingClientRect();
    const goal = document.querySelector(".maps-card-goal").getBoundingClientRect();
    return {
      scrollY: Math.round(scrollY),
      window: `${innerWidth}x${innerHeight}`,
      whoTop: Math.round(r.top), whoBottom: Math.round(r.bottom),
      headingTop: Math.round(heading.getBoundingClientRect().top),
      bar: bar ? (() => { const b = bar.getBoundingClientRect(); return `${Math.round(b.top)}-${Math.round(b.bottom)} x ${Math.round(b.left)}-${Math.round(b.right)} ${getComputedStyle(bar).position}`; })() : "none",
      goalTop: Math.round(goal.top),
      focus: document.activeElement?.className,
      docHeight: document.documentElement.scrollHeight,
    };
  });
  const out = [];
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  out.push(["top", await state()]);
  return JSON.stringify(out);
}
