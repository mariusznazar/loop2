async (page) => {
  const out = {};
  const place = () => page.evaluate(() => ({ url: location.hash, y: Math.round(scrollY), maxY: document.documentElement.scrollHeight - innerHeight, tab: document.querySelector('.maps-catalog-tabs [aria-pressed=true]')?.textContent ?? null }));
  await page.getByRole('button', { name: /^Postęp/ }).click();
  await page.waitForTimeout(300);
  await page.evaluate(() => scrollTo(0, 250));
  await page.waitForTimeout(300);
  out.before = await place();
  const box = await page.evaluate(() => { const rows = [...document.querySelectorAll('a.maps-list-item')]; const r = rows.map((a) => a.getBoundingClientRect()).find((b) => b.top > 150 && b.bottom < innerHeight); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; });
  out.box = box;
  await page.mouse.click(box.x, box.y);
  await page.waitForTimeout(500);
  out.afterRow = await place();
  await page.getByRole('link', { name: '← Mapy' }).click();
  await page.waitForTimeout(500);
  out.afterBack = await place();
  return out;
}
