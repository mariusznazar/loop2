async (page) => {
  const out = {};
  await page.evaluate(() => { window.__log = []; for (const t of ['focusin', 'focusout', 'blur']) document.addEventListener(t, (e) => window.__log.push(t + ':' + (e.target.getAttribute && e.target.getAttribute('aria-label'))), true); });
  const las = page.locator('.region').first();
  await las.getByRole('button', { name: 'W prawo' }).click();
  await page.waitForTimeout(1000);
  out.active = await page.evaluate(() => ({ tag: document.activeElement.tagName, label: document.activeElement.getAttribute('aria-label'), disabledActive: document.activeElement.disabled }));
  out.log = await page.evaluate(() => window.__log);
  await page.keyboard.press('Tab');
  out.afterTab = await page.evaluate(() => ({ tag: document.activeElement.tagName, label: document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.slice(0, 30) }));
  return out;
}
