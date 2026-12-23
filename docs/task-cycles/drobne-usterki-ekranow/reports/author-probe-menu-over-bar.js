async (page) => {
  const check = () => page.evaluate(() => {
    const bar = document.querySelector(".knowledge-view .tab-bar");
    const b = bar.getBoundingClientRect();
    let covered = 0, total = 0;
    for (let x = b.left + 3; x < b.right - 3; x += 12)
      for (let y = Math.max(b.top, 0) + 3; y < b.bottom - 3; y += 6) {
        total++;
        if (!bar.contains(document.elementFromPoint(x, y))) covered++;
      }
    const under = [...document.querySelectorAll(".knowledge-view button")].filter((e) => !bar.contains(e)).filter((e) => { const r = e.getBoundingClientRect(); return r.top < b.bottom && r.bottom > b.top; }).length;
    return { top: Math.round(b.top), covered, total, tilesUnderBar: under, scrollY: Math.round(scrollY) };
  });
  const vp = page.viewportSize();
  await page.setViewportSize({ width: vp.width, height: Math.min(vp.height, 420) });
  await page.evaluate(() => scrollTo(0, 0));
  const out = {};
  out.atTop = await check();
  for (const y of [180, 260, 340]) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(200);
    out["scroll" + y] = await check();
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.getByRole("button", { name: "Konto" }).click();
  await page.waitForTimeout(300);
  out.menu = await page.evaluate(() => {
    const menu = document.querySelector(".account-menu-block");
    const m = menu.getBoundingClientRect();
    const bar = document.querySelector(".knowledge-view .tab-bar").getBoundingClientRect();
    const items = [...menu.querySelectorAll("*")].filter((e) => !e.children.length && e.textContent.trim());
    return { menu: [Math.round(m.top), Math.round(m.bottom), Math.round(m.left), Math.round(m.right)], bar: [Math.round(bar.top), Math.round(bar.bottom), Math.round(bar.right)], items: items.map((e) => { const r = e.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return [e.textContent.trim(), Math.round(r.top), menu.contains(hit)]; }) };
  });
  await page.screenshot({ path: ".playwright-cli/menu.png" });
  await page.getByRole("button", { name: "Konto" }).click();
  await page.setViewportSize(vp);
  return out;
}
