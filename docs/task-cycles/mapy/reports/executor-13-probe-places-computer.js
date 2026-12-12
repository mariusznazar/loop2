async (page) => {
  const out = {};
  const place = () => page.evaluate(() => ({ url: location.hash, y: Math.round(scrollY), maxY: document.documentElement.scrollHeight - innerHeight, las: Math.round(document.querySelector('.region-scroll')?.scrollLeft ?? -1) }));
  await page.evaluate(() => { document.querySelector('.region-scroll').scrollLeft = 300; });
  await page.waitForTimeout(700);
  await page.evaluate(() => scrollTo(0, 99999));
  await page.waitForTimeout(300);
  out.catalogBottom = await place();
  // click the first circle of Pustkowie (a waiting map)
  await page.locator('.region').nth(2).locator('a.region-circle').first().click();
  await page.waitForTimeout(500);
  out.afterCircle = await place();
  await page.getByRole('link', { name: '← Mapy' }).click();
  await page.waitForTimeout(500);
  out.afterBack = await place();
  // another tab, another place
  await page.getByRole('button', { name: /^Postęp/ }).click();
  await page.waitForTimeout(300);
  await page.evaluate(() => scrollTo(0, 250));
  await page.waitForTimeout(300);
  out.postepPlace = await place();
  await page.locator('a.maps-list-item').first().click();
  await page.waitForTimeout(500);
  out.afterRow = await place();
  await page.getByRole('link', { name: '← Mapy' }).click();
  await page.waitForTimeout(500);
  out.afterBackFromPostep = { ...(await place()), tab: await page.evaluate(() => document.querySelector('.tabs [aria-pressed=true]').textContent) };
  await page.getByRole('button', { name: /^Krainy/ }).click();
  await page.waitForTimeout(400);
  out.backOnKrainy = await place();
  // leave to Siedziba and come back
  await page.getByRole('link', { name: 'Siedziba', exact: true }).click();
  await page.waitForTimeout(400);
  await page.evaluate(() => scrollTo(0, 150));
  await page.getByRole('link', { name: 'Mapy', exact: true }).click();
  await page.waitForTimeout(600);
  out.reentered = { ...(await place()), tab: await page.evaluate(() => document.querySelector('.tabs [aria-pressed=true]').textContent) };
  return out;
}
