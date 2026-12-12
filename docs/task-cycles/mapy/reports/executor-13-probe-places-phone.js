async (page) => {
  const out = {};
  const session = await page.context().newCDPSession(page);
  const drag = async (x1, y, x2) => {
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x1, y }] });
    for (let i = 1; i <= 10; i++) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x1 + ((x2 - x1) * i) / 10, y }] });
      await page.waitForTimeout(16);
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.waitForTimeout(700);
  };
  const state = () => page.evaluate(() => ({ url: location.hash, y: Math.round(scrollY), maxY: document.documentElement.scrollHeight - innerHeight, lefts: [...document.querySelectorAll('.region-scroll')].map((b) => Math.round(b.scrollLeft)) }));
  await page.evaluate(() => scrollTo(0, 150));
  await page.waitForTimeout(300);
  out.scrolled = await state();
  const r = await page.evaluate(() => { const b = document.querySelectorAll('.region-scroll')[0].getBoundingClientRect(); return { top: b.top, bottom: b.bottom }; });
  await drag(300, r.top + 20, 200);
  out.dragged = await state();
  // tap the first visible circle link of Pustkowie
  const c = await page.evaluate(() => { const a = [...document.querySelectorAll('.region')][0].querySelectorAll('a.region-circle'); for (const el of a) { const b = el.getBoundingClientRect(); const cx = (b.left + b.right) / 2; if (cx > 20 && cx < 340 && b.top > 0 && b.bottom < innerHeight) return { x: cx, y: b.top + 24, href: el.getAttribute('href') }; } return null; });
  out.circle = c;
  await page.touchscreen.tap(c.x, c.y);
  await page.waitForTimeout(600);
  out.page = await state();
  await page.getByRole('link', { name: '← Mapy' }).tap();
  await page.waitForTimeout(600);
  out.back = await state();
  return out;
}
