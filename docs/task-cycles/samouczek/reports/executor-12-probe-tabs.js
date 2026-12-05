// At the band of the campfire: scroll the stack under the top of the page and read the menu bar, the
// header and the screen container, then tap a tab once the hints above it are closed.
async (page) => {
  await page.getByRole('button', { name: 'Wznów' }).first().tap();
  await page.waitForFunction(() => /ognisk/i.test(document.querySelector('.run-program .discovery-band')?.textContent ?? ''), null, { timeout: 30000 });
  await page.waitForTimeout(800);
  const info = () => page.evaluate(() => {
    const frames = [...document.querySelectorAll('.run-program .hint')].map((f) => f.getBoundingClientRect());
    const hit = (e) => { const b = e.getBoundingClientRect(); return frames.some((r) => b.width > 0 && b.top < r.bottom && b.bottom > r.top && b.right > r.left && b.left < r.right); };
    const screen = document.querySelector('.run-screen');
    const menu = [...document.querySelectorAll('header a, header button, nav a, nav button')];
    const head = [...screen.querySelectorAll('a, button')].filter((e) => !e.closest('.run-screen-areas'));
    const tab = [...screen.querySelectorAll('.run-tabs button')].find((b) => b.textContent === 'Teren');
    const point = tab.getBoundingClientRect();
    const top = document.elementFromPoint(point.left + point.width / 2, point.top + point.height / 2);
    return {
      screenItselfInert: screen.hasAttribute('inert'),
      screenTag: `${screen.tagName} tabindex ${screen.getAttribute('tabindex')}`,
      menuInert: menu.filter((e) => e.closest('[inert]')).length,
      headerInert: head.filter((e) => e.closest('[inert]')).length,
      headerUnderFrames: head.filter(hit).length,
      tabInert: tab.closest('[inert]') !== null,
      atTheTab: top?.closest('.hint') ? 'a frame' : top?.textContent.slice(0, 12),
      side: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  await page.locator('.run-tabs').evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(500);
  const out = [ ['four hints, the tabs in view', await info()] ];
  await page.screenshot({ path: '.playwright-cli/tabs.png' });
  while (await page.locator('.run-program .hint-place > .hint').count()) {
    await page.locator('.run-program .hint-place > .hint').last().getByRole('button', { name: 'Zamknij podpowiedź' }).tap();
    await page.waitForTimeout(500);
    out.push([`${await page.locator('.run-program .hint').count()} hints`, await info()]);
  }
  await page.locator('.run-tabs').getByRole('button', { name: 'Teren' }).tap();
  await page.waitForTimeout(400);
  out.push(['Teren tapped', await page.locator('.run-tabs button[aria-pressed="true"]').allTextContents()]);
  return out;
}
