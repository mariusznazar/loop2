async (page) => {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(200);
  const H = await page.evaluate(() => innerHeight);
  const box = await page.locator('[data-rule="2"]').boundingBox();
  const x = box.x + 200, y = box.y + box.height / 2;
  const half = box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, y + 10);
  const at = async () => page.evaluate(() => scrollY);
  // lift bottom 10 px into the zone: shallow
  await page.mouse.move(x, H - 48 + 10 - half);
  const s0 = await at(); await page.waitForTimeout(500); const s1 = await at();
  // lift bottom past the window edge: deepest
  await page.mouse.move(x, H - half + 20);
  const s2 = await at(); await page.waitForTimeout(500); const s3 = await at();
  // back out of the zone: no scroll
  await page.mouse.move(x, H / 2);
  const s4 = await at(); await page.waitForTimeout(400); const s5 = await at();
  // into the top zone: scrolls up
  await page.mouse.move(x, half + 5);
  const s6 = await at(); await page.waitForTimeout(400); const s7 = await at();
  await page.mouse.move(x, H - half + 20);
  await page.waitForTimeout(1500);
  const line = await page.evaluate(() => { const l = document.querySelector('.drop-line'); return l && Math.round(l.getBoundingClientRect().top); });
  await page.mouse.up();
  await page.waitForTimeout(300);
  const after = await page.evaluate(() => ({ scrollY, lift: !!document.querySelector('.rule-drag-lift'), editing: !!document.querySelector('.rule-panel') }));
  return JSON.stringify({ H, shallow: [s0, s1, s1 - s0], deep: [s2, s3, s3 - s2], outside: [s4, s5, s5 - s4], top: [s6, s7, s7 - s6], line, after });
}
