async (page) => {
  const frames = async (depth) => {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(150);
    const H = await page.evaluate(() => innerHeight);
    const box = await page.locator('[data-rule="4"]').boundingBox();
    const x = box.x + 200, y = box.y + 5;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x, y + 6);
    const lift = await page.evaluate(() => document.querySelector('.rule-drag-lift').getBoundingClientRect().top);
    await page.mouse.move(x, H - 48 + depth - box.height + (y + 6 - lift));
    const steps = await page.evaluate(() => new Promise((done) => { const seen = [scrollY]; const tick = () => { seen.push(scrollY); if (seen.length < 8) requestAnimationFrame(tick); else done(seen.map((v, i) => i ? v - seen[i - 1] : 0).slice(1)); }; requestAnimationFrame(tick); }));
    const liftBottom = await page.evaluate(() => document.querySelector('.rule-drag-lift').getBoundingClientRect().bottom);
    await page.keyboard.press('Escape');
    await page.mouse.up();
    return { depth, liftBottomFromEdge: Math.round(H - liftBottom), steps };
  };
  const out = [];
  for (const depth of [6, 24, 48, 90]) out.push(await frames(depth));
  return JSON.stringify(out);
}
