async (page) => {
  const out = [];
  const run = page.locator('.run-program');
  for (let i = 0; i < 4; i += 1) {
    const add = run.getByRole('button', { name: '+ reguła' }).first();
    if (await add.evaluate((b) => b.closest('[inert]') !== null)) { await run.getByRole('button', { name: 'Zamknij podpowiedź' }).first().click(); await page.waitForTimeout(300); }
    await add.click();
    await page.waitForTimeout(300);
    await run.locator('.rule-panel').getByRole('button', { name: 'Zamknij okno' }).click();
    await page.waitForTimeout(300);
  }
  const read = () => page.evaluate(() => { const a = document.activeElement; return { frames: document.querySelectorAll('.run-program .hint').length, focus: `${a.tagName} ${(a.getAttribute('aria-label') ?? a.textContent).replace(/\s+/g, ' ').slice(0, 24)}` }; });
  out.push(['after four rules', await read()]);
  const ups = run.locator('[data-rule]').getByRole('button', { name: 'W górę' });
  const n = await ups.count();
  for (let i = 0; i < n; i += 1) {
    const free = await ups.nth(i).evaluate((b) => b.closest('[inert]') === null && !b.disabled);
    if (free) {
      await ups.nth(i).focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(400);
      out.push([`↑ of the first row in reach (index ${i})`, await read()]);
      break;
    }
  }
  return out;
}
