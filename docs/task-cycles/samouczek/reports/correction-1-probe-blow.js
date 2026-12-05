async (page) => {
  const link = page.getByRole("link", { name: /Wróć do przejścia/ });
  if (await link.count()) await link.click();
  await page.waitForTimeout(1000);
  const resume = page.getByRole("button", { name: "Wznów", exact: true }).first();
  await page.evaluate(() => document.querySelector(".body-cells").scrollIntoView({ block: "center" }));
  await page.evaluate(() => {
    window.blowMeasure = null;
    const r1 = (n) => Math.round(n * 100) / 100;
    const box = (e) => { const r = e.getBoundingClientRect(); return `top ${r1(r.top)} bottom ${r1(r.bottom)} left ${r1(r.left)} right ${r1(r.right)}`; };
    const observer = new MutationObserver(() => {
      const text = document.querySelector(".body-blow-text");
      if (!text || window.blowMeasure) return;
      requestAnimationFrame(() => {
        const cell = text.parentElement;
        if (!cell) return;
        const parts = [...cell.querySelectorAll("*")].map((e) => `${e.tagName.toLowerCase()}.${e.className} ${box(e)}`);
        const bar = [...cell.querySelectorAll("*")].find((e) => /bar|track/.test(String(e.className)) && !/blow/.test(String(e.className)));
        const style = getComputedStyle(text);
        window.blowMeasure = { page: innerWidth, words: text.textContent, cell: `${cell.tagName}.${cell.className} ${box(cell)} height ${r1(cell.getBoundingClientRect().height)}`, parts, textBoxStartsAboveBarBottomBy: bar ? r1(bar.getBoundingClientRect().bottom - text.getBoundingClientRect().top) : null, font: `${style.fontSize} line ${style.lineHeight} bottom ${style.bottom}`, hints: document.querySelectorAll(".hint").length };
      });
    });
    observer.observe(document.body, { subtree: true, childList: true });
  });
  await resume.click();
  await page.waitForFunction(() => window.blowMeasure !== null, null, { timeout: 25000 });
  await page.screenshot({ path: ".playwright-cli/blow-now.png" });
  return page.evaluate(() => window.blowMeasure);
}
