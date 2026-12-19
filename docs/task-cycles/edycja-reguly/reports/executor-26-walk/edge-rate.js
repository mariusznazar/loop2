async (page) => {
  const rate = async (depth) => {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
    const H = await page.evaluate(() => innerHeight);
    const box = await page.locator('[data-rule="4"]').boundingBox();
    const x = box.x + 200, y = box.y + 5;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + 6);
    const offset = 11; // grabbed 5 px under its top, the drag begun 6 px further
    const pointer = H - 48 + depth - box.height + offset;
    const t0 = Date.now();
    await page.mouse.move(x, pointer);
    const s0 = await page.evaluate(() => scrollY);
    await page.waitForTimeout(200);
    const s1 = await page.evaluate(() => scrollY);
    const t1 = Date.now();
    await page.keyboard.press('Escape');
    await page.mouse.up();
    return { depth, scrolled: s1 - s0, ms: t1 - t0 };
  };
  const out = [];
  for (const depth of [6, 24, 48]) out.push(await rate(depth));
  return JSON.stringify(out);
}
