async (page) => {
  const log = [];
  await page.getByRole('link', { name: /Wróć do przejścia/ }).click();
  await page.waitForTimeout(3500);
  await page.locator('.body-cell-pair > *').first().click();
  log.push(await page.locator('.body-explanation').innerText());
  const w = page.getByRole('button', { name: 'Wznów' }).first();
  if (await w.count()) await w.click();
  const scene = page.locator('.scene');
  let last = '';
  for (let k = 0; k < 75; k++) {
    const t = (await page.locator('body').innerText()).match(/Teraz[\s\S]{0,60}/)?.[0].replace(/\n/g, ' ') ?? '';
    const wz = page.getByRole('button', { name: 'Wznów' }); if (await wz.count()) await wz.first().click();
    const key = t.slice(0, 32);
    if (key !== last) log.push([k, t]);
    last = key;
    await scene.screenshot({ path: `.runs/merge/live/${String(k).padStart(2, '0')}.png` });
    await page.waitForTimeout(700);
  }
  return JSON.stringify(log);
}
