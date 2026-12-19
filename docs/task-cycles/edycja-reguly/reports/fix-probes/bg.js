async (page) => {
  const out = [];
  for (const text of ["Temperatura poniżej 36,5 °C", "Zostało mniej niż — ognisko 20 min", "Zapas poniżej 8 szt. · Patyk"]) {
    await page.locator('.rule-panel:visible .condition-body > .button', { hasText: text }).first().click();
    await page.waitForTimeout(400);
    out.push(await page.evaluate((text) => {
      const open = document.querySelector('.rule-panel .condition-open');
      const panel = getComputedStyle(document.documentElement).getPropertyValue('--panel').trim();
      const probe = document.createElement('i'); probe.style.background = 'var(--panel)'; document.body.append(probe);
      const panelRgb = getComputedStyle(probe).backgroundColor; probe.remove();
      const r = open.getBoundingClientRect();
      return { row: text, bg: getComputedStyle(open).backgroundColor, panelRgb, left: Math.round(r.left), width: Math.round(r.width), innerWidth };
    }, text));
  }
  return JSON.stringify(out);
}
