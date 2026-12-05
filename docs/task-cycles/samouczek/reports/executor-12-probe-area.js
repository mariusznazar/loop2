async (page) => {
  await page.getByRole('button', { name: 'Wznów' }).first().click();
  await page.waitForFunction(() => /ognisk/i.test(document.querySelector('.run-program .discovery-band')?.textContent ?? ''), null, { timeout: 30000 });
  await page.waitForTimeout(800);
  return page.evaluate(() => {
    const q = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
    const frames = [...document.querySelectorAll('.run-program .hint')].map(q);
    const tabs = document.querySelector('.run-tabs');
    const bottom = frames.at(-1)[1];
    const under = [...tabs.querySelectorAll('button')].filter((b) => b.getBoundingClientRect().top < bottom).map((b) => `${b.textContent} ${b.closest('[inert]') ? 'inert' : 'reachable'}`);
    return { frames, programArea: q(document.querySelector('.run-program')), tabsArea: q(tabs), tabsButtonsUnderFrames: under };
  });
}
