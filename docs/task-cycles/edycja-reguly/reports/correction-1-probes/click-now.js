async (page) => {
  const state = () => page.evaluate(() => {
    const s = [...document.querySelectorAll("*")].filter((e) => e.scrollTop > 0).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).split(" ")[0]} ${e.scrollTop}`);
    const panel = [...document.querySelectorAll(".rule-panel")].find((p) => p.getBoundingClientRect().width > 0);
    return { y: Math.round(scrollY), scrolled: s, editing: !!panel, panelTop: panel ? Math.round(panel.getBoundingClientRect().top) : null, docHeight: document.documentElement.scrollHeight };
  });
  await page.evaluate(() => window.scrollTo(0, 120));
  await page.waitForTimeout(300);
  const before = await state();
  const box = await page.locator(".now-row").first().boundingBox();
  const touch = (await page.evaluate(() => navigator.maxTouchPoints)) > 0;
  if (touch) await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  else await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  await page.waitForTimeout(1200);
  const after = await state();
  return { touch, rowAt: [Math.round(box.x), Math.round(box.y)], before, after, rowText: await page.locator(".now-row").first().textContent() };
}
